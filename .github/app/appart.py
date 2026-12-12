"""The app's icons and start screen from the game's own icon (icon512.png): launcher icons in every size, the round one,
the adaptive foreground on dark leather, and Capacitor's start picture swapped for the icon on the game's background."""
import glob, os
from PIL import Image, ImageChops, ImageDraw
res = 'android/app/src/main/res'
src = Image.open('www/icon512.png').convert('RGBA')
def sized(s): return src.resize((s, s), Image.LANCZOS)
mask = Image.open('www/iconmask512.png').convert('RGBA') if os.path.exists('www/iconmask512.png') else src
for d, s in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    p = f'{res}/mipmap-{d}'
    sized(s).save(f'{p}/ic_launcher.png')
    r = mask.resize((s, s), Image.LANCZOS); m = Image.new('L', (s, s), 0); ImageDraw.Draw(m).ellipse([0, 0, s - 1, s - 1], fill=255)
    r.putalpha(ImageChops.multiply(r.getchannel('A'), m)); r.save(f'{p}/ic_launcher_round.png')
    # 12 Dec, his "the icon on the android is not in the centre": the adaptive icon was the framed icon shrunk to 66%, so the phone's
    # circle showed a small square frame. Now the foreground is iconmask512.png: full brown, the bag centred in the safe middle.
    f = s * 9 // 4; mask.resize((f, f), Image.LANCZOS).save(f'{p}/ic_launcher_foreground.png')
open(f'{res}/values/ic_launcher_background.xml', 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#4A2C1A</color>\n</resources>\n')
for sp in glob.glob(f'{res}/drawable*/splash.png'):
    w, h = Image.open(sp).size; im = Image.new('RGBA', (w, h), (27, 32, 38, 255)); k = min(w, h) // 4
    im.alpha_composite(sized(k), ((w - k) // 2, (h - k) // 2)); im.convert('RGB').save(sp)
print('icons and start screen from icon512.png')
