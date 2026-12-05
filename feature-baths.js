// 「代表的な湯」の公開データ。施設ID(data.js の id)をキーにする。
// 追加方法: 施設IDのキーを足し、baths に湯を書く(表示は1施設につき最大5つ、タグは1つの湯につき最大3つ)。
// 掲載する値は、施設公式サイト(川原毛大湯滝は湯沢市の公式ページ、喜連川早乙女温泉はさくら市の観光公式ページ、野沢温泉の外湯は観光局の外湯ガイド、下大湯共同浴場は山形県の公式観光サイト、海峡の湯は風間浦村の観光ポータル(浴槽の構成と休止中の浴槽は@nifty温泉の2026年5月の記事で、noteに明記)、湯吉とコタンの湯は摩周湖観光協会の「弟子屈なび」「川湯温泉」、鳴子温泉の滝の湯は運営者(滝の湯保存会)の公式ページと大崎市の観光情報、木賊温泉の岩風呂は南会津町観光物産協会、石塚旅館は公式パンフレットの画像、黄金崎不老ふ死温泉の湯色は公式ページの原文)の原文で確認できたものだけ。料金・営業時間は載せない。未確認の項目はキーごと省く(表示されない)。
//   name  湯の名称(公式の名称。公式に固有名がないものは説明用の名称)   kind 区分: 内湯 / 露天 / 半露天 / 蒸し風呂 / 岩盤浴
//   form  入浴形態: 男女別 / 混浴 / 貸切 / 女性専用   color 湯の色・透明度(その湯自体についての公式記載のみ。施設全体の色を流用しない)
//   tags  特徴(短い語)                  note 短い補足(湯ごと)。施設全体の補足は entry.note
// source は表示しない管理用の情報(公式ページ・確認日)。
window.ONSEN_FEATURE_BATHS = {
  'onsen-028': {
    baths: [
      { name: '滝風呂', note: '東屋の象徴。約400年受け継がれる石造りの浴槽に、湯が滝のように落ちます' },
      { name: '石風呂', note: '庭石を昭和26年から2年かけて手彫りした石風呂' },
      { name: '露天風呂', kind: '露天', form: '男女別', tags: ['雪見風呂'], note: '男性用・女性用があり、男女の入れ替えはありません' }
    ],
    source: { url: 'https://www.shirabu-higashiya.com/', checkedAt: '2026-10-18' }
  },
  'onsen-029': {
    baths: [
      { name: '大岩風呂', form: '混浴', tags: ['足元湧出', '女性専用時間あり'], note: '深湯・中湯は湯舟の底から湧き出る足元湧出湯です' },
      { name: 'ひょうたん風呂', form: '貸切', note: '予約制の貸切風呂です' }
    ],
    source: { url: 'https://3nojo.com/hotspring/', checkedAt: '2026-10-18' }
  },
  'onsen-030': {
    baths: [
      { name: 'かわら湯', form: '貸切', color: '微かに茶褐色', note: '1階の貸切風呂。元河原湯源泉だけを注ぎます' },
      { name: '展望風呂(地蔵の湯・観音の湯)', form: '男女別', color: '微かに黄色', tags: ['日帰り入浴可'], note: '4階の大浴場。地蔵の湯が男湯、観音の湯が女湯です' }
    ],
    source: { url: 'https://irori.in/hotspa/', checkedAt: '2026-10-18' }
  },
  'onsen-031': {
    baths: [
      { name: '岩風呂', kind: '露天', form: '混浴', color: '乳白色の濁り湯', tags: ['女性専用時間あり'], note: '前川を見下ろす岩の露天風呂' },
      { name: '檜露天風呂', kind: '露天', color: '乳白色の濁り湯', note: '5〜6人サイズ。宿泊の方は貸切にもできます' },
      { name: '混浴内風呂', kind: '内湯', form: '混浴', color: '乳白色の濁り湯', note: '石造りで天井が高く、湯治の方に一番人気です' }
    ],
    source: { url: 'https://www.namegawa-fukushimaya.com/', checkedAt: '2026-10-18' }
  },
  'onsen-032': {
    baths: [
      { name: '混浴露天風呂', kind: '露天', form: '混浴', tags: ['奇岩の絶景'], note: '時間によって入れ替えがあります' },
      { name: '女性専用露天風呂', kind: '露天', form: '女性専用', note: '時間によって入れ替えがあります' },
      { name: '檜造りの内風呂', kind: '内湯', form: '男女別', note: '日帰り入浴は露天風呂のみです' }
    ],
    source: { url: 'http://www.ubayuonsen.com/hotspring.html', checkedAt: '2026-10-18' }
  },
  'onsen-033': {
    baths: [
      { name: '根っこ風呂', note: '巨木の根をくり抜いてつくった風呂(丸形・横型)' },
      { name: '眺望露天風呂', kind: '露天', note: '標高1126mの山懐から眺める露天風呂' }
    ],
    source: { url: 'https://www.hitou.or.jp/provider/736', checkedAt: '2026-10-18' }
  },
  'onsen-002': {
    baths: [
      { name: 'ヒバ千人風呂', form: '混浴', tags: ['名物', '女性専用時間あり', '湯滝'], note: '160畳の総ヒバ造り。4つの異なる源泉があります' },
      { name: '玉の湯', form: '男女別', color: '白濁(乳白色)', note: 'ヒバ造りの小浴場。シャワーがあります' }
    ],
    source: { url: 'https://sukayu.jp/facility/', checkedAt: '2026-10-18' }
  },
  'onsen-003': {
    note: '公式: 湯船の底板から空気に触れていない源泉が湧き出す「源泉湧き流し」の温泉です。',
    baths: [
      { name: '久安の湯', tags: ['足元湧出', '時間で男女入替'], note: '源泉が足元から湧き出る浴場。シャワーはありません' },
      { name: '泉響の湯', form: '男女別', tags: ['足元湧出'], note: '浴槽から梁までの高さが最頂部で12mある高い天井の浴場' },
      { name: '貸切風呂', form: '貸切', tags: ['足元湧出'], note: '現地予約制。シャワーがあります' }
    ],
    source: { url: 'https://tsutaonsen.com/hotspring/', checkedAt: '2026-10-18' }
  },
  'onsen-004': {
    note: '公式: 湯の色は赤褐色(茶褐色)。湧き出た瞬間は透明ですが、空気に触れて酸化します。',
    baths: [
      { name: '海辺の露天風呂', kind: '露天', tags: ['波打ち際', '日本海と夕陽の眺め'], note: '混浴と女性専用の2つの浴槽があります' },
      { name: '不老ふ死の湯', tags: ['内湯と露天', '日本海の眺め', '時間で男女入替'], note: '新館大浴場。パノラマ露天風呂があります' },
      { name: '黄金の湯', kind: '内湯', tags: ['熱湯とぬる湯'], note: '本館大浴場。2つの浴槽があります' }
    ],
    source: { url: 'https://www.furofushi.com/hotspring/', checkedAt: '2026-10-18' }
  },
  'onsen-005': {
    baths: [
      { name: '大浴場', tags: ['ぬる湯'], note: '町内一ぬるい温泉と紹介されています' }
    ],
    source: { url: 'https://www.town.tohoku.lg.jp/kankou/onsen.html', checkedAt: '2026-10-18' }
  },
  'onsen-006': {
    baths: [
      { name: '混浴露天風呂', kind: '露天', form: '混浴', color: '乳白色(わずかに緑をふくむ)', tags: ['原生林の眺め'] },
      { name: '女性専用露天風呂', kind: '露天', form: '女性専用' },
      { name: '内湯', kind: '内湯', form: '男女別', note: 'シャワーはなく、樋の源泉を汲んで使います' }
    ],
    source: { url: 'https://kyounso.jp/', checkedAt: '2026-10-17' }
  },
  'onsen-007': {
    note: '公式: 館内4浴場すべて源泉100%で、加熱・循環・差し水をしていません。',
    baths: [
      { name: '白猿の湯', form: '混浴', tags: ['足元湧出', '立ち湯', '女性専用時間あり'], note: '深さ平均1.25mの立居浴専用' },
      { name: '桂の湯', form: '男女別', tags: ['内湯と露天', '渓流の眺め'], note: '川岸にもう一つ露天風呂があります' },
      { name: '白糸の湯', kind: '半露天', tags: ['時間で男女入替', '白糸の滝の眺め'] }
    ],
    source: { url: 'https://namari-onsen-ryokan.com/spa/', checkedAt: '2026-10-17' }
  },
  'onsen-008': {
    baths: [
      { name: '大沢の湯', kind: '露天', form: '混浴', tags: ['名物', '女性専用時間あり'], note: '湯治屋の浴場です' },
      { name: '豊沢の湯', kind: '半露天', form: '男女別', tags: ['豊沢川の眺め', '日帰り入浴可'], note: '冬期は内湯になります' },
      { name: '山水の湯', tags: ['内湯と露天', '宿泊者専用'] }
    ],
    source: { url: 'https://www.oosawaonsen.com/sansui/spa/', checkedAt: '2026-10-17' }
  },
  'onsen-009': {
    note: '公式: 冬は豪雪のため利用できなくなります。',
    baths: [
      { name: '大湯', kind: '露天', form: '混浴', tags: ['足元湧出', '源泉100%', '女性専用時間あり'], note: '季節により47〜48℃と熱めです' },
      { name: '滝の湯', kind: '露天', form: '女性専用', tags: ['足元湧出', '源泉100%'] },
      { name: '真湯', kind: '露天', form: '混浴', tags: ['足元湧出', '源泉100%', '女性専用時間あり'] }
    ],
    source: { url: 'https://www.motoyugeto.com/%E6%B8%A9%E6%B3%89/', checkedAt: '2026-10-17' }
  },
  'onsen-010': {
    note: '公式: 湯色は緑色(黄緑色)で、まれに青色に変わることもあります。',
    baths: [
      { name: '薬師の湯', form: '男女別' },
      { name: '混浴露天風呂', kind: '露天', form: '混浴' },
      { name: '小浴場', form: '男女別' }
    ],
    source: { url: 'http://www5.famille.ne.jp/~kunimihp/pf-6.pdf', checkedAt: '2026-10-17' }
  },
  'onsen-011': {
    baths: [
      { name: '大浴場', tags: ['列車接近の信号機', '駅舎併設'] },
      { name: '貸切風呂', form: '貸切' }
    ],
    source: { url: 'https://www.nishiwaga.biz/hot-spring/hotto-yuda/', checkedAt: '2026-10-17' }
  },
  'onsen-012': {
    note: '公式: 湯床に湧き出した温泉成分を含む泥で泥パックができます。',
    baths: [
      { name: '混浴露天風呂', kind: '露天', form: '混浴', color: '乳白色', tags: ['源泉100%', '女性専用時間あり', '八幡平の景観'] },
      { name: '宿泊者専用露天風呂', kind: '露天', form: '男女別', tags: ['宿泊者専用', '岩手山の眺め', '源泉100%'] },
      { name: '男女別内湯', kind: '内湯', form: '男女別', color: '乳白色', tags: ['源泉100%'] }
    ],
    source: { url: 'https://toushichi.com/onsen/', checkedAt: '2026-10-17' }
  },
  'onsen-013': {
    baths: [
      { name: '大浴場', tags: ['15種類の浴槽', '源泉100%浴槽'] },
      { name: '新緑の露天風呂', kind: '露天', tags: ['ぶなの森の眺め', '源泉30%'] },
      { name: '貸切浴場', form: '貸切', tags: ['宿泊者限定'] }
    ],
    source: { url: 'https://www.shintamagawa.jp/care/', checkedAt: '2026-10-17' }
  },
  'onsen-014': {
    baths: [
      { name: '大浴場', tags: ['11種類の浴槽', '源泉100%浴槽'] },
      { name: '箱蒸し湯', kind: '蒸し風呂', tags: ['源泉100%'] },
      { name: '天然岩盤浴', kind: '岩盤浴', tags: ['屋外', '地熱'], note: '自然研究路脇の岩盤にゴザを敷いて横になる' }
    ],
    source: { url: 'https://www.tamagawa-onsen.jp/care/', checkedAt: '2026-10-17' }
  },
  'onsen-017': {
    note: '公式: 湯の色は季節や気温で茶褐色・緑・白色に変わります。',
    baths: [
      { name: '温泉露天浴場', kind: '露天', form: '男女別' },
      { name: '温泉大浴場', form: '男女別' }
    ],
    source: { url: 'https://yuuzankaku.co.jp/spa/', checkedAt: '2026-10-17' }
  },
  'onsen-019': {
    note: '公式: 役内川の河原で湧く源泉は「清流のように澄んでいて」肌ざわりがやわらかいとされています。',
    baths: [
      { name: '大浴場', tags: ['名物', '立ち湯', '時間で男女入替'], note: '明治の創業当時からの名残をとどめる湯' },
      { name: '河原野天風呂', kind: '露天', form: '混浴', tags: ['宿泊者限定', '源泉100%', 'ぬる湯'] },
      { name: '混浴半露天風呂', kind: '半露天', form: '混浴', tags: ['役内川の眺め'], note: '湯あみ着の着用可' }
    ],
    source: { url: 'http://takanoyuonsen.com/温泉/', checkedAt: '2026-10-17' }
  },
  'onsen-020': {
    baths: [
      { name: '混浴野天風呂', kind: '露天', form: '混浴', note: '男女別の野天風呂もあります' }
    ],
    source: { url: 'https://r.goope.jp/fukenoyu/', checkedAt: '2026-10-17' }
  },
  'onsen-021': {
    note: '公式: 「白濁の湯」と紹介されています(浴槽ごとの色の記載はありません)。',
    baths: [
      { name: '大露天風呂', kind: '露天', tags: ['単純泉', '冬期休業'] },
      { name: '混浴露天風呂', kind: '露天', form: '混浴', tags: ['硫黄泉'] },
      { name: '女性専用露天風呂', kind: '露天', form: '女性専用', tags: ['硫黄泉', '硫化水素型'] }
    ],
    source: { url: 'https://www.doroyu.com/hotspring/hotspring.html', checkedAt: '2026-10-17' }
  },
  'onsen-022': {
    baths: [
      { name: '川原毛大湯滝', kind: '露天', tags: ['滝湯', '天然の露天', '水着着用'], note: '強酸性。肌の弱い方は短時間の利用を' }
    ],
    source: { url: 'https://www.city-yuzawa.jp/site/yuzawatrip/711.html', checkedAt: '2026-10-17' }
  },
  'onsen-023': {
    baths: [
      { name: '仙人の湯', form: '男女別', tags: ['湯瀬渓谷の眺め'], note: '男性大浴場。露天風呂あり' },
      { name: '美人の湯', form: '男女別', tags: ['庭園の眺め'], note: '女性大浴場。露天風呂あり' },
      { name: '瞑想 森の湯', form: '男女別', tags: ['大人専用', '少人数', '熱湯とぬる湯'] }
    ],
    source: { url: 'https://www.yuzehotel.jp/hot_spring.html', checkedAt: '2026-10-17' }
  },
  'onsen-015': {
    note: '公式: 4つの源泉は湯の色が同じに見えるものの、効能や肌触りが異なるとされています。',
    baths: [
      { name: '混浴露天風呂', kind: '露天', form: '混浴' },
      { name: '白湯', note: '美人の湯。別名 冷えの湯' },
      { name: '黒湯', note: 'ぬぐだまりの湯・子宝の湯' }
    ],
    source: { url: 'http://www.tsurunoyu.com/FONDMENT/t-onsen.html', checkedAt: '2026-10-17' }
  },
  'onsen-016': {
    baths: [
      { name: 'やわらぎの湯－銀の湯', form: '貸切', note: '宿泊の方は滞在中ご利用いただけます。日帰りは要予約' }
    ],
    source: { url: 'https://taenoyu.com/bath/', checkedAt: '2026-10-17' }
  },
  'onsen-018': {
    baths: [
      { name: '神経痛の湯', form: '男女別', color: '灰白色のにごり湯', tags: ['メイン浴槽', '熱め・濃いめ'] },
      { name: '箱蒸し風呂', kind: '蒸し風呂', form: '男女別', tags: ['名物', '天然蒸気'], note: '木箱から首だけ出して温まる' },
      { name: '火山風呂', form: '男女別', tags: ['気泡', 'ややぬるめ'] }
    ],
    source: { url: 'https://www.goshougake.com/hotspring.html', checkedAt: '2026-10-17' }
  },
  'onsen-024': {
    baths: [
      { name: '大浴場(あつ湯・ぬる湯)', kind: '内湯', tags: ['あつ湯47度', 'ぬる湯38〜42度'], note: 'あつ湯では木枕に寝そべり、竹の筒で湯を掛ける「かけ湯」が伝統です' },
      { name: '混浴露天風呂', kind: '露天', form: '混浴', note: '男女別の露天風呂から石段を下りた先にあります。厳冬期はクローズ' },
      { name: '貸切露天風呂(天空の湯)', kind: '露天', form: '貸切', tags: ['月光の入浴'], note: '天を仰いで入るための貸切露天風呂。深夜は照明を落とします' }
    ],
    source: { url: 'https://gagaonsen.com/hotspring/', checkedAt: '2026-10-18' }
  },
  'onsen-026': {
    baths: [
      { name: '薬湯', kind: '内湯', form: '男女別', tags: ['茶色い湯花'], note: '傷に鎌先の由来となった湯。茶色い湯花が浮き、タイルが茶色に染まるのは温泉の性質です' },
      { name: '露天風呂付き大浴場(洞窟の湯)', form: '男女別', tags: ['つや肌の湯', '洞窟が目の前'], note: '内湯と露天風呂から四季の森を眺められます' }
    ],
    source: { url: 'https://www.ichijoh.co.jp/hotspring/', checkedAt: '2026-10-18' }
  },
  'onsen-027': {
    baths: [
      { name: '母里の湯', kind: '露天', form: '貸切', note: '庭園貸切露天風呂。宿の裏山にあり、石鹸・シャンプーは使えません' },
      { name: '薬師千人風呂', kind: '内湯', form: '混浴', tags: ['女性専用時間あり'], note: '昔ながらの混浴大浴場。浴槽内に半身浴用の座石があります' },
      { name: '天女風呂', kind: '内湯', form: '女性専用', tags: ['婦人名湯'], note: '純重曹泉「大沼の湯」が注がれる女性専用のお風呂' }
    ],
    source: { url: 'https://www.ohnuma.co.jp/hotspring/indoorbath.php', checkedAt: '2026-10-18' }
  },
  'onsen-034': {
    baths: [
      { name: '萱ぶき湯小屋「玉子湯」', form: '男女別', tags: ['萱ぶき屋根', '湯治場の趣'], note: '明治元年創業の趣を残す湯小屋。男女別に脱衣所と浴槽があります' },
      { name: '天渓の湯', kind: '露天', form: '男女別', tags: ['巨岩', '1日おきに男女入替'], note: '巨岩を屏風にした大小2つの浴槽があります' },
      { name: '瀬音', kind: '露天', form: '貸切', tags: ['川のせせらぎ'], note: '野天風呂ならではの解放感のある貸切露天風呂' }
    ],
    source: { url: 'https://tamagoyu.jp/spa/spa2/', checkedAt: '2026-10-18' }
  },
  'onsen-035': {
    baths: [
      { name: '大気の湯(東・西)', kind: '露天', form: '男女別', tags: ['2025年改修', '男女入替'], note: '2025年7月の改修で混浴から男女別になり、東と西がチェックイン日とチェックアウト日で男女入れ替え制です' },
      { name: '薬師の湯', kind: '露天', form: '貸切', tags: ['木造りの湯小屋'], note: '壱ノ湯・弐ノ湯の貸切露天風呂が2つあります' },
      { name: '東の湯・西の湯', kind: '内湯', form: '男女別', tags: ['露天と一体', '男女入替'], note: '露天風呂と一体になった大浴場。東と西で雰囲気が異なります' }
    ],
    source: { url: 'https://www.adachiya.jp/hotspring/taikinoyu/index.html', checkedAt: '2026-10-18' }
  },
  'onsen-036': {
    note: '公式: 毎日1か所の湯殿が清掃のため利用できません。鬼面の湯・天狗の湯・千寿の湯は3時間ごとに男女が入れ替わります。',
    baths: [
      { name: '鬼面の湯', kind: '露天', form: '男女別', tags: ['夜のライトアップ', '時間で男女入替'], note: '四季の景色を楽しめる露天風呂' },
      { name: '天狗の湯', form: '男女別', tags: ['内湯と露天', '時間で男女入替'], note: '内湯から露天風呂へ入浴したまま移動できます' },
      { name: '千寿の湯', kind: '内湯', form: '男女別', tags: ['檜造り', '時間で男女入替'], note: '温度の異なる3つの浴槽がある伝統の檜風呂' }
    ],
    source: { url: 'https://www.nojionsen.com/spa/', checkedAt: '2026-10-18' }
  },
  'onsen-037': {
    baths: [
      { name: '自噴巌風呂', form: '貸切', tags: ['足元湧出'], note: 'タガネでくり抜いた岩の湯船。足元から源泉が湧き出します' },
      { name: '滝の湯', form: '男女別', tags: ['時間で男女入替'], note: '建設時に出てきた自然岩をそのまま利用した浴場' },
      { name: '檜風呂', form: '男女別', tags: ['檜造り', '時間で男女入替'], note: '浴槽と壁が檜でできた浴場' }
    ],
    source: { url: 'https://kashiwayaryokan.com/hotsprings/', checkedAt: '2026-10-18' }
  },
  'onsen-039': {
    note: '3つの湯の名称は公式の固有名ではなく、種類を示す説明用の名称です。',
    baths: [
      { name: '大浴場(内湯)', kind: '内湯', form: '男女別', tags: ['檜の湯船', 'ヒバの床と壁'] },
      { name: '男女別露天風呂', kind: '露天', form: '男女別', tags: ['渓流沿い'] },
      { name: '貸切露天風呂(陶器2槽)', kind: '露天', form: '貸切', tags: ['陶器の湯船2つ'] }
    ],
    source: { url: 'https://www.manyoutei.jp/hotspa.html', checkedAt: '2026-10-18' }
  },
  'onsen-048': {
    note: '古式風呂はメンテナンスのため、いずれか1か所が利用できない場合があります。',
    baths: [
      { name: '古式風呂 一乃湯', kind: '内湯', form: '貸切', tags: ['石造り', '常盤之湯'], note: '専用の源泉から自然流下で約5mの経路を通して給湯する家族風呂' },
      { name: '古式風呂 二乃湯・三乃湯', kind: '内湯', form: '貸切', tags: ['檜造り', '塩之湯'], note: '各2〜3名向きの檜造りの家族風呂です' },
      { name: '山里乃湯', kind: '露天', form: '貸切', tags: ['山里の風情', '3つの湯船'], note: '裏山へ上ったところにある、木の塀で仕切られた1組ずつ使う露天風呂です' }
    ],
    source: { url: 'http://www.naf.co.jp/shojukan/onsentop.stm', checkedAt: '2026-10-18' }
  },
  'onsen-053': {
    note: '宿泊者専用の貸切風呂です。空いていれば予約なしで利用できます。',
    baths: [
      { name: '福寿草', form: '貸切', tags: ['内湯と露天', '円形の露天風呂'], note: '円形の露天風呂と内湯を楽しめます' },
      { name: '都忘れ', kind: '半露天', form: '貸切', tags: ['窓を開放'], note: '窓を開けると半露天、閉めると内風呂になる浴場です' },
      { name: '水芭蕉', kind: '露天', form: '貸切', tags: ['寝湯', '2024年改修'], note: '2024年3月にリニューアルした、寝湯としても楽しめる露天風呂です' }
    ],
    source: { url: 'https://www.yado-mikawaya.com/spa/index.html', checkedAt: '2026-10-18' }
  },
  'onsen-040': {
    baths: [
      { name: '川岸露天風呂(混浴)', kind: '露天', form: '混浴', tags: ['川岸', '女性専用時間あり'], note: '朝7時〜8時は女性専用です。館内から88段の階段を下りた川岸にあります' },
      { name: '女性専用川岸露天風呂', kind: '露天', form: '女性専用', tags: ['川岸'] },
      { name: 'やすらぎの湯・太古の湯', kind: '内湯', form: '男女別', tags: ['2系統の温泉'], note: 'やすらぎの湯が女性、太古の湯が男性です' }
    ],
    source: { url: 'http://www.myogaya.com/onsen.stm', checkedAt: '2026-10-18' }
  },
  'onsen-041': {
    baths: [
      { name: '第三露天風呂', kind: '露天', form: '混浴' },
      { name: '第一露天風呂', kind: '露天', form: '女性専用' },
      { name: '利き湯 ロマンの湯', tags: ['5源泉を入り比べ'], note: '5つの湯船に別々の源泉を引き、わざと熱い湯船とぬるい湯船があります' }
    ],
    source: { url: 'http://www.naf.co.jp/kaniyu/onsen.stm', checkedAt: '2026-10-18' }
  },
  'onsen-042': {
    baths: [
      { name: '雪見の湯', kind: '露天', form: '混浴', tags: ['開業時からの野天'], note: '昭和4(1929)年の開業時からある野天風呂です' },
      { name: '滝見の湯', kind: '露天', form: '混浴', tags: ['滝を正面に望む'], note: '岩肌を縫うように流れ落ちる滝を正面に仰ぎます' },
      { name: '石楠花の湯', kind: '露天', form: '混浴', tags: ['滝の真横'], note: '滝のすぐ真横に位置する野天風呂です' }
    ],
    source: { url: 'https://www.8tyo-no-yu.co.jp/spa/', checkedAt: '2026-10-18' }
  },
  'onsen-043': {
    baths: [
      { name: '高尾の湯(渓流露天風呂)', kind: '露天', form: '男女別', tags: ['赤川渓谷', '夜間ライトアップ'] },
      { name: '邯鄲の湯', kind: '内湯', form: '混浴', tags: ['岩肌湧出', '女性専用時間あり'], note: '館内の岩風呂。女性専用の時間帯があります' },
      { name: '宝の湯', kind: '内湯', form: '男女別', tags: ['檜風呂', '間欠泉'], note: '宿泊者向けの館内檜風呂です' }
    ],
    source: { url: 'https://gensenkan.com/onsen.htm', checkedAt: '2026-10-18' }
  },
  'onsen-044': {
    note: '男湯・女湯の名称は公式の固有名ではなく、浴槽の構成を示す説明用の名称です。',
    baths: [
      { name: '男湯(41〜48℃)', form: '男女別', tags: ['温度別浴槽', '短熱浴'], note: '41・42・43・44・46・48度の6種類の浴槽があります' },
      { name: '女湯(41〜46℃)', form: '男女別', tags: ['温度別浴槽', '短熱浴'], note: '女湯には48度の浴槽がありません' }
    ],
    source: { url: 'https://www.shikanoyu.jp/hotspa/', checkedAt: '2026-10-18' }
  },
  'onsen-045': {
    baths: [
      { name: '露天の湯', kind: '露天', tags: ['那珂川のせせらぎ', '2023年改修'] },
      { name: 'たいようの湯', tags: ['陽光'] },
      { name: 'ひのきの湯', tags: ['檜造り', '熱め・ぬるめの2槽'] }
    ],
    source: { url: 'https://www.itamuro-daikokuya.com/onsen/', checkedAt: '2026-10-18' }
  },
  'onsen-060': {
    note: '「山の湯・里の湯」は2つの貸切風呂をまとめた表示です。「ほんやらの湯（露天）」の括弧は、循環式の内湯を除いた露天風呂だけを指す説明用の表記です。',
    baths: [
      { name: '月見の湯', kind: '露天', form: '男女別', tags: ['あつ湯・ぬる湯の仕切り', '雪見', '時間で男女入替'], note: '湯舟をあつ湯とぬる湯に仕切った露天風呂。2024年に改修されました' },
      { name: 'ほんやらの湯（露天）', kind: '露天', form: '男女別', note: '露天風呂付き大浴場の男女別の露天風呂です' },
      { name: '山の湯・里の湯', form: '貸切', note: '2つの貸切風呂です。宿泊者のみ利用できます' }
    ],
    source: { url: 'https://chitose.tv/bath/', checkedAt: '2026-10-19' }
  },
  'onsen-061': {
    note: '共同浴場の「したの湯」「うえの湯」「おくの湯」を載せています。別の源泉を使う貸切風呂は含みません。',
    baths: [
      { name: 'したの湯', kind: '内湯', form: '男女別', tags: ['1日ごとに男女入替', 'ぬる湯', '長湯文化'] },
      { name: 'うえの湯', kind: '内湯', form: '男女別', tags: ['1日ごとに男女入替', 'ぬる湯', '長湯文化'] },
      { name: 'おくの湯', kind: '内湯', form: '男女別', tags: ['1日ごとに男女入替', 'ぬる湯', '長湯文化'] }
    ],
    source: { url: 'https://www.jizaikan.jp/furo.html', checkedAt: '2026-10-19' }
  },
  'onsen-062': {
    note: '3つの湯の名称は公式の固有名ではなく、温度と内外を示す説明用の名称です。',
    baths: [
      { name: '内湯（源泉ぬる湯）', kind: '内湯', form: '男女別', tags: ['ぬる湯', '長湯文化'] },
      { name: '露天風呂（源泉ぬる湯）', kind: '露天', form: '男女別', tags: ['岩造り', 'ぬる湯'] },
      { name: '露天風呂（加温湯）', kind: '露天', form: '男女別', note: '加熱した湯の露天風呂です' }
    ],
    source: { url: 'https://kaikake.jp/?page_id=932', checkedAt: '2026-10-19' }
  },
  'onsen-063': {
    note: '共用の大浴場3つを載せています。客室付きの露天風呂は含みません。',
    baths: [
      { name: '眺', tags: ['8階の展望大浴場', '時間で男女入替'] },
      { name: '熱の湯', form: '男女別', tags: ['7階', '檜風呂'], note: '男湯・女湯ともにひのき材をたっぷり使った浴場です' },
      { name: '望', tags: ['3階の大浴場', '時間で男女入替'] }
    ],
    source: { url: 'https://senamionsen.com/hotspa/', checkedAt: '2026-10-19' }
  },
  'onsen-064': {
    note: '「山の湯［石湯］」「山の湯［深湯］」は日中は男女別、夕方以降は宿泊者の貸切です。',
    baths: [
      { name: '大浴場', kind: '内湯', form: '男女別' },
      { name: '山の湯［石湯］', form: '男女別', tags: ['川石の湯船', '夜は宿泊者貸切'], note: '五十嵐川の石で組んだ湯船です' },
      { name: '山の湯［深湯］', kind: '露天', form: '男女別', tags: ['深さ約130cm', '夜は宿泊者貸切'] }
    ],
    source: { url: 'https://www.rankei.com/spa/', checkedAt: '2026-10-19' }
  },
  'onsen-054': {
    note: '雲上の野天風呂は宿泊者専用で、天候や凍結、積雪時などは入れない場合があります。',
    baths: [
      { name: '雲上の野天風呂', kind: '露天', tags: ['宿泊者専用', '雲上の眺望'] },
      { name: 'ランプの湯', tags: ['冷温2槽'], note: '冷泉のままの湯と加熱泉の2つの湯船があり、交互に入浴できます' },
      { name: '四季の湯', form: '女性専用', tags: ['宿泊者専用', '展望風呂', '檜の湯船'], note: '源泉と加熱泉の2つの湯船があります' }
    ],
    source: { url: 'https://www.takamine.co.jp/about/hot-springs/', checkedAt: '2026-10-19' }
  },
  'onsen-055': {
    note: '「大浴場(内湯)」「大浴場(露天風呂)」は、公式の「大浴場」を内外で分けた説明用の名称です。',
    baths: [
      { name: '大浴場（内湯）', kind: '内湯', tags: ['脱衣所と一体'] },
      { name: '大浴場（露天風呂）', kind: '露天', tags: ['木漏れ日の露天'] },
      { name: '源泉かけ流し貸切風呂', form: '貸切', tags: ['庭園の小径', '木造'], note: '庭園の小径を進んだ先にある小さな木造の貸切風呂です' }
    ],
    source: { url: 'https://nakadanasou.com/spa/', checkedAt: '2026-10-19' }
  },
  'onsen-056': {
    baths: [
      { name: '男女別内湯', kind: '内湯', form: '男女別', tags: ['木の造り'] },
      { name: '露天風呂', kind: '露天', tags: ['岩造り', '雪見'], note: '内湯から階段を下りた先にあり、冬は凍結に注意が必要です' }
    ],
    source: { url: 'https://nozawa-naraya.jp/hot_spring/', checkedAt: '2026-10-19' }
  },
  'onsen-057': {
    note: '「湯元館（龍神の湯・薬師の湯）」は男女入替で使う2つの大浴場をまとめた表示です。別館・煤香庵は含みません。',
    baths: [
      { name: '湯元館（龍神の湯・薬師の湯）', tags: ['男女入替', '檜・椹造り'] },
      { name: '鬼ケ城 野天風呂', kind: '露天', tags: ['男女入替', '湯治湯の再現'], note: '2種類の風呂があります' },
      { name: '仙人の湯', form: '貸切', tags: ['バリアフリー', '予約制'], note: 'ご家族向けの貸切風呂です' }
    ],
    source: { url: 'https://www.shirahone.net/hotspring', checkedAt: '2026-10-19' }
  },
  'onsen-058': {
    note: '「客室露天風呂（朝霧草・小町草）」は2つの客室の露天風呂をまとめた表示で、宿泊する客室専用です。',
    baths: [
      { name: '展望大浴場', form: '男女別', tags: ['露天風呂付', '塩田平の眺望'] },
      { name: '地上の星空', form: '貸切', tags: ['貸切展望風呂'] },
      { name: '客室露天風呂（朝霧草・小町草）', kind: '露天', tags: ['客室専用', '塩田平の眺望'] }
    ],
    source: { url: 'https://nanakusanoyu.net/onsen.html', checkedAt: '2026-10-19' }
  },
  'onsen-059': {
    note: '2つの湯の名称は公式の固有名ではなく、浴槽の違いを示す説明用の名称です。浴槽の構成は日本秘湯を守る会と訪問記による補助情報で、公式本文では確認できていません。',
    baths: [
      { name: '内湯（加温主浴槽）', kind: '内湯', tags: ['温冷浴'] },
      { name: '内湯（源泉冷鉱泉浴槽）', kind: '内湯', tags: ['冷鉱泉', '温冷浴'] }
    ],
    source: { url: 'https://www.hitou.or.jp/provider/detail?providerId=684', checkedAt: '2026-10-19' }
  },
  'onsen-065': {
    baths: [
      { name: '男性露天風呂', kind: '露天', form: '男女別', tags: ['岩組み', '原生林'], note: '原生林に包まれた開放的な岩組みの露天風呂です' },
      { name: '女性露天風呂', kind: '露天', form: '男女別', tags: ['岩のくぼみの小湯舟', '峡谷の眺望'], note: '大きな湯船と、岩のくぼみにお湯をはった小さな湯舟の2つがあります' },
      { name: '大浴場', kind: '内湯', form: '男女別', tags: ['湖水のほとり', '断崖の眺望'], note: 'ワイドガラス越しに断崖と水面を眺められます' }
    ],
    source: { url: 'https://www.oomaki.jp/hotspring/', checkedAt: '2026-10-19' }
  },
  'onsen-066': {
    note: '「男女別の展望内湯」は公式の固有名ではなく、男女別に1つずつある展望内湯をまとめた説明用の群名です。',
    baths: [
      { name: '男女別の展望内湯', kind: '内湯', form: '男女別', tags: ['展望', 'ぬるめと熱めの浴槽'], note: '源泉は地獄谷にあり、ぬるめのお湯と熱めのお湯の浴槽があります' }
    ],
    source: { url: 'https://mikuri.com/onsen/', checkedAt: '2026-10-19' }
  },
  'onsen-067': {
    baths: [
      { name: '天然洞窟野天風呂', kind: '露天', form: '混浴', tags: ['石灰華の洞窟', '天然記念物', '日帰りは男性専用'], note: '日帰り入浴は男性専用で、女性は利用できません。宿泊の方は混浴で利用できます。野天風呂は冬季閉鎖です' },
      { name: '蓮華の湯', kind: '露天', form: '女性専用', tags: ['野天風呂', '自然に囲まれる'], note: '空や山、川に囲まれた女性専用の野天風呂です。冬季閉鎖です' },
      { name: '大浴場', kind: '内湯', tags: ['大きな窓', '渓流の眺望'], note: '大きな窓から光が入る開放的な内湯です' }
    ],
    source: { url: 'https://www.ogawaonsen.co.jp/spa/', checkedAt: '2026-10-19' }
  },
  'onsen-001': {
    note: '「混浴露天風呂」は公式の固有名ではなく、露天風呂を示す説明用の名称です。上の湯・下の湯の男女別の構成は、JR東日本の旅行紹介による情報です。',
    baths: [
      { name: '上の湯', kind: '内湯', form: '男女別', tags: ['坂の上の源泉'], note: '坂の上に源泉があることから上の湯と呼ばれています' },
      { name: '下の湯', kind: '内湯', form: '男女別', tags: ['鉄分泉'], note: '鉄分泉が濃く、源泉が上の湯より建物に近いため冷めにくいと紹介されています' },
      { name: '混浴露天風呂', kind: '露天', form: '混浴', note: '運営者のページに、混浴(岩風呂)または予約による貸切との案内があります。予約の条件は確認できていません' }
    ],
    source: { url: 'https://shiriuchionsen.com/onsen.php', checkedAt: '2026-10-19' }
  },
  'onsen-068': {
    baths: [
      { name: '天然岩風呂', form: '混浴', tags: ['足元湧出', '宿泊者のみ'], note: '大岩に囲まれた岩風呂。底から常時ラジウム泉が湧いています。宿泊の方のみ利用でき、時間制(男女別・混浴あり)です' },
      { name: '貸切ラジウム水晶風呂', form: '貸切', tags: ['水晶'], note: 'ラジウム泉の湧出口に水晶を並べた個室の浴槽です。予約制です' },
      { name: '不老の湯', kind: '内湯', note: '地下から自然自噴するラジウム泉(不老閣2号源泉)を使う内湯です。日替わりの男女交代制です' }
    ],
    source: { url: 'https://www.furoukaku.jp/onsen.php', checkedAt: '2026-10-22' }
  },
  'onsen-069': {
    note: '男湯と女湯は1日交替です。湯名は公式の説明(総桧風呂・石造り/木造りの露天風呂)による名称です。',
    baths: [
      { name: '総桧風呂', kind: '内湯', form: '男女別', tags: ['総桧造り'], note: '男女各1つの内湯です' },
      { name: '石造りの露天風呂', kind: '露天', tags: ['男女日替わり'], note: 'この露天風呂の日は、脱衣場を経由して内湯と行き来できます' },
      { name: '木造りの露天風呂', kind: '露天', tags: ['男女日替わり'], note: 'この露天風呂の日は、内湯と別の場所にあるため、行き来する際に着替えが必要です' }
    ],
    source: { url: 'https://r.goope.jp/shiranekan/free/higaerionsen', checkedAt: '2026-11-02' }
  },
  'onsen-070': {
    baths: [
      { name: '若鹿の湯', kind: '内湯', form: '男女別', tags: ['総檜造り', '白旗源泉'], note: '地下一階の総檜造りの浴場で、湯畑前の白旗源泉を引いています。湯温は43℃ほどと熱めです' }
    ],
    source: { url: 'https://yamamotokan.com/%e6%b8%a9%e6%b3%89/', checkedAt: '2026-11-03' }
  },
  'onsen-071': {
    baths: [
      { name: '露天風呂', kind: '露天', form: '貸切', tags: ['狩野川の渓流', '日帰りも利用可'], note: '狩野川の渓流を眺める貸切制の露天風呂です' },
      { name: '大浴場', kind: '内湯', form: '男女別', tags: ['男女入替制'], note: '時間によって男湯と女湯を入れ替えるため、宿泊すると両方に入れます' }
    ],
    source: { url: 'https://www.yumotokan-izu2019.com/hot_springs', checkedAt: '2026-11-03' }
  },
  'onsen-072': {
    note: '「男湯（野天風呂）」「女湯（野天風呂）」は公式の男湯・女湯のページをもとにした説明用の名称です。',
    baths: [
      { name: '男湯（野天風呂）', kind: '露天', form: '男女別', tags: ['自噴', '岩を削った湯舟', '伊豆石'], note: '岩を削りだしてつくった湯舟で、洗い場から中庭と池代川を望めます' },
      { name: '女湯（野天風呂）', kind: '露天', form: '女性専用', tags: ['自噴', '屋根のない野天風呂'], note: '男湯よりもプライベートが保たれた、屋根のない野天風呂です' },
      { name: '貸切風呂', kind: '内湯', form: '貸切', tags: ['自噴', '池代川のせせらぎ'], note: '大人4人がゆったり入れる湯舟で、窓を開けると川の音が聞こえます' }
    ],
    source: { url: 'https://notenburo.jp/about/', checkedAt: '2026-11-03' }
  },
  'onsen-073': {
    note: '「観音プリンシプル」は日帰り温泉の浴場の名称です。ガラティア観音乃湯は宿泊者専用で、日帰り入浴では利用できません。産土亭のひょうたん風呂はリニューアル工事のため利用できません(2026年11月時点)。',
    baths: [
      { name: '観音プリンシプル', tags: ['日帰り入浴可', '第3号源泉', '大総檜風呂'], note: '日帰り温泉。内湯(高温・低温)、バイブラバス、露天風呂、足湯、サウナがあり、大総檜風呂は第3号源泉です' },
      { name: 'ガラティア観音乃湯', tags: ['宿泊者専用', '大総檜風呂', '星空の満点露天風呂'], note: '宿泊者専用の温泉。大総檜風呂や露天風呂、打たせ湯、寝湯、サウナなどがあります' }
    ],
    source: { url: 'https://www.kannon-onsen.com/hotspring/', checkedAt: '2026-11-03' }
  },
  'onsen-074': {
    note: '公式の温泉ページでは2つとも「純和風展望風呂」と案内されています。大浴場は男女別の内風呂のみで、貸切風呂・露天風呂はありません。',
    baths: [
      { name: '殿方展望ひのき風呂', kind: '内湯', form: '男女別', tags: ['最上階', '街並みの眺望', '朝日'], note: 'いわきの街全体を見渡す4階の展望風呂で、朝日は男湯から見られます' },
      { name: 'ご婦人展望風呂', kind: '内湯', form: '男女別', tags: ['最上階', '街並みの眺望'], note: 'ガラス張りの窓で明るく開放的な展望風呂です' }
    ],
    source: { url: 'http://www.syouhakukan.com/spa.html', checkedAt: '2026-11-05' }
  },
  'onsen-075': {
    note: '貸切風呂は大浴場とは別の予約制の浴室です。',
    baths: [
      { name: '大浴場', form: '男女別', tags: ['日帰り入浴可'], note: '硫黄分が強い湯で、銀製品は黒く変色するため注意が必要です' },
      { name: '野趣露天風呂', kind: '露天', tags: ['観音山の麓', '日帰り入浴可'], note: '浴室棟の大浴場の奥にあり、観音山の麓に位置します' },
      { name: '貸切風呂', form: '貸切', tags: ['要予約', '家族向け'], note: '家族4人で入れる浴室です' }
    ],
    source: { url: 'https://koito-inn.co.jp/onsen.htm', checkedAt: '2026-11-05' }
  },
  'onsen-076': {
    note: '大浴場と小浴場は男女の時間入替制です。',
    baths: [
      { name: '大浴場', kind: '内湯', tags: ['総タイル張り', '唐獅子の湯口', '男女入替制'], note: '床から壁まで総タイル張りで、黒錆色の唐獅子の湯口は森田東光の作です' },
      { name: '小浴場', kind: '内湯', tags: ['男女入替制'], note: '大浴場と時間で男女を入れ替えて利用します' }
    ],
    source: { url: 'https://itospa.com/spa/detail_54227.html', checkedAt: '2026-11-06' }
  },
  'onsen-077': {
    note: '「男女別の内風呂」は公式の説明をもとにした説明用の名称です。露天風呂はありません。',
    baths: [
      { name: '男女別の内風呂', kind: '内湯', form: '男女別', tags: ['自家源泉', '日帰り入浴可'], note: '2本の自家源泉を混合して湯温を調整しています' },
      { name: '貸切温泉', kind: '内湯', form: '貸切', tags: ['自家源泉'], note: '男女別の内風呂とは別の貸切の温泉です' }
    ],
    source: { url: 'https://kshouse.jp/ito-j/faq.html', checkedAt: '2026-11-06' }
  },
  'onsen-078': {
    note: '泉質は公式の温泉ページの浴槽ごとの記載です。野天風呂には脱衣所がなく、ロッジの裏手から山道を歩いて向かいます。',
    baths: [
      { name: '仙気ノ湯', kind: '露天', form: '混浴', tags: ['単純酸性泉', '山道を徒歩'], note: '北アルプスの山々を望む野天風呂です' },
      { name: '薬師湯', kind: '露天', form: '混浴', tags: ['酸性硫酸塩泉', '女性優先にできる', '山道を徒歩'], note: '湯自体は無色透明で、浴槽の岩に付いた藻で緑色に見えます。登り口の看板を掲げると女性だけで入浴できます' },
      { name: '黄金湯', kind: '露天', form: '混浴', tags: ['マグネシウム炭酸水素塩泉', '山道を徒歩'], note: '森の中にある野天風呂です' },
      { name: '三国一ノ湯', kind: '露天', form: '混浴', tags: ['酸性アルミニウム硫酸塩泉', '山道を徒歩'], note: 'ぬるめの野天風呂です' },
      { name: '総湯', kind: '内湯', form: '男女別', tags: ['酸性硫化水素型含硫黄温泉', '加水の報告あり'], note: 'ロッジ内の内湯で、大きな一枚ガラスから山々を望めます' }
    ],
    source: { url: 'https://rengeonsen.main.jp/%e6%b8%a9%e6%b3%89/', checkedAt: '2026-11-07' }
  },
  'onsen-079': {
    note: '源泉名と泉質は公式の温泉ページの浴槽ごとの記載です。凌雲閣2号井は含鉄（Ⅱ）-カルシウム・ナトリウム－硫酸塩温泉、凌雲閣1号井は酸性・含鉄（Ⅱ）-水素－硫酸塩温泉です。',
    baths: [
      { name: '大岩の湯', kind: '内湯', tags: ['凌雲閣2号井', '大岩', '男女入替制'], note: '宿が建つ以前からそこにあった大岩に見守られる内風呂です' },
      { name: '小岩の湯', kind: '内湯', tags: ['凌雲閣2号井', '男女入替制'], note: '広々とした浴場の内風呂です' },
      { name: '露天風呂', kind: '露天', tags: ['凌雲閣2号井', '十勝岳連峰の眺望', '冬季は湯温が低い'], note: '男性用の露天風呂の写真が公式の代表で、女性用は洞窟がメインです。宿泊者は男女入替で両方に入れます。冬季は湯温が低いため、内湯で温まってから利用するよう公式が案内しています' },
      { name: '酸性湯', kind: '内湯', tags: ['凌雲閣1号井', '低温'], note: '大岩・小岩に一つずつある、低温でじっくり温まる酸性のお湯です' }
    ],
    source: { url: 'https://www.ryounkaku.jp/onsen', checkedAt: '2026-11-08' }
  },
  'onsen-081': {
    note: '露天風呂は公式の施設紹介に記載がなく、利用できるか確認できないため載せていません。',
    baths: [
      { name: '大浴場', kind: '内湯', tags: ['日本一黒い湯', '水風呂は湧き水'], note: '日本一黒い湯の源泉掛け流しをたたえた大浴場です。水風呂には湧き水を使っています' },
      { name: '家族風呂', form: '貸切', tags: ['焼き物の浴槽', '大人4人まで'], note: '滋賀県の焼き物の浴槽を使った貸切の家族風呂です(公式の表記は「設楽焼」)' }
    ],
    source: { url: 'http://www.touhoku-onsen.com/sisetu.html', checkedAt: '2026-11-08' }
  },
  'onsen-083': {
    note: '殿湯・姫湯は日帰り入浴でも入れる大浴場、福寿・長寿は宿泊者専用の浴場です。',
    baths: [
      { name: '殿湯', form: '男女別', tags: ['大浴場', '日帰り入浴可', '内湯・露天風呂'], note: '男性用の大浴場で、露天風呂と内湯風呂があります' },
      { name: '姫湯', form: '男女別', tags: ['大浴場', '日帰り入浴可', '内湯・露天風呂'], note: '女性用の大浴場で、露天風呂と内湯風呂があります' },
      { name: '福寿', tags: ['宿泊者専用', '内湯・露天風呂'], note: '露天風呂と内湯風呂がある宿泊者専用の浴場です' },
      { name: '長寿', tags: ['宿泊者専用', '壺風呂', '内湯・露天風呂'], note: '露天風呂・内湯風呂・壺風呂がある宿泊者専用の浴場です' }
    ],
    source: { url: 'https://www.matusirosou.com/onsen/', checkedAt: '2026-11-08' }
  },
  'onsen-084': {
    note: '「展望大浴場（露天風呂）」は公式の説明をもとにした説明用の名称です。「仙人の湯」は公式が温泉に付けた名称です。内湯は公式に説明がないため載せていません。',
    baths: [
      { name: '展望大浴場（露天風呂）', kind: '露天', tags: ['標高約1100m', '大パノラマ'], note: '須川高原の大自然を一望できる大パノラマ露天風呂です。左手に秣岳、右手にブナの原生林が茂る野鳥の森を望めます' }
    ],
    source: { url: 'https://www.kurikomasanso.com/', checkedAt: '2026-11-08' }
  },
  'onsen-085': {
    baths: [
      { name: '大浴場', tags: ['男女入替制', '露天風呂付き', '日帰り入浴可'], note: '1階に2か所あり、それぞれに石造りの露天風呂があります。毎日男女が入れ替わります' },
      { name: '貸切露天風呂', kind: '露天', form: '貸切', tags: ['予約制', '日帰り利用も可'], note: '時間によって貸し切れる露天風呂で、デラックスルームからは直接入れます' }
    ],
    source: { url: 'https://kawashimaryokan.co.jp/stay', checkedAt: '2026-11-08' }
  },
  'onsen-086': {
    note: '浴場の構成は公式の施設案内によります。',
    baths: [
      { name: '混浴（内湯・露天風呂）', form: '混浴', tags: ['内湯・露天風呂'], note: '内湯と露天風呂が一つずつある混浴の浴場です' },
      { name: '男女別の湯', form: '男女別', tags: ['内湯・露天風呂', '打たせ湯'], note: '男湯・女湯それぞれに内湯・露天風呂・打たせ湯があり、旅館部にも内湯があります' },
      { name: '貸切風呂（亀の湯・玉肌の湯）', form: '貸切', tags: ['打たせ湯', '要予約'], note: '内湯と打たせ湯がある貸切風呂で、受付での予約が必要です。旅館に宿泊すると無料です' }
    ],
    source: { url: 'https://kuroyu.com/facility/', checkedAt: '2026-11-08' }
  },
  'onsen-088': {
    note: '内湯は別棟の檜造りで、ぬる湯・あつ湯など3つの湯船があります。',
    baths: [
      { name: '男女共用大野天風呂', kind: '露天', form: '混浴', tags: ['乳白色', '男女で入口が別', '日帰り入浴可'], note: '白く濁った湯の大きな野天風呂で、入口は男女で分かれています' },
      { name: '内湯（ぬる湯）', kind: '内湯', form: '男女別', tags: ['源泉そのまま', '約37℃'], note: '源泉そのままの透明な湯です' },
      { name: '内湯（あつ湯）', kind: '内湯', form: '男女別', tags: ['熱交換で昇温', '約40℃'], note: '加水をせず、熱交換で温度を上げています' },
      { name: '内湯露天風呂', kind: '露天', form: '男女別', tags: ['男女別'], note: '男女別の露天風呂で、女性内湯からは直接行けません' }
    ],
    source: { url: 'https://www.awanoyu-ryokan.com/uchiyu.html', checkedAt: '2026-11-08' }
  },
  'onsen-089': {
    note: 'それぞれ源泉の違う3つのお風呂です。男女の入れ替えと女性専用時間があります。',
    baths: [
      { name: '野天風呂', kind: '露天', form: '混浴', tags: ['夕焼けと星空', '女性専用時間あり', '夜間入浴可'], note: '煙草屋の代名詞の野天風呂で、20人ほど入れます' },
      { name: '木の湯舟', form: '混浴', tags: ['湯治客御用達', '女性専用時間あり'], note: '湯治客御用達の木の湯舟で、10人ほど入れます' },
      { name: '岩風呂', form: '混浴', tags: ['赤く濁る', '女性専用時間あり'], note: '赤く濁るポカポカの岩風呂で、3人ほど入れます' }
    ],
    source: { url: 'https://www.tabakoyaryokan.com/stay.php', checkedAt: '2026-11-08' }
  },
  'onsen-090': {
    note: '2つの浴場を男女が1時間ごとに交互に利用します。',
    baths: [
      { name: '檜造りの大風呂', tags: ['熱め', '加温なし', '男女交替制'], note: '檜造りの熱めの大風呂です' },
      { name: '岩風呂', tags: ['ぬるめ', '加温なし', '男女交替制'], note: 'ぬるめの岩風呂です' }
    ],
    source: { url: 'https://sandogoya-onsen.com/onsen/', checkedAt: '2026-11-08' }
  },
  'onsen-091': {
    note: '男湯に内湯・露天風呂・炭色の湯、女湯に内湯・露天風呂・洞窟風呂があります。夜20時に男女が入れ替わり、朝8時に戻ります。',
    baths: [
      { name: '洞窟風呂', tags: ['女湯', '男女交代制'], note: '初代館主が、冬の寒い中でも露天風呂まで行けるよう山の中にトンネルを掘って作ったお風呂です' },
      { name: '炭色の湯', tags: ['男湯', '男女交代制'], note: '男湯にあるお風呂です' }
    ],
    source: { url: 'https://shitimi-kouyoukan.com/?page_id=71', checkedAt: '2026-11-08' }
  },
  'onsen-092': {
    note: 'お風呂は新館側にある男女別の内湯で、男女同じ広さです。',
    baths: [
      { name: '男女別の内湯', form: '男女別', tags: ['金山杉の浴室', '玄晶石の浴槽', '24時間入浴可'], note: '浴槽は硯の産地で有名な宮城県雄勝の玄晶石、浴室内は金山杉をはじめ杉材をふんだんに使っています' }
    ],
    source: { url: 'https://yado-miyama.com/spa/', checkedAt: '2026-11-08' }
  },
  'onsen-093': {
    note: '公式が「4つのお風呂」として紹介する浴場です。健六の湯は24時間入浴できます。',
    baths: [
      { name: '健六の湯', tags: ['ヒバ造り', '24時間入浴可', '女湯に露天風呂'], note: '館内のヒバ造りの空間で、木の香りと温もりを感じながら入る湯です。女湯のみ露天風呂があります' },
      { name: '本館内湯', kind: '内湯', tags: ['本館'], note: '本館の温もりの中で、灯りと蒸気とともに体を預ける湯です' },
      { name: '滝見の湯', tags: ['滝と渓流を望む', '露天風呂あり'], note: '窓の向こうに滝と渓流を望める湯で、露天風呂があります' },
      { name: '露天風呂(混浴)', kind: '露天', form: '混浴', tags: ['岩造り', '女性専用時間あり'], note: '岩造りの野趣あふれる湯舟で、夜は星空、朝は静けさと風景を楽しめます' }
    ],
    source: { url: 'https://aoninet.com/hotspring/', checkedAt: '2026-11-08' }
  },
  'onsen-094': {
    note: '温泉は別棟1階にあり、男湯・女湯それぞれに温泉と冷泉の2種類の浴槽があります（男女入れ替えなし）。',
    baths: [
      { name: '温泉（加温）', kind: '内湯', form: '男女別', tags: ['加温', '木曽川を望む'], note: '源泉の温度が約13℃と低いため加温している温泉の浴槽です' },
      { name: '冷泉', kind: '内湯', form: '男女別', tags: ['冷泉', '木曽川を望む'], note: '温泉の浴槽と並ぶ冷泉の浴槽です' }
    ],
    source: { url: 'https://hpdsp.jp/kakehashi-onsen/hot_spring', checkedAt: '2026-11-15' }
  },
  'onsen-096': {
    note: '信玄の薬湯では冷泉と温湯の交互浴が勧められています。薬効が強いため、1回の入浴は15分までが目安です。信玄の薬湯と森の温泉には洗い場がありません。',
    baths: [
      { name: '信玄の薬湯', tags: ['打たせ湯', '冷泉と温湯の交互浴', '飲泉可'], note: '打たせ湯のように注ぎ落ちた湯が、風情ある湯壺を青みがかった乳白色に変えながら満たします。湯船の深さは90センチです' },
      { name: '森の温泉', kind: '露天', tags: ['白樺の森', '冬季閉鎖'], note: '森林に囲まれた開放感いっぱいの露天風呂です。冬季（11月20日〜4月中旬）は閉鎖されます' },
      { name: '内湯', kind: '内湯', tags: ['洗い場あり'], note: '身体を洗うカランがついた内湯です' }
    ],
    source: { url: 'https://www.sib-tatu.com/hotspa.html', checkedAt: '2026-11-20' }
  },
  'onsen-098': {
    note: '大浴場専用棟に5つの泉質の浴槽が男女合計35あり、男女の入れ替えはありません。温水プールと露天ジャグジーも併設されています。',
    baths: [
      { name: '金蔵の湯', kind: '露天', tags: ['源泉100%', '湯船の再現'], note: '露天風呂の一角にある小さな湯船で、初代滝本金蔵が妻のために用意した湯船を再現しています' },
      { name: '露天風呂', kind: '露天', tags: ['露天でちょっと一杯'], note: '湯に浸かりながらビールや日本酒などを楽しめる露天風呂です' },
      { name: '寝湯・打たせ湯', tags: ['硫黄泉'], note: '寝湯や打たせ湯には硫黄泉を使用しています' },
      { name: '歩行浴', tags: ['食塩泉'], note: '歩行浴には食塩泉を取り入れています' }
    ],
    source: { url: 'https://takimotokan.co.jp/ja/spa/', checkedAt: '2026-11-21' }
  },
  'onsen-099': {
    note: '一般客用の浴場のほか、湯治療養のために長く入浴できるよう温度を低く設定した湯治用の浴場があります。',
    baths: [
      { name: '一般浴場', tags: ['一般客用'], note: '一般客用の浴場です' },
      { name: '湯治湯', tags: ['温度低め', '長く入浴できる', '湯治用'], note: '湯治療養のために長く入浴できるよう、温度を低く設定した浴場です' }
    ],
    source: { url: 'https://toyotomi-onsen.com/hotspring', checkedAt: '2026-11-21' }
  },
  'onsen-100': {
    note: 'ローマの泉は家族風呂の施設です。同じ建物の2階にある公衆浴場「ローマノ福の湯」は別の浴場です。',
    baths: [
      { name: '家族風呂', form: '貸切', tags: ['ファミリーバス11室', 'サウナ付き3室'], note: '家族風呂（ファミリーバス）が11室と、サウナ付き家族風呂（ファミリーサウナ）が3室あります' }
    ],
    source: { url: 'http://ro-ma.jp/', checkedAt: '2026-11-21' }
  },
  'onsen-101': {
    note: '川原で源泉が湧き出している場所に、底がすのこ状の湯船を置いた温泉です。湯船とシャワーはドアで仕切られています。',
    baths: [
      { name: 'すのこの湯', tags: ['足元湧出', '強酸性の硫黄泉', '美肌の湯'], note: '湯船の底のすのこの隙間から源泉が湧き上がり、空気にふれる前の湯に入れます' }
    ],
    source: { url: 'https://www.kawarayaga.com/onsen_jiman.html', checkedAt: '2026-11-22' }
  },
  'onsen-102': {
    note: '泉温・成分の異なる2本のモール泉の源泉を使い分けています。大浴場の大きな窓から四季の自然を眺められます。',
    baths: [
      { name: '大浴槽（熱めの湯）', kind: '内湯', tags: ['源泉約48度', '湯量で温度調節', 'モール泉'], note: '加水せずに湯量の調節で約42〜43度にしています' },
      { name: '小浴槽（ぬる湯）', kind: '内湯', tags: ['源泉約37度', '母なる地球の羊水の湯', 'モール泉'], note: 'お母さんのお腹の中に戻ったように、心やすらかに入っていられるぬる湯です' },
      { name: '個室家族風呂', form: '貸切', tags: ['8部屋', '予約不要', '高温泉使用'], note: '高温泉のモール泉を個室で楽しめます' }
    ],
    source: { url: 'https://bd8p1.hp.peraichi.com/marumigaokaonsenhotel', checkedAt: '2026-11-22' }
  },
  'onsen-103': {
    note: '宿から約300m上流の岩の間から湧き出る60〜70℃の湯を使っています。湯口ではほぼ透明ですが、鉄分が酸化して赤茶色に濁ります。',
    baths: [
      { name: '内湯', kind: '内湯', note: '館内の大浴場です' },
      { name: '露天風呂', kind: '露天', tags: ['見市川を望む', '四季折々の景色', '雪見風呂'], note: '露天風呂から見市川と山峡の四季の景色を眺められます' }
    ],
    source: { url: 'https://www.kenichi-spa.com/', checkedAt: '2026-11-23' }
  },
  'onsen-104': {
    baths: [
      { name: '半露天の岩風呂', kind: '半露天', tags: ['毎朝新湯に入れ替え', '沸かさず循環させず'], note: '山奥の秘境を訪れたような、開放感のある半露天風呂です' }
    ],
    source: { url: 'https://sakura-navi.net/onsen-shukuhaku/kitsuregawa-springs/soutome/', checkedAt: '2026-11-24' }
  },
  'onsen-105': {
    note: '「犬養の御湯」とも言われ、江戸時代から変わらない湯屋建築が村のシンボルです。',
    baths: [
      { name: 'あつ湯', note: 'あつ湯とぬる湯に分かれた浴槽の、熱いほうの湯です' },
      { name: 'ぬる湯', note: 'あつ湯とぬる湯に分かれた浴槽の、ぬるいほうの湯です' }
    ],
    source: { url: 'https://nozawakanko.jp/hotspring/', checkedAt: '2026-11-24' }
  },
  'onsen-106': {
    note: '俗称「五色の湯」。「霊泉真湯」の名でも呼ばれます。',
    baths: [
      { name: '真湯の浴槽', tags: ['五色の湯', '湯の華が多い'], note: '特に湯の華が多いことで有名な湯です' }
    ],
    source: { url: 'https://nozawakanko.jp/hotspring/', checkedAt: '2026-11-24' }
  },
  'onsen-107': {
    baths: [
      { name: '白タイル張りの浴槽', tags: ['黒と白の湯の華', '硫黄の香り'], note: '黒と白の湯の華が舞い、硫黄の香りを強く感じる湯です' }
    ],
    source: { url: 'https://nozawakanko.jp/hotspring/', checkedAt: '2026-11-24' }
  },
  'onsen-108': {
    note: '1624年に町方へ開放されたと伝わる共同浴場です。広々とした浴槽で、上山城やお釜の絵を楽しみながら入浴できます。',
    baths: [
      { name: 'あつゆ', note: '「あつゆ」「ぬるゆ」のうち、熱いほうの浴槽です' },
      { name: 'ぬるゆ', note: '「あつゆ」「ぬるゆ」のうち、ぬるいほうの浴槽です' }
    ],
    source: { url: 'https://yamagatakanko.com/attractions/detail_10389.html', checkedAt: '2026-11-25' }
  },
  'onsen-109': {
    note: '登別温泉のほぼ中ほどにある温泉銭湯です。サウナ・水風呂・ジャグジーもあります。',
    baths: [
      { name: '一号乙泉（硫黄泉）', tags: ['登別定番の湯', '強酸性', '硫黄泉'], note: '独特の香りをもつ硫黄泉で、よく温まります' },
      { name: '目の湯・24号泉の混合泉', tags: ['鉄泉に入れ替え中'], note: '登別温泉でここだけの目の湯（ミョウバン泉）を使う混合泉です。湯量減少のため2023年3月から暫定的に鉄泉へ入れ替えています' }
    ],
    source: { url: 'https://sagiriyu-noboribetsu.com/daiyokujou/', checkedAt: '2026-11-26' }
  },
  'onsen-110': {
    note: '旧共同浴場の「大湯」「新湯」の2つの湯を引き継いだ、青森ヒバ造りの浴場です。窓の外に津軽海峡が広がります。',
    baths: [
      { name: '大湯', tags: ['白濁', '硫黄泉'], note: '大湯系の湯です。第三者資料によると、窓際の浴槽と「熱湯」の浴槽に注がれています' },
      { name: '新湯', tags: ['透明に近い', '硫黄泉'], note: '新湯系の湯で、大湯とは別の浴槽です' },
      { name: '大湯2号泉', tags: ['井上靖ゆかり', '休止中'], note: '井上靖が入った源泉の湯です。第三者資料によると、設備不良のため2026年5月時点で浴槽を休止しています' }
    ],
    source: { url: 'https://www.yukaimura.com/kaikyonoyu.html', checkedAt: '2026-11-28' }
  },
  'onsen-111': {
    note: '左官職人によるタイル装飾が施された内湯です。民芸品や懐かしい品が並ぶレトロな休憩空間があります。',
    baths: [
      { name: '内湯', kind: '内湯', form: '男女別', tags: ['モザイクアート', 'タイル装飾'], note: '男湯は硫黄山、女湯は摩周湖をモザイクアートで描いています' },
      { name: '浅い湯船', kind: '内湯', tags: ['子ども向け'], note: 'お子さんにも安心な浅い湯船です' }
    ],
    source: { url: 'https://www.kawayu-onsen.com/hot-spring/accommodation/794/', checkedAt: '2026-11-28' }
  },
  'onsen-112': {
    note: '屈斜路湖のほとりにある、石造りの湯船の無料露天風呂です。地元の方が清掃しています。',
    baths: [
      { name: '露天風呂', kind: '露天', form: '混浴', tags: ['湖畔', '男女別脱衣所', '水着・タオル可'], note: '真ん中の大きな岩で分けていますが基本的には混浴です。湯面は湖面とほぼ同じ高さです' }
    ],
    source: { url: 'https://www.masyuko.or.jp/enjoy/kotannoyu/', checkedAt: '2026-11-28' }
  },
  'onsen-113': {
    note: '創業380年の宿です。木造2階建ての純日本建築は国の登録有形文化財です。',
    baths: [
      { name: 'うなぎ湯', kind: '内湯', form: '男女別', tags: ['色が変わる湯', 'なめらかな肌ざわり', '男女入れ替え'], note: '天候や気温で、日によってエメラルドからカラス色へ色が変わります。男女で浴槽の大きさが違い、時間帯で入れ替えます' },
      { name: '茜の湯', kind: '露天', form: '貸切', tags: ['離れ', '森林浴', '休止中'], note: '本館から少し離れた敷地内の愛宕山にある貸切露天風呂です。熊の出没を受け、2026年9月から当面の間休止しています' }
    ],
    source: { url: 'https://www.yusaya.co.jp/unagi-yu/', checkedAt: '2026-11-28' }
  },
  'onsen-114': {
    note: '鳴子温泉神社の御神湯として千年の歴史を持つ共同浴場です。総ヒバ造りの浴舎で、板張りの浴槽です。',
    baths: [
      { name: '第1浴槽', kind: '内湯', form: '男女別', tags: ['熱め', 'ヒバ造り'], note: '男女とも大小2つの浴槽があり、こちらは44〜46℃の熱めの浴槽です' },
      { name: '第2浴槽', kind: '内湯', form: '男女別', tags: ['ぬるめ', 'ヒバ造り'], note: '39〜41℃のぬるめの浴槽です' }
    ],
    source: { url: 'https://narukoonsenkyo.web.fc2.com/takinoyu/index.html', checkedAt: '2026-11-28' }
  },
  'onsen-115': {
    note: '千年以上続くといわれる木賊温泉の共同浴場です。2019年の台風で建屋が流され、2021年に再建されました。',
    baths: [
      { name: '岩風呂', kind: '露天', form: '混浴', tags: ['足元湧出', '川床の岩風呂', '女性専用脱衣室'], note: '西根川沿いの川床の岩を掘った浴槽で、足元から少し熱めの湯が湧き出ています' }
    ],
    source: { url: 'https://www.kanko-aizu.com/higaeri/27819/', checkedAt: '2026-12-05' }
  }
};
