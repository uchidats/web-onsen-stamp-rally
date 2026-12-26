'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const { master, visible } = require('./helpers/public-data.cjs');
const window = {}, context = vm.createContext({ window, URL, Date, Intl });
for (const f of ['access.js', 'seasons.js', 'tickets.js', 'trip.js']) vm.runInContext(fs.readFileSync(path.resolve(f), 'utf8'), context);
const { ONSEN_SEASONS: seasons, ONSEN_TICKETS: T, OnsenTrip: trip, OnsenAccess: access } = window;
const plain = v => JSON.parse(JSON.stringify(v)), iso = /^\d{4}-\d{2}-\d{2}$/, real = d => iso.test(d) && new Date(d + 'T00:00:00Z').toISOString().slice(0, 10) === d;
const byId = id => master.find(x => x.id === id), ticket = id => T.tickets.find(t => t.id === id);
const plan = (id, run, today) => { const p = trip.ticketPlan(ticket(id), run, today); return p && [p.start, p.end, p.days.length, p.buyBy, p.buyFrom]; };

test('season data: known facilities, valid dates, and a source for every entry', () => {
  assert.ok(real(window.ONSEN_SEASONS_CHECKED_AT));
  for (const [id, s] of Object.entries(seasons)) {
    assert.ok(master.some(x => x.id === id), id); // 一時非公開の施設のデータは、戻すときのために残す
    assert.equal([s.year, s.open, s.suspended].filter(Boolean).length, 1, id + ': year・open・suspended のどれか1つ');
    if (s.suspended) assert.ok(s.text && s.url, id);
    if (s.open) { for (const r of Array.isArray(s.open[0]) ? s.open : [s.open]) assert.ok(r.length === 2 && r.every(d => real('2027-' + d)) && r[0] < r[1], id); assert.ok(s.text, id); }
    for (const r of [...(s.closed || []), ...(s.noDayBath || []), ...(s.noStay || [])]) assert.ok(r.every(real) && r[0] <= r[1], id);
    assert.match(s.url || byId(id).officialUrl || '', /^https?:\/\//, id);
    assert.equal(!!s.by && !s.url, false, id);
    assert.equal(!!s.winterUrl, !!s.winterBy, id); // 2つそろえて書く
    if (s.winterUrl) assert.ok(s.winter && /^https?:\/\//.test(s.winterUrl), id);
    assert.deepEqual(Object.keys(s).filter(k => !['year', 'open', 'approx', 'closed', 'noDayBath', 'noStay', 'suspended', 'text', 'winter', 'url', 'by', 'winterUrl', 'winterBy'].includes(k)), [], id);
  }
});
test('ticket data: valid dates, sources, and every rail station classified', () => {
  assert.ok(real(T.checkedAt) && T.holidays.every(real) && T.holidays.every(d => d <= T.holidaysThrough));
  assert.deepEqual(plain(T.holidays), plain(T.holidays).sort());
  const reach = x => [access.station(x), (access.hub(x) || {}).station].filter(Boolean), byRail = visible.filter(x => x.prefecture !== '北海道' && reach(x).length), stations = new Set(byRail.flatMap(reach));
  for (const t of T.tickets) {
    assert.ok((t.worth || []).every(p => visible.some(x => x.prefecture === p)), t.id);
    assert.ok([...t.use, ...t.sale, ...(t.blackout || []).flat()].every(real) && t.use[0] <= t.use[1] && t.sale[0] <= t.sale[1] && t.sale[1] <= t.use[1], t.id);
    assert.ok(t.name && t.price && t.note && t.by && /^https:\/\//.test(t.url) && t.days > 0, t.id);
    for (const s of [...Object.keys(t.stations), ...Object.keys(t.far || {})]) assert.ok(stations.has(s), t.id + ': 施設の無い駅 ' + s);
  }
  // 施設を追加したとき、きっぷの対象駅への書き忘れに気づけるようにする
  const covered = new Set(T.tickets.flatMap(t => [...Object.keys(t.stations), ...Object.keys(t.far || {})]));
  assert.deepEqual(byRail.filter(x => !reach(x).some(s => covered.has(s))).map(x => x.id), []);
});
test('off-day runs: weekends, holidays, long weekends, Japan time', () => {
  assert.equal(trip.todayJst(new Date('2026-12-26T14:59:00Z')), '2026-12-26');
  assert.equal(trip.todayJst(new Date('2026-12-26T15:00:00Z')), '2026-12-27');
  const runs = plain(trip.offRuns('2026-12-26'));
  assert.deepEqual(runs.slice(0, 5), [['2026-12-26', '2026-12-27'], ['2027-01-01', '2027-01-02', '2027-01-03'], ['2027-01-09', '2027-01-10', '2027-01-11'], ['2027-01-16', '2027-01-17'], ['2027-01-23', '2027-01-24']]);
  assert.equal(runs.length, 8);
  assert.deepEqual(plain(trip.offRuns('2026-12-27'))[0], ['2026-12-27']);
  assert.deepEqual(plain(trip.offRuns('2027-03-15'))[0], ['2027-03-20', '2027-03-21', '2027-03-22']);
  assert.deepEqual(plain(trip.offRuns('2028-01-01')), []); // 祝日が未登録の年は出さない
});
test('ticket plan: use period, purchase deadline, blackout and sale dates', () => {
  const jan9 = ['2027-01-09', '2027-01-10', '2027-01-11'], jan23 = ['2027-01-23', '2027-01-24'], jan30 = ['2027-01-30', '2027-01-31'];
  assert.deepEqual(plan('seishun18-winter-2026', jan9, '2026-12-26'), ['2027-01-09', '2027-01-11', 3, '2027-01-09', '']);
  assert.equal(plan('seishun18-winter-2026', ['2027-01-16', '2027-01-17'], '2026-12-26'), null);
  assert.deepEqual(plan('otona-east-2027-01', jan23, '2026-12-26'), ['2027-01-23', '2027-01-27', 2, '2027-01-22', '']);
  // 1/30で利用期間が終わるため、使い始めは1/26が最後。発売も前日の1/25まで
  assert.deepEqual(plan('otona-east-2027-01', jan30, '2026-12-26'), ['2027-01-26', '2027-01-30', 1, '2027-01-25', '']);
  assert.equal(plan('otona-east-2027-01', jan30, '2027-01-26'), null);
  // 当日には買えないので、始まった休みは残りの日で考える
  assert.equal(plan('otona-east-2027-01', ['2027-01-24'], '2027-01-24'), null);
  assert.deepEqual(plan('otona-east-2027-01', jan23, '2026-12-10'), ['2027-01-23', '2027-01-27', 2, '2027-01-22', '2026-12-18']);
  assert.equal(plan('otona-hokuriku-2026', ['2027-01-01', '2027-01-02', '2027-01-03'], '2026-12-26'), null);
  assert.deepEqual(plan('otona-hokuriku-2026', jan9, '2026-12-26'), ['2027-01-09', '2027-01-12', 3, '2027-01-08', '']);
  assert.deepEqual(plan('otona-hokuriku-2026', ['2027-04-03', '2027-04-04'], '2026-12-26'), ['2027-03-31', '2027-04-03', 1, '2027-03-30', '']);
});
test('coverage: far stations need three days, private railways are noted, uncovered is null', () => {
  const j = ticket('seishun18-winter-2026'), e = ticket('otona-east-2027-01');
  assert.equal(trip.coverage(j, '福島駅', 2), '');
  assert.equal(trip.coverage(j, '山形駅', 2), null);
  assert.equal(trip.coverage(j, '山形駅', 3), '');
  assert.equal(trip.coverage(j, '盛岡駅', 3), null);
  assert.equal(trip.coverage(e, '盛岡駅', 1), '');
  assert.match(trip.coverage(e, '須坂駅', 2), /別料金/);
  assert.equal(trip.coverage(e, '新高岡駅', 2), null);
  assert.equal(trip.coverage(e, '', 2), null);
});
test('coverage: a facility counts when either its nearest station or its bus/shuttle station is covered', () => {
  const run = ['2027-01-23', '2027-01-24'], plans = trip.ticketPlans(run, '2026-12-27'), list = trip.recommend({ data: visible, isVisited: () => false, run, plans, ticketId: 'otona-east-2027-01' }).items;
  const item = id => list.find(i => i.x.id === id);
  // 最寄りの上桧木内駅は別料金だが、バスの起点の田沢湖駅まで行ける
  assert.deepEqual([item('onsen-013').station, item('onsen-013').hub.station, item('onsen-013').covered[0].extra], ['上桧木内駅', '田沢湖駅', '']);
  assert.deepEqual([item('onsen-060').station, item('onsen-060').hub, item('onsen-060').covered[0].extra], ['まつだい駅', null, '']);
  assert.match(item('onsen-058').covered[0].extra, /上田電鉄/);
});
test('season status: closed, seasonal, approximate edges, partial closures, unknown', () => {
  const st = (id, ...days) => plain(trip.seasonStatus(id, days));
  assert.equal(st('onsen-003', '2027-01-09', '2027-01-10').state, 'closed'); // 蔦
  assert.equal(st('onsen-014', '2027-04-15').state, 'closed'); // 玉川
  assert.deepEqual(st('onsen-014', '2027-04-17').state, 'season');
  assert.equal(st('onsen-014', '2027-04-17').edge, false); // 日付が確定している施設は、境目でも要確認にしない
  assert.equal(st('onsen-086', '2027-04-17').edge, true);
  assert.equal(st('onsen-086', '2027-07-17').edge, false);
  assert.equal(st('onsen-032', '2027-05-01', '2027-11-06').partial, true);
  assert.equal(st('onsen-093', '2027-01-09').noDayBath, true);
  assert.equal(st('onsen-093', '2027-04-10').noDayBath, false);
  assert.deepEqual([st('onsen-085', '2027-01-09').state, st('onsen-085', '2027-02-11').noStay], ['closed', true]);
  // 春と夏〜秋に分かれる蓮華温泉ロッジ
  assert.deepEqual(['2027-03-20', '2027-05-29', '2027-08-07', '2027-12-04'].map(d => st('onsen-078', d).state), ['season', 'closed', 'season', 'closed']);
  assert.equal(st('onsen-078', '2027-08-07').edge, false);
  assert.equal(st('onsen-104', '2027-07-17').state, 'closed'); // 休業中の早乙女温泉
  assert.equal(st('onsen-045', '2027-01-09', '2027-01-10', '2027-01-11').partial, true);
  assert.equal(st('onsen-080', '2027-01-09').state, 'unknown');
  assert.equal(seasons['onsen-080'], undefined);
});
test('recommendations: unvisited and open only, tickets first, short seasons first, Hokkaido counted separately', () => {
  const run = ['2027-01-23', '2027-01-24'], plans = trip.ticketPlans(run, '2026-12-26');
  const all = trip.recommend({ data: visible, isVisited: () => false, run, plans, ticketId: '' });
  const nonHokkaido = visible.filter(x => x.prefecture !== '北海道');
  assert.equal(all.items.length + all.closed.length, nonHokkaido.length);
  assert.equal(all.hokkaido, visible.length - nonHokkaido.length);
  for (const id of ['003', '009', '010', '012', '014', '020', '022', '031', '032', '038', '066', '078', '084', '086', '089', '090', '091', '104']) assert.ok(all.closed.some(c => c.x.id === 'onsen-' + id), id);
  assert.equal(all.closed.length, 18);
  // 元を取りやすい県 → きっぷの対象 → 対象外の順で、それぞれ未確認の施設は後ろ
  const worth = i => i.covered.some(c => !c.plan.ticket.worth || c.plan.ticket.worth.includes(i.x.prefecture));
  const groups = plain(all.items.map(i => (!i.covered.length ? 20 : worth(i) ? 0 : 10) + (i.status.state === 'unknown' ? 1 : 0)));
  assert.ok(new Set(groups).size >= 4);
  assert.deepEqual(plain(all.items.slice(0, 2).map(i => i.x.id)), ['onsen-005', 'onsen-011']); // 駅に近く上りの無い、姉戸川温泉とほっとゆだ
  const at = id => all.items.findIndex(i => i.x.id === id);
  assert.ok(at('onsen-002') < at('onsen-076')); // 酸ヶ湯は、近くて元を取りにくい伊東の東海館より先
  assert.deepEqual(groups, [...groups].sort((a, b) => a - b));
  const hokuriku = trip.recommend({ data: visible, isVisited: x => x.id === 'onsen-065', run, plans, ticketId: 'otona-hokuriku-2026' });
  assert.deepEqual([hokuriku.items.map(i => i.x.id), hokuriku.closed.map(i => i.x.id)].map(plain), [['onsen-067'], ['onsen-066']]);
  const summer = trip.recommend({ data: visible, isVisited: () => false, run: ['2027-07-17', '2027-07-18', '2027-07-19'], plans: [], ticketId: '' });
  assert.equal(summer.items[0].x.id, 'onsen-022'); // 入浴できる期間が最も短い川原毛大湯滝
  assert.deepEqual(plain(summer.closed.map(c => c.x.id)), ['onsen-104']); // 夏も休みなのは、休業中の早乙女温泉だけ
  const lengths = plain(summer.items.filter(i => i.status.state === 'season').map(i => i.status.length));
  assert.deepEqual(lengths, [...lengths].sort((a, b) => a - b));
});
test('stay-only inns are suggested only when the day after a possible night is also off', () => {
  const at = (run, ticketId = '', today = run[0]) => { const plans = trip.ticketPlans(run, today), r = trip.recommend({ data: visible, isVisited: () => false, run, plans, ticketId }), ids = l => plain(l.map(i => i.x.id)); return { items: ids(r.items), closed: ids(r.closed), needStay: ids(r.needStay) }; };
  const stayOnly = visible.filter(x => /^(基本)?(宿泊のみ|日帰り入浴不可)/.test(x.bathing || '')).map(x => x.id);
  assert.ok(stayOnly.includes('onsen-024') && stayOnly.includes('onsen-037') && stayOnly.includes('onsen-113'));
  // 日曜だけ・平日に挟まれた祝日: 宿泊者のみの湯は、休業でなければ needStay に入る
  for (const day of ['2026-12-27', '2027-02-11', '2027-04-29']) {
    const r = at([day]);
    assert.deepEqual(r.items.filter(id => stayOnly.includes(id)), [], day);
    assert.deepEqual(stayOnly.filter(id => !r.needStay.includes(id) && !r.closed.includes(id)), [], day);
  }
  // 冬だけ日帰りを休む宿(吾妻屋・青荷温泉)も同じ。青荷温泉の日帰り休止は1月から
  assert.ok(at(['2026-12-27']).needStay.includes('onsen-033') && at(['2026-12-27']).items.includes('onsen-093'));
  assert.ok(at(['2027-02-11']).needStay.includes('onsen-093') && at(['2027-04-29']).items.includes('onsen-033'));
  // 2日以上の休みなら、泊まれるので外さない
  const weekend = at(['2027-01-23', '2027-01-24']);
  assert.deepEqual(weekend.needStay, []); assert.ok(weekend.items.includes('onsen-024') && weekend.items.includes('onsen-093'));
  // きっぷが使えるのは土曜だけでも、翌日の日曜が休みなら泊まれる
  assert.deepEqual(at(['2027-01-30', '2027-01-31'], 'otona-east-2027-01', '2026-12-27').needStay, []);
  // 泊まれる日が最終日だけなら泊まれない。宿泊も休止中なら、連休でも入れない
  const inn = { id: 'onsen-024', bathing: '宿泊のみ' };
  assert.deepEqual([trip.canBathe(inn, ['2027-01-24'], ['2027-01-23', '2027-01-24']), trip.canBathe({ ...inn, id: 'onsen-085' }, ['2027-02-13'], ['2027-02-13', '2027-02-14'])], [false, false]);
});
test('the module never sends visit records anywhere', () => {
  const code = fs.readFileSync(path.resolve('trip.js'), 'utf8');
  assert.doesNotMatch(code, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|gtag|dataLayer/);
});
