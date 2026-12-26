'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { master, visible } = require('./helpers/public-data.cjs');
const ctx = { window: {}, URL };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'access.js'), 'utf8'), ctx);
const data = ctx.window.ONSEN_ACCESS, api = ctx.window.OnsenAccess, byId = id => master.find(x => x.id === id);
const plain = v => JSON.parse(JSON.stringify(v));

const NONE = ['onsen-066', 'onsen-089', 'onsen-090', 'onsen-091']; // 車道で行けない施設と、座標が未確認の施設

test('access estimates: every reachable facility has a calculated value, and data.js holds none of its own', () => {
  assert.deepEqual(Object.keys(data).sort(), master.map(x => x.id).filter(id => !NONE.includes(id)).sort());
  for (const x of master) assert.ok(x.distanceKm === null && x.elevationM === null, x.id + ': 値は access.js にだけ書く');
  const ok = r => Number.isFinite(r.km) && r.km >= 0 && r.km < 60 && Number.isInteger(r.climbM) && r.climbM >= 0 && r.climbM < 2000;
  for (const [id, e] of Object.entries(data)) {
    assert.deepEqual(Object.keys(e).filter(k => !['km', 'climbM', 'hub', 'to'].includes(k)), [], id);
    assert.ok(ok(e), id);
    assert.match(byId(id).station, /駅$/, id);
    if (e.hub) {
      assert.ok(ok(e.hub), id);
      assert.match(e.hub.station, /駅$/, id);
      assert.notEqual(e.hub.station, byId(id).station, id);
      assert.ok(e.hub.km > e.km, id + ': 起点の駅のほうが近いなら、それが最寄り駅');
    }
  }
});

test('access estimates: the nearest station is the nearest one by road, not the Shinkansen station', () => {
  // 以前は新幹線や特急の駅が「最寄り駅」になっていた施設
  for (const [id, name] of Object.entries({ 'onsen-060': 'まつだい駅', 'onsen-058': '別所温泉駅', 'onsen-057': '新島々駅', 'onsen-061': '小出駅', 'onsen-034': '庭坂駅', 'onsen-067': '泊駅' })) assert.equal(byId(id).station, name, id);
  assert.equal(api.routeText(byId('onsen-060')), '約10km・獲得標高 約280m');
  assert.equal(api.hub(byId('onsen-060')), null);
  assert.deepEqual(plain(api.hub(byId('onsen-034'))), { station: '福島駅', text: '約16km・獲得標高 約640m' });
  // 同じ温泉地・同じ駅なら、値もほぼ同じになる
  for (const [a, b] of [['onsen-050', 'onsen-070'], ['onsen-034', 'onsen-035'], ['onsen-076', 'onsen-077'], ['onsen-082', 'onsen-085'], ['onsen-013', 'onsen-014'], ['onsen-106', 'onsen-107']]) {
    assert.equal(byId(a).station, byId(b).station);
    assert.ok(Math.abs(data[a].climbM - data[b].climbM) <= 50, a + ' ' + b);
  }
});

test('access estimates: missing values stay missing and never pass a climb limit', () => {
  assert.deepEqual(visible.filter(x => !api.route(x)).map(x => x.id).sort(), NONE);
  for (const id of NONE) {
    assert.equal(api.routeText(byId(id)), '');
    assert.equal(api.hub(byId(id)), null);
    assert.equal(api.withinClimb(byId(id), ''), true);
    assert.equal(api.withinClimb(byId(id), '400'), false);
    assert.equal(api.withinClimb(byId(id), '600'), false);
  }
});

test('access estimates: text and limits use the same rounded value', () => {
  assert.equal(api.routeText(byId('onsen-056')), '約4.9km・獲得標高 約250m');
  assert.equal(api.routeText(byId('onsen-084')), '約46km・獲得標高 約1,190m');
  assert.equal(api.routeText(byId('onsen-074')), '約0.8km・上りほぼなし');
  assert.equal(api.routeText(byId('onsen-011')), '駅のすぐ近く');
  assert.equal(api.routeText(byId('onsen-065')), '小牧港まで 約9.7km・獲得標高 約150m'); // 宿へは船だけ
  assert.equal(data['onsen-016'].climbM, 604);
  assert.equal(api.routeText(byId('onsen-016')), '約18km・獲得標高 約600m');
  assert.equal(api.withinClimb(byId('onsen-016'), '600'), true, 'shown as 約600m, so it belongs to 600m以下');
  assert.equal(api.withinClimb(byId('onsen-035'), '600'), false, '約620m');
  const count = limit => visible.filter(x => api.withinClimb(x, limit)).length;
  assert.deepEqual([count(''), count('400'), count('600')], [visible.length, 59, 79]);
});

test('access links: transit directions to the same place as the map link, one-way cars for Tohoku only', () => {
  for (const x of master) {
    const u = new URL(api.transitUrl(x));
    assert.equal(u.origin + u.pathname, 'https://www.google.com/maps/dir/');
    assert.deepEqual([...u.searchParams.keys()], ['api', 'destination', 'travelmode'], 'no origin is sent');
    assert.equal(u.searchParams.get('travelmode'), 'transit');
    const q = new URL(x.mapUrl).searchParams.get('query');
    assert.equal(u.searchParams.get('destination'), q || x.facility + ' ' + x.prefecture);
  }
  const tohoku = ['青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県'];
  for (const x of master) assert.equal(!!api.oneWayUrl(x), tohoku.includes(x.prefecture), x.id);
  const v = new URL(api.oneWayUrl(byId('onsen-002')));
  assert.equal(v.origin + v.pathname, 'https://uchidats.github.io/katamichi-go-viewer/');
  assert.deepEqual(plain([...v.searchParams]), [['departure', '東北'], ['availableOnly', '1']]);
});
