// 最寄り駅から施設までの「道のり」と「獲得標高」の目安。施設ID(data.js の id)をキーにする。
// data.js の distanceKm / elevationM が null の施設を補うためのもので、data.js の null(未確認)はそのまま残す。
//   km       駅から施設までの道のり(km)。自転車向けの経路計算の結果
//   climbM   駅から施設へ向かうときの獲得標高(m)。上りの合計で、駅と施設の標高差ではない
//   by       計算方法。'brouter' = BRouter(trekking。玉川温泉・新玉川温泉だけ shortest)、
//            'osrm-gsi' = OSRM(bike)の経路 + 国土地理院の標高タイル
//   station  data.js の station が空の施設だけに書く、計算の起点にした駅
//   replaces true なら data.js の値の代わりに使う。data.js の獲得標高が「駅と施設の標高差」より小さく、
//            絞り込みの結果も変わってしまう施設だけに付ける
// 計算日: 2026-12-26。冬季閉鎖・通行止め・自転車通行禁止・トンネルの確認はしていないので、画面には「目安」と明記する。
// 目安を出せなかった施設・計算方法・出典の詳細は docs/access-estimates.md。
window.ONSEN_ACCESS = {
  'onsen-009': { km: 29, climbM: 780, by: 'brouter', replaces: true }, // 元湯夏油
  'onsen-013': { km: 40.1, climbM: 807, by: 'brouter', replaces: true }, // 新玉川温泉
  'onsen-014': { km: 41, climbM: 829, by: 'brouter', replaces: true }, // 玉川温泉
  'onsen-016': { km: 18.4, climbM: 603, by: 'brouter' }, // 妙乃湯
  'onsen-021': { km: 29.1, climbM: 775, by: 'brouter', replaces: true }, // 奥山旅館
  'onsen-022': { km: 27.1, climbM: 664, by: 'brouter' }, // 川原毛大湯滝
  'onsen-045': { km: 19.6, climbM: 346, by: 'brouter' }, // 大黒屋
  'onsen-055': { km: 1.3, climbM: 0, by: 'osrm-gsi' }, // 中棚荘
  'onsen-063': { km: 3.5, climbM: 0, by: 'osrm-gsi' }, // 瀬波グランドホテルはぎのや
  'onsen-068': { km: 26.8, climbM: 820, by: 'brouter', station: '韮崎駅' }, // 不老閣
  'onsen-069': { km: 38.8, climbM: 1063, by: 'brouter' }, // 白根館
  'onsen-070': { km: 18.5, climbM: 674, by: 'brouter', station: '長野原草津口駅' }, // 山本館
  'onsen-071': { km: 11.7, climbM: 184, by: 'brouter' }, // 川端の宿 湯本館
  'onsen-072': { km: 19.5, climbM: 584, by: 'brouter', station: '蓮台寺駅' }, // 野天風呂 山の家
  'onsen-073': { km: 10.4, climbM: 408, by: 'brouter' }, // 観音温泉
  'onsen-074': { km: 0.8, climbM: 0, by: 'osrm-gsi' }, // 松柏館
  'onsen-075': { km: 0.6, climbM: 0, by: 'osrm-gsi' }, // 旅館こいと
  'onsen-076': { km: 0.9, climbM: 0, by: 'osrm-gsi' }, // 東海館
  'onsen-077': { km: 1, climbM: 0, by: 'osrm-gsi' }, // ケイズハウス伊東温泉
  'onsen-078': { km: 20.8, climbM: 1379, by: 'brouter' }, // 白馬岳蓮華温泉ロッジ
  'onsen-079': { km: 18.9, climbM: 1054, by: 'brouter' }, // 湯元 凌雲閣
  'onsen-080': { km: 26.9, climbM: 643, by: 'brouter', station: '猪苗代駅' }, // 滝川屋旅館
  'onsen-081': { km: 0.5, climbM: 0, by: 'osrm-gsi' }, // 東北温泉
  'onsen-082': { km: 6.6, climbM: 14, by: 'osrm-gsi' }, // ニュー温泉閣ホテル
  'onsen-083': { km: 10.2, climbM: 0, by: 'osrm-gsi', station: '長野駅' }, // 黄金の湯 松代荘
  'onsen-084': { km: 41.6, climbM: 1472, by: 'brouter' }, // 栗駒山荘
  'onsen-085': { km: 6.6, climbM: 14, by: 'osrm-gsi' }, // 川島旅館
  'onsen-086': { km: 19.3, climbM: 684, by: 'brouter' }, // 黒湯温泉
  'onsen-087': { km: 10.6, climbM: 344, by: 'brouter' }, // 花仙庵 岩の湯
  'onsen-088': { km: 27, climbM: 1043, by: 'brouter' }, // 泡の湯旅館
  'onsen-092': { km: 3.2, climbM: 16, by: 'osrm-gsi' }, // 山ふところの宿 みやま
  'onsen-093': { km: 21.6, climbM: 723, by: 'brouter' }, // ランプの宿 青荷温泉
  'onsen-094': { km: 2.8, climbM: 31, by: 'osrm-gsi' }, // 棧温泉旅館
  'onsen-095': { km: 10.4, climbM: 0, by: 'osrm-gsi', station: '長野駅' }, // 一陽館
  'onsen-096': { km: 17.9, climbM: 895, by: 'brouter' }, // 渋・辰野館
  'onsen-097': { km: 1.2, climbM: 0, by: 'osrm-gsi' }, // 新津温泉
  'onsen-098': { km: 8.1, climbM: 214, by: 'brouter' }, // 第一滝本館
  'onsen-099': { km: 7, climbM: 20, by: 'osrm-gsi' }, // 豊富町ふれあいセンター
  'onsen-100': { km: 1.6, climbM: 0, by: 'osrm-gsi' }, // ローマの泉
  'onsen-101': { km: 17.9, climbM: 759, by: 'brouter' }, // すのこの湯 かわらや
  'onsen-102': { km: 5, climbM: 15, by: 'osrm-gsi' }, // 丸美ヶ丘温泉ホテル
  'onsen-104': { km: 6.4, climbM: 24, by: 'osrm-gsi' }, // 喜連川早乙女温泉
  'onsen-106': { km: 15.8, climbM: 295, by: 'brouter' }, // 真湯
  'onsen-107': { km: 14.5, climbM: 326, by: 'osrm-gsi' }, // 滝の湯
  'onsen-108': { km: 0.9, climbM: 0, by: 'osrm-gsi' }, // 下大湯共同浴場
  'onsen-109': { km: 7.2, climbM: 195, by: 'osrm-gsi' }, // 夢元さぎり湯
  'onsen-110': { km: 42.4, climbM: 322, by: 'brouter' }, // 海峡の湯
  'onsen-111': { km: 3.9, climbM: 20, by: 'osrm-gsi' }, // 川湯公衆浴場 湯吉
  'onsen-112': { km: 9.9, climbM: 27, by: 'osrm-gsi' }, // コタンの湯
  'onsen-113': { km: 0.3, climbM: 13, by: 'osrm-gsi' }, // 元祖うなぎ湯の宿 ゆさや
  'onsen-114': { km: 0.3, climbM: 19, by: 'osrm-gsi' }, // 滝の湯
  'onsen-115': { km: 29.8, climbM: 738, by: 'brouter' }, // 岩風呂
};
// 画面に出す値(丸めた後の値)。絞り込みも同じ値で判定し、「約600m」と出る施設が「600m以下」から漏れないようにする。
// どちらにも値が無い施設は null を返す(0 とは区別する)。
window.OnsenAccess = (() => {
  const TOHOKU = ['青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県'];
  const roundKm = km => km >= 10 ? Math.round(km) : Math.round(km * 10) / 10;
  function route(x) {
    const e = window.ONSEN_ACCESS[x.id], stored = typeof x.distanceKm === 'number' && typeof x.elevationM === 'number';
    if (stored && !(e && e.replaces)) return { km: roundKm(x.distanceKm), climbM: Math.round(x.elevationM / 10) * 10 };
    return e ? { km: roundKm(e.km), climbM: Math.round(e.climbM / 10) * 10 } : null;
  }
  const station = x => x.station || (window.ONSEN_ACCESS[x.id] || {}).station || '';
  function routeText(x) {
    const r = route(x);
    if (!r) return '';
    if (r.km < 0.1) return '駅のすぐ近く';
    return '約' + r.km + 'km・' + (r.climbM < 10 ? '上りほぼなし' : '獲得標高 約' + r.climbM.toLocaleString('en-US') + 'm');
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
  return { route, station, routeText, withinClimb, transitUrl, oneWayUrl, oneWayOfficialUrl };
})();
