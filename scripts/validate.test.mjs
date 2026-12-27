import assert from 'node:assert/strict';
import { test } from 'node:test';
import { load, validate } from './validate.mjs';

const root = new URL('..', import.meta.url).pathname;
const check = (change) => {
  const content = load(decodeURI(root));
  change(content);
  return validate(content, decodeURI(root)).join('\n');
};

test('el contingut actual és vàlid', () => assert.equal(check(() => {}), ''));
test('un camp desconegut s’atura', () => {
  assert.match(check((c) => (c.projectes[0].client = 'X')), /client: camp no autoritzat/);
  assert.match(check((c) => (c.projectes[0].photo.gps = [1, 2])), /gps: camp no autoritzat/);
});
test('el lloc d’una fotografia és opcional', () => {
  assert.equal(check((c) => (c.projectes[0].photo.place = 'Ripoll')), '');
  assert.equal(check((c) => delete c.projectes[0].photo.place), '');
  assert.match(check((c) => (c.projectes[0].photo.place = '42.19612, 2.20311')), /sembla que porta/);
});
test('les dades personals s’aturen', () => {
  for (const bad of ['12345678Z', 'ES0031408123456789AB0F', 'nom@gmail.com', '612 345 678', '612345678', '42.19612, 2.20311'])
    assert.match(check((c) => (c.projectes[0].detail = 'Text ' + bad + ' final')), /sembla que porta/, bad);
});
test('les xifres tècniques no es confonen amb telèfons', () => {
  for (const ok of ['612,5 kWh', '9.600 kWh/any', '22 mòduls de 450 W', 'RD 244/2019', '177 kWp i 120 kW', 'SUN2000-10KTL-M1'])
    assert.equal(check((c) => (c.projectes[0].detail = 'Text ' + ok + ' final')), '', ok);
});
test('les referències trencades s’aturen', () => {
  assert.match(check((c) => (c.serveis[0].projects = ['no-hi-es'])), /no hi ha el tipus de projecte/);
  assert.match(check((c) => (c.projectes[1].slug = c.projectes[0].slug)), /adreça repetida/);
  assert.match(check((c) => (c.projectes[0].photo.files = [[640, '/media/no-hi-es.webp']])), /Falta el fitxer/);
});
