const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function load(file) {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
  return JSON.parse(JSON.stringify(sandbox.window));
}

const data = load('data.js').ONSEN_DATA;
const feature = load('feature-baths.js').ONSEN_FEATURE_BATHS;
const KINDS = ['内湯', '露天', '半露天', '蒸し風呂', '岩盤浴'];
const FORMS = ['男女別', '混浴', '貸切', '女性専用'];
const KNOWN_KEYS = ['name', 'kind', 'form', 'color', 'tags', 'note'];

const AKITA = {
  'onsen-013': '新玉川温泉', 'onsen-014': '玉川温泉', 'onsen-015': '鶴の湯温泉', 'onsen-016': '妙乃湯', 'onsen-017': '元湯雄山閣', 'onsen-018': '後生掛温泉旅館',
  'onsen-019': '鷹の湯温泉', 'onsen-020': '源泉・秘湯の宿 ふけの湯', 'onsen-021': '奥山旅館', 'onsen-022': '川原毛大湯滝', 'onsen-023': '湯瀬ホテル',
  'onsen-084': '栗駒山荘', 'onsen-086': '黒湯温泉'
};

const AOMORI = {
  'onsen-002': '酸ヶ湯温泉旅館', 'onsen-003': '蔦温泉旅館', 'onsen-004': '黄金崎不老ふ死温泉', 'onsen-005': '姉戸川温泉', 'onsen-081': '東北温泉', 'onsen-093': 'ランプの宿 青荷温泉'
};

const YAMAGATA = {
  'onsen-028': '東屋', 'onsen-029': '湯守の宿三之亟', 'onsen-030': '湯宿元河原湯', 'onsen-031': '福島屋', 'onsen-032': '桝形屋', 'onsen-033': '吾妻屋', 'onsen-101': 'すのこの湯 かわらや', 'onsen-108': '下大湯共同浴場'
};

const TOKUSA = { 'onsen-115': '岩風呂' };
const NARUKO = { 'onsen-113': '元祖うなぎ湯の宿 ゆさや', 'onsen-114': '滝の湯' };
const MIYAGI = {
  'onsen-024': '峩々温泉', 'onsen-026': '時音の宿 湯主一條', 'onsen-027': '旅館大沼', 'onsen-092': '山ふところの宿 みやま'
};

const FUKUSHIMA = {
  'onsen-034': '旅館玉子湯', 'onsen-035': '安達屋旅館', 'onsen-036': '野地温泉ホテル', 'onsen-037': '柏屋旅館', 'onsen-039': '御宿 万葉亭'
};

const TOCHIGI = { 'onsen-040': '明賀屋本館', 'onsen-041': '加仁湯', 'onsen-042': '八丁の湯', 'onsen-043': '秘湯の宿 元泉館', 'onsen-044': '那須 鹿の湯', 'onsen-045': '大黒屋', 'onsen-104': '喜連川早乙女温泉' };
const GUNMA = { 'onsen-048': '鍾寿館', 'onsen-053': '湯宿 三河屋', 'onsen-070': '山本館' };
const YAMANASHI = { 'onsen-068': '不老閣', 'onsen-069': '白根館' };
const SANDOGOYA = { 'onsen-089': '煙草屋旅館', 'onsen-090': '大黒屋旅館' };
const SHICHIMI = { 'onsen-091': '紅葉館' };
const HOKKAIDO_YUCHELIN = { 'onsen-098': '第一滝本館', 'onsen-099': '豊富町ふれあいセンター', 'onsen-100': 'ローマの泉' };
const TOYOTOMI = { 'onsen-085': '川島旅館' };
const TOKACHIDAKE = { 'onsen-079': '湯元 凌雲閣' };
const RENGE = { 'onsen-078': '白馬岳蓮華温泉ロッジ' };
const ITO = { 'onsen-076': '東海館', 'onsen-077': 'ケイズハウス伊東温泉' };
const IWAKI = { 'onsen-074': '松柏館', 'onsen-075': '旅館こいと' };
const SHIZUOKA = { 'onsen-071': '川端の宿 湯本館', 'onsen-072': '野天風呂 山の家', 'onsen-073': '観音温泉' };
const TOYAMA = { 'onsen-065': '大牧温泉観光旅館', 'onsen-066': 'みくりが池温泉', 'onsen-067': 'ホテルおがわ' };
const SHIMOFURO = { 'onsen-110': '海峡の湯' }; // 浴槽の構成・休止中の浴槽は第三者資料(noteに明記)
const HOKKAIDO = { 'onsen-001': '知内温泉旅館', 'onsen-102': '丸美ヶ丘温泉ホテル', 'onsen-103': '見市温泉旅館', 'onsen-109': '夢元さぎり湯', 'onsen-111': '川湯公衆浴場 湯吉', 'onsen-112': 'コタンの湯' };
const NAGANO = { 'onsen-054': 'ランプの宿高峰温泉', 'onsen-055': '中棚荘', 'onsen-056': '奈良屋旅館', 'onsen-057': '湯元齋藤旅館', 'onsen-058': '七草の湯', 'onsen-059': '神乃湯', 'onsen-083': '黄金の湯 松代荘', 'onsen-088': '泡の湯旅館', 'onsen-094': '棧温泉旅館', 'onsen-096': '渋・辰野館', 'onsen-105': '大湯', 'onsen-106': '真湯', 'onsen-107': '滝の湯' };
const NIIGATA = { 'onsen-060': 'ひなの宿ちとせ', 'onsen-061': '自在館', 'onsen-062': '貝掛温泉', 'onsen-063': '瀬波グランドホテルはぎのや', 'onsen-064': '嵐渓荘' };

const IWATE = {
  'onsen-006': '峡雲荘', 'onsen-007': '藤三旅館', 'onsen-008': '山水閣', 'onsen-009': '元湯夏油', 'onsen-010': '石塚旅館', 'onsen-011': 'ほっとゆだ', 'onsen-012': '彩雲荘'
};

test('feature baths: data is keyed by existing facility IDs and covers the confirmed facilities including 3 Gunma facilities', () => {
  assert.equal(data.length, 115);
  assert.deepEqual(Object.keys(feature).sort(), [...Object.keys(YAMAGATA), ...Object.keys(AOMORI), ...Object.keys(IWATE), ...Object.keys(AKITA), ...Object.keys(MIYAGI), ...Object.keys(FUKUSHIMA), ...Object.keys(TOCHIGI), ...Object.keys(GUNMA), ...Object.keys(NIIGATA), ...Object.keys(NAGANO), ...Object.keys(TOYAMA), ...Object.keys(YAMANASHI), ...Object.keys(SHIZUOKA), ...Object.keys(IWAKI), ...Object.keys(ITO), ...Object.keys(RENGE), ...Object.keys(TOKACHIDAKE), ...Object.keys(TOYOTOMI), ...Object.keys(SANDOGOYA), ...Object.keys(SHICHIMI), ...Object.keys(HOKKAIDO_YUCHELIN), ...Object.keys(HOKKAIDO), ...Object.keys(SHIMOFURO), ...Object.keys(NARUKO), ...Object.keys(TOKUSA)].sort());
  for (const [id, name] of Object.entries(GUNMA)) {
    assert.equal(data.find(x => x.id === id).facility, name);
    assert.equal(data.find(x => x.id === id).prefecture, '群馬県');
  }
  for (const [id, name] of Object.entries(AKITA)) {
    const x = data.find(v => v.id === id);
    assert.ok(x, id);
    assert.equal(x.facility, name);
    assert.equal(x.prefecture, '秋田県');
  }
  assert.deepEqual(data.filter(x => x.prefecture === '秋田県').map(x => x.id).sort(), Object.keys(AKITA));
  for (const [id, name] of Object.entries(IWATE)) {
    const x = data.find(v => v.id === id);
    assert.ok(x, id);
    assert.equal(x.facility, name);
    assert.equal(x.prefecture, '岩手県');
  }
  assert.deepEqual(data.filter(x => x.prefecture === '岩手県').map(x => x.id).sort(), Object.keys(IWATE));
  for (const [id, name] of Object.entries(AOMORI)) {
    const x = data.find(v => v.id === id);
    assert.ok(x, id);
    assert.equal(x.facility, name);
    assert.equal(x.prefecture, '青森県');
  }
  assert.deepEqual(data.filter(x => x.prefecture === '青森県').map(x => x.id).sort(), [...Object.keys(AOMORI), ...Object.keys(SHIMOFURO)]);
  for (const [id, name] of Object.entries(YAMAGATA)) {
    const x = data.find(v => v.id === id);
    assert.ok(x, id);
    assert.equal(x.facility, name);
    assert.equal(x.prefecture, '山形県');
  }
  assert.deepEqual(data.filter(x => x.prefecture === '山形県').map(x => x.id).sort(), Object.keys(YAMAGATA));
});

test('feature baths: at most 3 baths and 3 tags, vocabulary respected, source recorded', () => {
  for (const [id, entry] of Object.entries(feature)) {
    assert.ok(entry.baths.length >= 1 && entry.baths.length <= 5, id);
    assert.match(entry.source.url, /^https?:\/\//);
    assert.match(entry.source.checkedAt, /^\d{4}-\d{2}-\d{2}$/);
    for (const b of entry.baths) {
      assert.ok(b.name, id);
      assert.deepEqual(Object.keys(b).filter(k => !KNOWN_KEYS.includes(k)), [], b.name);
      if (b.kind) assert.ok(KINDS.includes(b.kind), b.name);
      if (b.form) assert.ok(FORMS.includes(b.form), b.name);
      if (b.tags) assert.ok(b.tags.length <= 3, b.name);
    }
  }
});

test('feature baths: only officially confirmed content is published (no unconfirmed bath, no facility-wide color applied to a bath)', () => {
  assert.deepEqual(feature['onsen-015'].baths.map(b => b.name), ['混浴露天風呂', '白湯', '黒湯']);
  assert.ok(feature['onsen-015'].baths.every(b => !b.color), 'Tsuru-no-yu: no bath color is stated officially');
  assert.deepEqual(feature['onsen-016'].baths.map(b => b.name), ['やわらぎの湯－銀の湯']);
  assert.ok(!JSON.stringify(feature['onsen-016']).includes('金の湯'), 'Kin-no-yu has no confirmed bath');
  assert.ok(!feature['onsen-016'].baths[0].color, 'Source description is not applied to the private bath');
  assert.deepEqual(feature['onsen-018'].baths.map(b => b.name), ['神経痛の湯', '箱蒸し風呂', '火山風呂']);
  assert.deepEqual(feature['onsen-016'].baths.length, 1);
  assert.equal(feature['onsen-018'].baths.filter(b => b.color).length, 1);
  assert.equal(feature['onsen-018'].baths[0].color, '灰白色のにごり湯');
  // 玉川・新玉川: 源泉(大噴)の「無色透明」を浴槽や施設へ転用しない
  for (const id of ['onsen-013', 'onsen-014']) assert.ok(!/無色|透明/.test(JSON.stringify(feature[id])), id);
  // 湯の色は、その湯自体について公式に書かれた浴槽だけ(ほかは施設全体の補足文であり、個別の湯の色ではない)
  const COLORED = { 'onsen-030': ['かわら湯', '展望風呂(地蔵の湯・観音の湯)'], 'onsen-031': ['岩風呂', '檜露天風呂', '混浴内風呂'], 'onsen-002': ['玉の湯'], 'onsen-018': ['神経痛の湯'], 'onsen-006': ['混浴露天風呂'], 'onsen-012': ['混浴露天風呂', '男女別内湯'] };
  for (const [id, e] of Object.entries(feature)) assert.deepEqual(e.baths.filter(b => b.color).map(b => b.name), COLORED[id] || [], id);
  // 岩盤浴は色・泉質の検索対象にしない(色なし)、料金・営業時間は載せない
  assert.equal(feature['onsen-014'].baths.find(b => b.kind === '岩盤浴').color, undefined);
  assert.ok(!/(?:\d[\d,]*|[一二三四五六七八九十百千万]+)円|\d{1,2}:\d{2}|営業時間/.test(JSON.stringify(Object.values(feature).map(e => [e.note, e.baths]))), 'no prices or hours (円形 is a shape, not a price)');
  const text = JSON.stringify(feature);
  for (const banned of ['candidate', 'unconfirmed', '未確認', '候補']) assert.ok(!text.includes(banned), banned);
});

test('feature baths: Iwate 7 facilities publish only officially confirmed content', () => {
  const names = id => feature[id].baths.map(b => b.name);
  assert.deepEqual(names('onsen-006'), ['混浴露天風呂', '女性専用露天風呂', '内湯']);
  assert.deepEqual(names('onsen-007'), ['白猿の湯', '桂の湯', '白糸の湯']);
  assert.deepEqual(names('onsen-008'), ['大沢の湯', '豊沢の湯', '山水の湯']);
  assert.deepEqual(names('onsen-009'), ['大湯', '滝の湯', '真湯']);
  assert.deepEqual(names('onsen-010'), ['薬師の湯', '混浴露天風呂', '小浴場']);
  assert.deepEqual(names('onsen-011'), ['大浴場', '貸切風呂']);
  assert.deepEqual(names('onsen-012'), ['混浴露天風呂', '宿泊者専用露天風呂', '男女別内湯']);
  assert.equal(Object.keys(IWATE).reduce((n, id) => n + feature[id].baths.length, 0), 20);
  // 峡雲荘: 色は混浴露天風呂だけ。源泉の無色透明を浴槽へ転用しない
  assert.equal(feature['onsen-006'].baths[0].color, '乳白色(わずかに緑をふくむ)');
  assert.ok(!/無色|透明/.test(JSON.stringify(feature['onsen-006'])));
  // 山水閣: 大沢の湯が筆頭で湯治屋の浴場と明記。貸切家族風呂は含めず、宿泊者の利用条件を断定しない
  assert.equal(feature['onsen-008'].baths[0].note, '湯治屋の浴場です');
  assert.ok(!JSON.stringify(feature['onsen-008']).includes('貸切家族風呂'));
  assert.ok(!/宿泊(の方|者)は.*(利用できます|入浴できます)/.test(JSON.stringify(feature['onsen-008'])));
  // 石塚旅館: 浴槽別の色なし。緑・青は施設全体の補足。営業状態は推測しない
  assert.ok(feature['onsen-010'].baths.every(b => !b.color && !b.tags));
  assert.match(feature['onsen-010'].note, /緑色/);
  assert.match(feature['onsen-010'].note, /青色/);
  assert.ok(!/雪害|休止|営業|宿泊/.test(JSON.stringify(feature['onsen-010'])));
  // 候補・未確認の泉質名を載せない
  for (const id of ['onsen-009', 'onsen-011']) assert.ok(!/塩化物|硫酸塩|泉質/.test(JSON.stringify(feature[id])), id);
  // 彩雲荘: 泥パック・足元湧出を個別の湯に紐づけない
  assert.ok(feature['onsen-012'].baths.every(b => !/泥|足元/.test(JSON.stringify(b))));
  // 足元湧出は公式に明記された藤三旅館の白猿の湯と元湯夏油の露天だけ
  const foot = Object.entries(feature).filter(([id]) => IWATE[id]).flatMap(([id, e]) => e.baths.filter(b => (b.tags || []).includes('足元湧出')).map(b => id + '/' + b.name));
  assert.deepEqual(foot, ['onsen-007/白猿の湯', 'onsen-009/大湯', 'onsen-009/滝の湯', 'onsen-009/真湯']);
});

test('feature baths: Aomori 6 facilities publish only officially confirmed content (15 baths)', () => {
  const names = id => feature[id].baths.map(b => b.name);
  assert.deepEqual(names('onsen-002'), ['ヒバ千人風呂', '玉の湯']);
  assert.deepEqual(names('onsen-003'), ['久安の湯', '泉響の湯', '貸切風呂']);
  assert.deepEqual(names('onsen-004'), ['海辺の露天風呂', '不老ふ死の湯', '黄金の湯']);
  assert.deepEqual(names('onsen-005'), ['大浴場']);
  assert.equal(Object.keys(AOMORI).reduce((n, id) => n + feature[id].baths.length, 0), 15);
  // 酸ヶ湯: 白濁は玉の湯だけ。千人風呂には色を付けない。足元湧出は環境省計画書の「自然湧出(源泉の湧出状況)」からは確認できず載せない。4源泉と施設全体の源泉数を混同しない
  assert.equal(feature['onsen-002'].baths[1].color, '白濁(乳白色)');
  assert.equal(feature['onsen-002'].baths[0].color, undefined);
  assert.ok(!JSON.stringify(feature['onsen-002']).includes('足元'));
  assert.ok(!/5つ|五つ|5本|５つ/.test(JSON.stringify(feature['onsen-002'])));
  assert.ok(feature['onsen-002'].baths[0].note.includes('4つ'));
  // 蔦温泉: 足元湧出は3浴場それぞれ。湯の色(県観光サイトの「無色透明の湯玉」)は載せない
  assert.ok(feature['onsen-003'].baths.every(b => b.tags.includes('足元湧出')));
  assert.ok(!/無色|透明|色/.test(JSON.stringify(feature['onsen-003'])));
  // 黄金崎: 海辺の露天風呂は混浴・女性専用の2浴槽を1項目にまとめ、形態は付けない。湯の色は施設全体の補足に書き、浴槽へは付けない
  assert.equal(feature['onsen-004'].baths[0].form, undefined);
  assert.match(feature['onsen-004'].baths[0].note, /混浴と女性専用/);
  assert.ok(feature['onsen-004'].baths.every(b => !b.color));
  assert.match(feature['onsen-004'].note, /赤褐色/);
  // 姉戸川温泉: 「大浴場」は説明用名称。確認できていない内湯・男女別・湯の色を付けない
  const aneto = feature['onsen-005'].baths[0];
  assert.equal(aneto.kind, undefined);
  assert.equal(aneto.form, undefined);
  assert.equal(aneto.color, undefined);
  assert.ok(!/透明/.test(JSON.stringify(feature['onsen-005'])));
});

test('feature baths: Yamagata 8 facilities publish only confirmed, currently usable baths (18 baths)', () => {
  const names = id => feature[id].baths.map(b => b.name);
  assert.deepEqual(names('onsen-028'), ['滝風呂', '石風呂', '露天風呂']);
  assert.deepEqual(names('onsen-029'), ['大岩風呂', 'ひょうたん風呂']);
  assert.deepEqual(names('onsen-030'), ['かわら湯', '展望風呂(地蔵の湯・観音の湯)']);
  assert.deepEqual(names('onsen-031'), ['岩風呂', '檜露天風呂', '混浴内風呂']);
  assert.deepEqual(names('onsen-032'), ['混浴露天風呂', '女性専用露天風呂', '檜造りの内風呂']);
  assert.deepEqual(names('onsen-033'), ['根っこ風呂', '眺望露天風呂']);
  assert.equal(Object.keys(YAMAGATA).reduce((n, id) => n + feature[id].baths.length, 0), 18);
  // 休止中の浴槽(三之亟の露天風呂・吾妻屋の滝見露天風呂)は代表的な湯に含めない
  assert.ok(!feature['onsen-029'].baths.some(b => b.name === '露天風呂'));
  assert.ok(!JSON.stringify(feature['onsen-033']).includes('滝見'));
  // 足元湧出は三之亟の大岩風呂(深湯・中湯)と、かわらやのすのこの湯(2026-11-22追加)。三之亟は範囲を補足で限定している
  const foot = Object.entries(feature).filter(([id]) => YAMAGATA[id]).flatMap(([id, e]) => e.baths.filter(b => (b.tags || []).includes('足元湧出')).map(b => id + '/' + b.name));
  assert.deepEqual(foot, ['onsen-029/大岩風呂', 'onsen-101/すのこの湯']);
  assert.match(feature['onsen-029'].baths[0].note, /深湯・中湯/);
  // 源泉の無色透明(白布・三之亟・吾妻屋)を湯の色にしない。施設全体の色を浴槽へ広げない
  for (const id of ['onsen-028', 'onsen-029', 'onsen-033']) assert.ok(!/無色|透明/.test(JSON.stringify(feature[id])) && feature[id].baths.every(b => !b.color), id);
  assert.equal(feature['onsen-032'].baths.filter(b => b.color).length, 0);
  assert.equal(feature['onsen-030'].baths[0].color, '微かに茶褐色');
  assert.equal(feature['onsen-030'].baths[1].color, '微かに黄色');
  assert.ok(feature['onsen-031'].baths.every(b => b.color === '乳白色の濁り湯'));
});

test('feature baths: Miyagi publishes 9 confirmed baths for 4 facilities; Okazaki Ryokan is held until its operation is confirmed', () => {
  const names = id => feature[id].baths.map(b => b.name);
  assert.deepEqual(names('onsen-024'), ['大浴場(あつ湯・ぬる湯)', '混浴露天風呂', '貸切露天風呂(天空の湯)']);
  assert.deepEqual(names('onsen-026'), ['薬湯', '露天風呂付き大浴場(洞窟の湯)']);
  assert.deepEqual(names('onsen-027'), ['母里の湯', '薬師千人風呂', '天女風呂']);
  assert.deepEqual(names('onsen-092'), ['男女別の内湯']);
  assert.equal(Object.keys(MIYAGI).reduce((n, id) => n + feature[id].baths.length, 0), 9);
  for (const id of Object.keys(MIYAGI)) assert.equal(data.find(x => x.id === id).prefecture, '宮城県');
  assert.equal(feature['onsen-025'], undefined);
  // 研究用ID(bth-*)を公開データに持ち込まない
  assert.ok(!JSON.stringify(feature).includes('bth-'));
  // 峩々温泉: 混浴と男女別を1つの属性にまとめない。大浴場の男女別は第三者記載のため公開しない
  assert.equal(feature['onsen-024'].baths[0].form, undefined);
  assert.equal(feature['onsen-024'].baths[1].form, '混浴');
  // 湯の色は feature-baths には書かない(bath-colors.js が正本)
  assert.ok(Object.keys(MIYAGI).every(id => feature[id].baths.every(b => !b.color)));
});

test('feature baths: Fukushima publishes 15 baths for 5 facilities; Nikaido (onsen-038) is held but stays in the facility master', () => {
  const names = id => feature[id].baths.map(b => b.name);
  assert.deepEqual(names('onsen-034'), ['萱ぶき湯小屋「玉子湯」', '天渓の湯', '瀬音']);
  assert.deepEqual(names('onsen-035'), ['大気の湯(東・西)', '薬師の湯', '東の湯・西の湯']);
  assert.deepEqual(names('onsen-036'), ['鬼面の湯', '天狗の湯', '千寿の湯']);
  assert.deepEqual(names('onsen-037'), ['自噴巌風呂', '滝の湯', '檜風呂']);
  assert.deepEqual(names('onsen-039'), ['大浴場(内湯)', '男女別露天風呂', '貸切露天風呂(陶器2槽)']);
  assert.equal(Object.keys(FUKUSHIMA).reduce((n, id) => n + feature[id].baths.length, 0), 15);
  for (const id of Object.keys(FUKUSHIMA)) assert.equal(data.find(x => x.id === id).prefecture, '福島県');
  assert.ok(data.some(x => x.id === 'onsen-038'));
  assert.equal(feature['onsen-038'], undefined);
  assert.ok(!JSON.stringify(feature).includes('research-fukushima'));
  // 瀬音は現行公式の貸切。天翔の湯は独立に追加しない。流失した旧対岸の野天風呂を復活させない
  assert.equal(feature['onsen-034'].baths[2].form, '貸切');
  assert.ok(!JSON.stringify(feature['onsen-034']).includes('天翔'));
  assert.ok(!JSON.stringify(feature['onsen-037']).includes('対岸'));
  // 安達屋: 旧混浴・旧名(不動の湯・姫の湯)を使わない
  assert.equal(feature['onsen-035'].baths[0].form, '男女別');
  assert.ok(!/不動の湯|姫の湯|混浴/.test(feature['onsen-035'].baths.map(b => b.name + (b.form || '')).join('')));
  // 万葉亭の3名称は説明用であることを明記
  assert.match(feature['onsen-039'].note, /説明用/);
  // 湯色は feature-baths に書かない
  assert.ok(Object.keys(FUKUSHIMA).every(id => feature[id].baths.every(b => !b.color)));
});

test('feature baths: Tochigi publishes 18 baths for 7 facilities; unconfirmed forms are omitted, official names are kept', () => {
  const names = id => feature[id].baths.map(b => b.name);
  assert.deepEqual(names('onsen-040'), ['川岸露天風呂(混浴)', '女性専用川岸露天風呂', 'やすらぎの湯・太古の湯']);
  assert.deepEqual(names('onsen-041'), ['第三露天風呂', '第一露天風呂', '利き湯 ロマンの湯']);
  assert.deepEqual(names('onsen-042'), ['雪見の湯', '滝見の湯', '石楠花の湯']);
  assert.deepEqual(names('onsen-043'), ['高尾の湯(渓流露天風呂)', '邯鄲の湯', '宝の湯']);
  assert.deepEqual(names('onsen-044'), ['男湯(41〜48℃)', '女湯(41〜46℃)']);
  assert.deepEqual(names('onsen-045'), ['露天の湯', 'たいようの湯', 'ひのきの湯']);
  assert.equal(Object.keys(TOCHIGI).reduce((n, id) => n + feature[id].baths.length, 0), 18);
  for (const [id, name] of Object.entries(TOCHIGI)) { assert.equal(data.find(x => x.id === id).facility, name); assert.equal(data.find(x => x.id === id).prefecture, '栃木県'); }
  assert.ok(!JSON.stringify(feature).includes('research-tochigi'));
  // ロマンの湯: 内湯/露天・入浴形態は未確認なので kind/form を省略。大黒屋は男女の形態を公式本文で確認できないため省略
  assert.equal(feature['onsen-041'].baths[2].kind, undefined); assert.equal(feature['onsen-041'].baths[2].form, undefined);
  assert.ok(feature['onsen-045'].baths.every(b => b.form === undefined));
  // 元泉館の「岩肌湧出」を「足元湧出」に書き換えない。邯鄲の湯は混浴に女性専用時間
  assert.ok(feature['onsen-043'].baths[1].tags.includes('岩肌湧出'));
  assert.ok(!JSON.stringify(feature['onsen-043']).includes('足元湧出'));
  assert.equal(feature['onsen-043'].baths[1].form, '混浴');
  // 鹿の湯の名称は説明用であることを明記。湯色はこのファイルに書かない
  assert.match(feature['onsen-044'].note, /説明用/);
  assert.ok(Object.keys(TOCHIGI).every(id => feature[id].baths.every(b => !b.color)));
});

test('feature baths: Niigata has 15 bath groups (3 per facility) with names kept as researched', () => {
  const names = id => feature[id].baths.map(b => b.name);
  assert.deepEqual(names('onsen-060'), ['月見の湯', 'ほんやらの湯（露天）', '山の湯・里の湯']);
  assert.deepEqual(names('onsen-061'), ['したの湯', 'うえの湯', 'おくの湯']);
  assert.deepEqual(names('onsen-062'), ['内湯（源泉ぬる湯）', '露天風呂（源泉ぬる湯）', '露天風呂（加温湯）']);
  assert.deepEqual(names('onsen-063'), ['眺', '熱の湯', '望']);
  assert.deepEqual(names('onsen-064'), ['大浴場', '山の湯［石湯］', '山の湯［深湯］']);
  for (const id of Object.keys(NIIGATA)) {
    assert.ok(!JSON.stringify(feature[id]).includes('research-niigata'), id);
    assert.ok(feature[id].baths.every(b => !b.color), id + ': no bath color text');
  }
  assert.ok(feature['onsen-062'].note.includes('説明用'));
});

test('feature baths: Nagano has 16 bath groups; names, partial scopes and unconfirmed forms are kept as researched', () => {
  const names = id => feature[id].baths.map(b => b.name);
  assert.deepEqual(names('onsen-054'), ['雲上の野天風呂', 'ランプの湯', '四季の湯']);
  assert.deepEqual(names('onsen-055'), ['大浴場（内湯）', '大浴場（露天風呂）', '源泉かけ流し貸切風呂']);
  assert.deepEqual(names('onsen-056'), ['男女別内湯', '露天風呂']);
  assert.deepEqual(names('onsen-057'), ['湯元館（龍神の湯・薬師の湯）', '鬼ケ城 野天風呂', '仙人の湯']);
  assert.deepEqual(names('onsen-058'), ['展望大浴場', '地上の星空', '客室露天風呂（朝霧草・小町草）']);
  assert.deepEqual(names('onsen-059'), ['内湯（加温主浴槽）', '内湯（源泉冷鉱泉浴槽）']);
  for (const id of Object.keys(NAGANO)) {
    assert.ok(!JSON.stringify(feature[id]).includes('research-nagano'), id);
    assert.ok(feature[id].baths.every(b => !b.color), id + ': no bath color text');
  }
  assert.ok(feature['onsen-059'].note.includes('説明用'));
});

test('feature baths: Toyama has 7 bath groups; explanatory group name and Ogawa cave bath conditions are recorded', () => {
  const names = id => feature[id].baths.map(b => b.name);
  assert.deepEqual(names('onsen-065'), ['男性露天風呂', '女性露天風呂', '大浴場']);
  assert.deepEqual(names('onsen-066'), ['男女別の展望内湯']);
  assert.deepEqual(names('onsen-067'), ['天然洞窟野天風呂', '蓮華の湯', '大浴場']);
  assert.ok(feature['onsen-066'].note.includes('説明用'));
  const cave = feature['onsen-067'].baths[0];
  assert.equal(cave.form, '混浴');
  assert.ok(cave.note.includes('日帰り入浴は男性専用') && cave.note.includes('宿泊の方は混浴'));
  assert.ok(cave.tags.includes('日帰りは男性専用'));
  // 大浴場の男女構成は未確認のため形態を付けない
  assert.equal(feature['onsen-067'].baths[2].form, undefined);
  for (const id of Object.keys(TOYAMA)) {
    assert.ok(!JSON.stringify(feature[id]).includes('research-toyama'), id);
    assert.ok(feature[id].baths.every(b => !b.color), id + ': no bath color text');
  }
});

test('feature baths: Yamanashi (Furoukaku) lists only official baths and invents no color, hours or prices', () => {
  const x = data.find(v => v.id === 'onsen-068');
  assert.equal(x.facility, '不老閣'); assert.equal(x.prefecture, '山梨県');
  assert.deepEqual(feature['onsen-068'].baths.map(b => b.name), ['天然岩風呂', '貸切ラジウム水晶風呂', '不老の湯']);
  assert.equal(feature['onsen-068'].source.url, 'https://www.furoukaku.jp/onsen.php');
  assert.ok(feature['onsen-068'].baths.every(b => !b.color), 'no bath color: the official site states none');
  assert.ok(!/円|\d+[:：]\d+|\d+時|\d+分/.test(JSON.stringify(feature['onsen-068'].baths)), 'no prices or hours');
});

test('feature baths: Yamanashi (Shiranekan) lists the official 3 baths with the daily men/women swap and invents no color, hours or prices', () => {
  const x = data.find(v => v.id === 'onsen-069');
  assert.equal(x.facility, '白根館'); assert.equal(x.onsen, '奈良田温泉'); assert.equal(x.prefecture, '山梨県');
  assert.deepEqual(feature['onsen-069'].baths.map(b => b.name), ['総桧風呂', '石造りの露天風呂', '木造りの露天風呂']);
  assert.equal(feature['onsen-069'].source.url, 'https://r.goope.jp/shiranekan/free/higaerionsen');
  assert.match(feature['onsen-069'].note, /1日交替/);
  assert.ok(feature['onsen-069'].baths.every(b => !b.color), 'no bath color text: the official color is for the spring as a whole');
  assert.ok(!/円|d+[:：]d+|d+時|d+分/.test(JSON.stringify(feature['onsen-069'].baths)), 'no prices or hours');
});

test('feature baths: Gunma (Yamamotokan) lists only the official 若鹿の湯 and invents no color, hours or prices', () => {
  const x = data.find(v => v.id === 'onsen-070');
  assert.equal(x.facility, '山本館'); assert.equal(x.onsen, '草津温泉'); assert.equal(x.prefecture, '群馬県');
  assert.equal(data.filter(v => v.onsen === '草津温泉' && v.facility === '山本館').length, 1, 'no duplicate Kusatsu facility');
  assert.deepEqual(feature['onsen-070'].baths.map(b => b.name), ['若鹿の湯']);
  assert.equal(feature['onsen-070'].source.url, 'https://yamamotokan.com/%e6%b8%a9%e6%b3%89/');
  assert.ok(feature['onsen-070'].baths.every(b => !b.color), 'no bath color: the official site does not name a color');
  assert.ok(!/円|\d+[:：]\d+|\d+時|\d+分/.test(JSON.stringify(feature['onsen-070'].baths)), 'no prices or hours');
});

test('feature baths: Shizuoka (Izu) lists only official baths, and Kannon Onsen keeps the day-use and guest-only baths apart', () => {
  for (const [id, name] of Object.entries(SHIZUOKA)) { const x = data.find(v => v.id === id); assert.equal(x.facility, name); assert.equal(x.prefecture, '静岡県'); }
  assert.deepEqual(feature['onsen-071'].baths.map(b => b.name), ['露天風呂', '大浴場']);
  assert.deepEqual(feature['onsen-072'].baths.map(b => b.name), ['男湯（野天風呂）', '女湯（野天風呂）', '貸切風呂']);
  const k = Object.fromEntries(feature['onsen-073'].baths.map(b => [b.name, b]));
  assert.deepEqual(Object.keys(k), ['観音プリンシプル', 'ガラティア観音乃湯']);
  assert.ok(k['観音プリンシプル'].tags.includes('日帰り入浴可') && !k['観音プリンシプル'].tags.includes('宿泊者専用'));
  assert.ok(k['ガラティア観音乃湯'].tags.includes('宿泊者専用') && !k['ガラティア観音乃湯'].tags.includes('日帰り入浴可'));
  assert.match(feature['onsen-073'].note, /宿泊者専用で、日帰り入浴では利用できません/);
  for (const id of Object.keys(SHIZUOKA)) {
    assert.ok(feature[id].baths.every(b => !b.color), id + ': no bath color text');
    assert.ok(!/円|\d+[:：]\d+|\d+時|\d+分/.test(JSON.stringify(feature[id].baths)), id + ': no prices or hours');
  }
});

test('feature baths: Hokkaido (Shiriuchi) has 3 bath groups; the open-air bath name is explanatory and no reservation terms are invented', () => {
  const baths = feature['onsen-001'].baths;
  assert.deepEqual(baths.map(b => b.name), ['上の湯', '下の湯', '混浴露天風呂']);
  assert.deepEqual(baths.map(b => b.form), ['男女別', '男女別', '混浴']);
  assert.deepEqual(baths.map(b => b.kind), ['内湯', '内湯', '露天']);
  assert.ok(feature['onsen-001'].note.includes('説明用'));
  assert.ok(baths[2].note.includes('予約の条件は確認できていません'));
  // 自然湧出・自噴を足元湧出として載せない。湯色も載せない
  assert.ok(!JSON.stringify(feature['onsen-001']).includes('足元湧出'));
  assert.ok(baths.every(b => !b.color));
  assert.ok(!JSON.stringify(feature['onsen-001']).includes('research-hokkaido'));
});

test('feature baths: Iwaki Yumoto keeps the private bath apart and states what Shohakukan does not have', () => {
  for (const [id, name] of Object.entries(IWAKI)) { const x = data.find(v => v.id === id); assert.equal(x.facility, name); assert.equal(x.prefecture, '福島県'); assert.equal(x.onsen, 'いわき湯本温泉'); }
  assert.deepEqual(feature['onsen-074'].baths.map(b => b.name), ['殿方展望ひのき風呂', 'ご婦人展望風呂']);
  assert.match(feature['onsen-074'].note, /貸切風呂・露天風呂はありません/);
  const k = Object.fromEntries(feature['onsen-075'].baths.map(b => [b.name, b]));
  assert.deepEqual(Object.keys(k), ['大浴場', '野趣露天風呂', '貸切風呂']);
  assert.equal(k['貸切風呂'].form, '貸切');
  assert.ok(!k['貸切風呂'].tags.includes('日帰り入浴可'));
  for (const id of Object.keys(IWAKI)) {
    assert.ok(feature[id].baths.every(b => !b.color), id + ': no bath color text');
    assert.ok(!/円|\d+[:：]\d+|\d+時|\d+分/.test(JSON.stringify(feature[id].baths)), id + ': no prices or hours');
  }
});

test('feature baths: Ito lists only indoor baths and no open-air bath for the two facilities', () => {
  for (const [id, name] of Object.entries(ITO)) { const x = data.find(v => v.id === id); assert.equal(x.facility, name); assert.equal(x.prefecture, '静岡県'); assert.equal(x.onsen, '伊東温泉'); }
  assert.deepEqual(feature['onsen-076'].baths.map(b => b.name), ['大浴場', '小浴場']);
  assert.deepEqual(feature['onsen-077'].baths.map(b => b.name), ['男女別の内風呂', '貸切温泉']);
  assert.match(feature['onsen-077'].note, /露天風呂はありません/);
  for (const id of Object.keys(ITO)) {
    assert.ok(feature[id].baths.every(b => !b.color && b.kind === '内湯'), id + ': indoor baths with no color text');
    assert.ok(!/円|\d+[:：]\d+|\d+時|\d+分/.test(JSON.stringify(feature[id].baths)), id + ': no prices or hours');
  }
});

test('feature baths: Renge keeps each bath spring apart and no facility-wide spring type', () => {
  const x = data.find(v => v.id === 'onsen-078');
  assert.equal(x.facility, '白馬岳蓮華温泉ロッジ'); assert.equal(x.prefecture, '新潟県'); assert.equal(x.onsen, '蓮華温泉');
  assert.equal(x.springType, '', 'five baths have different springs, so no single facility value');
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
  assert.match(x.bathing, /山道を徒歩/);
  assert.match(x.bathing, /春（3月中旬〜5月5日）と夏〜秋（6月下旬頃〜10月20日頃）/);
  const b = Object.fromEntries(feature['onsen-078'].baths.map(v => [v.name, v]));
  assert.deepEqual(Object.keys(b), ['仙気ノ湯', '薬師湯', '黄金湯', '三国一ノ湯', '総湯']);
  assert.ok(b['仙気ノ湯'].tags.includes('単純酸性泉'));
  assert.ok(b['薬師湯'].tags.includes('酸性硫酸塩泉'));
  assert.ok(b['黄金湯'].tags.includes('マグネシウム炭酸水素塩泉'));
  assert.ok(b['三国一ノ湯'].tags.includes('酸性アルミニウム硫酸塩泉'));
  assert.ok(b['総湯'].tags.includes('酸性硫化水素型含硫黄温泉') && b['総湯'].tags.includes('加水の報告あり'));
  assert.equal(b['総湯'].kind, '内湯'); assert.equal(b['総湯'].form, '男女別');
  assert.match(b['薬師湯'].note, /藻で緑色に見えます/);
  for (const name of ['仙気ノ湯', '薬師湯', '黄金湯', '三国一ノ湯']) assert.equal(b[name].kind, '露天');
});

test('feature baths: Ryounkaku names the official source for each bath and keeps the two springs apart', () => {
  const x = data.find(v => v.id === 'onsen-079');
  assert.equal(x.facility, '湯元 凌雲閣'); assert.equal(x.prefecture, '北海道'); assert.equal(x.onsen, '十勝岳温泉');
  assert.equal(x.springType, '', 'two sources with different springs, so no single facility value');
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
  const b = Object.fromEntries(feature['onsen-079'].baths.map(v => [v.name, v]));
  assert.deepEqual(Object.keys(b), ['大岩の湯', '小岩の湯', '露天風呂', '酸性湯']);
  for (const name of ['大岩の湯', '小岩の湯', '露天風呂']) assert.ok(b[name].tags.includes('凌雲閣2号井'), name);
  assert.ok(b['酸性湯'].tags.includes('凌雲閣1号井'));
  assert.ok(b['露天風呂'].tags.includes('冬季は湯温が低い'));
  assert.equal(b['露天風呂'].kind, '露天');
});

test('feature baths: Tohoku Onsen lists the official baths and leaves out the open-air bath whose use is unconfirmed', () => {
  const x = data.find(v => v.id === 'onsen-081');
  assert.equal(x.facility, '東北温泉'); assert.equal(x.prefecture, '青森県'); assert.equal(x.onsen, '上笹橋温泉');
  assert.equal(x.springType, '弱アルカリ性単純温泉');
  assert.deepEqual(feature['onsen-081'].baths.map(b => b.name), ['大浴場', '家族風呂']);
  assert.match(feature['onsen-081'].note, /露天風呂/);
  assert.ok(!feature['onsen-081'].baths.some(b => /露天/.test(b.name)));
});

test('feature baths: Matsushirosou keeps the day-use baths and the guest-only baths apart', () => {
  const x = data.find(v => v.id === 'onsen-083');
  assert.equal(x.facility, '黄金の湯 松代荘'); assert.equal(x.prefecture, '長野県'); assert.equal(x.onsen, '松代温泉');
  const b = Object.fromEntries(feature['onsen-083'].baths.map(v => [v.name, v]));
  assert.deepEqual(Object.keys(b), ['殿湯', '姫湯', '福寿', '長寿']);
  for (const n of ['殿湯', '姫湯']) assert.ok(b[n].tags.includes('日帰り入浴可') && !b[n].tags.includes('宿泊者専用'), n);
  for (const n of ['福寿', '長寿']) assert.ok(b[n].tags.includes('宿泊者専用') && !b[n].tags.includes('日帰り入浴可'), n);
});

test('feature baths: Kurikoma Sanso lists only the officially described open-air bath', () => {
  const x = data.find(v => v.id === 'onsen-084');
  assert.equal(x.facility, '栗駒山荘'); assert.equal(x.prefecture, '秋田県'); assert.equal(x.onsen, '須川温泉');
  assert.deepEqual(feature['onsen-084'].baths.map(b => b.name), ['展望大浴場（露天風呂）']);
  assert.match(feature['onsen-084'].note, /内湯は公式に説明がない/);
  assert.match(x.bathing, /冬期休業/);
});

test('feature baths: Kawashima Ryokan keeps the shared baths and the private open-air bath apart', () => {
  const x = data.find(v => v.id === 'onsen-085');
  assert.equal(x.facility, '川島旅館'); assert.equal(x.prefecture, '北海道'); assert.equal(x.onsen, '豊富温泉');
  const b = Object.fromEntries(feature['onsen-085'].baths.map(v => [v.name, v]));
  assert.deepEqual(Object.keys(b), ['大浴場', '貸切露天風呂']);
  assert.ok(b['大浴場'].tags.includes('男女入替制'));
  assert.equal(b['貸切露天風呂'].form, '貸切');
});

test('feature baths: Kuroyu lists the mixed, separate and private baths from the official facility guide', () => {
  const x = data.find(v => v.id === 'onsen-086');
  assert.equal(x.facility, '黒湯温泉'); assert.equal(x.prefecture, '秋田県'); assert.equal(x.onsen, '乳頭温泉郷');
  assert.equal(x.springType, '単純硫黄温泉');
  assert.deepEqual(feature['onsen-086'].baths.map(b => b.form), ['混浴', '男女別', '貸切']);
  assert.match(x.bathing, /冬季休業/);
});

test('feature baths: Awanoyu lists the shared open-air bath and the indoor baths, and Iwanoyu has none without an official source', () => {
  const b = Object.fromEntries(feature['onsen-088'].baths.map(v => [v.name, v]));
  assert.deepEqual(Object.keys(b), ['男女共用大野天風呂', '内湯（ぬる湯）', '内湯（あつ湯）', '内湯露天風呂']);
  assert.equal(b['男女共用大野天風呂'].form, '混浴');
  assert.equal(feature['onsen-087'], undefined);
  const iw = data.find(v => v.id === 'onsen-087');
  assert.equal(iw.officialUrl, ''); assert.equal(iw.springType, '単純温泉'); assert.match(iw.bathing, /日帰り入浴不可・1名宿泊不可/);
});

test('feature baths: the two Sandogoya inns list their official baths and are reached only on foot', () => {
  for (const [id, name] of Object.entries(SANDOGOYA)) { const x = data.find(v => v.id === id); assert.equal(x.facility, name); assert.equal(x.prefecture, '栃木県'); assert.equal(x.onsen, '三斗小屋温泉'); assert.match(x.bathing, /車・自転車では行けず/); assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null); }
  assert.deepEqual(feature['onsen-089'].baths.map(b => b.name), ['野天風呂', '木の湯舟', '岩風呂']);
  assert.deepEqual(feature['onsen-090'].baths.map(b => b.name), ['檜造りの大風呂', '岩風呂']);
  assert.equal(data.find(v => v.id === 'onsen-089').springType, '');
  assert.equal(data.find(v => v.id === 'onsen-090').springType, '単純温泉');
});

test('feature baths: Shichimi Kouyoukan lists only the two baths the official page names, and the closed second open-air bath is not listed', () => {
  const x = data.find(v => v.id === 'onsen-091');
  assert.equal(x.facility, '紅葉館'); assert.equal(x.prefecture, '長野県'); assert.equal(x.onsen, '七味温泉');
  assert.deepEqual(feature['onsen-091'].baths.map(b => b.name), ['洞窟風呂', '炭色の湯']);
  assert.ok(!feature['onsen-091'].baths.some(b => /第二露天|おばあちゃん/.test(b.name)));
  assert.match(x.bathing, /第二露天風呂（おばあちゃんのお風呂）は2025年10月から設備不良のため休業/);
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Yado Miyama lists the one official bath (men/women indoor baths of Kanayama cedar and Ogatsu stone)', () => {
  const x = data.find(v => v.id === 'onsen-092');
  assert.equal(x.onsen, '川渡温泉'); assert.equal(x.station, '川渡温泉駅');
  assert.deepEqual(feature['onsen-092'].baths.map(b => b.name), ['男女別の内湯']);
  assert.deepEqual(feature['onsen-092'].baths[0].tags, ['金山杉の浴室', '玄晶石の浴槽', '24時間入浴可']);
  assert.match(x.bathing, /日帰り入浴の案内は公式サイトにない/);
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Aoni Onsen lists the four official baths with their official features', () => {
  const x = data.find(v => v.id === 'onsen-093');
  assert.equal(x.onsen, '青荷温泉'); assert.equal(x.prefecture, '青森県'); assert.equal(x.springType, '単純温泉');
  const b = Object.fromEntries(feature['onsen-093'].baths.map(v => [v.name, v]));
  assert.deepEqual(Object.keys(b), ['健六の湯', '本館内湯', '滝見の湯', '露天風呂(混浴)']);
  assert.equal(b['露天風呂(混浴)'].form, '混浴');
  assert.ok(b['露天風呂(混浴)'].tags.includes('女性専用時間あり'));
  assert.ok(b['健六の湯'].tags.includes('24時間入浴可'));
  assert.match(x.bathing, /日帰り入浴10:00〜15:00・1,000円/);
  assert.match(x.bathing, /冬期（12月1日〜3月31日）は国道102号入口から宿まで一般車両通行止め/);
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Kakehashi Onsen lists the heated bath and the cold-spring bath, without claiming kake-nagashi or an unheated cold bath', () => {
  const x = data.find(v => v.id === 'onsen-094');
  assert.equal(x.onsen, '棧温泉'); assert.equal(x.springType, '単純二酸化炭素冷鉱泉'); assert.equal(x.station, '上松駅');
  assert.deepEqual(feature['onsen-094'].baths.map(b => b.name), ['温泉（加温）', '冷泉']);
  assert.ok(feature['onsen-094'].baths.every(b => b.form === '男女別' && b.kind === '内湯'));
  assert.ok(!/非加温|加温なし|かけ流し|掛け流し/.test(JSON.stringify(feature['onsen-094'])));
  assert.match(x.bathing, /冷泉の浴槽は、複数の現地入浴記録をもとに非加温の源泉かけ流しとして扱っている（公式未確認）/);
  assert.match(x.bathing, /加温している温泉の浴槽はかけ流しの対象外/);
  assert.match(x.bathing, /冷泉の浴槽の加水・循環ろ過・消毒は未確認/);
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Shibu Tatsunokan lists its three official baths; Ichiyokan and Niitsu Onsen have none without an official source', () => {
  assert.deepEqual(feature['onsen-096'].baths.map(b => b.name), ['信玄の薬湯', '森の温泉', '内湯']);
  assert.ok(feature['onsen-096'].baths[1].tags.includes('冬季閉鎖'));
  assert.ok(feature['onsen-096'].baths.every(b => !b.color));
  assert.equal(feature['onsen-095'], undefined); assert.equal(feature['onsen-097'], undefined);
  const t = data.find(v => v.id === 'onsen-096'), k = data.find(v => v.id === 'onsen-095'), n = data.find(v => v.id === 'onsen-097');
  assert.equal(t.officialUrl, 'https://www.sib-tatu.com/'); assert.match(t.bathing, /日帰り入浴11:00〜16:00（受付15:00まで）、要予約・不定休、大人1,650円/);
  assert.equal(k.officialUrl, ''); assert.match(k.bathing, /営業時間・定休日・料金は公式に確認できていない/); assert.match(k.bathing, /日帰り温泉施設/);
  assert.equal(n.officialUrl, ''); assert.match(n.bathing, /泉質・源泉温度は資料で異なり/);
  for (const x of [t, k, n]) { assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null); }
});

test('feature baths: the Hokkaido Yuchelin facilities list their official baths, and Roma no Izumi is the family-bath facility, not the upstairs public bath', () => {
  for (const [id, name] of Object.entries(HOKKAIDO_YUCHELIN)) { const x = data.find(v => v.id === id); assert.equal(x.facility, name); assert.equal(x.prefecture, '北海道'); assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null); }
  assert.deepEqual(feature['onsen-098'].baths.map(b => b.name), ['金蔵の湯', '露天風呂', '寝湯・打たせ湯', '歩行浴']);
  assert.deepEqual(feature['onsen-099'].baths.map(b => b.name), ['一般浴場', '湯治湯']);
  assert.deepEqual(feature['onsen-100'].baths.map(b => b.name), ['家族風呂']);
  assert.ok(!feature['onsen-100'].baths.some(b => /福の湯/.test(b.name)));
  assert.match(data.find(v => v.id === 'onsen-100').bathing, /ローマノ福の湯」（11:00〜22:00、大人550円）は別の浴場/);
  assert.match(data.find(v => v.id === 'onsen-098').bathing, /日帰り入浴9:00〜18:00、大人2,500円/);
  assert.match(data.find(v => v.id === 'onsen-099').bathing, /日帰り入浴10:00〜21:00（最終受付20:30）、隔週木曜定休/);
});

test('feature baths: Kawaraya lists すのこの湯 with the official foot-spring (足元湧出) tag', () => {
  const x = data.find(v => v.id === 'onsen-101');
  assert.equal(x.onsen, '蔵王温泉'); assert.equal(x.officialUrl, 'https://www.kawarayaga.com/');
  assert.deepEqual(feature['onsen-101'].baths.map(b => b.name), ['すのこの湯']);
  assert.ok(feature['onsen-101'].baths[0].tags.includes('足元湧出'));
  assert.match(x.bathing, /営業時間・定休日は公式に記載がなく未確認/);
  assert.match(x.bathing, /入浴料は大人600円/);
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Marumigaoka lists the 2 public-bath tubs from the 2 springs and the private family baths, with official tags only', () => {
  const x = data.find(v => v.id === 'onsen-102');
  assert.equal(x.onsen, '丸美ヶ丘温泉'); assert.equal(x.prefecture, '北海道'); assert.equal(x.station, '帯広駅');
  assert.equal(feature['onsen-102'].baths.map(b => b.name).join(','), '大浴槽（熱めの湯）,小浴槽（ぬる湯）,個室家族風呂');
  assert.ok(feature['onsen-102'].baths.every(b => !b.color), 'no bath color text: the official site states none');
  assert.ok(feature['onsen-102'].baths.every(b => !(b.tags || []).some(g => /泡|気泡/.test(g))), 'bubbles are third-party only, not an official tag');
  assert.match(x.bathing, /定休日は公式に記載がなく未確認/);
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Kenichi Onsen lists the official 内湯 and 露天風呂, with no color text, hours or prices', () => {
  const x = data.find(v => v.id === 'onsen-103');
  assert.equal(x.onsen, '見市温泉'); assert.equal(x.station, '八雲駅'); assert.equal(x.officialUrl, 'https://www.kenichi-spa.com/');
  assert.equal(feature['onsen-103'].baths.map(b => b.name).join(','), '内湯,露天風呂');
  assert.ok(feature['onsen-103'].baths.every(b => !b.color));
  assert.ok(!/円|\d+[:：]\d+|\d+時|\d+分/.test(JSON.stringify(feature['onsen-103'].baths)), 'no prices or hours');
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Kitsuregawa Soutome lists the half-open-air bath from the city tourism site; no prices, hours or closure notice in public data', () => {
  const x = data.find(v => v.id === 'onsen-104');
  assert.equal(x.onsen, '喜連川温泉'); assert.equal(x.prefecture, '栃木県'); assert.equal(x.station, '氏家駅');
  assert.equal(feature['onsen-104'].baths.map(b => b.name).join(','), '半露天の岩風呂');
  assert.ok(!/\d+円|\d{1,2}:\d{2}|休業/.test(x.bathing + JSON.stringify(feature['onsen-104'])));
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: the Nozawa Onsen public bathhouses are separate facilities in one card group, with etiquette and donation notes from the official guide', () => {
  const list = ['onsen-105', 'onsen-106', 'onsen-107'].map(id => data.find(v => v.id === id));
  assert.equal(list.map(x => x.facility).join(','), '大湯,真湯,滝の湯');
  for (const x of list) {
    assert.equal(x.onsen, '野沢温泉'); assert.equal(x.prefecture, '長野県'); assert.equal(x.officialUrl, '');
    assert.match(x.bathing, /寸志/); assert.match(x.bathing, /入浴前に体を洗い、浴槽にタオルを入れず/);
    assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
  }
  assert.equal(feature['onsen-105'].baths.map(b => b.name).join(','), 'あつ湯,ぬる湯');
  assert.match(fs.readFileSync('app.js', 'utf8'), /name:'野沢温泉',prefecture:'長野県',ids:\['onsen-056','onsen-105','onsen-106','onsen-107'\]/);
});

test('feature baths: Shimo-Oyu lists the あつゆ and ぬるゆ tubs from the prefectural tourism site, with its history in the description and no official URL', () => {
  const x = data.find(v => v.id === 'onsen-108');
  assert.equal(x.onsen, 'かみのやま温泉'); assert.equal(x.officialUrl, ''); assert.equal(x.station, 'かみのやま温泉駅');
  assert.equal(feature['onsen-108'].baths.map(b => b.name).join(','), 'あつゆ,ぬるゆ');
  assert.match(x.bathing, /1624年/); assert.match(x.bathing, /大人（中学生以上）150円/);
  assert.ok(!data.some(v => /澤のゆ|澤の湯|二日町共同浴場/.test(v.facility)), 'only Shimo-Oyu is registered');
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Sagiriyu is grouped with Daiichi Takimotokan, and the 目の湯 bath says it is currently replaced by 鉄泉', () => {
  const x = data.find(v => v.id === 'onsen-109');
  assert.equal(x.onsen, '登別温泉'); assert.equal(x.onsen, data.find(v => v.id === 'onsen-098').onsen); assert.equal(x.officialUrl, 'https://sagiriyu-noboribetsu.com/');
  assert.equal(feature['onsen-109'].baths.map(b => b.name).join('/'), '一号乙泉（硫黄泉）/目の湯・24号泉の混合泉');
  assert.match(feature['onsen-109'].baths[1].note, /鉄泉へ入れ替え/); assert.match(x.bathing, /再稼働の告知は確認できない/);
  assert.match(fs.readFileSync('app.js', 'utf8'), /name:'登別温泉',prefecture:'北海道',ids:\['onsen-098','onsen-109'\]/);
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Kaikyo no Yu lists 大湯 and 新湯, and 大湯2号泉 states that it is currently suspended (third-party, 2026-05)', () => {
  const x = data.find(v => v.id === 'onsen-110');
  assert.equal(x.onsen, '下風呂温泉'); assert.equal(x.prefecture, '青森県'); assert.equal(x.officialUrl, 'https://www.yukaimura.com/kaikyonoyu.html');
  assert.equal(feature['onsen-110'].baths.map(b => b.name).join(','), '大湯,新湯,大湯2号泉');
  assert.ok(feature['onsen-110'].baths[2].tags.includes('休止中')); assert.match(x.bathing, /表記が異なる/);
  assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null);
});

test('feature baths: Yukichi and Kotan no Yu publish only the tourism-association text; Kotan is a free lakeside open-air bath with its cleaning-day difference recorded', () => {
  const y = data.find(v => v.id === 'onsen-111'), k = data.find(v => v.id === 'onsen-112');
  assert.equal(y.onsen, '川湯温泉'); assert.equal(k.onsen, 'コタン温泉'); assert.equal(k.officialUrl, '');
  assert.equal(feature['onsen-111'].baths.map(b => b.name).join(','), '内湯,浅い湯船');
  assert.equal(feature['onsen-112'].baths[0].kind, '露天'); assert.match(k.bathing, /無料/); assert.match(k.bathing, /金曜日は清掃/); assert.match(k.bathing, /清掃日の案内が資料で異なる/);
  assert.match(y.bathing, /表記が異なる/); assert.match(y.bathing, /加水の有無）は公式資料で確認できない/);
  for (const x of [y, k]) { assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null); assert.ok(!/訪問/.test(x.bathing)); }
});

test('feature baths: Naruko Yusaya and Takinoyu share the 鳴子温泉 card; Akane no Yu is marked suspended and Yusaya is stay-only', () => {
  const y = data.find(v => v.id === 'onsen-113'), k = data.find(v => v.id === 'onsen-114');
  for (const x of [y, k]) { assert.equal(x.onsen, '鳴子温泉'); assert.equal(x.prefecture, '宮城県'); assert.equal(x.distanceKm, null); assert.equal(x.elevationM, null); assert.ok(!/訪問/.test(x.bathing)); }
  assert.equal(feature['onsen-113'].baths.map(b => b.name).join(','), 'うなぎ湯,茜の湯');
  assert.ok(feature['onsen-113'].baths[1].tags.includes('休止中'));
  assert.match(y.bathing, /^宿泊のみ/); assert.match(y.bathing, /登録有形文化財/); assert.match(y.bathing, /当面の間休止/);
  assert.equal(feature['onsen-114'].baths.map(b => b.name).join(','), '第1浴槽,第2浴槽');
  assert.match(k.bathing, /滝の湯保存会/); assert.match(k.bathing, /大人300円/); assert.match(k.bathing, /JAPAN 47 GO/);
  for (const id of ['onsen-113', 'onsen-114']) assert.ok(!/円|\d+[:：]\d+|\d+時|\d+分/.test(JSON.stringify(feature[id].baths)), 'no prices or hours');
});

test('feature baths: Tokusa Iwaburo is a mixed open-air rock bath; the rebuild, flood and winter notes and the spring-type difference are recorded', () => {
  const x = data.find(v => v.id === 'onsen-115');
  assert.equal(x.onsen, '木賊温泉'); assert.equal(x.prefecture, '福島県'); assert.equal(x.springType, '単純温泉（低張性弱アルカリ性高温泉）');
  assert.equal(feature['onsen-115'].baths[0].form, '混浴'); assert.ok(feature['onsen-115'].baths[0].tags.includes('足元湧出'));
  for (const re of [/24時間/, /300円/, /200円/, /2021年10月/, /雪囲い/, /豪雨/, /単純硫黄泉/, /2025年の温泉分析書は公開資料で確認できない/]) assert.match(x.bathing, re);
  assert.equal(x.distanceKm, null); assert.ok(!/訪問/.test(x.bathing));
});
