# Crop a region from a (tall) screenshot so it can be read at full size.
# Use: python crop.py <in.png> <x> <y> <width> <height> <out.png>
# Needs Pillow. Python's -I (isolated) flag is safe to use here, but it ignores a per-user Pillow
# (pip install --user). If you get "No module named PIL" with -I, run without -I.
import sys
from PIL import Image

if len(sys.argv) != 7:
    sys.exit("Use: python crop.py <in.png> <x> <y> <width> <height> <out.png>")
src, out = sys.argv[1], sys.argv[6]
try:
    x, y, w, h = map(int, sys.argv[2:6])
except ValueError:
    sys.exit("x, y, width and height must be whole numbers")

im = Image.open(src)
W, H = im.size
print(f"{src}: {W}x{H}")
if x < 0 or y < 0 or w <= 0 or h <= 0:
    sys.exit("x and y must be 0 or more, width and height must be more than 0")
if x >= W or y >= H:
    sys.exit(f"The crop start ({x},{y}) is outside the image ({W}x{H})")
im.crop((x, y, min(x + w, W), min(y + h, H))).save(out)
print(f"saved {out}")
