using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Net;
using System.Net.Sockets;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace PipoExeLauncher
{
    internal static class Program
    {
        private static readonly Dictionary<string, byte[]> EmbeddedFiles =
            new Dictionary<string, byte[]>(StringComparer.OrdinalIgnoreCase);

        private static string DistDir;
        private static volatile bool KeepRunning = true;
        private static long LastPingTicks = DateTime.UtcNow.Ticks;

        [STAThread]
        private static void Main()
        {
            try
            {
                string exeDir = AppDomain.CurrentDomain.BaseDirectory;
                DistDir = Path.Combine(exeDir, "dist");
                LoadEmbeddedZip();

                // Reuse running server on 41998 if already active
                if (!IsPortFree(41998) && IsPipoServerRunning(41998))
                {
                    LaunchAppWindow("http://127.0.0.1:41998/");
                    return;
                }

                int port = FindAvailablePort(41998);
                string url = "http://127.0.0.1:" + port + "/";

                HttpListener listener = new HttpListener();
                listener.Prefixes.Add(url);
                listener.Start();

                Thread serverThread = new Thread(() => ServeLoop(listener));
                serverThread.IsBackground = true;
                serverThread.Start();

                DateTime launchedAt = DateTime.UtcNow;
                Process browser = LaunchAppWindow(url);

                if (browser != null)
                {
                    browser.WaitForExit();
                    // If browser handed off to an existing process quickly, wait on heartbeat
                    if ((DateTime.UtcNow - launchedAt).TotalSeconds < 3.0)
                    {
                        WaitUntilIdle();
                    }
                }
                else
                {
                    WaitUntilIdle();
                }

                KeepRunning = false;
                try { listener.Stop(); } catch { }
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "No se pudo iniciar PIPO.EXE:\n" + ex.Message,
                    "PIPO.EXE — Error",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
            }
        }

        private static void WaitUntilIdle()
        {
            Thread.Sleep(5000);
            while (KeepRunning)
            {
                long ticks = Interlocked.Read(ref LastPingTicks);
                double elapsedSec = (DateTime.UtcNow - new DateTime(ticks, DateTimeKind.Utc)).TotalSeconds;
                if (elapsedSec > 12.0) break;
                Thread.Sleep(1500);
            }
        }

        private static bool IsPipoServerRunning(int port)
        {
            try
            {
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create("http://127.0.0.1:" + port + "/__ping");
                req.Timeout = 500;
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                {
                    return resp.StatusCode == HttpStatusCode.OK;
                }
            }
            catch
            {
                return false;
            }
        }

        private static void LoadEmbeddedZip()
        {
            Assembly asm = Assembly.GetExecutingAssembly();
            using (Stream resStream = asm.GetManifestResourceStream("pipo.zip"))
            {
                if (resStream == null) return;
                using (ZipArchive archive = new ZipArchive(resStream, ZipArchiveMode.Read))
                {
                    foreach (ZipArchiveEntry entry in archive.Entries)
                    {
                        if (string.IsNullOrEmpty(entry.Name)) continue;
                        string key = entry.FullName.Replace('\\', '/').TrimStart('/');
                        using (Stream entryStream = entry.Open())
                        using (MemoryStream ms = new MemoryStream())
                        {
                            entryStream.CopyTo(ms);
                            EmbeddedFiles[key] = ms.ToArray();
                        }
                    }
                }
            }
        }

        private static int FindAvailablePort(int preferred)
        {
            if (IsPortFree(preferred)) return preferred;
            TcpListener probe = new TcpListener(IPAddress.Loopback, 0);
            probe.Start();
            int freePort = ((IPEndPoint)probe.LocalEndpoint).Port;
            probe.Stop();
            return freePort;
        }

        private static bool IsPortFree(int port)
        {
            TcpListener probe = null;
            try
            {
                probe = new TcpListener(IPAddress.Loopback, port);
                probe.Start();
                return true;
            }
            catch
            {
                return false;
            }
            finally
            {
                if (probe != null)
                {
                    try { probe.Stop(); } catch { }
                }
            }
        }

        private static void ServeLoop(HttpListener listener)
        {
            while (KeepRunning && listener.IsListening)
            {
                HttpListenerContext ctx;
                try
                {
                    ctx = listener.GetContext();
                }
                catch
                {
                    break;
                }

                ThreadPool.QueueUserWorkItem(_ => HandleRequest(ctx));
            }
        }

        private static void HandleRequest(HttpListenerContext ctx)
        {
            try
            {
                Interlocked.Exchange(ref LastPingTicks, DateTime.UtcNow.Ticks);
                string rawPath = ctx.Request.Url != null ? ctx.Request.Url.AbsolutePath : "/";
                string rel = Uri.UnescapeDataString(rawPath).TrimStart('/');

                if (rel == "__ping")
                {
                    byte[] ok = Encoding.UTF8.GetBytes("ok");
                    ctx.Response.StatusCode = 200;
                    ctx.Response.ContentType = "text/plain";
                    ctx.Response.ContentLength64 = ok.Length;
                    ctx.Response.OutputStream.Write(ok, 0, ok.Length);
                    ctx.Response.Close();
                    return;
                }

                if (string.IsNullOrEmpty(rel)) rel = "index.html";

                byte[] payload = ResolveAsset(rel);
                if (payload == null)
                {
                    ctx.Response.StatusCode = 404;
                    byte[] msg = Encoding.UTF8.GetBytes("Not found");
                    ctx.Response.OutputStream.Write(msg, 0, msg.Length);
                    ctx.Response.Close();
                    return;
                }

                if (rel.Equals("index.html", StringComparison.OrdinalIgnoreCase))
                {
                    string html = Encoding.UTF8.GetString(payload);
                    string heartbeat = "<script>setInterval(function(){fetch('/__ping').catch(function(){});},4000);</script></body>";
                    html = html.Replace("</body>", heartbeat);
                    payload = Encoding.UTF8.GetBytes(html);
                }

                ctx.Response.ContentType = GetMimeType(rel);
                ctx.Response.ContentLength64 = payload.Length;
                ctx.Response.AddHeader("Cache-Control", "no-store");
                ctx.Response.OutputStream.Write(payload, 0, payload.Length);
                ctx.Response.Close();
            }
            catch
            {
                try { ctx.Response.Abort(); } catch { }
            }
        }

        private static byte[] ResolveAsset(string rel)
        {
            if (!string.IsNullOrEmpty(DistDir) && Directory.Exists(DistDir))
            {
                string candidate = Path.GetFullPath(
                    Path.Combine(DistDir, rel.Replace('/', Path.DirectorySeparatorChar))
                );
                if (candidate.StartsWith(Path.GetFullPath(DistDir), StringComparison.OrdinalIgnoreCase)
                    && File.Exists(candidate))
                {
                    return File.ReadAllBytes(candidate);
                }
            }

            byte[] data;
            if (EmbeddedFiles.TryGetValue(rel, out data))
            {
                return data;
            }
            return null;
        }

        private static string GetMimeType(string path)
        {
            string ext = Path.GetExtension(path).ToLowerInvariant();
            switch (ext)
            {
                case ".html": return "text/html; charset=utf-8";
                case ".js":
                case ".mjs": return "application/javascript; charset=utf-8";
                case ".css": return "text/css; charset=utf-8";
                case ".svg": return "image/svg+xml";
                case ".png": return "image/png";
                case ".ico": return "image/x-icon";
                case ".json": return "application/json; charset=utf-8";
                default: return "application/octet-stream";
            }
        }

        private static Process LaunchAppWindow(string url)
        {
            string profileDir = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                "PipoExeGameProfile"
            );
            Directory.CreateDirectory(profileDir);

            string[] browserCandidates = new[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Google\Chrome\Application\chrome.exe")
            };

            foreach (string exe in browserCandidates)
            {
                if (!File.Exists(exe)) continue;
                ProcessStartInfo psi = new ProcessStartInfo
                {
                    FileName = exe,
                    Arguments = string.Format(
                        "--app=\"{0}\" --user-data-dir=\"{1}\" --window-size=1280,760 --no-first-run --no-default-browser-check",
                        url,
                        profileDir
                    ),
                    UseShellExecute = false
                };
                return Process.Start(psi);
            }

            Process.Start(new ProcessStartInfo
            {
                FileName = url,
                UseShellExecute = true
            });
            return null;
        }
    }
}
