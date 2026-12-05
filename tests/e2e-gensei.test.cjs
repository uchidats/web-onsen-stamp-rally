const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

test('E2E: 源生の湯 gold drop next to the green wave on cards and in 代表的な湯 (order, gap, tooltips, links, no overflow)', async (t) => {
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
    const delay = ms => new Promise(r => setTimeout(r, ms));
    await send('Page.enable');
    await waitFor("document.querySelectorAll('#cards .card').length>0");
    await evaluate('localStorage.clear()');
    fs.mkdirSync('scratch/gensei-qa', { recursive: true });

    const GOLD = ['onsen-007', 'onsen-009', 'onsen-031', 'onsen-034', 'onsen-035', 'onsen-041', 'onsen-066', 'onsen-071', 'onsen-072', 'onsen-077', 'onsen-083', 'onsen-102', 'onsen-109'];
    // 深緑の波はあるが、源生の湯の根拠が足りない/非該当の施設には金色の水滴を付けない
    const GREEN_ONLY = ['onsen-001', 'onsen-003', 'onsen-004', 'onsen-006', 'onsen-010', 'onsen-012', 'onsen-017', 'onsen-018', 'onsen-019', 'onsen-032', 'onsen-030', 'onsen-036', 'onsen-037', 'onsen-039', 'onsen-040', 'onsen-042', 'onsen-043', 'onsen-044', 'onsen-045', 'onsen-065', 'onsen-067', 'onsen-069', 'onsen-070', 'onsen-073', 'onsen-074', 'onsen-075', 'onsen-076', 'onsen-078', 'onsen-079', 'onsen-081', 'onsen-082', 'onsen-084', 'onsen-085', 'onsen-086', 'onsen-087', 'onsen-088', 'onsen-090', 'onsen-094', 'onsen-095', 'onsen-096', 'onsen-097', 'onsen-098', 'onsen-099', 'onsen-100', 'onsen-101', 'onsen-103', 'onsen-104', 'onsen-105', 'onsen-106', 'onsen-107', 'onsen-108', 'onsen-110', 'onsen-111', 'onsen-112', 'onsen-113', 'onsen-114', 'onsen-115'];
    const DETAIL_GOLD = { 'onsen-007': ['白猿の湯', '桂の湯', '白糸の湯'], 'onsen-009': ['大湯', '滝の湯', '真湯'], 'onsen-031': ['岩風呂', '檜露天風呂', '混浴内風呂'], 'onsen-034': ['萱ぶき湯小屋「玉子湯」', '天渓の湯', '瀬音'], 'onsen-035': ['大気の湯(東・西)'], 'onsen-041': ['第三露天風呂', '第一露天風呂', '利き湯 ロマンの湯'], 'onsen-066': ['男女別の展望内湯'], 'onsen-071': ['露天風呂', '大浴場'], 'onsen-072': ['男湯（野天風呂）', '女湯（野天風呂）', '貸切風呂'], 'onsen-077': ['男女別の内風呂', '貸切温泉'], 'onsen-083': ['殿湯', '姫湯', '福寿', '長寿'], 'onsen-102': ['大浴槽（熱めの湯）', '小浴槽（ぬる湯）'], 'onsen-109': ['一号乙泉（硫黄泉）'] };
    const TIP_CARD = '源生の湯の浴槽あり', TIP_BATH = '源生の湯｜源泉かけ流し・加水なし・加温なし';
    const entry = id => `document.querySelector('[data-facility-id="${id}"]')`;
    const rect = async expr => evaluate(`(()=>{const n=${expr};if(!n)return null;const r=n.getBoundingClientRect();return{x:r.x,y:r.y,w:r.width,h:r.height}})()`);
    const center = async expr => { const r = await rect(expr); return { x: r.x + r.w / 2, y: r.y + r.h / 2 }; };
    const tip = id => evaluate(`(()=>{const t=${entry(id)}.querySelector('.gensei-icon .bath-color-tip'),s=getComputedStyle(t),r=t.getBoundingClientRect(),c=${entry(id)}.closest('.card').getBoundingClientRect();return{visible:s.visibility==='visible'&&+s.opacity>0,inside:r.left>=c.left-1&&r.right<=c.right+1&&r.top>=c.top-1}})()`);
    const key = async (name, code, vk, text) => { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: name, code, windowsVirtualKeyCode: vk, ...(text ? { text } : {}) }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: name, code, windowsVirtualKeyCode: vk }); };
    const pagesNow = async () => (await send('Target.getTargets')).targetInfos.filter(x => x.type === 'page' && x.url.startsWith('http:')).map(x => x.url);
    const probe = id => `(()=>{const e=${entry(id)},f=e.querySelector('.facility'),link=f.querySelector('.facility-name-link,.facility-name'),k=f.querySelector('.kake-icon'),g=f.querySelector('.gensei-icon'),
      ks=k.querySelector('svg').getBoundingClientRect(),gs=g.querySelector('svg').getBoundingClientRect(),dots=[...f.querySelectorAll('.bath-color-dot')].map(d=>d.getBoundingClientRect()),
      lr=[...link.getClientRects()].pop(),card=e.closest('.card'),cr=card.getBoundingClientRect(),h1=card.offsetHeight,w=g.parentElement;w.style.display='none';const h2=card.offsetHeight;w.style.display='';
      return{n:f.querySelectorAll('.gensei-icon').length,order:k.parentElement.nextElementSibling===w,dotsBeforeKake:!dots.length||dots[dots.length-1].right<=ks.left,nameBefore:lr.right<=ks.left,
        size:gs.width+'x'+gs.height,gap:Math.round((gs.left-ks.right)*10)/10,sameRow:Math.abs((gs.top+gs.height/2)-(ks.top+ks.height/2))<=1,inside:gs.right<=cr.right&&gs.left>=cr.left,delta:h1-h2,
        overflow:document.documentElement.scrollWidth>innerWidth,inLink:!!g.closest('a'),color:getComputedStyle(g).color,kcolor:getComputedStyle(k).color,label:g.getAttribute('aria-label')}})()`;

    const checkShapes = async selector => {
      const icons=await evaluate(`[...document.querySelectorAll('${selector} .kake-icon, ${selector} .gensei-icon')].map(b=>{const s=b.querySelector('svg'),r=s.getBoundingClientRect(),br=b.getBoundingClientRect(),box=s.getBBox();return{gold:b.classList.contains('gensei-icon'),paths:s.querySelectorAll('path').length,children:[...s.children].map(n=>n.tagName),fill:s.getAttribute('fill'),stroke:s.getAttribute('stroke'),hidden:s.getAttribute('aria-hidden'),focusable:s.getAttribute('focusable'),size:[r.width,r.height],buttonSize:[br.width,br.height],color:getComputedStyle(b).color,bounds:[box.x,box.y,box.x+box.width,box.y+box.height]}})`);
      for(const icon of icons){
        assert.deepEqual(icon.size,[16,16]);assert.deepEqual(icon.buttonSize,[20,20]);
        assert.equal(icon.paths,icon.gold?1:3);assert.ok(icon.children.every(tag=>tag==='path'));
        assert.equal(icon.fill,icon.gold?'currentColor':'none');assert.equal(icon.stroke,icon.gold?'none':'currentColor');
        assert.equal(icon.color,icon.gold?'rgb(165, 131, 47)':'rgb(52, 79, 67)');
        assert.equal(icon.hidden,'true');assert.equal(icon.focusable,'false');
        assert.ok(icon.bounds[0]>=0&&icon.bounds[1]>=0&&icon.bounds[2]<=16&&icon.bounds[3]<=16);
      }
    };

    for (const width of [1280, 390, 320]) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 400 });
      await evaluate("while(!document.getElementById('showMore').classList.contains('hide'))document.getElementById('showMore').click()");
      await delay(150);
      await checkShapes('#cards');
      assert.equal(await evaluate("document.querySelectorAll('#cards .gensei-icon').length"), GOLD.length);
      for (const id of GREEN_ONLY) assert.equal(await evaluate(`${entry(id)}.querySelectorAll('.gensei-icon').length`), 0, id + ' must not get the gold drop');
      for (const id of GOLD) {
        const L = await evaluate(probe(id));
        assert.equal(L.n, 1, id);
        assert.ok(L.order, `${id}: the gold drop directly follows the green wave`);
        assert.ok(L.nameBefore && L.dotsBeforeKake, `${id}: name -> color dots -> green -> gold`);
        assert.equal(L.size, '16x16');
        assert.ok(L.gap >= 3.5 && L.gap <= 4.5, `${id}@${width}: gap between the icons ${L.gap}px (expected about 4)`);
        assert.ok(L.sameRow, `${id}@${width}: gold drop is on the green wave's line`);
        assert.ok(L.inside && !L.inLink, id);
        assert.ok(L.delta <= 1, `${id}@${width}: card grew by ${L.delta}px`);
        assert.equal(L.overflow, false);
        assert.equal(L.label, TIP_CARD);
        assert.notEqual(L.color, L.kcolor, 'gold differs from the green wave');
        assert.equal(L.color, 'rgb(165, 131, 47)');
        // the green icon keeps its button and labels
        assert.equal(await evaluate(`${entry(id)}.querySelectorAll('.kake-icon').length`), 1);
        assert.equal(await evaluate(`${entry(id)}.querySelector('.kake-icon').getAttribute('aria-label')`), '源泉かけ流しの浴槽あり');
      }
      assert.ok(await evaluate("[...document.querySelectorAll('#cards .bath-color')].every(b=>!b.classList.contains('gensei-icon'))"));

      if (width === 1280) {
        await evaluate(`${entry('onsen-007')}.scrollIntoView({block:'center'})`);
        await delay(100);
        const p = await center(`${entry('onsen-007')}.querySelector('.gensei-icon')`);
        const before = await pagesNow();
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: p.x, y: p.y });
        await delay(100);
        const s = await tip('onsen-007');
        assert.ok(s.visible && s.inside);
        assert.equal(await evaluate(`${entry('onsen-007')}.querySelector('.gensei-icon .bath-color-tip').textContent`), TIP_CARD);
        fs.writeFileSync('scratch/gensei-qa/hover-1280.png', Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: p.x, y: p.y, button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: p.x, y: p.y, button: 'left', clickCount: 1 });
        await delay(300);
        assert.deepEqual(await pagesNow(), before, 'clicking the gold drop must not open the official site');
        assert.equal(await evaluate("document.getElementById('modalBg').style.display==='flex'"), false);
        await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 5, y: 5, button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 5, y: 5, button: 'left', clickCount: 1 });
        await delay(100);
        assert.equal((await tip('onsen-007')).visible, false);
      }
      if (width < 400) {
        await evaluate(`${entry('onsen-031')}.scrollIntoView({block:'center'})`);
        await delay(100);
        const p = await center(`${entry('onsen-031')}.querySelector('.gensei-icon')`);
        await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [p] });
        await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await delay(150);
        const s = await tip('onsen-031');
        assert.ok(s.visible && s.inside, 'tap shows the tooltip inside the card');
        assert.equal(await evaluate("document.getElementById('modalBg').style.display==='flex'"), false);
        fs.writeFileSync(`scratch/gensei-qa/tap-${width}.png`, Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
        await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 3, y: 3 }] });
        await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await delay(150);
        assert.equal((await tip('onsen-031')).visible, false);
      }
      // keyboard: the green wave, then the gold drop
      await evaluate(`${entry('onsen-009')}.scrollIntoView({block:'center'});${entry('onsen-009')}.querySelector('.kake-icon').focus()`);
      await key('Tab', 'Tab', 9);
      assert.equal(await evaluate("document.activeElement.classList.contains('gensei-icon')"), true, 'Tab moves from the green wave to the gold drop');
      await key('Enter', 'Enter', 13, '\r');
      await delay(100);
      assert.ok((await tip('onsen-009')).visible, 'Enter opens the explanation');
      await key('Escape', 'Escape', 27);
      await delay(100);
      assert.equal(await evaluate("document.querySelectorAll('.gensei-icon.is-open, .kake-icon.is-open, .bath-color.is-open').length"), 0);
    }

    // ---- detail view: only certified baths get the gold drop, right after the green wave ----
    for (const width of [1280, 390, 320]) {
      await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 400 });
      const NONE = ['onsen-003', 'onsen-006', 'onsen-018', 'onsen-030', 'onsen-036', 'onsen-037', 'onsen-039', 'onsen-040', 'onsen-042', 'onsen-043', 'onsen-045', 'onsen-065', 'onsen-067', 'onsen-073', 'onsen-074', 'onsen-075', 'onsen-076', 'onsen-078', 'onsen-079', 'onsen-081', 'onsen-082', 'onsen-084', 'onsen-085', 'onsen-086', 'onsen-087', 'onsen-088', 'onsen-090', 'onsen-094', 'onsen-096', 'onsen-098', 'onsen-099', 'onsen-100', 'onsen-101', 'onsen-103', 'onsen-104', 'onsen-105', 'onsen-106', 'onsen-107', 'onsen-108', 'onsen-110', 'onsen-111', 'onsen-112', 'onsen-113', 'onsen-114', 'onsen-115'];
      for (const id of [...Object.keys(DETAIL_GOLD), ...NONE]) {
        await evaluate(`${entry(id)}.querySelector('[data-detail]').click()`);
        await delay(100);
        const D = await evaluate(`(()=>{const m=document.querySelector('.modal').getBoundingClientRect();return[...document.querySelectorAll('#featureBathList .feature-bath')].map(li=>{const h=li.querySelector('h4').getBoundingClientRect(),k=li.querySelector('.kake-icon'),g=li.querySelector('.gensei-icon'),
          ks=k&&k.querySelector('svg').getBoundingClientRect(),gs=g&&g.querySelector('svg').getBoundingClientRect();
          return{name:li.querySelector('h4').textContent,kake:!!k,gold:!!g,order:g?k.parentElement.nextElementSibling===g.parentElement:null,gap:g?Math.round((gs.left-ks.right)*10)/10:null,centered:g?Math.abs((gs.top+gs.height/2)-(h.top+h.height/2))<=4:null,inside:g?gs.right<=m.right&&gs.left>=m.left:true,label:g?g.getAttribute('aria-label'):null,tip:g?g.querySelector('.bath-color-tip').textContent:null}})})()`);
        await checkShapes('#featureBathList');
        const want = DETAIL_GOLD[id] || [];
        assert.deepEqual(D.filter(b => b.gold).map(b => b.name).sort(), [...want].sort(), `${id}@${width}`);
        for (const b of D.filter(x => x.gold)) {
          assert.ok(b.kake && b.order, `${id}/${b.name}: green then gold`);
          assert.ok(b.gap >= 3.5 && b.gap <= 4.5, `${id}/${b.name}@${width}: gap ${b.gap}`);
          assert.ok(b.centered && b.inside, `${id}/${b.name}@${width}`);
          assert.equal(b.label, TIP_BATH);
          assert.equal(b.tip, TIP_BATH);
        }
        // 認定されていない源泉かけ流しの浴槽は、従来どおり深緑の波だけ
        for (const b of D.filter(x => x.kake && !x.gold)) assert.ok(!want.includes(b.name), `${id}/${b.name}`);
        assert.equal(await evaluate("document.documentElement.scrollWidth>innerWidth || document.querySelector('.modal').scrollWidth>document.querySelector('.modal').clientWidth"), false, `${id}@${width}: horizontal scroll`);
        if (width === 390 && id === 'onsen-009') fs.writeFileSync('scratch/gensei-qa/detail-390.png', Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).data, 'base64'));
        await evaluate("document.getElementById('modalClose').click()");
        await delay(50);
      }
    }
    assert.equal(await evaluate('JSON.stringify(localStorage)'), '{}');
    ws.close();
  } finally { await browser.close(); server.closeAllConnections(); server.close(); }
});
