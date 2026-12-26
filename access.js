// 最寄り駅から施設までの「道のり」と「獲得標高」の目安。施設ID(data.js の id)をキーにする。駅名は data.js の station。
//   km       最寄り駅から施設までの道のり(km)。自転車で走れる車道だけを通る最短経路
//   climbM   駅から施設へ向かうときの獲得標高(m)。上りの合計で、駅と施設の標高差でも、上りと下りの差でもない
//   hub      バス・送迎の起点が最寄り駅と違う施設だけに書く、起点の駅と、そこからの km・climbM
//   to       施設まで道路が無いときの、計算の終点(船着き場など)
// 計算日: 2026-12-27。経路は BRouter(OpenStreetMap の道路)、標高は国土地理院の標高タイル。
// 冬季閉鎖・通行止めの確認はしていないので、画面には「目安」と明記する。
// 駅の選び方・計算方法・値の無い施設・出典は docs/access-estimates.md。data.js の distanceKm・elevationM は使わない(全施設 null)。
window.ONSEN_ACCESS = {
  'onsen-001': { km: 19.8, climbM: 83 }, // 知内温泉旅館（木古内駅）
  'onsen-002': { km: 28.2, climbM: 975 }, // 酸ヶ湯温泉旅館（青森駅）
  'onsen-003': { km: 37.4, climbM: 586 }, // 蔦温泉旅館（七戸十和田駅）
  'onsen-004': { km: 1.4, climbM: 9, hub: { station: 'ウェスパ椿山駅', km: 3, climbM: 7 } }, // 黄金崎不老ふ死温泉（艫作駅）
  'onsen-005': { km: 0.1, climbM: 0 }, // 姉戸川温泉（小川原駅）
  'onsen-006': { km: 18.5, climbM: 580, hub: { station: '盛岡駅', km: 40.9, climbM: 794 } }, // 峡雲荘（北森駅）
  'onsen-007': { km: 16.6, climbM: 172, hub: { station: '新花巻駅', km: 22.9, climbM: 182 } }, // 藤三旅館（花巻駅）
  'onsen-008': { km: 12.6, climbM: 121, hub: { station: '新花巻駅', km: 18.9, climbM: 132 } }, // 山水閣（花巻駅）
  'onsen-009': { km: 22, climbM: 572, hub: { station: '北上駅', km: 28.4, climbM: 607 } }, // 元湯夏油（横川目駅）
  'onsen-010': { km: 15, climbM: 605 }, // 石塚旅館（赤渕駅）
  'onsen-011': { km: 0, climbM: 0 }, // ほっとゆだ（ほっとゆだ駅）
  'onsen-012': { km: 31, climbM: 1325, hub: { station: '盛岡駅', km: 56.2, climbM: 1446 } }, // 彩雲荘（松尾八幡平駅）
  'onsen-013': { km: 27, climbM: 615, hub: { station: '田沢湖駅', km: 41.2, climbM: 667 } }, // 新玉川温泉（上桧木内駅）
  'onsen-014': { km: 27.2, climbM: 647, hub: { station: '田沢湖駅', km: 41.5, climbM: 699 } }, // 玉川温泉（上桧木内駅）
  'onsen-015': { km: 17.3, climbM: 513 }, // 鶴の湯温泉（田沢湖駅）
  'onsen-016': { km: 17.7, climbM: 604 }, // 妙乃湯（田沢湖駅）
  'onsen-017': { km: 16.7, climbM: 214 }, // 元湯雄山閣（男鹿駅）
  'onsen-018': { km: 24.4, climbM: 844, hub: { station: '鹿角花輪駅', km: 29.1, climbM: 877 } }, // 後生掛温泉旅館（八幡平駅）
  'onsen-019': { km: 18.5, climbM: 253, hub: { station: '湯沢駅', km: 30.1, climbM: 329 } }, // 鷹の湯温泉（横堀駅）
  'onsen-020': { km: 27.7, climbM: 1021 }, // 源泉・秘湯の宿 ふけの湯（八幡平駅）
  'onsen-021': { km: 23.7, climbM: 604, hub: { station: '湯沢駅', km: 29.2, climbM: 670 } }, // 奥山旅館（横堀駅）
  'onsen-022': { km: 20.3, climbM: 539 }, // 川原毛大湯滝（横堀駅）
  'onsen-023': { km: 0.5, climbM: 5 }, // 湯瀬ホテル（湯瀬温泉駅）
  'onsen-024': { km: 25.2, climbM: 876, hub: { station: '白石蔵王駅', km: 30.7, climbM: 950 } }, // 峩々温泉（東白石駅）
  'onsen-025': { km: 21, climbM: 486 }, // 岡崎旅館（東白石駅）
  'onsen-026': { km: 8, climbM: 188 }, // 時音の宿 湯主一條（白石蔵王駅）
  'onsen-027': { km: 0.4, climbM: 6 }, // 旅館大沼（鳴子御殿湯駅）
  'onsen-028': { km: 19, climbM: 625 }, // 東屋（米沢駅）
  'onsen-029': { km: 2.8, climbM: 24 }, // 湯守の宿三之亟（赤倉温泉駅）
  'onsen-030': { km: 23.2, climbM: 432, hub: { station: '新庄駅', km: 26.7, climbM: 547 } }, // 湯宿元河原湯（舟形駅）
  'onsen-031': { km: 4.1, climbM: 253 }, // 福島屋（峠駅）
  'onsen-032': { km: 8, climbM: 651 }, // 桝形屋（峠駅）
  'onsen-033': { km: 21, climbM: 926 }, // 吾妻屋（米沢駅）
  'onsen-034': { km: 10.6, climbM: 580, hub: { station: '福島駅', km: 15.7, climbM: 637 } }, // 旅館玉子湯（庭坂駅）
  'onsen-035': { km: 11.1, climbM: 619, hub: { station: '福島駅', km: 16.2, climbM: 676 } }, // 安達屋旅館（庭坂駅）
  'onsen-036': { km: 24.7, climbM: 981, hub: { station: '福島駅', km: 29.8, climbM: 1115 } }, // 野地温泉ホテル（安達駅）
  'onsen-037': { km: 15.6, climbM: 410, hub: { station: '新白河駅', km: 40.5, climbM: 740 } }, // 柏屋旅館（湯野上温泉駅）
  'onsen-038': { km: 13.6, climbM: 780 }, // 旅館二階堂（庭坂駅）
  'onsen-039': { km: 16, climbM: 220 }, // 御宿 万葉亭（猪苗代駅）
  'onsen-040': { km: 13.8, climbM: 204, hub: { station: '那須塩原駅', km: 23.1, climbM: 391 } }, // 明賀屋本館（上三依塩原温泉口駅）
  'onsen-041': { km: 39.1, climbM: 1083, hub: { station: '鬼怒川温泉駅', km: 47, climbM: 1210 } }, // 加仁湯（川治温泉駅）
  'onsen-042': { km: 38.6, climbM: 1032, hub: { station: '鬼怒川温泉駅', km: 46.4, climbM: 1159 } }, // 八丁の湯（川治温泉駅）
  'onsen-043': { km: 11.7, climbM: 348, hub: { station: '那須塩原駅', km: 30.7, climbM: 638 } }, // 秘湯の宿 元泉館（上三依塩原温泉口駅）
  'onsen-044': { km: 15.1, climbM: 511, hub: { station: '那須塩原駅', km: 21.5, climbM: 563 } }, // 那須 鹿の湯（黒田原駅）
  'onsen-045': { km: 19.1, climbM: 344 }, // 大黒屋（那須塩原駅）
  'onsen-046': { km: 10.7, climbM: 313, hub: { station: '上毛高原駅', km: 24.8, climbM: 520 } }, // 汪泉閣（湯檜曽駅）
  'onsen-047': { km: 21.9, climbM: 417 }, // 長寿館（上毛高原駅）
  'onsen-048': { km: 15, climbM: 430 }, // 鍾寿館（中之条駅）
  'onsen-049': { km: 16, climbM: 470 }, // 積善館（中之条駅）
  'onsen-050': { km: 13.7, climbM: 646 }, // 大阪屋旅館（長野原草津口駅）
  'onsen-051': { km: 13.9, climbM: 646 }, // 大滝乃湯（長野原草津口駅）
  'onsen-052': { km: 32.5, climbM: 1361 }, // 日進館（万座・鹿沢口駅）
  'onsen-053': { km: 14, climbM: 236 }, // 湯宿 三河屋（上毛高原駅）
  'onsen-054': { km: 17.2, climbM: 1308, hub: { station: '佐久平駅', km: 22.6, climbM: 1297 } }, // ランプの宿高峰温泉（小諸駅）
  'onsen-055': { km: 1.3, climbM: 0 }, // 中棚荘（小諸駅）
  'onsen-056': { km: 4.9, climbM: 253, hub: { station: '飯山駅', km: 13.2, climbM: 280 } }, // 奈良屋旅館（上境駅）
  'onsen-057': { km: 26.2, climbM: 788 }, // 湯元齋藤旅館（新島々駅）
  'onsen-058': { km: 0.7, climbM: 34 }, // 七草の湯（別所温泉駅）
  'onsen-059': { km: 3.8, climbM: 146 }, // 神乃湯（下諏訪駅）
  'onsen-060': { km: 10.1, climbM: 276 }, // ひなの宿ちとせ（まつだい駅）
  'onsen-061': { km: 14.3, climbM: 233, hub: { station: '浦佐駅', km: 20.6, climbM: 233 } }, // 自在館（小出駅）
  'onsen-062': { km: 10.6, climbM: 401 }, // 貝掛温泉（越後湯沢駅）
  'onsen-063': { km: 2.8, climbM: 6 }, // 瀬波グランドホテルはぎのや（村上駅）
  'onsen-064': { km: 19.7, climbM: 104 }, // 嵐渓荘（東三条駅）
  'onsen-065': { km: 9.7, climbM: 148, to: '小牧港', hub: { station: '新高岡駅', km: 21.5, climbM: 200 } }, // 大牧温泉観光旅館（福野駅）
  'onsen-067': { km: 11.5, climbM: 234, hub: { station: '黒部宇奈月温泉駅', km: 17.7, climbM: 211 } }, // ホテルおがわ（泊駅）
  'onsen-068': { km: 18.1, climbM: 503, hub: { station: '韮崎駅', km: 25.2, climbM: 706 } }, // 不老閣（信濃川上駅）
  'onsen-069': { km: 37.6, climbM: 717 }, // 白根館（下部温泉駅）
  'onsen-070': { km: 13.5, climbM: 646 }, // 山本館（長野原草津口駅）
  'onsen-071': { km: 11.6, climbM: 163 }, // 川端の宿 湯本館（修善寺駅）
  'onsen-072': { km: 18.7, climbM: 276 }, // 野天風呂 山の家（蓮台寺駅）
  'onsen-073': { km: 7.5, climbM: 216, hub: { station: '伊豆急下田駅', km: 12.6, climbM: 249 } }, // 観音温泉（稲梓駅）
  'onsen-074': { km: 0.8, climbM: 0 }, // 松柏館（湯本駅）
  'onsen-075': { km: 0.6, climbM: 0 }, // 旅館こいと（湯本駅）
  'onsen-076': { km: 0.9, climbM: 0 }, // 東海館（伊東駅）
  'onsen-077': { km: 0.9, climbM: 0 }, // ケイズハウス伊東温泉（伊東駅）
  'onsen-078': { km: 20.8, climbM: 1312 }, // 白馬岳蓮華温泉ロッジ（平岩駅）
  'onsen-079': { km: 18.9, climbM: 1058 }, // 湯元 凌雲閣（上富良野駅）
  'onsen-080': { km: 22.2, climbM: 505 }, // 滝川屋旅館（猪苗代駅）
  'onsen-081': { km: 0.5, climbM: 6 }, // 東北温泉（乙供駅）
  'onsen-082': { km: 6.6, climbM: 14 }, // ニュー温泉閣ホテル（豊富駅）
  'onsen-083': { km: 7.9, climbM: 8, hub: { station: '長野駅', km: 9.8, climbM: 12 } }, // 黄金の湯 松代荘（篠ノ井駅）
  'onsen-084': { km: 46.4, climbM: 1188 }, // 栗駒山荘（一ノ関駅）
  'onsen-085': { km: 6.6, climbM: 14 }, // 川島旅館（豊富駅）
  'onsen-086': { km: 18.6, climbM: 689 }, // 黒湯温泉（田沢湖駅）
  'onsen-087': { km: 9.4, climbM: 331 }, // 花仙庵 岩の湯（須坂駅）
  'onsen-088': { km: 27, climbM: 849 }, // 泡の湯旅館（新島々駅）
  'onsen-092': { km: 3.1, climbM: 15 }, // 山ふところの宿 みやま（川渡温泉駅）
  'onsen-093': { km: 21.1, climbM: 542 }, // ランプの宿 青荷温泉（黒石駅）
  'onsen-094': { km: 2.8, climbM: 30 }, // 棧温泉旅館（上松駅）
  'onsen-095': { km: 8, climbM: 9, hub: { station: '長野駅', km: 10, climbM: 12 } }, // 一陽館（篠ノ井駅）
  'onsen-096': { km: 17.9, climbM: 891 }, // 渋・辰野館（茅野駅）
  'onsen-097': { km: 1.1, climbM: 0 }, // 新津温泉（新津駅）
  'onsen-098': { km: 7.5, climbM: 217 }, // 第一滝本館（登別駅）
  'onsen-099': { km: 7, climbM: 20 }, // 豊富町ふれあいセンター（豊富駅）
  'onsen-100': { km: 1.6, climbM: 0 }, // ローマの泉（帯広駅）
  'onsen-101': { km: 11.6, climbM: 710, hub: { station: '山形駅', km: 16.6, climbM: 763 } }, // すのこの湯 かわらや（茂吉記念館前駅）
  'onsen-102': { km: 5, climbM: 19 }, // 丸美ヶ丘温泉ホテル（帯広駅）
  'onsen-103': { km: 28.6, climbM: 460 }, // 見市温泉旅館（八雲駅）
  'onsen-104': { km: 5.5, climbM: 28 }, // 喜連川早乙女温泉（氏家駅）
  'onsen-105': { km: 4.9, climbM: 260, hub: { station: '飯山駅', km: 13.2, climbM: 287 } }, // 大湯（上境駅）
  'onsen-106': { km: 4.9, climbM: 258, hub: { station: '飯山駅', km: 13.3, climbM: 286 } }, // 真湯（上境駅）
  'onsen-107': { km: 5.1, climbM: 288, hub: { station: '飯山駅', km: 13.5, climbM: 315 } }, // 滝の湯（上境駅）
  'onsen-108': { km: 0.8, climbM: 0 }, // 下大湯共同浴場（かみのやま温泉駅）
  'onsen-109': { km: 7.1, climbM: 202 }, // 夢元さぎり湯（登別駅）
  'onsen-110': { km: 28.5, climbM: 223 }, // 海峡の湯（下北駅）
  'onsen-111': { km: 3.6, climbM: 14 }, // 川湯公衆浴場 湯吉（川湯温泉駅）
  'onsen-112': { km: 9.9, climbM: 35 }, // コタンの湯（美留和駅）
  'onsen-113': { km: 0.3, climbM: 17 }, // 元祖うなぎ湯の宿 ゆさや（鳴子温泉駅）
  'onsen-114': { km: 0.3, climbM: 23 }, // 滝の湯（鳴子温泉駅）
  'onsen-115': { km: 29.7, climbM: 500 }, // 岩風呂（会津高原尾瀬口駅）
};
// 画面に出す値(丸めた後の値)。絞り込みも同じ値で判定し、「約600m」と出る施設が「600m以下」から漏れないようにする。
// 値が無い施設は null を返す(0 とは区別する)。
window.OnsenAccess = (() => {
  const TOHOKU = ['青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県'];
  const roundKm = km => km >= 10 ? Math.round(km) : Math.round(km * 10) / 10;
  const rounded = e => ({ km: roundKm(e.km), climbM: Math.round(e.climbM / 10) * 10 });
  const entry = x => window.ONSEN_ACCESS[x.id];
  const route = x => entry(x) ? rounded(entry(x)) : null;
  const station = x => x.station || '';
  function text(r, to) {
    if (r.km < 0.1) return '駅のすぐ近く';
    return (to ? to + 'まで ' : '') + '約' + r.km + 'km・' + (r.climbM < 10 ? '上りほぼなし' : '獲得標高 約' + r.climbM.toLocaleString('en-US') + 'm');
  }
  const routeText = x => entry(x) ? text(route(x), entry(x).to) : '';
  // バス・送迎の起点の駅。最寄り駅と同じ施設や、バスが無い施設は null
  function hub(x) {
    const e = entry(x);
    return e && e.hub ? { station: e.hub.station, text: text(rounded(e.hub), e.to) } : null;
  }
  // 値の無い施設は、上限を選んだときは出さない(null を 0 とみなさない)
  function withinClimb(x, limit) {
    if (!limit) return true;
    const r = route(x);
    return !!r && r.climbM <= Number(limit);
  }
  // Google マップの公共交通の経路(公開仕様の Maps URLs)。出発地は指定せず、利用者の端末側に任せる。
  function transitUrl(x) {
    let place = '';
    try { place = new URL(x.mapUrl).searchParams.get('query') || ''; } catch { /* mapUrl が無い・壊れている */ }
    const u = new URL('https://www.google.com/maps/dir/');
    u.searchParams.set('api', '1');
    u.searchParams.set('destination', place || x.facility + ' ' + x.prefecture);
    u.searchParams.set('travelmode', 'transit');
    return u.toString();
  }
  // 片道GO!(トヨタレンタカーの片道レンタル)。車の多くが東北発なので、東北の施設だけに出す。
  const oneWayOfficialUrl = 'https://cp.toyota.jp/rentacar/';
  function oneWayUrl(x) {
    if (!TOHOKU.includes(x.prefecture)) return '';
    const u = new URL('https://uchidats.github.io/katamichi-go-viewer/');
    u.searchParams.set('departure', '東北');
    u.searchParams.set('availableOnly', '1');
    return u.toString();
  }
  return { route, station, routeText, hub, withinClimb, transitUrl, oneWayUrl, oneWayOfficialUrl };
})();
