// 施設の営業期間と、冬の行き方。施設ID(data.js の id)をキーにする。確認日: 2026-12-26。
// ここに無い施設は「未確認」で、「通年営業」という意味ではない。画面でも未確認と表示する。
//   year       true なら冬も営業していると確認できた施設(宿の公式サイトにある冬の案内・無休の記載などによる)
//   open       毎年の営業期間 [開始, 終了](MM-DD)。2つに分かれる施設は [[開始, 終了], [開始, 終了]]。year・open・suspended はどれか1つだけを書く
//   approx     true なら open は「4月下旬」のような目安。境目の前後14日は「要確認」と表示する
//   closed     日付まで分かっている全館休業 [開始, 終了](YYYY-MM-DD)の一覧
//   noDayBath  日帰り入浴だけ休む期間 / noStay 宿泊だけ休む期間
//   suspended  true なら再開の見通しが分からない休業中。year・open は書かず、おすすめから外す
//   text       画面に出す営業期間の文。year の施設で省略したときは「冬も営業」
//   winter     冬(12〜3月)の行き方。時刻は変わるので書かない
//   url, by    根拠のページと、その呼び名。省略時は data.js の officialUrl と「公式サイト」
//   winterUrl, winterBy  冬の行き方の根拠が営業期間と違うページ(バス会社・自治体など)のときだけ、2つとも書く
// 宿泊者だけが入れるかどうかは、data.js の bathing(「宿泊のみ」など)で判断する。
// 調査の詳細は docs/tohoku-transport.md、docs/mountain-transport.md、docs/season-research.md。
window.ONSEN_SEASONS_CHECKED_AT = '2026-12-26';
window.ONSEN_SEASONS = {
  'onsen-001': { year: true }, // 知内温泉旅館(無休)
  'onsen-002': { year: true, winter: '青森駅からJRバス約70分（通年運行）。新青森駅から宿の無料送迎バスもあり。', url: 'https://sukayu.jp/access/' }, // 酸ヶ湯温泉旅館
  'onsen-003': { open: ['04-09', '11-23'], approx: true, closed: [['2026-11-24', '2027-04-08']], text: '2026年11月24日〜2027年4月8日は冬季休館（宿泊・日帰りとも）', url: 'https://tsutaonsen.com/news/61/' }, // 蔦温泉旅館
  'onsen-004': { year: true, winter: '宿泊者は、12〜3月の運行日に新青森駅から無料送迎バス（3日前までに電話予約）。ウェスパ椿山駅からも送迎あり。', url: 'https://www.furofushi.com/access/' }, // 黄金崎不老ふ死温泉
  'onsen-005': { year: true, text: '年中無休', url: 'https://onsen.nifty.com/misawa-onsen/onsen008972/', by: 'ニフティ温泉' }, // 姉戸川温泉
  'onsen-006': { year: true, winter: '盛岡駅から岩手県北バス「松川温泉」行き約110分（1日2本）。', url: 'https://kyounso.jp/' }, // 峡雲荘
  'onsen-007': { year: true, text: '冬も営業（日帰り入浴は休館日あり）' }, // 藤三旅館
  'onsen-008': { year: true }, // 山水閣
  'onsen-009': { open: ['05-10', '11-15'], approx: true, text: '5月上旬ごろ〜11月中旬ごろ（冬は県道が通行止め）', url: 'https://iwatetabi.jp/spots/6435/', by: 'いわての旅' }, // 元湯夏油
  'onsen-010': { open: ['05-15', '11-05'], approx: true, text: '5月中旬〜11月初旬' }, // 石塚旅館
  'onsen-011': { year: true }, // ほっとゆだ
  'onsen-012': { open: ['04-25', '10-25'], approx: true, text: '4月下旬〜10月下旬', url: 'https://toushichi.com/access/' }, // 彩雲荘
  'onsen-013': { year: true, winter: '田沢湖駅から羽後交通バス約65分（2027年4月15日まで運行）。国道341号が冬期通行止めのため、路線バスでしか行けません。', url: 'https://www.shintamagawa.jp/access/' }, // 新玉川温泉
  'onsen-014': { open: ['04-16', '11-29'], closed: [['2026-11-30', '2027-04-15']], text: '2026年11月30日〜2027年4月15日は冬期休業', url: 'https://www.tamagawa-onsen.jp/information/page.php?id=80' }, // 玉川温泉
  'onsen-015': { year: true, winter: '田沢湖駅から羽後交通バス（乳頭線）で「アルパこまくさ」へ。そこから宿の送迎（事前に電話で連絡）。', url: 'https://www.tsurunoyu.com/FONDMENT/t-ko-tu.html' }, // 鶴の湯温泉
  'onsen-016': { year: true }, // 妙乃湯
  'onsen-017': { year: true }, // 元湯雄山閣
  'onsen-018': { year: true, winter: '鹿角花輪駅から無料送迎1日1便、約50分（宿泊者限定・予約制）。冬は路線バスが運休します。', url: 'https://www.goshougake.com/access.html' }, // 後生掛温泉旅館
  'onsen-019': { year: true, text: '冬も営業（2026年から。積雪や天候で休むことあり）' }, // 鷹の湯温泉
  // ふけの湯: 終了日の公表が見当たらない。勧めすぎないよう、10月末までを営業期間とみなす
  'onsen-020': { open: ['04-28', '10-31'], approx: true, text: '冬は休業（2026年は4月28日に営業開始。終了日は未確認）' },
  'onsen-021': { year: true, text: '冬も営業（大露天風呂は冬季休止）', winter: '湯沢駅から「こまちシャトル」か乗合タクシー（どちらも予約制）。', url: 'https://www.doroyu.com/access/access.html' }, // 奥山旅館
  'onsen-022': { open: ['07-01', '09-15'], approx: true, text: '入浴の目安は7月上旬〜9月中旬', url: 'https://www.tohokukanko.jp/attractions/detail_1006778.html', by: '東北観光推進機構' }, // 川原毛大湯滝
  'onsen-023': { year: true }, // 湯瀬ホテル
  'onsen-024': { year: true, winter: '遠刈田温泉から宿の送迎が1日1往復（予約制）。遠刈田温泉へは仙台駅か白石蔵王駅からバス。', url: 'https://gagaonsen.com/access/' }, // 峩々温泉
  'onsen-025': { year: true, text: '冬も営業（2024年12月の宿泊記による）', url: 'https://tamaism.com/aone-okazaki-ryokan', by: '宿泊記' }, // 岡崎旅館
  'onsen-026': { year: true }, // 時音の宿 湯主一條
  'onsen-027': { year: true }, // 旅館大沼
  'onsen-028': { year: true }, // 東屋
  'onsen-030': { year: true }, // 湯宿元河原湯
  'onsen-031': { open: ['04-28', '11-04'], approx: true, closed: [['2026-11-05', '2027-04-24']], text: '11月上旬から冬季休業（2027年は4月末に再開予定）' }, // 福島屋
  'onsen-032': { open: ['04-28', '11-05'], text: '2027年は4月28日〜11月5日', url: 'https://www.ubayuonsen.com/access/access.html' }, // 桝形屋
  'onsen-033': { year: true, noDayBath: [['2026-12-01', '2027-03-31']], text: '冬も営業（冬は宿泊者のみ）', winter: '宿の送迎車でしか行けません（宿泊者限定）。', url: 'https://sp.jorudan.co.jp/onsen/news/jrd_231218_1/', by: 'ジョルダンの記事（2023年12月）' }, // 吾妻屋
  'onsen-034': { year: true, winter: '福島駅西口から無料送迎バス（予約制）。路線バスもあり。', url: 'https://tamagoyu.jp/news/569/' }, // 旅館玉子湯
  'onsen-035': { year: true, text: '冬も営業（日帰り入浴は冬に休む年あり）', winter: '福島駅西口から福島交通「高湯温泉」行き約40分。土日祝も運行し、12月31日〜1月3日は一部運休。', url: 'https://www.adachiya.jp/access/' }, // 安達屋旅館
  'onsen-036': { year: true, winter: '福島駅西口から無料送迎バス（予約制）。', url: 'https://www.nojionsen.com/access/' }, // 野地温泉ホテル
  'onsen-037': { year: true }, // 柏屋旅館
  'onsen-038': { open: ['04-25', '11-25'], approx: true, text: '4月下旬〜11月下旬' }, // 旅館二階堂
  'onsen-039': { year: true }, // 御宿 万葉亭
  'onsen-040': { year: true }, // 明賀屋本館
  'onsen-041': { year: true, winter: '鬼怒川温泉駅から日光市営バスで終点「女夫渕」へ約1時間35分（冬も毎日運行）。そこから宿の送迎バス約25分。日帰りは予約制の送迎付きプランを利用。', url: 'http://www.naf.co.jp/kaniyu/traffic.stm' }, // 加仁湯
  'onsen-042': { year: true, winter: '鬼怒川温泉駅から日光市営バスで終点「女夫渕」へ約1時間35分（冬も毎日運行）。そこから宿の無料送迎バス（予約制）。', url: 'https://www.8tyo-no-yu.co.jp/access/' }, // 八丁の湯
  'onsen-043': { year: true }, // 秘湯の宿 元泉館
  'onsen-044': { year: true, text: '年中無休（設備改修の休みあり）', winter: '那須塩原駅（約50分）か黒磯駅（約35分）から関東自動車バスで「那須湯本温泉」へ。土日祝も運行。', url: 'https://www.shikanoyu.jp/time-charge/', winterUrl: 'https://www.kantobus.co.jp/topics/topics.php?id=1539', winterBy: '関東自動車' }, // 那須 鹿の湯
  'onsen-045': { year: true, closed: [['2027-01-11', '2027-01-14']], text: '冬も営業（火〜木曜を中心に休館あり。2027年1月11〜14日は休館）' }, // 大黒屋
  'onsen-046': { year: true }, // 汪泉閣
  'onsen-047': { year: true }, // 長寿館
  'onsen-048': { year: true }, // 鍾寿館
  'onsen-049': { year: true }, // 積善館
  'onsen-050': { year: true }, // 大阪屋旅館
  'onsen-051': { year: true }, // 大滝乃湯
  'onsen-052': { year: true, winter: '万座・鹿沢口駅から西武観光バスで「万座バスターミナル」へ約40分（土日祝も運行）。そこから宿の送迎バス。軽井沢駅からの送迎付き宿泊プラン（予約制）もあり。', url: 'https://www.manza.co.jp/access/' }, // 日進館
  'onsen-053': { year: true, text: '冬も営業（月・火曜定休）' }, // 湯宿 三河屋
  'onsen-054': { year: true, winter: '佐久平駅・小諸駅からJRバスで「高峰マウンテンリゾート」へ。そこから宿の雪上車（前日までに予約）。', url: 'https://www.takamine.co.jp/access/' }, // ランプの宿高峰温泉
  'onsen-055': { year: true }, // 中棚荘
  'onsen-056': { year: true }, // 奈良屋旅館
  'onsen-057': { year: true, winter: '新島々駅からアルピコ交通バス「白骨温泉」行き約1時間25分（1日2本。冬ダイヤは2027年4月16日まで）。', winterUrl: 'https://www.alpico.co.jp/traffic/local/kamikochi/norikura_shirahone_winter/', winterBy: 'アルピコ交通' }, // 湯元齋藤旅館
  'onsen-058': { year: true }, // 七草の湯
  'onsen-059': { year: true, text: '冬も営業（不定休）' }, // 神乃湯
  'onsen-060': { year: true, text: '冬も営業（平日を中心に休館日あり）', url: 'https://chitose.tv/note/closed_day/' }, // ひなの宿ちとせ
  'onsen-061': { year: true }, // 自在館
  'onsen-062': { year: true }, // 貝掛温泉
  'onsen-063': { year: true }, // 瀬波グランドホテルはぎのや
  'onsen-064': { year: true }, // 嵐渓荘
  'onsen-065': { year: true }, // 大牧温泉観光旅館
  // みくりが池: 開始日の公表が見当たらない。2026年4月19日に宿で催しがあったことから、この日を目安にした
  'onsen-066': { open: ['04-19', '11-25'], approx: true, text: '冬は休業（2026年は11月25日に営業終了。6月中旬〜下旬に約2週間の休館予定）', url: 'https://www.mikuri.com/information/357' },
  'onsen-067': { year: true, winter: '黒部宇奈月温泉駅から無料送迎バス（予約制）。', url: 'https://www.ogawaonsen.co.jp/access/' }, // ホテルおがわ
  'onsen-068': { year: true, text: '冬も営業（火曜休館）', winter: '韮崎駅から山梨交通バス「増富温泉郷」行き約1時間。土日祝も運行。', winterUrl: 'https://www.city.hokuto.yamanashi.jp/docs/1310.html', winterBy: '北杜市' }, // 不老閣
  'onsen-069': { year: true, text: '冬も営業（火・木・金曜定休）', winter: '下部温泉駅からはやかわ乗合バス「奈良田温泉」行き約1時間10分（土日祝も運行・1日4本）。大雨や大雪で運休することあり。', winterUrl: 'https://www.town.hayakawa.yamanashi.jp/people/taffic.html', winterBy: '早川町' }, // 白根館
  'onsen-070': { year: true, winter: '長野原草津口駅からJRバス関東「草津温泉」行き約25分（毎日運行）。14時以降はバスターミナルから宿の送迎あり。', winterUrl: 'https://www.jrbuskanto.co.jp/jwp/bus_etc/timetable', winterBy: 'JRバス関東' }, // 山本館
  'onsen-071': { year: true, text: '通年営業（日帰り入浴は不定休）', url: 'https://www.hitou.or.jp/provider/detail?providerId=720', by: '日本秘湯を守る会' }, // 川端の宿 湯本館
  'onsen-072': { year: true }, // 野天風呂 山の家(年中無休)
  'onsen-073': { year: true }, // 観音温泉(年中無休)
  'onsen-074': { year: true }, // 松柏館
  'onsen-075': { year: true, text: '冬も営業（土曜・祝前日・年末年始などは日帰り入浴不可）', url: 'https://koito-inn.co.jp/onsen.htm' }, // 旅館こいと
  'onsen-076': { year: true, closed: [['2027-01-01', '2027-01-01']], text: '冬も営業（入浴は土日祝のみ。1月1日は休館）' }, // 東海館
  'onsen-077': { year: true, text: '通年営業', url: 'https://www.mapple.net/spot/22013992/', by: 'まっぷる' }, // ケイズハウス伊東温泉
  'onsen-078': { open: [['03-15', '05-05'], ['06-25', '10-18']], approx: true, text: '春（3月中旬〜5月5日）と、夏〜秋（6月下旬頃〜10月20日頃）。春は車道が通行止め' }, // 白馬岳蓮華温泉ロッジ
  'onsen-079': { year: true, winter: '上富良野駅から町営バス十勝岳線約45分、「十勝岳温泉凌雲閣」下車（1日3本・元日は運休）。悪天候で途中折り返しになることあり。', winterUrl: 'https://www.town.kamifurano.hokkaido.jp/index.php?id=1522', winterBy: '上富良野町' }, // 湯元 凌雲閣
  'onsen-081': { year: true }, // 東北温泉(年中無休)
  'onsen-082': { year: true }, // ニュー温泉閣ホテル
  'onsen-083': { year: true, closed: [['2027-01-25', '2027-01-26']] }, // 黄金の湯 松代荘
  'onsen-084': { open: ['04-25', '11-03'], approx: true, text: '4月下旬〜11月3日' }, // 栗駒山荘
  'onsen-085': { year: true, closed: [['2027-01-03', '2027-01-15']], noStay: [['2027-01-03', '2027-03-31']], text: '冬も営業（2027年1月3日〜1月中旬は全館休業、3月末まで宿泊は休業）', url: 'https://kawashimaryokan.co.jp/notice/2026/3586' }, // 川島旅館
  'onsen-086': { open: ['04-15', '11-07'], approx: true, text: '4月中旬〜11月上旬', url: 'https://kuroyu.com/access_to_kuroyu/' }, // 黒湯温泉
  'onsen-087': { year: true, text: '冬も営業（2025年冬の宿泊記による）', url: 'https://4travel.jp/travelogue/11960034', by: 'フォートラベルの宿泊記' }, // 花仙庵 岩の湯
  'onsen-088': { year: true, winter: '新島々駅からアルピコ交通バス約1時間10分、「泡の湯前」下車（1日2本。冬ダイヤは2027年4月16日まで）。', url: 'https://www.awanoyu-ryokan.com/accs.html' }, // 泡の湯旅館
  'onsen-089': { open: ['04-25', '11-25'], approx: true, text: '4月下旬〜11月下旬' }, // 煙草屋旅館
  'onsen-090': { open: ['04-05', '11-25'], approx: true, text: '4月上旬〜11月下旬' }, // 大黒屋旅館
  'onsen-091': { year: true, closed: [['2027-01-11', '2027-02-20']], text: '冬も営業（2027年1月中旬〜2月中旬は改修工事で休業）', winter: '須坂駅からタクシー約40分（宿の送迎なし）。土日祝にバスで行けるのは、手前の山田温泉まで。', winterUrl: 'https://shitimi-kouyoukan.com/?page_id=171', winterBy: '公式サイト' }, // 紅葉館
  'onsen-092': { year: true }, // 山ふところの宿 みやま
  'onsen-093': { year: true, noDayBath: [['2027-01-01', '2027-03-31']], text: '冬も営業（2027年1月1日〜3月31日は日帰り入浴を休止）', winter: '黒石駅から「青荷シャトルバス」（12月1日〜3月31日・予約制）。冬は自家用車で行けません。', url: 'https://aoninet.com/access/' }, // ランプの宿 青荷温泉
  'onsen-094': { year: true, text: '通年営業（月に数回の不定休あり）', url: 'https://www.mapple.net/spot/20010717/', by: 'まっぷる' }, // 棧温泉旅館
  'onsen-095': { year: true, text: '通年営業（火曜定休）', url: 'https://www.mapple.net/spot/20010135/', by: 'まっぷる' }, // 一陽館
  'onsen-096': { year: true, text: '冬も営業（森の温泉は11月20日〜4月中旬に閉鎖）', winter: '茅野駅からアルピコ交通バス「渋の湯」行き約40分、「辰野館前」下車。土日祝と12月29日〜1月4日だけの運行で、1日2本。', winterUrl: 'https://www.alpico.co.jp/traffic/local/suwa/shibunoyu/', winterBy: 'アルピコ交通' }, // 渋・辰野館
  'onsen-097': { year: true, closed: [['2026-12-31', '2027-01-02']], text: '冬も営業（水曜定休。年末年始と夏季に休みあり）', url: 'https://niigata-kankou.or.jp/spot/11336', by: '新潟県観光協会' }, // 新津温泉
  'onsen-098': { year: true, closed: [['2027-04-05', '2027-04-15']], text: '冬も営業（2027年4月5日〜15日は全館休業）' }, // 第一滝本館
  'onsen-099': { year: true }, // 豊富町ふれあいセンター
  'onsen-100': { year: true }, // ローマの泉
  'onsen-102': { year: true, url: 'https://www.visit-hokkaido.jp/spa/spot/detail_12141.html', by: '北海道観光機構' }, // 丸美ヶ丘温泉ホテル
  'onsen-103': { year: true, winter: '八雲駅から「熊石・八雲間予約バス」約40分、「見市温泉入口」下車（予約制・1日2本・1月1〜3日は運休）。湯治の宿泊者は八雲駅から宿の送迎あり。', winterUrl: 'https://www.town.yakumo.lg.jp/soshiki/seisaku/k-yyoyakubushenkou2.html', winterBy: '八雲町' }, // 見市温泉旅館(年中無休)
  'onsen-104': { suspended: true, text: '設備の不具合などのため休業中（2026年10月27日から）', url: 'https://sakura-navi.net/onsen-shukuhaku/kitsuregawa-springs/soutome/', by: 'さくら市観光ナビ' }, // 喜連川早乙女温泉
  'onsen-106': { year: true, url: 'https://nozawakanko.jp/hotspring/', by: '野沢温泉観光協会' }, // 真湯
  'onsen-107': { year: true, url: 'https://nozawakanko.jp/hotspring/', by: '野沢温泉観光協会' }, // 滝の湯
  'onsen-108': { year: true, url: 'https://yamagatakanko.com/attractions/detail_10389.html', by: '山形県観光物産協会' }, // 下大湯共同浴場(無休)
  'onsen-109': { year: true }, // 夢元さぎり湯
  'onsen-110': { year: true, closed: [['2027-01-01', '2027-01-01']], text: '冬も営業（毎月第2・4火曜日と1月1日は休館）' }, // 海峡の湯
  'onsen-112': { year: true, text: '冬も入浴できます（金曜は清掃のため16時から）', url: 'https://www.visit-hokkaido.jp/spot/detail_10490.html', by: '北海道観光機構' }, // コタンの湯
  'onsen-113': { year: true }, // 元祖うなぎ湯の宿 ゆさや
  'onsen-114': { year: true }, // 滝の湯(年中無休)
  'onsen-115': { year: true, text: '無休（冬の道路状況は未確認）', by: '南会津町観光物産協会', url: 'https://www.kanko-aizu.com/higaeri/27819/' }, // 岩風呂
};
