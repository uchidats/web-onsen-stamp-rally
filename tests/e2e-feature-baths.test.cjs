const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('E2E: 代表的な湯 in the detail view (Akita and Iwate facilities, desktop and mobile)', async (t) => {
  const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
  if (!fs.existsSync(edgePath)) { t.skip('Edge not installed at standard path'); return; }

  const server = require('node:http').createServer((req, res) => {
    const file = path.resolve('.' + new URL(req.url, 'http://localhost').pathname.replace(/^\/web-onsen-stamp-rally\//, '/'));
    if (!file.startsWith(process.cwd() + path.sep)) { res.writeHead(403).end(); return; }
    const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }[path.extname(file)];
    if (type) res.setHeader('Content-Type', type);
    fs.createReadStream(file).on('error', () => res.writeHead(404).end()).pipe(res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const htmlUrl = `http://127.0.0.1:${server.address().port}/web-onsen-stamp-rally/index.html`;
  let browser;
  t.after(async () => { await browser?.close(); server.closeAllConnections(); server.close(); });
  browser = await require('./helpers/browser.cjs').startBrowser(edgePath, htmlUrl);
  const { ws, send, evaluate } = browser;
  try {
    const waitFor = async expr => { for (let i = 0; i < 100; i++) { if (await evaluate(expr)) return; await new Promise(r => setTimeout(r, 100)); } assert.fail('Timed out: ' + expr); };
    await send('Page.enable');
    ws.addEventListener('message', event => { if (JSON.parse(event.data).method === 'Page.javascriptDialogOpening') send('Page.handleJavaScriptDialog', { accept: true }); });
    await waitFor("document.querySelectorAll('#cards .card').length>0");
    await evaluate("localStorage.clear()");
    fs.mkdirSync('scratch/feature-bath-qa', { recursive: true });

    const expected = {
      'onsen-028': { facility: '東屋', names: ['滝風呂', '石風呂', '露天風呂'], colors: [], note: false },
      'onsen-029': { facility: '湯守の宿三之亟', names: ['大岩風呂', 'ひょうたん風呂'], colors: [], note: false },
      'onsen-030': { facility: '湯宿元河原湯', names: ['かわら湯', '展望風呂(地蔵の湯・観音の湯)'], colors: ['湯の色 微かに茶褐色', '湯の色 微かに黄色'], note: false },
      'onsen-031': { facility: '福島屋', names: ['岩風呂', '檜露天風呂', '混浴内風呂'], colors: ['湯の色 乳白色の濁り湯', '湯の色 乳白色の濁り湯', '湯の色 乳白色の濁り湯'], note: false },
      'onsen-032': { facility: '桝形屋', names: ['混浴露天風呂', '女性専用露天風呂', '檜造りの内風呂'], colors: [], note: false },
      'onsen-024': { facility: '峩々温泉', names: ['大浴場(あつ湯・ぬる湯)', '混浴露天風呂', '貸切露天風呂(天空の湯)'], colors: [], note: false },
      'onsen-026': { facility: '時音の宿 湯主一條', names: ['薬湯', '露天風呂付き大浴場(洞窟の湯)'], colors: [], note: false },
      'onsen-027': { facility: '旅館大沼', names: ['母里の湯', '薬師千人風呂', '天女風呂'], colors: [], note: false },
      'onsen-034': { facility: '旅館玉子湯', names: ['萱ぶき湯小屋「玉子湯」', '天渓の湯', '瀬音'], colors: [], note: false },
      'onsen-035': { facility: '安達屋旅館', names: ['大気の湯(東・西)', '薬師の湯', '東の湯・西の湯'], colors: [], note: false },
      'onsen-036': { facility: '野地温泉ホテル', names: ['鬼面の湯', '天狗の湯', '千寿の湯'], colors: [], note: true },
      'onsen-037': { facility: '柏屋旅館', names: ['自噴巌風呂', '滝の湯', '檜風呂'], colors: [], note: false },
      'onsen-040': { facility: '明賀屋本館', names: ['川岸露天風呂(混浴)', '女性専用川岸露天風呂', 'やすらぎの湯・太古の湯'], colors: [], note: false },
      'onsen-041': { facility: '加仁湯', names: ['第三露天風呂', '第一露天風呂', '利き湯 ロマンの湯'], colors: [], note: false },
      'onsen-042': { facility: '八丁の湯', names: ['雪見の湯', '滝見の湯', '石楠花の湯'], colors: [], note: false },
      'onsen-043': { facility: '秘湯の宿 元泉館', names: ['高尾の湯(渓流露天風呂)', '邯鄲の湯', '宝の湯'], colors: [], note: false },
      'onsen-044': { facility: '那須 鹿の湯', names: ['男湯(41〜48℃)', '女湯(41〜46℃)'], colors: [], note: true },
      'onsen-045': { facility: '大黒屋', names: ['露天の湯', 'たいようの湯', 'ひのきの湯'], colors: [], note: false },
      'onsen-039': { facility: '御宿 万葉亭', names: ['大浴場(内湯)', '男女別露天風呂', '貸切露天風呂(陶器2槽)'], colors: [], note: true },
      'onsen-033': { facility: '吾妻屋', names: ['根っこ風呂', '眺望露天風呂'], colors: [], note: false },
      'onsen-002': { facility: '酸ヶ湯温泉旅館', names: ['ヒバ千人風呂', '玉の湯'], colors: ['湯の色 白濁(乳白色)'], note: false },
      'onsen-003': { facility: '蔦温泉旅館', names: ['久安の湯', '泉響の湯', '貸切風呂'], colors: [], note: true },
      'onsen-004': { facility: '黄金崎不老ふ死温泉', names: ['海辺の露天風呂', '不老ふ死の湯', '黄金の湯'], colors: [], note: true },
      'onsen-005': { facility: '姉戸川温泉', names: ['大浴場'], colors: [], note: false },
      'onsen-006': { facility: '峡雲荘', names: ['混浴露天風呂', '女性専用露天風呂', '内湯'], colors: ['湯の色 乳白色(わずかに緑をふくむ)'], note: false },
      'onsen-007': { facility: '藤三旅館', names: ['白猿の湯', '桂の湯', '白糸の湯'], colors: [], note: true },
      'onsen-008': { facility: '山水閣', names: ['大沢の湯', '豊沢の湯', '山水の湯'], colors: [], note: false },
      'onsen-009': { facility: '元湯夏油', names: ['大湯', '滝の湯', '真湯'], colors: [], note: true },
      'onsen-010': { facility: '石塚旅館', names: ['薬師の湯', '混浴露天風呂', '小浴場'], colors: [], note: true },
      'onsen-011': { facility: 'ほっとゆだ', names: ['大浴場', '貸切風呂'], colors: [], note: false },
      'onsen-012': { facility: '彩雲荘', names: ['混浴露天風呂', '宿泊者専用露天風呂', '男女別内湯'], colors: ['湯の色 乳白色', '湯の色 乳白色'], note: true },
      'onsen-013': { facility: '新玉川温泉', names: ['大浴場', '新緑の露天風呂', '貸切浴場'], colors: [], note: false },
      'onsen-014': { facility: '玉川温泉', names: ['大浴場', '箱蒸し湯', '天然岩盤浴'], colors: [], note: false },
      'onsen-015': { facility: '鶴の湯温泉', names: ['混浴露天風呂', '白湯', '黒湯'], colors: [], note: true },
      'onsen-016': { facility: '妙乃湯', names: ['やわらぎの湯－銀の湯'], colors: [], note: false },
      'onsen-017': { facility: '元湯雄山閣', names: ['温泉露天浴場', '温泉大浴場'], colors: [], note: true },
      'onsen-018': { facility: '後生掛温泉旅館', names: ['神経痛の湯', '箱蒸し風呂', '火山風呂'], colors: ['湯の色 灰白色のにごり湯'], note: false },
      'onsen-019': { facility: '鷹の湯温泉', names: ['大浴場', '河原野天風呂', '混浴半露天風呂'], colors: [], note: true },
      'onsen-020': { facility: '源泉・秘湯の宿 ふけの湯', names: ['混浴野天風呂'], colors: [], note: false },
      'onsen-021': { facility: '奥山旅館', names: ['大露天風呂', '混浴露天風呂', '女性専用露天風呂'], colors: [], note: true },
      'onsen-022': { facility: '川原毛大湯滝', names: ['川原毛大湯滝'], colors: [], note: false },
      'onsen-023': { facility: '湯瀬ホテル', names: ['仙人の湯', '美人の湯', '瞑想 森の湯'], colors: [], note: false }
    };
    const readSection = `(()=>{const box=document.getElementById('featureBaths'),r=box.getBoundingClientRect(),m=document.querySelector('.modal'),items=[...box.querySelectorAll('.feature-bath')];
      const cs=n=>getComputedStyle(n);
      return{hidden:box.hidden,shown:r.height>0,facility:document.querySelector('#modalSubtitle .facility-name').textContent,title:document.getElementById('modalTitle').textContent,
      names:items.map(i=>i.querySelector('h4').textContent),colors:items.flatMap(i=>[...i.querySelectorAll('.feature-bath-color')].map(n=>n.textContent)),
      tags:items.map(i=>[...i.querySelectorAll('.feature-bath-tags .tag')].map(n=>n.textContent)),
      note:!document.getElementById('featureBathNote').hidden,heading:document.getElementById('featureBathsHeading').textContent,
      noLinks:box.querySelectorAll('a').length===0&&m.querySelectorAll('#modalSubtitle a:not(.facility-name-link):not(#detailMap), .facility-link').length===0,
      overflowX:m.scrollWidth>m.clientWidth||document.documentElement.scrollWidth>innerWidth,
      inside:[...box.querySelectorAll('*')].filter(n=>{const b=n.getBoundingClientRect(),mr=m.getBoundingClientRect();return b.width>0&&!(b.right<=mr.right+0.5&&b.left>=mr.left-0.5)}).map(n=>n.tagName+':'+n.className+':'+JSON.stringify(n.getBoundingClientRect())+'|'+JSON.stringify(m.getBoundingClientRect())).join(';')||true,
      h4:cs(items[0]?.querySelector('h4')||box).fontSize,tagSize:cs(items[0]?.querySelector('.tag')||box).fontSize,modalH:Math.round(m.scrollHeight),boxH:Math.round(r.height),
      labels:[...document.querySelectorAll('#detailList dt')].map(n=>n.textContent),meta:[...document.querySelectorAll('#visitMeta dt, #visitMeta dd')].map(n=>n.textContent),metaInVisit:!!document.querySelector('.visit-section #visitMeta'),
      h3:['#featureBathsHeading','#visitHeading'].map(q=>{const n=document.querySelector(q),c=cs(n);return[c.fontSize,c.fontWeight,c.fontFamily.includes('Shippori Mincho'),c.color]}),
      itemBorders:items.map(i=>cs(i).borderTopWidth+'/'+cs(i).borderBottomWidth)}})()`;

    const order = `(()=>{const y=sel=>{const n=document.querySelector(sel);return n&&!n.hidden&&n.getClientRects().length?n.getBoundingClientRect().top:null};
      return['#modalTitle','#modalSubtitle','#featureBaths','#detailList','.visit-section','.detail-actions'].map(y)})()`;
    const inOrder = tops => { const shown = tops.filter(v => v !== null); return shown.every((v, i) => i === 0 || v > shown[i - 1]); };
    for (const width of [1280, 390, 320]) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 400 });
      await evaluate("while(!document.getElementById('showMore').classList.contains('hide'))document.getElementById('showMore').click()");
      for (const [id, want] of Object.entries(expected)) {
        if (!(await evaluate(`ONSEN_DATA.some(x=>x.id==='${id}')`))) continue; // 一時非公開の施設(onsen-029)は画面に無い。代表的な湯のデータ自体は feature-baths.test.cjs が検証する
        await evaluate(`document.querySelector('[data-detail="${id}"]').click()`);
        const s = await evaluate(readSection);
        assert.equal(s.hidden, false, id);
        { const tops = await evaluate(order); assert.ok(tops[2] !== null && inOrder(tops), `order ${id}@${width} ${tops}`); }
        assert.equal(s.shown, true, id);
        assert.equal(s.facility, want.facility);
        assert.equal(s.heading, '代表的な湯');
        assert.deepEqual(s.names, want.names, id);
        assert.deepEqual(s.colors, want.colors, id);
        assert.equal(s.note, want.note, id);
        assert.ok(s.tags.every(g => g.length <= 3), id);
        assert.ok(s.noLinks, 'no extra links in bath details');
        assert.equal(s.overflowX, false, `overflow ${id}@${width} ${JSON.stringify(s)}`);
        assert.equal(s.inside, true, `inside ${id}@${width}`);
        assert.ok(!s.labels.some(l => ['分類', '主泉質', '駅からの距離', '獲得標高'].includes(l)), JSON.stringify(s.labels));
        // 営業期間・冬の行き方は、seasons.js で確認できた施設だけに出る。バス・送迎の起点は、最寄り駅と違う施設だけ
        const season = await evaluate(`(e=>[!!e,!!(e&&e.winter),!!(window.ONSEN_ACCESS['${id}']||{}).hub])(window.ONSEN_SEASONS['${id}'])`);
        assert.deepEqual(s.labels, ['日帰り入浴', ...(season[0] ? ['営業期間'] : []), ...(season[1] ? ['冬の行き方'] : []), '最寄り駅', ...(season[2] ? ['バス・送迎の起点'] : []), 'アクセス'], id);
        assert.deepEqual(s.meta, ['初回訪問日', '—', '訪問メモ', '—']);
        assert.ok(s.metaInVisit);
        // 「代表的な湯」の見出しは太字(700)で、Webフォントを使わず端末の1フォントに統一(浴場名との太さ混在を防ぐ)。訪問記録の見出しは従来どおり
        assert.deepEqual(s.h3.map(h=>h.slice(0,3)), [['22px', '700', false], ['18px', '600', true]]);
        assert.equal(s.h3[0][3], s.h3[1][3]);
        assert.ok(s.itemBorders.every(v => v === '0px/0px'), 'no rules between baths');
        if (id === 'onsen-018') assert.deepEqual(s.tags, [['メイン浴槽', '熱め・濃いめ'], ['名物', '天然蒸気'], ['気泡', 'ややぬるめ']]);
        if (width === 1280 || width === 390) await evaluate("document.getElementById('featureBaths').scrollIntoView({block:'center'})");
        if (width === 1280 || width === 390) { const shot = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(`scratch/feature-bath-qa/${id}-${width}.png`, Buffer.from(shot.data, 'base64')); }
        await evaluate("document.getElementById('modalClose').click()");
      }
      // 乳頭温泉郷: the two facilities sit in one grouped card and each opens its own data
      const nyuto = await evaluate("[...document.querySelectorAll('[data-facility-id=\"onsen-015\"],[data-facility-id=\"onsen-016\"]')].map(e=>e.closest('.card')?.dataset?.groupId||e.closest('.card')?.querySelector('h3')?.textContent)");
      assert.equal(nyuto[0], nyuto[1]);
      // other facilities have no data → section hidden
      for (const id of ['onsen-025', 'onsen-038', 'onsen-046', 'onsen-047']) {
        if (!await evaluate(`!!document.querySelector('[data-detail="${id}"]')`)) continue;
        await evaluate(`document.querySelector('[data-detail="${id}"]').click()`);
        const s = await evaluate(readSection);
        assert.equal(s.hidden, true, id); assert.equal(s.shown, false, id); assert.deepEqual(s.names, []);
        { const tops = await evaluate(order); assert.equal(tops[2], null); assert.ok(inOrder(tops), `order ${id}@${width} ${tops}`); }
        await evaluate("document.getElementById('modalClose').click()");
      }
    }

    // visit records still work from a detail view that has the section
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 900, deviceScaleFactor: 1, mobile: true });
    await evaluate("document.querySelector('[data-detail=\"onsen-018\"]').click()");
    await evaluate("document.getElementById('visitAdd').click();document.getElementById('visitDate').value='2026-10-01';document.getElementById('visitForm').requestSubmit()");
    await waitFor("document.getElementById('visitSummary').textContent.includes('訪問1回')");
    assert.equal(await evaluate("document.querySelector('#visitMeta dd').textContent"), '2026-10-01');
    assert.ok(await evaluate("document.getElementById('featureBaths').hidden===false"));
    await evaluate("document.querySelector('[data-edit-visit]').click();document.getElementById('visitDate').value='2026-10-02';document.getElementById('visitForm').requestSubmit()");
    await waitFor("document.getElementById('visitList').textContent.includes('2026-10-02')");
    assert.equal(await evaluate("document.querySelector('#visitMeta dd').textContent"), '2026-10-02');
    await evaluate("document.querySelector('[data-delete-visit]').click()");
    await waitFor("document.getElementById('visitSummary').textContent.includes('訪問0回')");
    assert.equal(await evaluate("document.querySelector('#visitMeta dd').textContent"), '—');
    await evaluate("document.getElementById('modalClose').click()");
    ws.close();
  } finally { await browser.close(); server.closeAllConnections(); server.close(); }
});
