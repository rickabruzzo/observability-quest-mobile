"""The icon column's pictures (art brief 13): copied as drawn, checked."""
import os
import numpy as np
from PIL import Image
from tools import build_ui as bu

NAMES = ['I_look', 'I_look_on', 'I_use', 'I_use_on', 'I_help', 'I_sound_on', 'I_sound_off']


def test_the_seven_icons_are_built_as_drawn_24_square_hard_edged():
    assert bu.SRC == 'art-drops/2026-12-01-icons-and-wider-rooms/ui' and sorted(bu.NAMES) == sorted(NAMES)
    for n in NAMES:
        got = np.asarray(Image.open(os.path.join(bu.ROOT, bu.OUT, n + '.png')).convert('RGBA'))
        want = np.asarray(Image.open(os.path.join(bu.ROOT, bu.SRC, n + '.png')).convert('RGBA'))
        assert got.shape == (24, 24, 4) and np.array_equal(got, want), n
        assert set(np.unique(got[..., 3])) <= {0, 255}, n                     # no soft edge
        assert (got[..., 3] == 255).sum() > 60, n                             # a picture, not a speck


def test_selected_is_the_same_picture_in_other_colours():
    for n in ('I_look', 'I_use'):
        a = np.asarray(Image.open(os.path.join(bu.ROOT, bu.OUT, n + '.png')).convert('RGBA'))
        b = np.asarray(Image.open(os.path.join(bu.ROOT, bu.OUT, n + '_on.png')).convert('RGBA'))
        assert np.array_equal(a[..., 3], b[..., 3]) and not np.array_equal(a, b), n
