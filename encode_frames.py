"""Usage: python tools/encode_frames.py rendered/day hero/media/day
Input: sequential numbered display-referred PNGs. Requires Pillow."""
from pathlib import Path
from PIL import Image,ImageOps
import sys
src,dst=map(Path,sys.argv[1:3]); files=sorted(src.glob('*.png'))
if not files: raise SystemExit('No input PNGs found')
for quality,width,q in [('low',960,77),('high',1920,83)]:
    out=dst/quality;out.mkdir(parents=True,exist_ok=True)
    for i,p in enumerate(files,1):
        with Image.open(p) as im:
            im=ImageOps.exif_transpose(im).convert('RGB');im.thumbnail((width,round(width*9/16)),Image.Resampling.LANCZOS);im.save(out/f'{i:04d}.webp',quality=q,method=5)
    print(quality,len(files),round(sum(p.stat().st_size for p in out.glob('*.webp'))/1e6,2),'MB')
