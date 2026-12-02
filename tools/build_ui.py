#!/usr/bin/env python3
"""The icon column's pictures: art-drops/2026-12-01-icons-and-wider-rooms/ui/ (Art Claude, brief 13) -> assets/ui/.
Run from the project root:  python3 tools/build_ui.py

Rick, 2026-12-01: "Instead of the ugly white buttons, can we have icons? An eye for look, a hand for use, '?' in a
circle for help, and a speaker icon with and without sound waves coming out for sound." Drawn in code by Art Claude
(make_icons.py in the drop), 24x24, hard pixels; the game shows them at whole-number sizes. Look and Use have a
selected picture (`_on`, honey). They are copied as drawn and checked: the size, and no soft edge.
"""
import os, shutil, sys
from PIL import Image
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = 'art-drops/2026-12-01-icons-and-wider-rooms/ui'
OUT = 'assets/ui'
NAMES = ['I_look', 'I_look_on', 'I_use', 'I_use_on', 'I_help', 'I_sound_on', 'I_sound_off']
SIZE = (24, 24)


def build():
    os.makedirs(os.path.join(ROOT, OUT), exist_ok=True)
    for n in NAMES:
        src = os.path.join(ROOT, SRC, n + '.png')
        im = Image.open(src).convert('RGBA'); a = np.asarray(im)[..., 3]
        if im.size != SIZE: raise SystemExit(f'{n}: {im.size}, not {SIZE}')
        if not set(np.unique(a)) <= {0, 255}: raise SystemExit(f'{n}: soft edges')
        shutil.copyfile(src, os.path.join(ROOT, OUT, n + '.png'))
    return NAMES


if __name__ == '__main__':
    print('ui:', ', '.join(build()))
