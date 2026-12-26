'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), path = require('node:path'), { pathToFileURL } = require('node:url');
test('E2E: next-trip suggestions follow the date, the ticket and the visit records', async t => {
  const url = pathToFileURL(path.resolve('index.html')).href;
  const browser = await require('./helpers/browser.cjs').startBrowser('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', url);
  t.after(() => browser.close());
  const { send, evaluate } = browser;
  await send('Page.enable'); await send('Network.enable'); await send('Network.setBlockedURLs', { urls: ['https://*'] });
  // 日付によって結果が変わるので、ページ内の「今」を固定して読み込み直す
  let script;
  const loadAt = async iso => {
    if (script) await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: script });
    ({ identifier: script } = await send('Page.addScriptToEvaluateOnNewDocument', { source: `{const D=Date,now=D.parse('${iso}');window.Date=class extends D{constructor(...a){a.length?super(...a):super(now)}static now(){return now}};window.__at='${iso}'}` }));
    await send('Page.navigate', { url });
    for (let i = 0; i < 200; i++) { try { if (await evaluate(`window.__at==='${iso}'&&!!window.OnsenHost`)) return; } catch { /* 読み込み中 */ } await new Promise(r => setTimeout(r, 50)); }
    assert.fail('page did not reload');
  };
  const state = () => evaluate(`(()=>{const q=s=>[...document.querySelectorAll('#nextTripPanel '+s)];return{runs:q('.trip-run span').map(e=>e.textContent),pressed:q('.trip-run[aria-pressed=true] span').map(e=>e.textContent),tickets:q('.trip-ticket h4').map(e=>e.textContent),
    buy:q('.trip-ticket strong').map(e=>e.textContent),count:document.querySelector('.trip-count').textContent,names:q('.trip-list .trip-name').map(e=>e.dataset.tripDetail),closed:q('.trip-closed .trip-name').map(e=>e.dataset.tripDetail),
    more:!document.querySelector('.trip-more').hidden,safe:q('a').every(a=>a.target==='_blank'&&a.rel==='noopener noreferrer'&&a.getAttribute('aria-label').endsWith('（新しいタブで開く）')),overflow:document.documentElement.scrollWidth>innerWidth}})()`);
  const click = sel => evaluate(`document.querySelector('#nextTripPanel ${sel}').click()`), number = s => Number(s.match(/湯 (\d+)施設/)[1]);

  await loadAt('2026-12-26T03:00:00Z');
  let s = await state();
  assert.deepEqual(s.runs.slice(0, 3), ['12/26(土)〜12/27(日)', '1/1(金・祝)〜1/3(日)', '1/9(土)〜1/11(月・祝)']);
  assert.deepEqual([s.pressed, s.tickets, s.buy], [['12/26(土)〜12/27(日)'], ['青春18きっぷ'], ['12/26(土)まで']]);
  await click('[data-run="4"]'); s = await state();
  assert.deepEqual([s.pressed, s.tickets, s.buy], [['1/23(土)〜1/24(日)'], ['大人の休日倶楽部パス（東日本）', '北陸フリーきっぷ'], ['1/22(金)まで', '1/22(金)まで']]);
  assert.equal(s.names.length, 6); assert.equal(s.more, true); assert.equal(s.safe, true);
  assert.equal(s.closed.length, 18); assert.ok(['onsen-003', 'onsen-014'].every(id => s.closed.includes(id) && !s.names.includes(id)));
  assert.match(s.count, /営業期間が未確認 \d+施設/);
  await click('.trip-more'); assert.equal((await state()).names.length, 12);
  // 検索しても、この欄は描き直さない(開いた説明や選んだ休みを保つ)
  assert.equal(await evaluate("(()=>{const u=document.querySelector('.trip-upcoming'),e=document.getElementById('search');u.open=true;e.value='酸ヶ湯';e.dispatchEvent(new Event('input'));e.value='';e.dispatchEvent(new Event('input'));return u.isConnected&&u.open})()"), true);

  // きっぷで絞り込み、もう一度押すと戻る。押したボタンにフォーカスが残る
  const all = number(s.count);
  await click('[data-ticket="otona-hokuriku-2026"]'); s = await state();
  assert.deepEqual([s.names, s.closed, s.more], [['onsen-065', 'onsen-067'], ['onsen-066'], false]);
  assert.equal(await evaluate("document.activeElement.dataset.ticket+document.activeElement.getAttribute('aria-pressed')"), 'otona-hokuriku-2026true');

  // 訪問済みにすると候補から外れ、記録を元に戻すと候補にも戻る
  await click('[data-trip-detail="onsen-067"]');
  assert.equal(await evaluate("getComputedStyle(document.getElementById('modalBg')).display+document.getElementById('detailFacilityHeading').textContent.includes('ホテルおがわ')"), 'flextrue');
  await evaluate("window.__before=structuredClone(OnsenHost.getState());document.getElementById('detailStamp').click()");
  assert.deepEqual((await state()).names, ['onsen-065']);
  await evaluate("OnsenHost.setState(window.__before);document.getElementById('modalClose').click()");
  assert.deepEqual((await state()).names, ['onsen-065', 'onsen-067']);
  await click('[data-ticket="otona-hokuriku-2026"]');
  assert.equal(number((await state()).count), all);

  // 詳細画面: 根拠のページと確認日。未確認の施設には営業期間の行を出さない
  const rows = id => evaluate(`(()=>{while(!document.getElementById('showMore').classList.contains('hide'))document.getElementById('showMore').click();document.querySelector('[data-detail="${id}"]').click();const o=Object.fromEntries([...document.querySelectorAll('#detailList dt')].map(e=>[e.textContent,[e.nextElementSibling.textContent,e.nextElementSibling.querySelector('a')?.href||'']]));document.getElementById('modalClose').click();return o})()`);
  const winter = await rows('onsen-093');
  assert.match(winter['営業期間'][0], /日帰り入浴を休止/); assert.match(winter['冬の行き方'][0], /青荷シャトルバス.*公式サイト・2026年12月26日確認/); assert.equal(winter['冬の行き方'][1], 'https://aoninet.com/access/');
  // 冬の行き方の根拠が別のページなら、行ごとに根拠を出す
  const bus = await rows('onsen-096');
  assert.match(bus['営業期間'][0], /公式サイト・2026年12月26日確認/); assert.match(bus['冬の行き方'][0], /辰野館前.*アルピコ交通・2026年12月26日確認/);
  assert.deepEqual([bus['営業期間'][1], bus['冬の行き方'][1]], ['https://www.sib-tatu.com/', 'https://www.alpico.co.jp/traffic/local/suwa/shibunoyu/']);
  const closed = await rows('onsen-003');
  assert.match(closed['営業期間'][0], /2027年4月8日は冬季休館/); assert.equal('冬の行き方' in closed, false);
  assert.equal('営業期間' in await rows('onsen-080'), false);

  for (const width of [1280, 768, 390, 320]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 400 });
    assert.equal((await state()).overflow, false, String(width));
  }
  await send('Emulation.clearDeviceMetricsOverride');

  // 日曜だけの休みでは、宿泊者のみの宿を候補に出さず、外した理由を示す。連休を選ぶと候補に戻る
  await loadAt('2026-12-27T03:00:00Z');
  const showAll = () => evaluate("(()=>{const b=document.querySelector('.trip-more');while(!b.hidden)b.click()})()"), flagged = () => evaluate("[...document.querySelectorAll('.trip-list .trip-flag')].filter(e=>e.textContent.includes('宿泊者のみ')).length");
  await showAll(); s = await state();
  assert.deepEqual([s.pressed, await flagged()], [['12/27(日)'], 0]);
  assert.ok(['onsen-024', 'onsen-037'].every(id => s.closed.includes(id) && !s.names.includes(id)));
  assert.match(await evaluate("document.querySelector('.trip-closed [data-trip-detail=onsen-024]').parentElement.textContent"), /宿泊者のみ。翌日が休みではないため/);
  assert.equal(await evaluate("document.querySelector('.trip-closed summary').textContent"), `この日は入れないため外した湯（${s.closed.length}施設）`);
  await click('[data-run="1"]'); await showAll(); s = await state();
  assert.ok(['onsen-024', 'onsen-037'].every(id => s.names.includes(id) && !s.closed.includes(id)) && await flagged() > 0);

  // 夏は、入浴できる期間が最も短い湯が先頭に来る。発表済みのきっぷが無いことも示す
  await loadAt('2027-07-14T03:00:00Z'); s = await state();
  assert.deepEqual([s.pressed, s.tickets, s.names[0]], [['7/17(土)〜7/19(月・祝)'], [], 'onsen-022']);
  assert.match(await evaluate("document.querySelector('.trip-tickets').textContent"), /登録済みのきっぷはありません/);
  // 祝日データが切れたら、間違った連休を出さずに欄ごと隠す
  await loadAt('2028-01-05T03:00:00Z');
  assert.equal(await evaluate("document.getElementById('nextTrip').hidden"), true);
});
