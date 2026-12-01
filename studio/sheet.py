import sys, glob, re
from PIL import Image
id = sys.argv[1]
fs = sorted(glob.glob(f'out/{id}_p*.png'), key=lambda f: float(re.search(r'_p([\d.]+)\.png', f).group(1)))
ims = [Image.open(f).resize((270, 480)) for f in fs]
cols = 6; rows = (len(ims) + cols - 1) // cols
m = Image.new('RGB', (270 * cols, 480 * rows))
for i, im in enumerate(ims): m.paste(im, ((i % cols) * 270, (i // cols) * 480))
m.save(f'out/{id}_sheet.png')
