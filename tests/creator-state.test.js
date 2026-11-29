import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultHero, pick, randomHero, sanitizeHero, cleanName, displayName, FACE_ROWS, KIT_ROWS, LABELS } from '../js/creator-state.js';
import { OPTIONS, DEFAULT_HERO } from '../js/engine/hero-parts.js';

test('the default is the figure Rick approved, build 1, with an empty name and no body', () => {
  assert.deepEqual(defaultHero(), { ...DEFAULT_HERO, name: '' });
  assert.deepEqual(DEFAULT_HERO, { build: 1, skin: 0, hair: 'black', style: 'standard', beard: 'short', hoodie: 'ink', jeans: 'indigo', glasses: 'none' });
  assert.ok(!('body' in DEFAULT_HERO));
});
test('pick validates key and value', () => {
  const h = defaultHero();
  assert.equal(pick(h, 'hoodie', 'plaid'), h); assert.equal(pick(h, 'cape', 'red'), h); assert.equal(pick(h, 'body', 'fem'), h);
  assert.equal(pick(h, 'hoodie', 'lime').hoodie, 'lime');
});
test('pick coerces numeric options from DOM strings', () => {
  assert.equal(pick(defaultHero(), 'skin', '3').skin, 3);
  const h = defaultHero(); assert.equal(pick(h, 'skin', '4'), h);
});
test('the options (brief 15 E, brief 19): two builds, four hair styles, a beard or none, glasses or none; colours untouched', () => {
  assert.deepEqual(Object.keys(OPTIONS).sort(), ['build', 'beard', 'glasses', 'hair', 'hoodie', 'jeans', 'skin', 'style'].sort());
  assert.deepEqual(OPTIONS.style, ['standard', 'long', 'fro', 'mohawk']);
  assert.deepEqual(OPTIONS.beard, ['none', 'short']);
  assert.deepEqual(OPTIONS.glasses, ['none', 'glasses']); assert.deepEqual(OPTIONS.skin, [0, 1, 2, 3]);
  assert.deepEqual(OPTIONS.hair, ['black', 'brown', 'blonde', 'ginger', 'violet']);
  assert.deepEqual(OPTIONS.hoodie, ['honey', 'ink', 'teal', 'indigo', 'lime']); assert.deepEqual(OPTIONS.jeans, ['indigo', 'black', 'light', 'grey', 'khaki']);
  assert.ok(!('body' in LABELS));
});
test('random rolls only what exists, 200 rolls', () => {
  for (let i = 0; i < 200; i++) {
    const h = randomHero();
    assert.deepEqual(Object.keys(h).sort(), [...Object.keys(OPTIONS), 'name'].sort());
    for (const [k, vs] of Object.entries(OPTIONS)) assert.ok(vs.includes(h[k]), k);
  }
});
test('sanitize repairs garbage', () => {
  assert.deepEqual(sanitizeHero(null), defaultHero());
  assert.deepEqual(sanitizeHero('{not json'), defaultHero());
  const h = sanitizeHero({ body: 'robot', hoodie: 'lime', length: 'long', beardCol: 'ginger', style: 'locs', name: 42 });
  assert.equal(h.hoodie, 'lime'); assert.equal(h.style, defaultHero().style); assert.equal(h.name, '');
  assert.ok(!('length' in h) && !('beardCol' in h) && !('body' in h), 'old keys dropped');
});
test('a hero saved before the painted hero loads: shoulder → long, a long beard → short, body ignored', () => {
  const h = sanitizeHero({ body: 'fem', skin: 1, hair: 'brown', style: 'shoulder', beard: 'long', hoodie: 'honey', jeans: 'black', glasses: 'glasses', hold: 'coffee', name: 'Ada' });
  assert.deepEqual(h, { build: 1, skin: 1, hair: 'brown', style: 'long', beard: 'short', hoodie: 'honey', jeans: 'black', glasses: 'glasses', name: 'Ada' });
  assert.equal(sanitizeHero({ style: 'long', beard: 'short' }).style, 'long');
  assert.equal(sanitizeHero({ body: 'nb', style: 'mohawk' }).style, 'mohawk');
});
test('cleanName strips controls, trims, clamps to 16 code points', () => {
  assert.equal(cleanName('  Ada\u0007 Lovelace  '), 'Ada Lovelace');
  assert.equal([...cleanName('🐝'.repeat(40))].length, 16);
  assert.equal(cleanName(undefined), ''); assert.equal(cleanName({}), '');
});
test('displayName falls back', () => {
  assert.equal(displayName(defaultHero()), 'the Engineer');
  assert.equal(displayName({ ...defaultHero(), name: 'Ada' }), 'Ada');
});
test('rows cover every option exactly once, Build first on Face, and there is no Body row', () => {
  assert.deepEqual([...FACE_ROWS, ...KIT_ROWS].sort(), Object.keys(OPTIONS).sort());
  assert.deepEqual(FACE_ROWS, ['build', 'skin', 'hair', 'style', 'beard']);
});

// ---- the build (Warp brief 19) ----
test('build (brief 19): 1 or 2, first on the Face page, labelled Build; the default is 1', () => {
  assert.deepEqual(OPTIONS.build, [1, 2]);
  assert.equal(DEFAULT_HERO.build, 1); assert.equal(defaultHero().build, 1);
  assert.equal(FACE_ROWS[0], 'build'); assert.equal(LABELS.build, 'Build');
  assert.ok(!KIT_ROWS.includes('build'));
});
test('a saved hero without a build is build 1; an unknown build is 1; a string "2" from the DOM is 2', () => {
  assert.equal(sanitizeHero({ skin: 1, hair: 'brown', style: 'long', beard: 'none', hoodie: 'honey', jeans: 'black', glasses: 'none', name: 'Ada' }).build, 1);
  assert.equal(sanitizeHero({ build: 3 }).build, 1); assert.equal(sanitizeHero({ build: 'fem' }).build, 1); assert.equal(sanitizeHero({ build: null }).build, 1);
  assert.equal(sanitizeHero({ build: 2 }).build, 2); assert.equal(sanitizeHero({ build: '2' }).build, 2);
  assert.equal(pick(defaultHero(), 'build', '2').build, 2);
  const h = defaultHero(); assert.equal(pick(h, 'build', '3'), h); assert.equal(pick(h, 'build', '0'), h); assert.equal(pick(h, 'build', 'fem'), h);
});
test('an old body value (one of the three drawn builds) is still ignored, and never becomes a build', () => {
  for (const body of ['fem', 'nb', 'masc', 2, '2']) {
    const h = sanitizeHero({ body, style: 'mohawk' });
    assert.equal(h.build, 1, `body ${body}`); assert.ok(!('body' in h));
  }
  assert.equal(sanitizeHero({ body: 'fem', build: 2 }).build, 2, 'a build beside an old body is kept');
});
test('randomHero rolls the build with the rest: both come up over 200 rolls', () => {
  const seen = new Set();
  for (let i = 0; i < 200; i++) seen.add(randomHero().build);
  assert.deepEqual([...seen].sort(), [1, 2]);
});
