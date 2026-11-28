$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
Push-Location $root

try {
  python "$PSScriptRoot\generate_icon.py"

  if (Test-Path "$root\pipo-exe-itchio.zip") {
    Remove-Item "$root\pipo-exe-itchio.zip"
  }
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  [System.IO.Compression.ZipFile]::CreateFromDirectory("$root\dist", "$root\pipo-exe-itchio.zip")

  $csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
  if (-not (Test-Path $csc)) {
    throw "No se encontró csc.exe en $csc"
  }

  & $csc `
    /nologo `
    /optimize+ `
    /target:winexe `
    "/win32icon:$PSScriptRoot\pipo.ico" `
    "/out:$root\PIPO.EXE" `
    "/reference:System.IO.Compression.dll" `
    "/reference:System.IO.Compression.FileSystem.dll" `
    "/resource:$root\pipo-exe-itchio.zip,pipo.zip" `
    "$PSScriptRoot\PipoLauncher.cs"

  if ($LASTEXITCODE -ne 0) {
    throw "csc.exe falló con código $LASTEXITCODE"
  }

  Get-Item "$root\PIPO.EXE" | Select-Object Name, Length, FullName
}
finally {
  Pop-Location
}
