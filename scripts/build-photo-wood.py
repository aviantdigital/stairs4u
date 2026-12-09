#!/usr/bin/env python3
"""Build a face texture for each species from its product photo.

The 3D tread samples this map across the top, so the grain and color follow
the photo instead of a shared veneer.
"""

import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PHOTOS = ROOT / "public/photos/treads"
OUT = ROOT / "public/textures/wood"
SPECIES = [
    "white-oak",
    "walnut",
    "red-oak",
    "ash",
    "maple",
    "hickory",
    "mahogany",
    "teak",
    "tigerwood",
    "american-cherry",
    "brazilian-cherry",
    "quartersawn",
    "birch",
    "sapele",
    "cumaru",
]
W = H = 1080
# Warp at the photo's own pixel size, then Lanczos-scale to 2K so the tread
# stays sharp on a 1080p screen and on a 2x display.
OW, OH = 1024, 2048
TARGET = 2048


def load(path: Path) -> bytes:
    return subprocess.check_output(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
    )


def lum_at(raw: bytes, x: int, y: int) -> float:
    i = (y * W + x) * 3
    return 0.299 * raw[i] + 0.587 * raw[i + 1] + 0.114 * raw[i + 2]


def solve(rows: list[list[float]], vals: list[float]) -> list[float]:
    n = len(vals)
    m = [list(rows[r]) + [vals[r]] for r in range(n)]
    for col in range(n):
        pivot = max(range(col, n), key=lambda r: abs(m[r][col]))
        m[col], m[pivot] = m[pivot], m[col]
        div = m[col][col]
        for c in range(col, n + 1):
            m[col][c] /= div
        for r in range(n):
            if r == col:
                continue
            factor = m[r][col]
            for c in range(col, n + 1):
                m[r][c] -= factor * m[col][c]
    return [m[r][n] for r in range(n)]


def homography(src: list[tuple[float, float]], dst: list[tuple[float, float]]) -> list[float]:
    rows: list[list[float]] = []
    vals: list[float] = []
    for (x, y), (u, v) in zip(src, dst):
        rows.append([x, y, 1, 0, 0, 0, -u * x, -u * y])
        vals.append(u)
        rows.append([0, 0, 0, x, y, 1, -v * x, -v * y])
        vals.append(v)
    return solve(rows, vals) + [1.0]


def apply_h(h: list[float], x: float, y: float) -> tuple[float, float]:
    den = h[6] * x + h[7] * y + h[8]
    return (h[0] * x + h[1] * y + h[2]) / den, (h[3] * x + h[4] * y + h[5]) / den


def face_quad(raw: bytes) -> list[tuple[float, float]]:
    columns: list[tuple[int, int, int]] = []
    for x in range(8, W - 8):
        y0 = next((y for y in range(H) if lum_at(raw, x, y) < 236), None)
        if y0 is None:
            continue
        y1 = next(y for y in range(H - 1, -1, -1) if lum_at(raw, x, y) < 236)
        if y1 - y0 < 80:
            continue
        columns.append((x, y0, y1))
    limit = columns[-1][0]
    for x, y0, y1 in columns:
        span = y1 - y0
        top = lum_at(raw, x, y0 + int(span * 0.25))
        low = lum_at(raw, x, y0 + int(span * 0.78))
        if x > 620 and top - low > 55:
            limit = x - 36
            break
    usable = [col for col in columns if col[0] < limit]
    left = usable[0][0] + 18
    right = usable[-1][0] - 12

    def edge(x: float, frac: float) -> float:
        prev = usable[0]
        nxt = usable[-1]
        for col in usable:
            if col[0] >= x:
                nxt = col
                break
            prev = col
        span = nxt[0] - prev[0] or 1
        t = (x - prev[0]) / span
        y0 = prev[1] + (nxt[1] - prev[1]) * t
        y1 = prev[2] + (nxt[2] - prev[2]) * t
        return y0 + (y1 - y0) * frac

    # Output X runs across the width (back to front). Output Y runs along the board.
    back_left = (left, edge(left, 0.08))
    back_right = (right, edge(right, 0.1))
    front_right = (right, edge(right, 0.54))
    front_left = (left, edge(left, 0.5))
    return [back_left, front_left, front_right, back_right]


def sample(raw: bytes, x: float, y: float) -> tuple[float, float, float]:
    if x < 0 or y < 0 or x >= W - 1 or y >= H - 1:
        return (210, 180, 140)
    x0, y0 = int(x), int(y)
    fx, fy = x - x0, y - y0

    def px(ix: int, iy: int) -> tuple[int, int, int]:
        i = (iy * W + ix) * 3
        return raw[i], raw[i + 1], raw[i + 2]

    c00, c10 = px(x0, y0), px(x0 + 1, y0)
    c01, c11 = px(x0, y0 + 1), px(x0 + 1, y0 + 1)
    out = []
    for k in range(3):
        top = c00[k] * (1 - fx) + c10[k] * fx
        bot = c01[k] * (1 - fx) + c11[k] * fx
        out.append(top * (1 - fy) + bot * fy)
    return out[0], out[1], out[2]


def box_blur(src: bytearray) -> list[float]:
    radius = max(8, min(OW, OH) // 18)
    horizontal = [0.0] * (OW * OH)
    window = radius * 2 + 1
    for y in range(OH):
        run = 0.0
        for x in range(-radius, radius + 1):
            xx = min(OW - 1, max(0, x))
            i = (y * OW + xx) * 3
            run += 0.299 * src[i] + 0.587 * src[i + 1] + 0.114 * src[i + 2]
        for x in range(OW):
            horizontal[y * OW + x] = run / window
            leave = min(OW - 1, max(0, x - radius))
            enter = min(OW - 1, max(0, x + radius + 1))
            li = (y * OW + leave) * 3
            ei = (y * OW + enter) * 3
            run -= 0.299 * src[li] + 0.587 * src[li + 1] + 0.114 * src[li + 2]
            run += 0.299 * src[ei] + 0.587 * src[ei + 1] + 0.114 * src[ei + 2]
    vertical = [0.0] * (OW * OH)
    for x in range(OW):
        run = 0.0
        for y in range(-radius, radius + 1):
            yy = min(OH - 1, max(0, y))
            run += horizontal[yy * OW + x]
        for y in range(OH):
            vertical[y * OW + x] = run / window
            leave = min(OH - 1, max(0, y - radius))
            enter = min(OH - 1, max(0, y + radius + 1))
            run -= horizontal[leave * OW + x]
            run += horizontal[enter * OW + x]
    return vertical


def soften_glare(buf: bytearray) -> None:
    blurred = box_blur(buf)
    for p in range(OW * OH):
        i = p * 3
        r, g, b = buf[i], buf[i + 1], buf[i + 2]
        level = 0.299 * r + 0.587 * g + 0.114 * b
        glare = level - blurred[p]
        if glare < 18:
            continue
        kept = blurred[p] + 18 + (glare - 18) * 0.25
        scale = kept / max(level, 1)
        buf[i] = min(255, int(r * scale))
        buf[i + 1] = min(255, int(g * scale))
        buf[i + 2] = min(255, int(b * scale))


def warp(raw: bytes, quad: list[tuple[float, float]]) -> tuple[bytes, list[int]]:
    dst = [(0, 0), (OW - 1, 0), (OW - 1, OH - 1), (0, OH - 1)]
    matrix = homography(dst, quad)
    buf = bytearray(OW * OH * 3)
    for y in range(OH):
        for x in range(OW):
            sx, sy = apply_h(matrix, x, y)
            r, g, b = sample(raw, sx, sy)
            i = (y * OW + x) * 3
            buf[i] = int(r)
            buf[i + 1] = int(g)
            buf[i + 2] = int(b)
    soften_glare(buf)
    acc = [0, 0, 0]
    for i in range(0, len(buf), 3):
        acc[0] += buf[i]
        acc[1] += buf[i + 1]
        acc[2] += buf[i + 2]
    count = OW * OH
    mean = [round(acc[k] / count) for k in range(3)]
    return bytes(buf), mean


def normals(diffuse: bytes, width: int = 0, height: int = 0) -> bytes:
    width = width or OW
    height = height or OH

    def level(x: int, y: int) -> float:
        xx = min(width - 1, max(0, x))
        yy = min(height - 1, max(0, y))
        i = (yy * width + xx) * 3
        return 0.299 * diffuse[i] + 0.587 * diffuse[i + 1] + 0.114 * diffuse[i + 2]

    out = bytearray(width * height * 3)
    strength = 2.4
    for y in range(height):
        for x in range(width):
            dx = (level(x - 1, y) - level(x + 1, y)) / 255 * strength
            dy = (level(x, y - 1) - level(x, y + 1)) / 255 * strength
            length = (dx * dx + dy * dy + 1) ** 0.5
            i = (y * width + x) * 3
            out[i] = int(dx / length * 127 + 128)
            out[i + 1] = int(dy / length * 127 + 128)
            out[i + 2] = int(1 / length * 127 + 128)
    return bytes(out)


def write_native(raw: bytes, size: str, dest: Path) -> None:
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-s",
            size,
            "-i",
            "pipe:0",
            "-q:v",
            "2",
            "-pix_fmt",
            "yuvj444p",
            str(dest),
        ],
        input=raw,
        check=True,
    )


def to_2k_raw(src: Path, sharpen: bool) -> bytes:
    filters = [f"scale={TARGET}:{TARGET}:flags=lanczos"]
    if sharpen:
        filters.append("cas=0.55")
    return subprocess.check_output(
        [
            "ffmpeg",
            "-v",
            "error",
            "-i",
            str(src),
            "-vf",
            ",".join(filters),
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-",
        ],
    )


def native_size(quad: list[tuple[float, float]]) -> tuple[int, int]:
    def span(a: tuple[float, float], b: tuple[float, float]) -> float:
        return ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5

    across = max(span(quad[0], quad[1]), span(quad[3], quad[2]))
    along = max(span(quad[0], quad[3]), span(quad[1], quad[2]))
    return max(96, round(across)), max(96, round(along))


def main() -> None:
    global OW, OH
    print("species".ljust(20), "native", "mean")
    scratch = OUT / "_native.jpg"
    for species in SPECIES:
        raw = load(PHOTOS / f"{species}.jpg")
        quad = face_quad(raw)
        OW, OH = native_size(quad)
        image, mean = warp(raw, quad)
        stem = "photo_" + species.replace("-", "_")
        write_native(image, f"{OW}x{OH}", scratch)
        sharp = to_2k_raw(scratch, sharpen=True)
        write_native(sharp, f"{TARGET}x{TARGET}", OUT / f"{stem}_diff_4k.jpg")
        write_native(normals(sharp, TARGET, TARGET), f"{TARGET}x{TARGET}", OUT / f"{stem}_nor_4k.jpg")
        rough = bytes([214, 214, 214]) * (64 * 64)
        write_native(rough, "64x64", OUT / f"{stem}_rough_4k.jpg")
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-v",
                "error",
                "-i",
                str(OUT / f"{stem}_diff_4k.jpg"),
                "-vf",
                "scale=1024:1024:flags=lanczos",
                "-q:v",
                "2",
                "-pix_fmt",
                "yuvj444p",
                str(OUT / f"{stem}_diff.jpg"),
            ],
            check=True,
        )
        print(species.ljust(20), f"{OW}x{OH}", mean, "#" + "".join(f"{c:02x}" for c in mean))
    scratch.unlink(missing_ok=True)


if __name__ == "__main__":
    main()
