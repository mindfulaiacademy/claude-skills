# Crop a region from a (tall) screenshot so it can be read at full size.
# Use: python -I crop.py <in.png> <x> <y> <width> <height> <out.png>
# Needs Pillow. Run with -I so no local file can shadow a module.
import sys
from PIL import Image

if len(sys.argv) != 7:
    sys.exit("Use: python -I crop.py <in.png> <x> <y> <width> <height> <out.png>")
src, x, y, w, h, out = sys.argv[1], *map(int, sys.argv[2:6]), sys.argv[6]
im = Image.open(src)
print(f"{src}: {im.size[0]}x{im.size[1]}")
im.crop((x, y, min(x + w, im.size[0]), min(y + h, im.size[1]))).save(out)
print(f"saved {out}")
