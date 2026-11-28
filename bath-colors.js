// 湯の色の丸(◯)用の公開データ。施設カード(施設名の右)と詳細画面「代表的な湯」(湯名の右)の両方がこのファイルだけを参照する。
// 表示にlocalStorage・訪問記録は使わない。
//
// ONSEN_COLOR_DEFS: 色の分類(id)ごとの共通定義。label=正式な色名(ツールチップ・読み上げに使う)、
//   fill/ring=丸の表示用の近似色(CSSカラーコード。実際の湯の色そのものではない)、hollow=true は中抜きの丸(無色透明)。
// ONSEN_BATH_COLORS: 施設ID(data.js の id)をキーにした湯色データ。根拠が十分な色だけを載せる(未登録の施設は丸を出さない)。
//   colors[] は施設カードに左から順に並ぶ丸(同じ色は重複表示しない・最大3個)。並びは資料の記載順で、色の変化の順序や頻度を意味しない。
//   1つの色の項目:
//     color       色の分類(ONSEN_COLOR_DEFS のid)       expression 資料での色の表現(原文の語)
//     scope       'facility'=施設全体について書かれた色 / 'bath'=特定の浴槽について書かれた色(scopeNames に浴槽名)
//                 ・カードには scope に関わらず登録された色が並ぶ。詳細画面の湯名の右には、scope:'bath' で scopeNames にその湯が
//                   含まれる色だけが出る(施設全体の色を個々の湯へ自動適用しない)。
//     scopeLabel  任意。scope:'facility' の色が施設の一部(浴場の一つの槽など)についての記載のとき、ツールチップの「(施設全体)」の代わりに出す適用範囲の語。
//                 施設カードだけに出る(詳細画面の湯名には出ない)。部分範囲を個別の湯の丸で表せないときに使う。
//     evidence    根拠。{ type: 'official_text'(公式文章)|'official_photo'(公式サイト・パンフレットの浴槽写真)|'third_party'(日本秘湯を守る会・
//                 観光協会・専門誌などの第三者資料)|'site_visit'(利用者が実際に入浴した際の現地観察。公開資料ではない),
//                 confidence: 'confirmed'(確認済み)|'photo_inferred'(写真からの推定)|'third_party_reported'(第三者資料の記載)|'visit_observed'(現地での観察),
//                 note }  省略時は official_text / confirmed。
//                 ・写真の場合は必ず confidence:'photo_inferred' とし、浴槽の底・照明・撮影条件の色を湯色と混同していないことを note に書く。
//                 ・現地観察の場合は必ず confidence:'visit_observed' とし、観察日と、その日の状態であって恒常的な色とは限らないことを note に書く。
//                 ・confirmed 以外はツールチップに「写真からの推定」「第三者資料の記載」「現地での観察」と明記される。
//     change      色が変化する場合の説明。{ kind: 'tint'(色味)|'rare'(まれ)|'seasonal'(季節・気温), note: 説明文 }
//     role        'base'(基本の色)|'variant'(変化して現れる色)。変化する色が複数確認されている場合に区別する。省略可。
//     listed      true=資料が複数の色を列挙している(丸の並びは資料の記載順)。
//     source      管理用(資料のURLと確認日。画面には出さない。項目に無ければ施設の source を使う)
// ルール: 源泉の色(玉川温泉の「無色透明」など)を浴槽・施設の色として載せない。泉質から色を推測しない。
//         施設全体の色を個別の浴槽へ、個別の浴槽の色を施設全体へ、広げない。異なる浴槽の色を混同しない。根拠が不十分な色は載せない。
window.ONSEN_COLOR_DEFS = {
  colorless: { label: '無色透明', fill: 'transparent', ring: '#8a8677', hollow: true },
  milky_white: { label: '乳白色', fill: '#f1e9d3', ring: '#b4a888' },
  white: { label: '白', fill: '#fffdf8', ring: '#a9a38f' },
  gray_white: { label: '灰白色', fill: '#d3d1c6', ring: '#98958a' },
  green: { label: '緑', fill: '#86a05f', ring: '#6d8449' },
  blue: { label: '青', fill: '#6f97ae', ring: '#587d93' },
  yellow: { label: '黄', fill: '#d3b45b', ring: '#b39a45' },
  brown: { label: '茶褐色', fill: '#98694a', ring: '#7b5239' },
  black: { label: '黒', fill: '#44403b', ring: '#2f2c28' },
  other: { label: 'その他', fill: '#b9b3a6', ring: '#8f8a7e' }
};

window.ONSEN_BATH_COLORS = {
  'onsen-002': {
    colors: [
      { color: 'milky_white', expression: '白濁', scope: 'bath', scopeNames: ['玉の湯'], evidence: { type: 'official_text', confidence: 'confirmed', note: '公式の表現は「白濁した酸性の硫黄泉」。色の分類は、酸ヶ湯をよく知る利用者の判断で、ヒバ千人風呂(乳白色)と同じ「乳白色」に統一した' } },
      {
        color: 'milky_white', expression: '乳白色の硫黄泉', scope: 'bath', scopeNames: ['ヒバ千人風呂'],
        evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'JR東日本「地・温泉」の酸ヶ湯の紹介:「ヒバ千人風呂は…乳白色の硫黄泉が肌を優しく包み込みます」。公式サイトは玉の湯を「白濁した酸性の硫黄泉」と書き、千人風呂の色は明記していない' },
        source: { url: 'https://www.jreast.co.jp/the-onsen/sukayu.html', checkedAt: '2026-10-18' }
      }
    ],
    source: { url: 'https://sukayu.jp/facility/', checkedAt: '2026-10-18' }
  },
  'onsen-004': {
    colors: [{ color: 'brown', expression: '赤褐色(茶褐色)', scope: 'facility', evidence: { type: 'official_text', confidence: 'confirmed' } }],
    source: { url: 'https://www.furofushi.com/hotspring/', checkedAt: '2026-10-18' }
  },
  'onsen-006': {
    colors: [{
      color: 'milky_white', expression: 'わずかに緑をふくんだ乳白色', scope: 'bath', scopeNames: ['混浴露天風呂'],
      evidence: { type: 'official_text', confidence: 'confirmed' },
      change: { kind: 'tint', note: 'わずかに緑をふくみます' }
    },
    {
      color: 'milky_white', expression: '乳白色の湯をたたえた内湯', scope: 'bath', scopeNames: ['内湯'],
      evidence: { type: 'official_photo', confidence: 'photo_inferred', note: '公式サイト https://kyounso.jp/ の温泉写真 <figure><img alt="乳白色の湯をたたえた内湯"><figcaption>内湯</figcaption></figure> の写真説明(2026-10-18に原文を再確認)。キャプション「内湯」が男湯・女湯の内湯に対応し、写真(uchiyu.webp)でも湯面が不透明な淡い乳白色(ほのかに青み)であることを目視確認。写真説明の文言であり本文の記載ではないため写真推定として扱う' },
      source: { url: 'https://kyounso.jp/', checkedAt: '2026-10-18' }
    }],
    source: { url: 'https://kyounso.jp/higaeri', checkedAt: '2026-10-17' }
  },
  'onsen-010': {
    colors: [
      {
        color: 'green', expression: '珍しい緑色(黄緑色)', scope: 'facility', role: 'base',
        evidence: { type: 'official_text', confidence: 'confirmed' },
        change: { kind: 'rare', note: 'まれに青色に変わることがあります' }
      },
      {
        color: 'blue', expression: 'まれにブルー色に変わることも', scope: 'facility', role: 'variant',
        evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページの写真キャプション「まれにブルー色に変わることも」' },
        change: { kind: 'rare', note: 'まれに緑色から青色に変わることがあります' }
      },
      {
        color: 'green', expression: 'パンフレット写真の緑色の湯', scope: 'bath', scopeNames: ['薬師の湯', '混浴露天風呂', '小浴場'],
        evidence: { type: 'official_photo', confidence: 'photo_inferred', note: '公式パンフレット pf-6.pdf の浴槽写真(男性・女性の薬師湯、混浴露天風呂、男性・女性の小浴場)すべてで緑色の湯を目視確認。施設全体の公式記載(緑色・黄緑色)と一致し、浴槽の底や照明の色とは区別できる' },
        source: { url: 'http://www5.famille.ne.jp/~kunimihp/pf-6.pdf', checkedAt: '2026-10-18' }
      }
    ],
    source: { url: 'http://www5.famille.ne.jp/~kunimihp/onsen.html', checkedAt: '2026-10-17' }
  },
  'onsen-012': {
    colors: [
      { color: 'milky_white', expression: '乳白色', scope: 'bath', scopeNames: ['混浴露天風呂', '男女別内湯'], evidence: { type: 'official_text', confidence: 'confirmed' } },
      {
        color: 'milky_white', expression: '公式写真の乳白色の湯', scope: 'bath', scopeNames: ['宿泊者専用露天風呂'],
        evidence: { type: 'official_photo', confidence: 'photo_inferred', note: '公式温泉ページの宿泊者専用露天風呂の写真(onsen_05.jpg)で、湯面が不透明な淡い乳白色に見え、浴槽の底が見えないことを確認。雪景色・空の反射が写るため色味は断定せず「乳白色」にとどめる。公式の文章は混浴露天風呂・男女別内湯にしか色を書いていない' },
        source: { url: 'https://toushichi.com/onsen/', checkedAt: '2026-10-18' }
      }
    ],
    source: { url: 'https://toushichi.com/onsen/', checkedAt: '2026-10-17' }
  },
  'onsen-015': {
    colors: [{
      color: 'milky_white', expression: '乳白色の湯', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'JR東日本「地・温泉」:「乳白色の湯が特徴の「白湯」」「藩政時代から続く乳白色の湯」。公式サイトは4つの源泉について「湯の色は同じに見えますが…」とだけ書き、色名はない。浴槽ごとの色は未登録' }
    }],
    source: { url: 'https://www.jreast.co.jp/the-onsen/nyuto.html', checkedAt: '2026-10-18' }
  },
  'onsen-017': {
    colors: [
      { color: 'brown', expression: '茶褐色、緑、白色', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed' }, change: { kind: 'seasonal', note: '季節や気温で茶褐色・緑・白色に変わります' } },
      { color: 'green', expression: '茶褐色、緑、白色', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed' }, change: { kind: 'seasonal', note: '季節や気温で茶褐色・緑・白色に変わります' } },
      { color: 'white', expression: '茶褐色、緑、白色', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed' }, change: { kind: 'seasonal', note: '季節や気温で茶褐色・緑・白色に変わります' } }
    ],
    source: { url: 'https://yuuzankaku.co.jp/spa/', checkedAt: '2026-10-17' }
  },
  'onsen-018': {
    colors: [{ color: 'gray_white', expression: '灰白色の「にごり湯」', scope: 'bath', scopeNames: ['神経痛の湯'], evidence: { type: 'official_text', confidence: 'confirmed' } }],
    source: { url: 'https://www.goshougake.com/hotspring.html', checkedAt: '2026-10-17' }
  },
  'onsen-020': {
    colors: [{
      color: 'milky_white', expression: '溢れる乳白色の硫黄泉', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本秘湯を守る会の宿紹介(hitou.or.jp)の記載。施設公式サイトに色の記載はない。浴槽ごとの色は未登録' }
    }],
    source: { url: 'https://www.hitou.or.jp/provider/detail?providerId=590', checkedAt: '2026-10-18' }
  },
  'onsen-021': {
    colors: [
      { color: 'white', expression: '白濁の湯', scope: 'facility', evidence: { type: 'official_text', confidence: 'confirmed' } },
      {
        color: 'white', expression: '青白いにごり湯', scope: 'bath', scopeNames: ['大露天風呂'],
        evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'JR東日本「地・温泉」:「宿泊棟の向かいにある大露天風呂…男女別の広々とした湯船に青白いにごり湯が豊かにかけ流されています」。他の浴槽は3本の源泉との対応が不明で未登録' },
        source: { url: 'https://www.jreast.co.jp/the-onsen/doroyu.html', checkedAt: '2026-10-18' }
      }
    ],
    source: { url: 'https://www.doroyu.com/', checkedAt: '2026-10-17' }
  },
  'onsen-030': {
    colors: [
      { color: 'brown', expression: '微かに茶褐色', scope: 'bath', scopeNames: ['かわら湯'], evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの浴槽別の表「湯の色: 微かに茶褐色」(貸切風呂かわら湯)' } },
      { color: 'yellow', expression: '微かに黄色', scope: 'bath', scopeNames: ['展望風呂(地蔵の湯・観音の湯)'], evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの浴槽別の表「湯の色: 微かに黄色」(展望風呂)。2つの浴槽の色は別々に記載されている' } }
    ],
    source: { url: 'https://irori.in/hotspa/', checkedAt: '2026-10-18' }
  },
  'onsen-031': {
    colors: [{
      color: 'milky_white', expression: '乳白色の濁り湯', scope: 'bath', scopeNames: ['岩風呂', '檜露天風呂', '混浴内風呂'],
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「当館のお風呂は全て源泉掛け流し。3つの自家源泉からは乳白色の濁り湯が絶え間なく浴槽に注がれ」。全ての浴槽について明記されている' },
      change: { kind: 'tint', note: '日本秘湯を守る会は「青白く濁る湯」と紹介しています(乳白色と同じ湯の別の表現で、別の色とは扱いません)' }
    }],
    source: { url: 'https://www.namegawa-fukushimaya.com/', checkedAt: '2026-10-18' }
  },
  'onsen-032': {
    colors: [{
      color: 'milky_white', expression: '公式写真の青みを帯びた乳白色の湯', scope: 'bath', scopeNames: ['混浴露天風呂', '女性専用露天風呂'],
      evidence: { type: 'official_photo', confidence: 'photo_inferred', note: '公式サイトの混浴露天風呂・女性専用露天風呂の写真2枚(hotspring_img01/02)で、湯面が不透明な淡い青みの乳白色であることを目視確認。日本温泉協会「色: 白色」、日本秘湯を守る会「にごり湯」と整合する。文章に浴槽の色の記載はなく、檜造りの内風呂は写真の色が判別できず未登録' },
      change: { kind: 'tint', note: '写真では青みを帯びた乳白色に見えます' },
      source: { url: 'http://www.ubayuonsen.com/hotspring.html', checkedAt: '2026-10-18' }
    }],
    source: { url: 'http://www.ubayuonsen.com/hotspring.html', checkedAt: '2026-10-18' }
  },
  'onsen-023': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_photo', confidence: 'photo_inferred', note: '公式サイト掲載の浴槽写真で透明な湯を確認し、日帰り入浴した利用者の経験でも無色透明であることを確認した(利用者の経験は個人の申告で、公開資料ではない)。浴槽の底・照明・撮影条件の色を湯色と混同していないことも確認した。公式の文章には湯色の記載がないため、文章による確認(確認済み)ではなく「公式写真+入浴経験」にもとづく写真からの推定として扱う。施設全体の記述として登録し、個々の浴槽へは広げない' },
      source: { url: 'https://www.yuzehotel.jp/index.html', checkedAt: '2026-10-23' }
    }],
    source: { url: 'https://www.yuzehotel.jp/index.html', checkedAt: '2026-10-23' }
  },
  'onsen-024': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式サイト掲載の温泉分析書(2017年12月22日分析)の分析結果に「無色透明、無味無臭にして、中性である」。分析書は源泉の性状(採取時の外観)を示す記載で、浴槽の実際の湯色を直接書いたものではない。個人の訪問記には旧館の内風呂を「かすかに褐色」とするものもあるが、公開資料ではないため採用していない。施設全体の記述として登録し、個々の浴槽へは広げない' },
      source: { url: 'https://gagaonsen.com/', checkedAt: '2026-10-23' }
    }],
    source: { url: 'https://gagaonsen.com/', checkedAt: '2026-10-23' }
  },
  'onsen-026': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'bath', scopeNames: ['露天風呂付き大浴場(洞窟の湯)'],
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '専門誌Discover Japanの写真説明:「敷地内にある洞窟から引湯している「洞窟の湯」。無色透明で肌にツヤがでる」。公式サイトは浴槽の色を書いていない。公式の「知覚 無色透明」は源泉分析の欄で浴槽色の根拠にしていない。薬湯の色は未登録' },
      source: { url: 'https://discoverjapan-web.com/article/15652', checkedAt: '2026-10-18' }
    }],
    source: { url: 'https://discoverjapan-web.com/article/15652', checkedAt: '2026-10-18' }
  },
  'onsen-034': {
    colors: [{
      color: 'milky_white', expression: '白濁', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式お知らせ(2026年8月)の利用者向け紹介「高湯温泉独特の白濁した肌に優しいお湯」。施設全体の説明で、浴槽ごとの色ではない。公式の源泉紹介「青白濁の玉子湯」は源泉の説明のため浴槽色に転用していない' }
    }],
    source: { url: 'https://www.tamagoyu.jp/news/430/', checkedAt: '2026-10-18' }
  },
  'onsen-035': {
    colors: [
      { color: 'milky_white', expression: '白濁', scope: 'facility', evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「自家源泉による白濁の湯」。施設全体の説明で、個別の浴槽の色ではない' }, source: { url: 'https://www.adachiya.jp/hotspring/history/index.html', checkedAt: '2026-10-18' } },
      {
        color: 'milky_white', expression: 'ミルキーブルーのにごり湯', scope: 'bath', scopeNames: ['大気の湯(東・西)'],
        evidence: { type: 'third_party', confidence: 'third_party_reported', note: '2025年7月の改修後の露天風呂を取材した記事:「ミルキーブルーのにごり湯は、加水、加温なしのかけ流し温泉」。公式の白濁と同じ白濁湯の表現の違いとして同じ乳白色にまとめ、青の丸は別に作らない。薬師の湯・東の湯・西の湯の色は未登録' },
        change: { kind: 'tint', note: '第三者の記事は青みを帯びたにごり湯と表現しています' },
        source: { url: 'https://otonano-shumatsu.com/articles/507140/3', checkedAt: '2026-10-18' }
      }
    ],
    source: { url: 'https://www.adachiya.jp/hotspring/history/index.html', checkedAt: '2026-10-18' }
  },
  'onsen-036': {
    colors: [{ color: 'milky_white', expression: '乳白色にごり湯', scope: 'facility', evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「自慢の乳白色にごり湯柔らかい硫黄泉」。施設全体の説明で、個別の浴槽の色ではない' } }],
    source: { url: 'https://www.nojionsen.com/spa/', checkedAt: '2026-10-18' }
  },
  'onsen-039': {
    colors: [{
      color: 'milky_white', expression: '乳白色', scope: 'facility', role: 'variant',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「本来は透明な温泉です」「透明か白濁かはその日によって違います」「年に数回乳白色になります」。普段は透明(透明度の記載で、無色の丸は作らない)で、乳白色はまれな変化色。施設全体の説明で、個別の浴槽の色ではない' },
      change: { kind: 'rare', note: '年に数回、乳白色になります' }
    }],
    source: { url: 'https://www.manyoutei.jp/hotspa.html', checkedAt: '2026-10-18' }
  },
  'onsen-048': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '施設掲載のじゃらん宿泊プラン（2026年8月12日更新）が、家族風呂の利用案内に続けて「無色透明で、匂いもない天然温泉です」と説明。分析書の色ではなく利用する温泉の紹介。浴槽ごとの色は特定されていないため施設全体に限定する。施設公式サイト本文での湯色記載は確認できていない' }
    }],
    source: { url: 'https://www.jalan.net/yad324528/plan/plan02025828/', checkedAt: '2026-10-18' }
  },
  'onsen-041': {
    colors: [
      {
        color: 'milky_white', expression: '白や青白', scope: 'facility', role: 'base',
        evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「5本とも無色透明の湯ですが、湯船にためると次第に白や青白くなります」。白と青白は同じ湯の表現の違いとして乳白色1色にまとめた。透明な「たけの湯」や灰色の湯花の色は含めない。施設全体の説明で、個別の浴槽の色ではない' },
        change: { kind: 'tint', note: '湯船にためると白や青白くなり、投入量・気温・気圧で変わります' }
      },
      {
        color: 'black', expression: '年に数回は黒くなる', scope: 'facility', role: 'variant',
        evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「湯船の色についても、加仁湯は緑色に見えることはありませんが、年に数回は黒くなることがあります」。まれな変化色で、どの浴槽かは特定されていない' },
        change: { kind: 'rare', note: '年に数回、黒くなることがあります' }
      }
    ],
    source: { url: 'http://www.naf.co.jp/kaniyu/onsen.stm', checkedAt: '2026-10-18' }
  },
  'onsen-043': {
    colors: [
      { color: 'milky_white', expression: '白濁', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップの画像のalt文章「日によって温泉の色も白濁、緑色、黒色など様々」。写真の見た目からの推定ではない。色の順序・頻度・どの浴槽かは未確認' }, change: { kind: 'seasonal', note: '日によって色が変わります' } },
      { color: 'green', expression: '緑色', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップの画像のalt文章「日によって温泉の色も白濁、緑色、黒色など様々」。写真の見た目からの推定ではない' }, change: { kind: 'seasonal', note: '日によって色が変わります' } },
      { color: 'black', expression: '黒色', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップの画像のalt文章「日によって温泉の色も白濁、緑色、黒色など様々」。写真の見た目からの推定ではない' }, change: { kind: 'seasonal', note: '日によって色が変わります' } }
    ],
    source: { url: 'https://gensenkan.com/', checkedAt: '2026-10-18' }
  },
  'onsen-044': {
    colors: [{
      color: 'milky_white', expression: '白いにごり湯', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本温泉協会の施設紹介「栃木県最古の湯、白いにごり湯」。分析書の色ではなく利用する湯の紹介。男湯・女湯のどの温度の浴槽かは特定されておらず、公式サイトでの確認ではない' }
    }],
    source: { url: 'https://www.spa.or.jp/search_f/detail_f/?F_ID=1685', checkedAt: '2026-10-18' }
  },
  'onsen-061': {
    colors: [
      { color: 'colorless', expression: '無色透明', scope: 'facility', evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「大浴場」ページ「見た目には無色透明で一見何の変哲もない『ラジウム温泉』」。共同浴場3つの説明で、貸切風呂を含む全館の色とは断定しない。季節による色変化は未確認' } },
      { color: 'colorless', expression: '無色透明', scope: 'bath', scopeNames: ['したの湯', 'うえの湯', 'おくの湯'], evidence: { type: 'official_text', confidence: 'confirmed', note: '同ページが「したの湯」「うえの湯」「おくの湯」を挙げた直後の「これらのお風呂」「見た目には無色透明」の段落。分析書の色の転用ではない。貸切風呂・上がり湯には広げない' } }
    ],
    source: { url: 'https://www.jizaikan.jp/furo.html', checkedAt: '2026-10-19' }
  },
  'onsen-062': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「無色透明で無臭の貝掛の湯」。入浴文化を説明する本文で、分析書の欄ではない。施設全体の説明で、個別の浴槽の色ではない(ぬる湯・加温湯との対応は明示されていない)' }
    }],
    source: { url: 'https://kaikake.jp/?page_id=932', checkedAt: '2026-10-19' }
  },
  'onsen-064': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「色のない透明に澄んだお湯です。」入浴に適温まで加温する湯の説明で、分析書の原泉色ではない。施設全体の説明で、個別の浴槽の色ではない' }
    }],
    source: { url: 'https://www.rankei.com/spa/', checkedAt: '2026-10-19' }
  },
  'onsen-053': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_photo', confidence: 'photo_inferred', note: '公式サイトの浴槽写真で透明な湯を確認し、宿泊・入浴した利用者の経験でも無色透明であることを確認した(利用者の経験は個人の申告で、公開資料ではない)。浴槽の底・照明・撮影条件の色を湯色と混同していないことも確認した。公式の文章には湯色の記載がないため、文章による確認(確認済み)ではなく写真からの推定として扱う。施設全体の記述として登録し、個々の浴槽へは広げない' },
      source: { url: 'https://www.yado-mikawaya.com/', checkedAt: '2026-10-23' }
    }],
    source: { url: 'https://www.yado-mikawaya.com/', checkedAt: '2026-10-23' }
  },
  'onsen-054': {
    colors: [{
      color: 'milky_white', expression: '乳白色', scope: 'facility', scopeLabel: '四季の湯・源泉槽',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉紹介「乳白色の源泉と加熱泉の２つの湯船があります。」(四季の湯)。乳白色は四季の湯の源泉槽の記載で、加熱槽や他の浴場・浴槽の色とは断定しない。部分範囲を個別の湯に表せないため、施設カードだけに載せ、詳細画面の湯名には丸を出さない(個別色は将来のUI対応か追加確認まで保留)' }
    }],
    source: { url: 'https://www.takamine.co.jp/about/hot-springs/', checkedAt: '2026-10-19' }
  },
  'onsen-057': {
    colors: [{
      color: 'milky_white', expression: '乳白色', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「白骨温泉と言えば…乳白色の湯。」「無色透明。空気にふれると、乳白色に変化。」旅館の温泉利用の説明で、個々の浴槽の色ではない。源泉段階の無色透明は別の色として載せない' },
      change: { kind: 'tint', note: '無色透明の湯が空気に触れて乳白色に変わると公式が説明しています' }
    }],
    source: { url: 'https://www.shirahone.net/first', checkedAt: '2026-10-19' }
  },
  'onsen-059': {
    colors: [{
      color: 'other', expression: '橙色の濁ったミネラル湯', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '下諏訪観光協会「橙色の濁ったミネラル湯が特徴です。」既存の色分類に橙色がないため「その他」。特定の浴槽名はなく施設の内湯の説明で、公式サイトでの確認ではない。個人記事の冷鉱泉槽(ほぼ無色透明・茶褐色の湯の華)とは対応づけない' }
    }],
    source: { url: 'https://shimosuwaonsen.jp/spa/1045/', checkedAt: '2026-10-19' }
  },
  'onsen-066': {
    colors: [{
      color: 'white', expression: '白く濁る', scope: 'bath', scopeNames: ['男女別の展望内湯'],
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉案内「白く濁る硫黄の香りの100%掛け流しのお湯が、1日の疲れを温かく癒してくれます。」男女別の展望内湯を特定した説明。「うす乳白色」などの同系の表現は別の色として載せない' }
    }],
    source: { url: 'https://mikuri.com/onsen/', checkedAt: '2026-10-19' }
  },
  'onsen-003': {
    colors: [{
      color: 'colorless', expression: '透明', scope: 'bath', scopeNames: ['久安の湯', '泉響の湯'],
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'JR東日本「地・温泉」の蔦温泉の紹介:「湯船の底板の下から直接湧き出る新鮮な温泉は、空気に触れることなく透明で滑らか。内湯「泉響の湯」と「久安の湯」では、湯底からぷくぷくと湧き上がる湯玉を眺めながら…」。公式サイトに湯色の記載は見つからなかった。貸切風呂・他の浴槽には広げない' },
      source: { url: 'https://www.jreast.co.jp/the-onsen/tsuta.html', checkedAt: '2026-10-22' }
    }],
    source: { url: 'https://www.jreast.co.jp/the-onsen/tsuta.html', checkedAt: '2026-10-22' }
  },
  'onsen-008': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility', scopeLabel: '大沢温泉',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '東北観光推進機構「東北観光ナビ」の大沢温泉の紹介(冒頭の温泉全体の説明):「アルカリ性単純泉で、無色透明でつるつるとなめらかな肌触りです。」大沢温泉全体の記述で、山水閣の個々の浴槽を特定していない。山水閣の公式サイトは湯色を書いていない' },
      source: { url: 'https://www.tohokukanko.jp/attractions/print_1541.html', checkedAt: '2026-10-22' }
    }],
    source: { url: 'https://www.tohokukanko.jp/attractions/print_1541.html', checkedAt: '2026-10-22' }
  },
  'onsen-016': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'bath', scopeNames: ['やわらぎの湯－銀の湯'],
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページ:貸切風呂「やわらぎの湯-銀の湯」の源泉(単純泉)について「単純泉の特徴:無色透明、とろんとした中性の柔らかく優しい温泉」。もう一方の源泉(マグネシウム・カルシウム硫酸塩泉、金の湯)は「天候や酸化による色の変化がありますが、基本的に濁り湯」とあるが、具体的な色の記載がないため登録しない。8つの湯舟のどれがどの源泉かは公式に書かれていない' },
      source: { url: 'https://taenoyu.com/bath/', checkedAt: '2026-10-22' }
    }],
    source: { url: 'https://taenoyu.com/bath/', checkedAt: '2026-10-22' }
  },
  'onsen-019': {
    colors: [{
      color: 'colorless', expression: '透明度が高く', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「鷹の湯温泉について」:「透明度が高く、さらりとしてやわらかな湯は、何度浸かっても浸かり飽きることがない」。JR東日本「地・温泉」も「透明でやわらかな湯」「透明度抜群の湯を全身で堪能」。色名の「無色」までは書かれていないが、透き通った湯を指す。個別の浴槽は特定されていない' },
      source: { url: 'http://takanoyuonsen.com/%E9%B7%B9%E3%81%AE%E6%B9%AF%E6%B8%A9%E6%B3%89%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6/', checkedAt: '2026-10-22' }
    }],
    source: { url: 'http://takanoyuonsen.com/%E9%B7%B9%E3%81%AE%E6%B9%AF%E6%B8%A9%E6%B3%89%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6/', checkedAt: '2026-10-22' }
  },
  'onsen-027': {
    colors: [
      { color: 'brown', expression: 'うすい紅茶色', scope: 'facility', scopeLabel: '自家源泉の湯', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉のご案内」:「当館の自家源泉はうすい紅茶色をしており」(純重曹泉)。どの浴槽が自家源泉かは公式に書かれていないため、施設の一部の範囲にとどめる' } },
      { color: 'colorless', expression: '透明', scope: 'facility', scopeLabel: '共同源泉の湯', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉のご案内」:「共同源泉は透明な温泉で塩分を含んでおり」、「泉質・効能」ページ「色は透明で塩分を含む重曹泉」。どの浴槽が共同源泉かは書かれていない' } }
    ],
    source: { url: 'https://www.ohnuma.co.jp/hotspring/', checkedAt: '2026-10-22' }
  },
  'onsen-028': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップページ「標高900mから湧く豊富な硫酸塩泉は無色透明で毎分1500Lの湯量を誇ります。」白布温泉の源泉の説明で、東屋の個々の浴槽は特定されていない' },
      source: { url: 'https://www.shirabu-higashiya.com/', checkedAt: '2026-10-22' }
    }],
    source: { url: 'https://www.shirabu-higashiya.com/', checkedAt: '2026-10-22' }
  },
  'onsen-033': {
    colors: [{
      color: 'milky_white', expression: '乳白色の湯', scope: 'bath', scopeNames: ['根っこ風呂'],
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'テレビ東京「土曜スペシャル 芸能界女子温泉部～冬こそ行きたい!雪見の秘湯～」(2011-02-12放送)の番組紹介:「硫黄の香りが強い乳白色の湯…樹齢300年以上の栗の木をくり抜いた露天風呂「大根っこ風呂」」「乳白色の湯と一面銀世界の渓谷の絶景を楽しんだ」。番組は「大根っこ風呂」と表記し、施設の「根っこ風呂」と同じ浴槽とみなした。放送は2011年で、公式サイトに湯色の記載はない' },
      source: { url: 'https://www.tv-tokyo.co.jp/sat/backnumber/20110212/', checkedAt: '2026-10-23' }
    }],
    source: { url: 'https://www.tv-tokyo.co.jp/sat/backnumber/20110212/', checkedAt: '2026-10-23' }
  },
  'onsen-040': {
    colors: [{
      color: 'brown', expression: '茶褐色', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップページ「お風呂は保温と保湿力に優れた、茶褐色のにごり湯でございます。」JR東日本「地・温泉」も「鉄分豊富でよく温まる黄褐色の源泉」(川岸露天風呂)。公式の分析書の「無色澄明」は採取時の源泉の外観で、浴槽の色の根拠にしていない。浴槽別の色は特定されていない' },
      source: { url: 'http://www.myogaya.com/', checkedAt: '2026-10-22' }
    }],
    source: { url: 'http://www.myogaya.com/', checkedAt: '2026-10-22' }
  },
  'onsen-045': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの「源泉掛け流し」欄に「泉色 無色透明」。源泉(板室温泉)の泉色を示す記載で、浴槽ごとの色の記載ではない。公式の露天風呂の写真とも整合する。施設全体の記述として登録し、個々の浴槽へは広げない' },
      source: { url: 'https://www.itamuro-daikokuya.com/onsen/', checkedAt: '2026-10-23' }
    }],
    source: { url: 'https://www.itamuro-daikokuya.com/onsen/', checkedAt: '2026-10-23' }
  },
  'onsen-046': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'JR東日本「地・温泉」の宝川温泉の紹介:「泉質は弱アルカリ性の単純温泉で、無色透明の柔らかな湯は神経痛や冷え性…」。施設全体の記述で、個々の浴槽は特定されていない。公式サイトの本文での湯色の記載は確認できていない' },
      source: { url: 'https://www.jreast.co.jp/the-onsen/takaragawa.html', checkedAt: '2026-10-22' }
    }],
    source: { url: 'https://www.jreast.co.jp/the-onsen/takaragawa.html', checkedAt: '2026-10-22' }
  },
  'onsen-049': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_photo', confidence: 'photo_inferred', note: '公式サイトの浴槽写真から無色透明と判断し、実際に入浴した利用者の経験でも無色透明であることを確認した(利用者の経験は個人の申告で、公開資料ではない)。浴槽の底・照明・撮影条件の色を湯色と混同していないことも確認した。公式の文章には湯色の記載がないため、文章による確認(確認済み)ではなく写真からの推定として扱う。施設全体の記述として登録し、個々の浴槽へは広げない' },
      source: { url: 'https://www.sekizenkan.co.jp/', checkedAt: '2026-10-23' }
    }],
    source: { url: 'https://www.sekizenkan.co.jp/', checkedAt: '2026-10-23' }
  },
  'onsen-051': {
    colors: [{
      color: 'milky_white', expression: '白濁', scope: 'facility', role: 'variant',
      change: { kind: 'rare', note: '毎月第2・第4土曜日は「白濁の日」として、にごり湯を楽しめる(公式)。それ以外の日の色は公式に書かれていない' },
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップ・大滝乃湯ページ「毎月2回、第2・第4土曜日が白濁の日。極上のにごり湯を楽しめます！」「煮川源泉の『効能成分』たっぷりの極上のにごり湯」。通常日の色は未確認のため登録しない' }
    }],
    source: { url: 'https://onsen-kusatsu.com/ohtakinoyu/', checkedAt: '2026-10-22' }
  },
  'onsen-052': {
    colors: [{
      color: 'milky_white', expression: '乳白濁色', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページのタイトル「3つの湯処をめぐる、乳白色の硫黄温泉」、「硫黄濃度日本一の乳白濁色のにごり湯です」。貸切風呂「円満の湯」は「源泉かけ流しの白濁の温泉」。万座の湧水を温めた「真湯」は温泉ではないため、全浴槽に広げない' },
      source: { url: 'https://www.manza.co.jp/spa/', checkedAt: '2026-10-22' }
    }],
    source: { url: 'https://www.manza.co.jp/spa/', checkedAt: '2026-10-22' }
  },
  'onsen-065': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'JR東日本「地・温泉」の大牧温泉の紹介:「温泉は塩化物泉と硫酸塩泉の2つの源泉が混ざったやわらかな湯が特徴で、無色透明の湯は体の芯まで温めてくれる」。施設全体の記述で、個々の浴槽は特定されていない。公式サイトの湯色の記載は確認できていない' },
      source: { url: 'https://www.jreast.co.jp/the-onsen/oomaki.html', checkedAt: '2026-10-22' }
    }],
    source: { url: 'https://www.jreast.co.jp/the-onsen/oomaki.html', checkedAt: '2026-10-22' }
  },
  'onsen-067': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページ「小川温泉は無色透明の炭酸水素塩泉。」トップページにも「泉質は無色透明の炭酸水素塩泉」。施設の温泉全体の記述で、天然洞窟野天風呂など個々の浴槽は特定されていない' },
      source: { url: 'https://www.ogawaonsen.co.jp/spa/', checkedAt: '2026-10-22' }
    }],
    source: { url: 'https://www.ogawaonsen.co.jp/spa/', checkedAt: '2026-10-22' }
  },
  'onsen-069': {
    colors: [
      { color: 'colorless', expression: '透明', scope: 'facility', role: 'base', evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「七不思議の湯」ページの温泉の特徴「透明からグリーン、白濁等まれに湯色が変化することがある」。基本は透明で、施設の温泉全体の記述。個々の浴槽へは広げない' } },
      { color: 'green', expression: 'グリーン', scope: 'facility', role: 'variant', change: { kind: 'rare', note: 'まれに透明からグリーンに変わることがあります' }, evidence: { type: 'official_text', confidence: 'confirmed', note: '同じ公式の記述「透明からグリーン、白濁等まれに湯色が変化することがある」。まれに現れる色' } },
      { color: 'milky_white', expression: '白濁', scope: 'facility', role: 'variant', change: { kind: 'rare', note: 'まれに透明から白濁することがあります' }, evidence: { type: 'official_text', confidence: 'confirmed', note: '同じ公式の記述「透明からグリーン、白濁等まれに湯色が変化することがある」。「白濁」は既存の分類(酸ヶ湯・大滝乃湯)と同じく乳白色に分類。まれに現れる色' } }
    ],
    source: { url: 'https://r.goope.jp/shiranekan/free/nanafushiginoyu', checkedAt: '2026-11-02' }
  },
  'onsen-070': {
    colors: [
      { color: 'colorless', expression: '基本的には無色透明', scope: 'facility', role: 'base', evidence: { type: 'official_text', confidence: 'confirmed', note: '公式Q&A「草津温泉はにごり湯ですか？」への回答「基本的には無色透明でございます。湯ノ花が舞いにごる事もございますが、湯ノ花は沈殿しますので通常は無色でございます。」宿の温泉全体についての説明で、浴槽は特定していない' }, source: { url: 'https://yamamotokan.com/qa/', checkedAt: '2026-11-03' } },
      { color: 'milky_white', expression: '乳白色', scope: 'bath', scopeNames: ['若鹿の湯'], role: 'variant', change: { kind: 'tint', note: '2026年11月3日の日帰り入浴時の色です。公式は基本的に無色透明で、湯ノ花が舞うと濁ることがあると説明しており、常に乳白色ではありません' }, evidence: { type: 'site_visit', confidence: 'visit_observed', note: '2026年11月3日、利用者が若鹿の湯に日帰り入浴した際の現地観察で乳白色だった(個人の観察で、公開資料ではない)。公式Q&Aの「湯ノ花が舞いにごる事もございます」と整合する、その日の状態として扱い、恒常的な色とはしない。施設全体の基本の色(無色透明・公式)とは別の項目で、施設全体へは広げない' }, source: { url: 'https://yamamotokan.com/%e6%b8%a9%e6%b3%89/', checkedAt: '2026-11-03' } }
    ],
    source: { url: 'https://yamamotokan.com/qa/', checkedAt: '2026-11-03' }
  },
  'onsen-071': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'bath', scopeNames: ['大浴場'],
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「お風呂」ページの大浴場の項「泉質はカルシウム・ナトリウム-硫酸塩泉。無色透明でやわらかなお湯です。」大浴場の説明として書かれているため大浴場に付け、露天風呂へは広げない。日本温泉協会の施設紹介も「温泉は無色透明」(第三者資料)' }
    }],
    source: { url: 'https://www.yumotokan-izu2019.com/hot_springs', checkedAt: '2026-11-03' }
  },
  'onsen-075': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの温泉の情報「外観 無色透明・無味」。源泉の分析表の記載で施設全体の色として登録し、個々の浴槽へは広げない' }
    }],
    source: { url: 'https://koito-inn.co.jp/onsen.htm', checkedAt: '2026-11-05' }
  },
  'onsen-077': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '純温泉協会の施設ページ(2021年)「無色透明の湯は、カルシウム・ナトリウム－塩化物泉。」公式サイトに色の記載はなく、第三者資料として施設全体の色に登録し、個々の浴槽へは広げない' }
    }],
    source: { url: 'https://realonsen.com/kshouse-ito/', checkedAt: '2026-11-06' }
  },
  'onsen-078': {
    colors: [
      { color: 'milky_white', expression: '全体的に白濁', scope: 'bath', scopeNames: ['仙気ノ湯'], evidence: { type: 'third_party', confidence: 'third_party_reported', note: '新潟県の観光サイトの蓮華温泉特集「成分が濃いからか全体的に白濁しており」。共同通信のコラムは「薄く濁って見えます」、個人の入浴記はエメラルドグリーン系と書き、資料で表現が異なる。仙気ノ湯にだけ付ける' } },
      { color: 'colorless', expression: '無色透明', scope: 'bath', scopeNames: ['薬師湯'], change: { kind: 'tint', note: '浴槽の岩に付いた藻で全体が緑色に見えますが、湯自体の色ではありません' }, evidence: { type: 'third_party', confidence: 'third_party_reported', note: '新潟県の観光サイトの蓮華温泉特集「湯は無色透明ですが、なぜかここの浴槽の中だけ岩に藻が付着しており、全体を緑色に見せています。」緑色は湯の色として登録しない' } }
    ],
    source: { url: 'https://niigata-kankou.or.jp/feature/renge/', checkedAt: '2026-11-07' }
  },
  'onsen-079': {
    colors: [
      { color: 'brown', expression: '茶褐色', scope: 'bath', scopeNames: ['大岩の湯', '小岩の湯', '露天風呂'], evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本秘湯を守る会の宿詳細「温泉は、鉄分を多き含んだ茶褐色の温泉と酸性の透明な温泉の２種類の源泉が楽しめる。」酸性でない方の源泉が公式の凌雲閣2号井(含鉄（Ⅱ）-カルシウム・ナトリウム－硫酸塩温泉、中性)で、公式がこの源泉を使うとする大岩の湯・小岩の湯・露天風呂に付ける。公式自身の色の記載はない' } },
      { color: 'colorless', expression: '透明', scope: 'bath', scopeNames: ['酸性湯'], evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本秘湯を守る会の宿詳細の「酸性の透明な温泉」。公式の凌雲閣1号井(酸性・含鉄（Ⅱ）-水素－硫酸塩温泉)に当たり、公式がこの源泉を使うとする酸性湯に付ける。公式自身の色の記載はない' } }
    ],
    source: { url: 'https://www.hitou.or.jp/provider/847', checkedAt: '2026-11-08' }
  },
  'onsen-081': {
    colors: [{
      color: 'black', expression: '日本一黒い湯', scope: 'bath', scopeNames: ['大浴場'],
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式の施設紹介ページの大浴場の項「日本一黒い湯の源泉掛け流しを満々とたたえた大浴場。」効能ページも「日本一黒い湯植物性（フミン）モール温泉」。既存の色分類の「黒」に当てる。青森県観光情報サイトの特集(2024年)は大浴場の湯を「こげ茶色に色づいていますが透き通って」と書き、見え方の表現は資料で異なる' }
    }],
    source: { url: 'http://www.touhoku-onsen.com/sisetu.html', checkedAt: '2026-11-08' }
  },
  'onsen-083': {
    colors: [{
      color: 'yellow', expression: '黄金色', scope: 'bath', scopeNames: ['殿湯', '姫湯'],
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの殿湯「黄金色に輝くお湯の素晴らしさをご堪能ください。」、姫湯「黄金色に輝くお湯をご堪能ください。」。公式のよくある質問は「湯口に注ぐ温泉は無色透明で鉄分を多く含む空気に触れると黄金色に変わる濁り湯」。既存の色分類の「黄」に当てる。宿泊者専用の福寿・長寿は浴場ごとの色の記載がないため付けない' }
    }],
    source: { url: 'https://www.matusirosou.com/onsen/', checkedAt: '2026-11-08' }
  },
  'onsen-085': {
    colors: [{
      color: 'yellow', expression: 'わずかに黄濁', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの効能の項「お湯はアルカリ性でわずかに黄濁していて、弱い石油臭があるのも特徴です。」既存の色分類の「黄」に当てる。施設の湯全体についての記述のため施設全体の色とし、個々の浴槽へは広げない' }
    }],
    source: { url: 'https://kawashimaryokan.co.jp/spa', checkedAt: '2026-11-08' }
  },
  'onsen-088': {
    colors: [
      { color: 'milky_white', expression: '乳白色', scope: 'bath', scopeNames: ['男女共用大野天風呂'], evidence: { type: 'official_text', confidence: 'confirmed', note: '公式の大野天風呂ページ「白骨温泉イコール乳白色というイメージのままの大野天風呂です。」温泉データ「浴槽の色　…内風呂(大野天風呂)･大野天風呂 乳白色」。源泉は湧出直後は無色透明で、空気に触れてミルククリーム色やコバルトブルーに変化する(公式)' } },
      { color: 'colorless', expression: '透明な湯', scope: 'bath', scopeNames: ['内湯（ぬる湯）'], change: { kind: 'tint', note: '公式の温泉データでは「内湯(ぬる湯) 多少白濁（変化あり）」とされています' }, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式の内湯ページ「｢ぬる湯｣ 源泉そのままの湯で、透明な湯。」。大野天風呂ページの温泉データは「内湯(ぬる湯) 多少白濁（変化あり）」で、変化として併記する。あつ湯は温泉データの「さら湯」と同じ浴槽か公式に明記がないため色を付けない' } }
    ],
    source: { url: 'https://www.awanoyu-ryokan.com/uchiyu.html', checkedAt: '2026-11-08' }
  },
  'onsen-089': {
    colors: [{
      color: 'brown', expression: '赤く濁る', scope: 'bath', scopeNames: ['岩風呂'],
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式の宿泊案内ページのお風呂の項「赤く濁るポカポカの岩風呂」。既存の色分類の「茶褐色」に当てる。野天風呂・木の湯舟は色の記載がないため付けない' }
    }],
    source: { url: 'https://www.tabakoyaryokan.com/stay.php', checkedAt: '2026-11-08' }
  },
  'onsen-091': {
    colors: [
      { color: 'green', expression: 'エメラルドグリーン', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページ「温泉の色はその日の気温などで変わり 主にエメラルドグリーンや乳白色になります。」施設の温泉全体についての記述で、浴槽ごとの色は書かれていない。同ページの「黒い湯花が舞っています」は湯花の記述で、湯の色としては扱わない' }, change: { kind: 'seasonal', note: 'その日の気温などで変わります' } },
      { color: 'milky_white', expression: '乳白色', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページ「温泉の色はその日の気温などで変わり 主にエメラルドグリーンや乳白色になります。」施設の温泉全体についての記述で、浴槽ごとの色は書かれていない。同ページの「黒い湯花が舞っています」は湯花の記述で、湯の色としては扱わない' }, change: { kind: 'seasonal', note: 'その日の気温などで変わります' } }
    ],
    source: { url: 'https://shitimi-kouyoukan.com/?page_id=71', checkedAt: '2026-11-08' }
  },
  'onsen-092': {
    colors: [{
      color: 'yellow', expression: 'やや黒い薄黄色', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの温泉データ「湯色 やや黒い薄黄色」。見出しは「紅茶のような湯の色」。色の名詞は薄黄色のため既存分類の「黄」に当て、「やや黒い」「紅茶のような」は同じ湯の表現の違いとして変化欄に記す(黒・茶褐色の別の色としては扱わない)。浴槽ごとの記載はない' },
      change: { kind: 'tint', note: '公式は「紅茶のような湯の色」とも表現しています' }
    }],
    source: { url: 'https://yado-miyama.com/spa/', checkedAt: '2026-11-08' }
  },
  'onsen-093': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「4つのお風呂」ページの泉質欄「すっきりと澄んで肌にやさしい単純泉（無色透明・無味無臭）、源泉かけ流し」。施設の温泉全体についての記述で、浴槽ごとの色は書かれていない' }
    }],
    source: { url: 'https://aoninet.com/hotspring/', checkedAt: '2026-11-08' }
  },
  'onsen-094': {
    colors: [{
      color: 'brown', expression: '鉄分の多い茶褐色の湯', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'まっぷる(昭文社)の棧温泉旅館(日帰り入浴)の紹介「鉄分の多い茶褐色の湯」(取材時点の情報、更新日の記載なし)。公式サイトは「鉄分を含む単純二酸化炭素冷鉱泉」と書くが、湯の色は書いていない。温泉・冷泉のどちらの浴槽の色かは書かれていないため施設全体にとどめる' }
    }],
    source: { url: 'https://www.mapple.net/spot/20010717/', checkedAt: '2026-11-15' }
  },
  'onsen-095': {
    colors: [{
      color: 'brown', expression: '濃い茶褐色', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '湯シュラン2026(一般社団法人Yuchelin)の評価コメント「湧出直後は透明な湯が、空気に触れると鉄分の酸化で濃い茶褐色へ！」。施設の公式サイトはない。内湯・野天風呂のどちらの色かは書かれていないため施設全体にとどめる' },
      change: { kind: 'tint', note: '湧出直後は透明で、空気に触れると鉄分の酸化で茶褐色に変わります' }
    }],
    source: { url: 'https://yuchelin.org/award/kagai-onsen-ichiyokan-2026/', checkedAt: '2026-11-20' }
  },
  'onsen-096': {
    colors: [{
      color: 'milky_white', expression: '青みがかった乳白色', scope: 'bath', scopeNames: ['信玄の薬湯'],
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの信玄の薬湯の説明「打たせ湯のように注ぎ落ちた湯が、風情ある湯壺を青みがかった乳白色に変えながら満たします。」湯シュラン2026の施設紹介も同じ表現。森の温泉・内湯の色は書かれていないため付けない' }
    }],
    source: { url: 'https://www.sib-tatu.com/hotspa.html', checkedAt: '2026-11-20' }
  },
  'onsen-097': {
    colors: [{
      color: 'colorless', expression: 'ほぼ無色透明', scope: 'facility',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '新潟県観光協会の新津温泉のページ「ほぼ無色透明で、わずかに白く濁っている」。湯シュラン2026の評価コメントも「わずかに濁った湯」。施設の公式サイトは確認できない。浴槽ごとの記載はない' },
      change: { kind: 'tint', note: 'わずかに白く濁っています' }
    }],
    source: { url: 'https://niigata-kankou.or.jp/spot/detail_11336.html', checkedAt: '2026-11-20' }
  },
  'onsen-098': {
    colors: [
      { color: 'milky_white', expression: '湯の花により白く濁る', scope: 'facility', scopeLabel: '硫黄泉の湯', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「大浴場」ページの硫黄泉の説明「湯の花により白く濁ることが多く」。泉質ごとの記述で、どの浴槽が硫黄泉かは寝湯・打たせ湯以外書かれていないため、施設の一部の範囲にとどめる' } },
      { color: 'brown', expression: '赤い色', scope: 'facility', scopeLabel: '重曹泉の湯', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「大浴場」ページの重曹泉の説明「赤い色は、泉質に含まれる鉄分の酸化によって変色したものです。」既存の色分類の「茶褐色」に当てる(「赤く濁る」を茶褐色とした既存例と同じ扱い)。どの浴槽が重曹泉かは書かれていない' } }
    ],
    source: { url: 'https://takimotokan.co.jp/ja/spa/', checkedAt: '2026-11-21' }
  },
  'onsen-099': {
    colors: [{
      color: 'yellow', expression: '淡黄色白濁', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '豊富温泉公式「泉質・効能」ページ「いずれも黄濁し」、知覚的試験「淡黄色白濁 カン味 石油臭」(ふれあいセンターの源泉①)。湯シュラン2026も湯治湯を「黄褐色の濁り湯」とする。既存の色分類の「黄」に当てる(同じ源泉の川島旅館と同じ)。浴槽ごとの記載はない' }
    }],
    source: { url: 'https://toyotomi-onsen.com/quality', checkedAt: '2026-11-21' }
  },
  'onsen-100': {
    colors: [{
      color: 'brown', expression: '茶褐色', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「地下1200メートルからくみ上げた茶褐色の湯」「コーヒー色したとろけるようなモールの湯」(同じ源泉)。湯シュラン2026の家族風呂の評価も「コーヒーのように濃い湯色」' }
    }],
    source: { url: 'http://ro-ma.jp/', checkedAt: '2026-11-21' }
  },
  'onsen-101': {
    colors: [{
      color: 'blue', expression: '青色透明', scope: 'bath', scopeNames: ['すのこの湯'],
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '湯シュラン2026(一般社団法人Yuchelin)の評価コメント「足元を眺めると『すのこ』が青色透明の湯の中に浮き上がって見える」。公式サイトに湯の色の記載はない。「青」を色の語として既存の色分類の「青」に当てる(透明は濁りのなさ)' }
    }],
    source: { url: 'https://yuchelin.org/award/zao-onsen-sunoko-no-yu-kawaraya-2026/', checkedAt: '2026-11-22' }
  },
  'onsen-102': {
    colors: [{
      color: 'brown', expression: 'ウーロン茶のような色', scope: 'bath', scopeNames: ['大浴槽（熱めの湯）', '個室家族風呂'],
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '純温泉協会の施設ページ(2023年)「丸美ヶ丘温泉3号泉は、モール成分が多く、ウーロン茶のような色をしていて、やや熱めの湯は…美肌の湯です。この源泉は、大浴場の広い浴槽（浴槽①③）と家族風呂（浴槽⑤～⑭）で使用しています。」3号泉を使う大浴槽と家族風呂に当て、既存の色分類の「茶褐色」とする。小浴槽(2号泉)の色は書かれていないため登録しない。公式サイトに湯の色の記載はない' }
    }],
    source: { url: 'https://realonsen.com/marumigaoka/', checkedAt: '2026-11-22' }
  },
  'onsen-103': {
    colors: [{
      color: 'brown', expression: '赤茶色', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップ「湯口から注ぎ出るときはほぼ透明ですが、中に含まれる鉄分が酸化するため、湯は赤茶色に濁っています。」源泉欄「鉄分を多く含んだ赤茶色の湯」。北海道公式観光サイトも「注ぎ口では無色透明ですが、鉄分が空気に触れて酸化することで湯船では独特の赤茶色へと変化します」。既存の色分類の「茶褐色」に当てる。湯口の透明は湯船の色として登録しない。浴槽ごとの記載はない(利用者投稿には「黄褐色」「茶褐色」の表現もある)' }
    }],
    source: { url: 'https://www.kenichi-spa.com/', checkedAt: '2026-11-23' }
  },
  'onsen-104': {
    colors: [
      { color: 'green', expression: '鮮やかな緑色', scope: 'facility', listed: true, evidence: { type: 'third_party', confidence: 'third_party_reported', note: '湯シュラン2026(一般社団法人Yuchelin)の評価コメント「日によって鮮やかな緑色から乳白色へと移ろう湯色も魅力です。」施設の湯についての記述で、浴槽を特定した記載ではないため施設全体の色とする。さくら市観光ナビに湯の色の記載はなく、施設の公式サイトは開けず未確認' }, change: { kind: 'tint', note: '日によって鮮やかな緑色から乳白色へと変わります' } },
      { color: 'milky_white', expression: '乳白色', scope: 'facility', listed: true, evidence: { type: 'third_party', confidence: 'third_party_reported', note: '湯シュラン2026(一般社団法人Yuchelin)の評価コメント「日によって鮮やかな緑色から乳白色へと移ろう湯色も魅力です。」施設の湯についての記述で、浴槽を特定した記載ではないため施設全体の色とする。さくら市観光ナビに湯の色の記載はなく、施設の公式サイトは開けず未確認' }, change: { kind: 'tint', note: '日によって鮮やかな緑色から乳白色へと変わります' } }
    ],
    source: { url: 'https://yuchelin.org/award/kitsuregawa-soutome-onsen-2026/', checkedAt: '2026-11-24' }
  },
  'onsen-106': {
    colors: [
      { color: 'milky_white', expression: '乳白色', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '野沢温泉公式(観光局の外湯ガイド)「乳白色・エメラルド色・無色透明などに変色することから、俗称“五色の湯”とも言われています。」施設の湯についての記述。エメラルド色は既存の色分類の「緑」に当てる' }, change: { kind: 'tint', note: '乳白色・エメラルド色・無色透明などに変わります' } },
      { color: 'green', expression: 'エメラルド色', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '野沢温泉公式(観光局の外湯ガイド)「乳白色・エメラルド色・無色透明などに変色することから、俗称“五色の湯”とも言われています。」施設の湯についての記述。エメラルド色は既存の色分類の「緑」に当てる' }, change: { kind: 'tint', note: '乳白色・エメラルド色・無色透明などに変わります' } },
      { color: 'colorless', expression: '無色透明', scope: 'facility', listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '野沢温泉公式(観光局の外湯ガイド)「乳白色・エメラルド色・無色透明などに変色することから、俗称“五色の湯”とも言われています。」施設の湯についての記述。エメラルド色は既存の色分類の「緑」に当てる' }, change: { kind: 'tint', note: '乳白色・エメラルド色・無色透明などに変わります' } }
    ],
    source: { url: 'https://nozawakanko.jp/hotspring/', checkedAt: '2026-11-24' }
  },
  'onsen-107': {
    colors: [{
      color: 'green', expression: '濃い緑色', scope: 'facility',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '野沢温泉公式(観光局の外湯ガイド)「経時変化で透明感のあるきれいな濃い緑色に変化します。白タイル張りの浴槽にエメラルド色が美しく映え、黒と白の湯の華が舞うお湯」。黒と白は湯の華の色で、湯の色としては登録しない' },
      change: { kind: 'tint', note: '経時変化で透明感のある濃い緑色に変わります' }
    }],
    source: { url: 'https://nozawakanko.jp/hotspring/', checkedAt: '2026-11-24' }
  },
  'onsen-108': {
    colors: [{
      color: 'colorless', expression: '無色透明', scope: 'facility', scopeLabel: 'かみのやま温泉の湯',
      evidence: { type: 'third_party', confidence: 'third_party_reported', note: '山形県公式観光サイトの温泉地「かみのやま温泉」の紹介「無色透明でさらりとしたお湯」。同じページが下大湯共同浴場を日帰り入浴の施設として載せているが、温泉地全体の記述で下大湯や浴槽を名指ししていないため、適用範囲を「かみのやま温泉の湯」と明示し、あつゆ・ぬるゆへは広げない。@nifty温泉の利用者投稿(2019年入浴)は下大湯の2つの浴槽を「いずれも無色透明」とする(補助。根拠には使わない)' }
    }],
    source: { url: 'https://yamagatakanko.com/attractions/detail_12299.html', checkedAt: '2026-11-25' }
  },
  'onsen-110': {
    colors: [{
      color: 'milky_white', expression: '白濁', scope: 'facility', scopeLabel: '大湯系の湯',
      evidence: { type: 'official_text', confidence: 'confirmed', note: '風間浦村の観光ポータルの海峡の湯のページ「大湯（白濁）」「新湯（透明に近い）」(源泉の系統の説明)。大湯系の湯にだけ当てる。新湯の「透明に近い」は濁りの程度の表現で色の語ではないため、色は登録しない。@nifty温泉の記事(2026年5月)は、大湯は日によってほぼ透明に近いこともあり、新湯もわずかに緑白濁した日があるとする(第三者資料)' }
    }],
    source: { url: 'https://www.yukaimura.com/kaikyonoyu.html', checkedAt: '2026-11-28' }
  },
  'onsen-113': {
    colors: [
      { color: 'green', expression: 'エメラルドからカラス色', scope: 'bath', scopeNames: ['うなぎ湯'], listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「天候や気温の変化で色がエメラルドからカラス色へと日によって変化する神秘の温泉です」「温泉の色はその日の天候、源泉の調子によって変化します」。エメラルドを緑、カラス色を黒に分類' }, change: { kind: 'seasonal', note: '天候や気温の変化で、日によってエメラルドからカラス色へ変わります' } },
      { color: 'black', expression: 'エメラルドからカラス色', scope: 'bath', scopeNames: ['うなぎ湯'], listed: true, evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「天候や気温の変化で色がエメラルドからカラス色へと日によって変化する神秘の温泉です」。エメラルドを緑、カラス色を黒に分類' }, change: { kind: 'seasonal', note: '天候や気温の変化で、日によってエメラルドからカラス色へ変わります' } }
    ],
    source: { url: 'https://www.yusaya.co.jp/unagi-yu/', checkedAt: '2026-11-28' }
  },
  'onsen-114': {
    colors: [{ color: 'milky_white', expression: '白濁', scope: 'facility', evidence: { type: 'official_text', confidence: 'confirmed', note: '大崎市の観光情報「白濁したお湯と板張りの浴槽」(自治体の文章)。運営者の公式ページに色の記載はない。第1浴槽・第2浴槽の個々の湯へは広げない' } }],
    source: { url: 'https://www.city.osaki.miyagi.jp/kanko/atatamaru/1/5543.html', checkedAt: '2026-11-28' }
  }
};
