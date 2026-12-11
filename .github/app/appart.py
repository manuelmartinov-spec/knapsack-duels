"""The app's icons and start screen from the game's own icon (icon512.png): launcher icons in every size, the round one,
the adaptive foreground on dark leather, and Capacitor's start picture swapped for the icon on the game's background."""
import glob, os
from PIL import Image, ImageChops, ImageDraw
res = 'android/app/src/main/res'
src = Image.open('www/icon512.png').convert('RGBA')
def sized(s): return src.resize((s, s), Image.LANCZOS)
for d, s in {'mdpi': 48, 'hdpi': 72, 'xhdpi': 96, 'xxhdpi': 144, 'xxxhdpi': 192}.items():
    p = f'{res}/mipmap-{d}'
    sized(s).save(f'{p}/ic_launcher.png')
    r = sized(s); m = Image.new('L', (s, s), 0); ImageDraw.Draw(m).ellipse([0, 0, s - 1, s - 1], fill=255)
    r.putalpha(ImageChops.multiply(r.getchannel('A'), m)); r.save(f'{p}/ic_launcher_round.png')
    f = s * 9 // 4; k = int(f * 0.66); fg = Image.new('RGBA', (f, f), (0, 0, 0, 0)); fg.alpha_composite(sized(k), ((f - k) // 2, (f - k) // 2)); fg.save(f'{p}/ic_launcher_foreground.png')
open(f'{res}/values/ic_launcher_background.xml', 'w').write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#4A2C1A</color>\n</resources>\n')
for sp in glob.glob(f'{res}/drawable*/splash.png'):
    w, h = Image.open(sp).size; im = Image.new('RGBA', (w, h), (27, 32, 38, 255)); k = min(w, h) // 4
    im.alpha_composite(sized(k), ((w - k) // 2, (h - k) // 2)); im.convert('RGB').save(sp)
print('icons and start screen from icon512.png')
