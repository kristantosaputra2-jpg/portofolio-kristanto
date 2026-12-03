// Tes logika modul Template Design (gratis/premium, link ZIP, label Baru, harga)
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

const code = await readFile('public/js/templates.js', 'utf8');
const ctx = {window: {}, document: {readyState: 'complete', querySelectorAll: () => [], getElementById: () => null, body: {}}, MutationObserver: class { observe() {} }};
ctx.window.requestAnimationFrame = f => f();
ctx.window.matchMedia = () => ({matches: false});
ctx.navigator = {};
vm.createContext(ctx);
vm.runInContext(code.replace('(window, document)', '(window, document)'), ctx);
const T = ctx.window.FolioTemplates;

test('link repo GitHub jadi link ZIP cabang main', () => {
  assert.equal(T.zipUrl('https://github.com/kristantosaputra2-jpg/folio'), 'https://github.com/kristantosaputra2-jpg/folio/archive/refs/heads/main.zip');
  assert.equal(T.zipUrl('https://github.com/a/b.git'), 'https://github.com/a/b/archive/refs/heads/main.zip');
  assert.equal(T.zipUrl('https://github.com/a/b/tree/main/src'), 'https://github.com/a/b/archive/refs/heads/main.zip');
  assert.equal(T.zipUrl('https://gitlab.com/a/b'), '');
  assert.equal(T.zipUrl(''), '');
});

test('jenis template ditentukan dari link yang diisi', () => {
  assert.equal(T.tier({repo: 'https://github.com/a/b'}), 'free');
  assert.equal(T.tier({lynk: 'https://lynk.id/x/y', price: '49000'}), 'premium');
  assert.equal(T.tier({repo: 'https://github.com/a/b', lynk: 'https://lynk.id/x/y'}), 'premium', 'Lynk.id menang kalau dua-duanya terisi');
  assert.equal(T.tier({}), 'preview');
  assert.equal(T.tier({lynk: 'http://lynk.id/x'}), 'preview', 'link tanpa https ditolak');
});

test('label Baru tampil 14 hari sejak tanggal ditambahkan', () => {
  const now = new Date('2026-12-02T12:00:00');
  assert.equal(T.isNew('2026-12-02', now), true);
  assert.equal(T.isNew('2026-11-19', now), true);
  assert.equal(T.isNew('2026-11-18', now), false);
  assert.equal(T.isNew('2027-01-01', now), false, 'tanggal masa depan tidak dianggap baru');
  assert.equal(T.isNew('', now), false);
});

test('format harga', () => {
  assert.equal(T.formatPrice('49000', 'id'), 'Rp49.000');
  assert.equal(T.formatPrice('Rp 150.000', 'id'), 'Rp150.000');
  assert.equal(T.formatPrice('49000', 'en'), 'Rp49,000');
  assert.equal(T.formatPrice('Gratis ongkir', 'id'), 'Gratis ongkir');
  assert.equal(T.formatPrice('', 'id'), '');
});

test('video loop: hanya file video lokal yang dipakai', () => {
  ctx.window.FOLIO_LANG = 'id';
  ctx.window.SITE = {templates: {}};
  const base = {title: 'A', preview: 'https://a.example/', repo: 'https://github.com/a/b', thumbnail: '/assets/uploads/a.jpg'};
  ctx.window.TEMPLATES = [{...base, video: '/assets/uploads/demo.mp4'}];
  let html = ctx.window.tTemplates();
  assert.match(html, /<video class="tp-vid"[^>]*data-src="\/assets\/uploads\/demo\.mp4"/);
  assert.match(html, /poster="\/assets\/uploads\/a\.jpg"/);
  ctx.window.TEMPLATES = [{...base, video: 'https://evil.example/x.mp4'}];
  html = ctx.window.tTemplates();
  assert.doesNotMatch(html, /<video/, 'video dari situs lain ditolak');
  assert.match(html, /<img src="\/assets\/uploads\/a\.jpg"/);
});
