"""The second build (art brief 10; Rick, 2026-11-29). On the character sheet it is called Build.

Art Claude painted it twice: Rick turned down a slimmer version of the first body ("I asked for a female body form
and you mostly showed male forms") and approved the female form with its own face ("ok that works"), with "the same
hair options as male sans facial hair". So the second build is two things the first does not share:

- its own 13 bodies, `B2_*`, each an edit of the first build's painting with the same neck point and feet;
- its own face, `HD_face2_front` and `HD_face2_side`, under every hair style. A style is laid on it as what that
  style's painting changed from the clean face (`HD_clean_*`), as Art Claude's approved lineup was made. From
  behind there is no face, so the back heads are the first build's.

No beard. The glasses and the sunglasses are the first build's overlays: they sit on the same neck."""
import json
import os
import numpy as np
from PIL import Image
from tools import build_hero_painted as hp
from tools.tests.test_build_hero_set import _on

P = hp.PARTS.index
B2 = 'art-drops/2026-11-29-second-build'
NAMES = {'front', 'side', 'back', 'walk_contact', 'walk_down', 'walk_pass', 'walk_up',
         'toward_l', 'toward_r', 'away_l', 'away_r', 'pj_front', 'pj_sit'}


def _feet(b):
    """How far below the neck the piece's last row is."""
    return b['parts'].shape[0] - b['ay']


def test_her_bodies_are_the_thirteen_paintings_without_their_heads():
    one, two = hp.bodies(), hp.bodies2()
    assert hp.BUILD2 == B2 and set(two) == NAMES
    for name, b in two.items():
        a = one[name]; parts = b['parts']
        assert b['view'] == a['view'], name
        assert (parts == P('hair')).sum() == 0, name                              # no hair
        assert (parts[:max(0, b['ay'] - 1)] == P('skin')).sum() == 0, name         # no face above the collar
        assert (parts == P('hoodie')).sum() > 250, name                           # the top is all there
        assert abs(_feet(b) - _feet(a)) <= 1, (name, _feet(b), _feet(a))          # the same neck over the same feet
        assert not np.array_equal(parts, a['parts']) or parts.shape != a['parts'].shape, name   # and it is her body, not his
    # she is narrower at the shoulders than he is, facing us
    w = lambda b: (b['parts'][b['ay'] + 4:b['ay'] + 10] > 0).sum(axis=1).max()
    assert w(two['front']) < w(one['front'])


def test_her_head_is_her_face_under_every_hair_style():
    one, two = hp.heads(), hp.heads2()
    assert set(two) == set(one) == {'standard', 'long', 'fro', 'mohawk'}
    for style in two:
        assert two[style]['back'] is one[style]['back'], style                 # no face from behind: his back heads
        for view in ('front', 'side'):
            his = _on((90, 70), hp.ANCHOR, [one[style][view]]); hers = _on((90, 70), hp.ANCHOR, [two[style][view]])
            hair_his, hair_hers = his[0] == P('hair'), hers[0] == P('hair')
            lost = hair_his & ~hair_hers
            if style != 'standard':                                             # standard is her own painting: its hairline, checked below
                assert not (hair_hers & ~hair_his).any(), (style, view)        # no hair that is not that style's
                assert lost.sum() <= (80 if (style, view) == ('long', 'front') else 6), (style, view, int(lost.sum()))
            face = ((hers[0] != his[0]) | (np.abs(hers[1] - his[1]) > 0.05)) & (hers[0] > 0) & ~(hair_his | hair_hers)
            assert face.sum() >= 40, (style, view, int(face.sum()))             # her face is not his: mostly its shading, at this size
    # standard is her painted face itself
    for view in ('front', 'side'):
        want = hp.full(f'{B2}/HD_face2_{view}.png')
        head = two['standard'][view]
        got = _on(want[0].shape, hp.ANCHOR, [head])
        inside = got[0] > 0
        assert np.array_equal(got[0][inside], want[0][inside]) and np.allclose(got[1][inside], want[1][inside]), view


def test_no_long_hair_hangs_in_the_air_beside_her_shoulders():
    """The long hair was painted over his wider shoulders. Laid on hers, the ends that lay on his shoulders would
    hang beside her in the air (Art Claude: about 60 specks). Those are dropped from her long head, facing us."""
    one, two = hp.bodies(), hp.bodies2()
    shape = (160, 90); at = (45, 40)
    his_body = _on(shape, at, [one['front']])[0] > 0
    her_body = _on(shape, at, [two['front']])[0] > 0
    hair = _on(shape, at, [hp.heads2()['long']['front']])[0] == P('hair')
    rows = np.arange(shape[0])[:, None]
    floating = hair & ~her_body & his_body & (rows >= at[1] + 2)
    assert floating.sum() == 0, int(floating.sum())
    his_hair = _on(shape, at, [hp.heads()['long']['front']])[0] == P('hair')
    assert (hair & (rows >= at[1] + 10)).sum() >= (his_hair & (rows >= at[1] + 10)).sum() - 4   # and it is as long as his


def test_the_glasses_and_the_sunglasses_sit_on_her_face_as_on_his():
    """They land on her head exactly as much as on his (in profile an arm runs back past the face, on both)."""
    one, two, over = hp.heads(), hp.heads2(), hp.overlays()
    head = lambda H, view: _on((90, 70), hp.ANCHOR, [H['standard'][view]])[0]
    for view in ('front', 'side'):
        for what in ('glasses', 'shades'):
            on = _on((90, 70), hp.ANCHOR, [over[what][view]])[0] > 0
            share = lambda face: np.isin(face[on], (P('skin'), P('outline'), P('grey'), P('hair'))).mean()
            assert share(head(two, view)) >= share(head(one, view)) - 0.02, (what, view)


def test_the_mark_sits_on_her_hoodie():
    """The Honeycomb mark's 9x9 square, at MARK from the anchor, lies on the hoodie on every body it goes on."""
    for bodies in (hp.bodies(), hp.bodies2()):
        for name in hp.MARKED:
            b = bodies[name]; x0, y0 = b['ax'] + hp.MARK[0], b['ay'] + hp.MARK[1]
            sq = b['parts'][y0:y0 + 9, x0:x0 + 9]
            assert sq.shape == (9, 9) and (sq == P('hoodie')).mean() >= 0.9, name


def test_the_manifest_has_the_second_build_beside_the_first():
    m = json.load(open(os.path.join(hp.ROOT, 'assets', 'hero', 'hero.json')))
    b = m['builds']['2']
    assert set(b) == {'bodies', 'heads', 'beard', 'eyes'} and b['beard'] is False
    assert set(b['bodies']) == set(m['bodies']) and all(b['bodies'][n]['view'] == m['bodies'][n]['view'] for n in m['bodies'])
    assert set(b['heads']) == set(m['heads'])
    for s in b['heads']:
        assert b['heads'][s]['back'] == m['heads'][s]['back'], s                  # the same piece on the sheet
        for v in ('front', 'side'): assert b['heads'][s][v] != m['heads'][s][v], (s, v)
    assert set(b['eyes']) == {'front', 'side'}
    assert 'builds' not in {k for k in m if k != 'builds'} and set(m['heads']) == {'standard', 'long', 'fro', 'mohawk'}


def test_fixtures_for_her_are_python_compositions():
    """tests/fixtures/hero-painted-build2/: finished figures of the second build for the game's tests, composed
    from the built files as the game will. Each names its build."""
    d = os.path.join(hp.ROOT, 'tests', 'fixtures', 'hero-painted-build2')
    m = json.load(open(os.path.join(hp.ROOT, 'assets', 'hero', 'hero.json')))
    codes = np.asarray(Image.open(os.path.join(hp.ROOT, 'assets', 'hero', m['image'])))
    cases = sorted(f[:-5] for f in os.listdir(d) if f.endswith('.json'))
    assert len(cases) >= 6
    seen = set()
    for c in cases:
        s = json.load(open(os.path.join(d, c + '.json')))
        assert s['build'] == 2 and s['beard'] is False, c
        img, ax, ay = hp.compose(m, codes, s['body'], s['style'], False, s['glasses'], s['look'], s['outfit'], s['shades'], build=2)
        want = np.frombuffer(open(os.path.join(d, c + '.rgba'), 'rb').read(), np.uint8).reshape(s['h'], s['w'], 4)
        assert np.array_equal(np.asarray(img), want) and (s['ax'], s['ay']) == (ax, ay), c
        seen |= {s['body'], s['style']}
    assert {'front', 'side', 'back', 'walk_contact', 'toward_l', 'pj_sit', 'long', 'fro', 'mohawk', 'standard'} <= seen
    # a beard asked for on her is not drawn
    look = {'hoodie': 'ink', 'jeans': 'indigo', 'skin': 0, 'hair': 'brown'}
    a, _, _ = hp.compose(m, codes, 'front', 'standard', True, False, look, 'hoodie', False, build=2)
    b, _, _ = hp.compose(m, codes, 'front', 'standard', False, False, look, 'hoodie', False, build=2)
    assert np.array_equal(np.asarray(a), np.asarray(b))
