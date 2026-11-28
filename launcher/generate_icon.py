import os
import struct


def draw_pipo_rgba(size: int) -> bytes:
    """Render a crisp pixel-art Pipo icon at the requested square size (BGRA bottom-up)."""
    # 16x16 pixel grid for crisp retro look, scaled cleanly by nearest-neighbor
    grid = [
        ".......KK.......",
        "......KYYK......",
        ".......KK.......",
        ".......KK.......",
        "..KKKKKKKKKKKK..",
        ".KGGGGGGGGGGGGK.",
        ".KGGKKKKKKKKGGK.",
        ".KGGKDDDDDDKGGK.",
        ".KGGKDGGDGGKGGK.",
        ".KGGKDGGDGGKGGK.",
        ".KGGKDDDDDDKGGK.",
        ".KGGKDGGGGDKGGK.",
        ".KGGKDDDDDDKGGK.",
        ".KGGKKKKKKKKGGK.",
        ".KGGGGGGGGGGGGK.",
        "..KKKKKKKKKKKK..",
    ]
    palette = {
        ".": (0, 0, 0, 0),
        "K": (0, 0, 0, 255),
        "G": (168, 255, 127, 255),  # #7fffa8 in BGRA
        "D": (34, 41, 18, 255),     # #122922 in BGRA
        "Y": (64, 230, 255, 255),   # #ffe640 in BGRA
    }

    pixels = bytearray()
    # BMP in ICO is stored bottom-up
    for y in range(size - 1, -1, -1):
        gy = min(15, (y * 16) // size)
        row = grid[gy]
        for x in range(size):
            gx = min(15, (x * 16) // size)
            b, g, r, a = palette[row[gx]]
            pixels.extend((b, g, r, a))
    return bytes(pixels)


def build_ico(output_path: str) -> None:
    sizes = [16, 32, 48, 64]
    images = []
    for s in sizes:
        rgba = draw_pipo_rgba(s)
        # BITMAPINFOHEADER (40 bytes)
        header = struct.pack(
            "<IIIHHIIIIII",
            40,          # biSize
            s,           # biWidth
            s * 2,       # biHeight (XOR + AND mask)
            1,           # biPlanes
            32,          # biBitCount
            0,           # biCompression (BI_RGB)
            len(rgba),   # biSizeImage
            0, 0, 0, 0
        )
        # 1bpp AND mask (padded to 4-byte rows)
        row_bytes = ((s + 31) // 32) * 4
        and_mask = b"\x00" * (row_bytes * s)
        images.append((s, header + rgba + and_mask))

    # ICONDIR (6 bytes)
    out = bytearray(struct.pack("<HHH", 0, 1, len(images)))
    offset = 6 + 16 * len(images)
    for s, data in images:
        out.extend(
            struct.pack(
                "<BBBBHHII",
                s if s < 256 else 0,
                s if s < 256 else 0,
                0,
                0,
                1,
                32,
                len(data),
                offset,
            )
        )
        offset += len(data)
    for _, data in images:
        out.extend(data)

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "wb") as f:
        f.write(out)


if __name__ == "__main__":
    build_ico(os.path.join(os.path.dirname(__file__), "pipo.ico"))
    print("Generated pipo.ico successfully.")
