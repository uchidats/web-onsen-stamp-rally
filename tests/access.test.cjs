'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const { master, visible } = require('./helpers/public-data.cjs');
const ctx = { window: {}, URL };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'access.js'), 'utf8'), ctx);
const data = ctx.window.ONSEN_ACCESS, api = ctx.window.OnsenAccess, byId = id => master.find(x => x.id === id);
const plain = v => JSON.parse(JSON.stringify(v));

test('access estimates: valid rows that only fill gaps in data.js, except the listed corrections', () => {
  const replaced = [];
  for (const [id, e] of Object.entries(data)) {
    const x = byId(id);
    assert.ok(x, id);
    assert.ok(Number.isFinite(e.km) && e.km > 0 && e.km < 60, id);
    assert.ok(Number.isInteger(e.climbM) && e.climbM >= 0 && e.climbM < 2000, id);
    assert.ok(['brouter', 'osrm-gsi'].includes(e.by), id);
    if (e.replaces) { assert.notEqual(x.elevationM, null, id); replaced.push(id); }
    else assert.ok(x.distanceKm === null && x.elevationM === null, id + ' must not shadow a stored value');
    // 起点の駅は data.js に駅が無い施設だけに書く
    assert.equal(!!e.station, !x.station, id);
    if (e.station) assert.match(e.station, /駅$/);
  }
  assert.deepEqual(replaced.sort(), ['onsen-009', 'onsen-013', 'onsen-014', 'onsen-021']);
});

test('access estimates: missing values stay missing and never pass a climb limit', () => {
  const none = visible.filter(x => !api.route(x)).map(x => x.id).sort();
  assert.deepEqual(none, ['onsen-066', 'onsen-089', 'onsen-090', 'onsen-091', 'onsen-103']);
  for (const id of none) {
    assert.equal(api.routeText(byId(id)), '');
    assert.equal(api.withinClimb(byId(id), ''), true);
    assert.equal(api.withinClimb(byId(id), '400'), false);
    assert.equal(api.withinClimb(byId(id), '600'), false);
  }
});

test('access estimates: text and limits use the same rounded value', () => {
  assert.equal(api.routeText(byId('onsen-056')), '約15km・獲得標高 約250m'); // data.js の値
  assert.equal(api.routeText(byId('onsen-086')), '約19km・獲得標高 約680m'); // 計算した目安
  assert.equal(api.routeText(byId('onsen-009')), '約29km・獲得標高 約780m'); // 置き換え
  assert.equal(api.routeText(byId('onsen-084')), '約42km・獲得標高 約1,470m');
  assert.equal(api.routeText(byId('onsen-074')), '約0.8km・上りほぼなし');
  assert.equal(api.routeText(byId('onsen-011')), '駅のすぐ近く');
  assert.equal(data['onsen-016'].climbM, 603);
  assert.equal(api.routeText(byId('onsen-016')), '約18km・獲得標高 約600m');
  assert.equal(api.withinClimb(byId('onsen-016'), '600'), true, 'shown as 約600m, so it belongs to 600m以下');
  assert.equal(api.withinClimb(byId('onsen-073'), '400'), false, '約410m');
  const count = limit => visible.filter(x => api.withinClimb(x, limit)).length;
  assert.deepEqual([count(''), count('400'), count('600')], [visible.length, 57, 71]);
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
