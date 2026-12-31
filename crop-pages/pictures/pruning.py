"""Engraves the drawings of pruning: pruning.py <folder of PNG> <folder of PNG with the lines of the cut alone> <img/pruning>"""
import os, sys
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../problem-pages'))
from engrave import engrave

source, lines, out = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
for name in sorted(os.listdir(source)):
    if not name.endswith('.png'):
        continue
    flat = Image.open(f'{source}/{name}').convert('RGBA')
    # Half of the flat drawing under the ink keeps what is cut as bright as the words need it.
    picture = Image.blend(engrave(f'{source}/{name}'), flat, 0.35)
    # Where to cut stays clean on top.
    picture.alpha_composite(Image.open(f'{lines}/{name}').convert('RGBA'))
    picture.resize((760, 575), Image.LANCZOS).save(f'{out}/{name[:-4]}.webp', quality=62, alpha_quality=80, method=6)
