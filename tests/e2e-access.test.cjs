'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), path = require('node:path'), { pathToFileURL } = require('node:url');
test('E2E: climb filter and the station/access rows in the detail view', async t => {
  const browser = await require('./helpers/browser.cjs').startBrowser('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', pathToFileURL(path.resolve('index.html')).href);
  t.after(() => browser.close());
  const { send, evaluate } = browser;
  await send('Page.enable'); await send('Network.enable'); await send('Network.setBlockedURLs', { urls: ['https://*'] });
  for (let i = 0; i < 100 && !await evaluate('!!window.OnsenHost'); i++) await new Promise(r => setTimeout(r, 50));
  const climb = async v => { await evaluate(`(()=>{const e=document.getElementById('climbSelect');e.value='${v}';e.dispatchEvent(new Event('change'))})()`); return evaluate("parseInt(document.getElementById('resultCount').textContent)"); };
  assert.equal(await evaluate("document.querySelector('label[for=climbSelect]').textContent"), '駅からの獲得標高');
  assert.deepEqual([await climb('400'), await climb('600'), await climb('')], [58, 78, 112]);
  // 他の条件と組み合わせられ、「条件クリア」で戻る
  await climb('400');
  assert.equal(await evaluate("(()=>{const e=document.getElementById('prefSelect');e.value='長野県';e.dispatchEvent(new Event('change'));return [...document.querySelectorAll('.facility-entry')].every(r=>OnsenAccess.withinClimb(ONSEN_DATA.find(x=>x.id===r.dataset.facilityId),400)&&ONSEN_DATA.find(x=>x.id===r.dataset.facilityId).prefecture==='長野県')&&document.querySelectorAll('.facility-entry').length>0})()"), true);
  await evaluate("document.getElementById('clearFilter').click();while(!document.getElementById('showMore').classList.contains('hide'))document.getElementById('showMore').click()");
  assert.equal(await evaluate("document.getElementById('climbSelect').value+document.querySelectorAll('.facility-entry').length"), '112');
  for (const width of [1280, 390, 320]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 400 });
    for (const [id, station, note, links, hub] of [
      ['onsen-086', '田沢湖駅（約19km・獲得標高 約690m）', true, ['電車・バスの経路を調べる', '片道GO!の車を探す（東北発）', '公式ページ']],
      ['onsen-060', 'まつだい駅（約10km・獲得標高 約280m）', true, ['電車・バスの経路を調べる']],
      ['onsen-034', '庭坂駅（約11km・獲得標高 約580m）', true, ['電車・バスの経路を調べる', '片道GO!の車を探す（東北発）', '公式ページ'], '福島駅（約16km・獲得標高 約640m）'],
      ['onsen-065', '福野駅（小牧港まで 約9.7km・獲得標高 約150m）', true, ['電車・バスの経路を調べる'], '新高岡駅（小牧港まで 約22km・獲得標高 約200m）'],
      ['onsen-066', '室堂', false, ['電車・バスの経路を調べる']],
      ['onsen-090', '未登録', false, ['電車・バスの経路を調べる']],
    ]) {
      await evaluate(`document.querySelector('[data-detail="${id}"]').click()`);
      const s = await evaluate(`(()=>{const dl=document.getElementById('detailList'),dt=[...dl.querySelectorAll('dt')],st=dt.find(e=>e.textContent==='最寄り駅').nextElementSibling,m=document.querySelector('.modal'),mr=m.getBoundingClientRect(),n=st.querySelector('.access-note');
        return{hub:dt.find(e=>e.textContent==='バス・送迎の起点')?.nextElementSibling.textContent,labels:[...dl.querySelectorAll('dt')].map(e=>e.textContent),station:st.textContent.replace(n?n.textContent:'',''),note:n?n.textContent:'',links:[...dl.querySelectorAll('.access-links a')].map(a=>({text:a.textContent,href:a.href,label:a.getAttribute('aria-label'),safe:a.target==='_blank'&&a.rel==='noopener noreferrer',inside:a.getBoundingClientRect().right<=mr.right})),overflow:m.scrollWidth>m.clientWidth}})()`);
      assert.deepEqual(s.labels.filter(l => l !== '冬の行き方'), ['日帰り入浴', '営業期間', '最寄り駅', ...(hub ? ['バス・送迎の起点'] : []), 'アクセス'], id);
      assert.equal(s.hub, hub, id);
      assert.equal(s.station, station, id);
      assert.equal(s.note.includes('目安') && s.note.includes('冬季閉鎖'), note, id);
      assert.deepEqual(s.links.map(a => a.text), links, id);
      assert.ok(s.links.every(a => a.safe && a.inside && a.label.endsWith('（新しいタブで開く）')), JSON.stringify(s.links));
      assert.equal(s.overflow, false, `${id}@${width}`);
      if (links.length > 1) { assert.ok(s.links[1].label.includes('非公式')); assert.equal(s.links[2].href, 'https://cp.toyota.jp/rentacar/'); }
      await evaluate("document.getElementById('modalClose').click()");
    }
  }
});
