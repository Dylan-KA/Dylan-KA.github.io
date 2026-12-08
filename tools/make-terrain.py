"""Draw the faint wireframe terrain behind every page.

Builds an original height map from a few soft hills, drapes a square grid over
it and projects it at a slight angle, so it reads like the wireframe avatar
on the home page laid over a level's landscape. Writes one SVG path.
Run: python3 tools/make-terrain.py  (writes Images/terrain.svg)
"""
import numpy as np

W, H = 1200, 600
CELL = 30          # grid spacing on the ground, in world units
CAM_H, FOCAL = 420, 520   # camera height above the ground and focal length
HORIZON = -380     # screen y of the horizon: above the image, so we look down on the land
rng = np.random.default_rng(1207)
hills = [(rng.uniform(-1400, 1400), rng.uniform(150, 2400), rng.uniform(160, 420),
          rng.uniform(160, 420), rng.uniform(-50, 120)) for _ in range(16)]


def height(x, z):
    h = sum(a * np.exp(-(((x - cx) / sx) ** 2 + ((z - cz) / sz) ** 2)) for cx, cz, sx, sz, a in hills)
    return h + 14 * np.sin(x / 140 + np.cos(z / 170) * 2) * np.cos(z / 120)


def project(x, z):
    depth = z + 260
    return W / 2 + FOCAL * x / depth * 1.6, HORIZON + FOCAL * (CAM_H - height(x, z)) / depth * 1.6


def path(xs, zs):
    px, py = project(xs, zs)
    keep = (px > -40) & (px < W + 40) & (py > -40) & (py < H + 40)
    if keep.sum() < 2:
        return ""
    px, py = np.round(px[keep]).astype(int), np.round(py[keep]).astype(int)
    return f"M{px[0]} {py[0]}l" + " ".join(f"{a} {b}" for a, b in zip(np.diff(px), np.diff(py)))


parts = []
zs = np.arange(0, 2600, 15, dtype=float)
for x in range(-2400 + CELL // 2, 2401, CELL):
    parts.append(path(np.full_like(zs, x), zs))
xs = np.arange(-2400, 2401, 15, dtype=float)
for z in range(0, 2600, CELL):
    parts.append(path(xs, np.full_like(xs, z)))

svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">'
    f'<path d="{"".join(p for p in parts if p)}" fill="none" stroke="#000" stroke-width="1" '
    'stroke-linejoin="round"/></svg>\n'
)
open("Images/terrain.svg", "w").write(svg)
print(f"{len(svg) // 1024} KB")
