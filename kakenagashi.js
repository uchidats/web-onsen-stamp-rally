// 「源泉かけ流し」の波アイコン用の公開データ。施設ID(data.js の id)をキーにする。表示にlocalStorage・訪問記録は使わない。
//
// 施設カード: この表に施設があれば、施設名(と湯色の丸)の右に波アイコンを出す(ツールチップ「源泉かけ流しの浴槽あり」)。
//   一部の浴槽だけが該当する施設でも、施設全体が該当するとは断定しない(scope:'partial')。
// 詳細画面: baths に名前が載った「代表的な湯」だけ、湯名の右に波アイコンを出す(ツールチップ「源泉かけ流し」)。
//   施設全体の記述(scope:'facility')だけでは、個々の湯へは広げない。baths には公式等が浴槽について書いた湯だけを入れる。
//
// 項目:
//   scope     'facility'=施設(の温泉・全浴槽)が源泉かけ流しと書かれている / 'partial'=特定の浴槽だけ、または例外がある
//   baths     個別に確認できた浴槽名(feature-baths.js の name と同じ)。無ければ空配列
//   evidence  { type: 'official_text'(公式・自治体の文章)|'third_party'(日本秘湯を守る会・日本温泉協会などの団体),
//               confidence: 'confirmed'|'third_party_reported', note: 根拠の原文と適用範囲 }
//   dilution  加水・加温の情報。かけ流しかどうかとは別に管理する(画面には出さない)。water: 'none'|'for_temperature'|'added'|'unknown'
//   source    管理用(URLと確認日)
//   treatment 任意。「源生の湯」(源泉かけ流し・加水なし・加温なし)の判定用に、加水(water)・加温(heating)・消毒(disinfection)を
//             かけ流しとは独立した規則の配列で持つ。規則: { status:'none'|'yes', scope:'all'(コメントの coverage が全浴槽を対象と明記)|'baths'(baths の湯だけ),
//             baths, coverage:適用範囲, quote:原文, url, checkedAt }。規則が無い・当てはまらない湯は「未確認」。施設全体の記述だけでは個々の湯に広げない。
//   nonBathing 任意。{ name, reason } の配列。足湯・蒸し風呂など、全身を湯に浸す通常の入浴用浴槽ではないもの。名前に「足湯」「蒸し風呂」「蒸し湯」「砂湯」「サウナ」を含む浴槽も同じ扱い。
//             3条件が揃っていても「源生の湯」の対象外(判定結果 not_applicable。非該当・未判定とは別)。かけ流しの波アイコンの対象には影響しない
//   perBathEvidence 任意。evidence(施設・総論の根拠)とは別に、個別の湯(baths)への適用が第三者資料に基づく場合に、その出典種別・原文・範囲を書く。
//             公式の浴槽別の記載がないことを区別するための管理用項目で、画面には出さない。
//   otherBaths 任意。代表的な湯に載っていないが、浴槽単位でかけ流しを確認できた浴槽名(今は無し)
// 判定の基準: 「源泉かけ流し」「源泉掛け流し」「源泉掛流し」「源泉湧き流し(蔦温泉が自ら『かけ流し』と説明)」など、かけ流しを明記した記述だけ。
//   「源泉100%」「天然温泉」「自家源泉」「加水なし」「循環なし」だけの記述からは判定しない。
window.ONSEN_KAKENAGASHI = {
  'onsen-003': {
    scope: 'facility', baths: ['久安の湯', '泉響の湯', '貸切風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式FAQ「温泉は源泉かけ流しですか？ はい。…湯船の底から源泉が湧き出してくる『源泉湧き流し』の温泉」。久安の湯は利用形態「浴底より源泉湧き流し」、泉響の湯は公式トップが久安の湯とともに「源泉湧き流し」と記載、貸切風呂は青森県公式観光サイトが「貸切風呂で源泉湧き流しの湯は蔦温泉だけ」と記載' },
    dilution: { water: 'for_temperature', note: '温度調節のため蔦の森の湧水を入れている(久安の湯。公式)' },
    source: { url: 'https://tsutaonsen.com/faq/', checkedAt: '2026-10-18' },
    treatment: {
      water: [{ status: 'yes', scope: 'baths', baths: ['久安の湯'], coverage: '久安の湯', quote: '温度調節のため蔦の森の湧水を入れている', url: 'https://tsutaonsen.com/faq/', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-004': {
    scope: 'partial', baths: ['海辺の露天風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「当館の温泉は、源泉かけ流し」「赤褐色の源泉かけ流し温泉」。ただし新館大浴場の内湯には源泉かけ流しの浴槽と真水の沸かし湯の浴槽があり、施設の全浴槽とは断定しない。海辺の露天風呂は源泉のみ(沸かし湯の記載なし)' },
    dilution: { water: 'for_temperature', note: '公式「温度調整のため加水…」' },
    source: { url: 'https://www.furofushi.com/hotspring/', checkedAt: '2026-10-18' }
  },
  'onsen-005': {
    scope: 'facility', baths: ['大浴場'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '東北町公式「町内全湯源泉掛け流し」。姉戸川温泉は町内の温泉の一つ(自治体の資料)' },
    dilution: { water: 'unknown' },
    source: { url: 'https://www.town.tohoku.lg.jp/kankou/onsen.html', checkedAt: '2026-10-18' }
  },
  'onsen-006': {
    scope: 'facility', baths: ['混浴露天風呂', '女性専用露天風呂', '内湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「単純硫化水素泉の源泉かけ流しです。…内湯(男湯・女湯)と露天風呂(混浴・女性専用)」と浴槽を挙げて明記' },
    dilution: { water: 'unknown' },
    source: { url: 'https://kyounso.jp/', checkedAt: '2026-10-17' }
  },
  'onsen-007': {
    scope: 'facility', baths: ['白猿の湯', '桂の湯', '白糸の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「館内全4浴場すべて『源泉100％掛流し』」「加熱や循環・差し水などを一切していない掛け流しの100％天然温泉」' },
    dilution: { water: 'none', note: '公式「加熱や循環・差し水などを一切していない」' },
    source: { url: 'https://namari-onsen-ryokan.com/spa/', checkedAt: '2026-10-17' },
    treatment: {
      water: [{ status: 'none', scope: 'all', coverage: '館内全4浴場', scopeNote: '再確認: 「館内全4浴場すべて源泉100％掛流し」に続く※注記で、同じ4浴場(白猿の湯・桂の湯・白糸の湯ほか)について述べている', quote: '※加熱や循環・差し水などを一切していない掛け流しの100％天然温泉です。', url: 'https://namari-onsen-ryokan.com/spa/', checkedAt: '2026-10-18' }],
      heating: [{ status: 'none', scope: 'all', coverage: '館内全4浴場', scopeNote: '再確認: 「館内全4浴場すべて源泉100％掛流し」に続く※注記で、同じ4浴場(白猿の湯・桂の湯・白糸の湯ほか)について述べている', quote: '※加熱や循環・差し水などを一切していない掛け流しの100％天然温泉です。／沸かさず、薄めず、循環させずとも、皆様に適温の温泉をお愉しみいただけるように、湯守がいて管理をしています。', url: 'https://namari-onsen-ryokan.com/spa/', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-008': {
    scope: 'partial', baths: ['大沢の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式FAQ「湯治屋『大沢の湯』・『薬師の湯』・『かわべの湯』、山水閣『貸切家族風呂』は源泉掛け流しです」。山水の湯・豊沢の湯はこの記載に含まれないため対象外' },
    dilution: { water: 'unknown' },
    source: { url: 'https://www.oosawaonsen.com/sansui/faq/', checkedAt: '2026-10-17' }
  },
  'onsen-009': {
    scope: 'facility', baths: ['大湯', '滝の湯', '真湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉は全て100％源泉掛け流しとなっております」。露天風呂はすべて湯船そのものが源泉の足元湧出泉' },
    dilution: { water: 'none', note: '公式「一切お湯に手を加えて…」(露天)' },
    source: { url: 'https://www.motoyugeto.com/%E6%B8%A9%E6%B3%89/', checkedAt: '2026-10-17' },
    treatment: {
      water: [{ status: 'none', scope: 'baths', baths: ['大湯', '滝の湯', '真湯'], coverage: '全ての露天風呂(3湯とも露天)', scopeNote: '再確認(2026-10-18): 公式「館内施設」ページが露天風呂として大湯・疝気の湯・真湯・女(目)の湯・滝の湯を挙げ、白猿の湯・小天狗の湯は内風呂。よって「全ての露天風呂」に大湯・滝の湯・真湯の3湯とも含まれる。直前の「温泉は全て100％源泉掛け流し」と合わせてかけ流しも確認。「一切お湯に手を加えておりません」は同ページが「加水や加温など人の手が加えられ」と対比しており、加水・加温の両方がないという意味。内風呂は「直接源泉を湯船に引く」とだけあり対象外', quote: '全ての露天風呂は温泉が発見されて以来、湯船そのものが源泉であり…そのため一切お湯に手を加えておりません', url: 'https://www.motoyugeto.com/%E6%B8%A9%E6%B3%89/', checkedAt: '2026-10-18' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['大湯', '滝の湯', '真湯'], coverage: '全ての露天風呂(3湯とも露天)', scopeNote: '再確認(2026-10-18): 公式「館内施設」ページが露天風呂として大湯・疝気の湯・真湯・女(目)の湯・滝の湯を挙げ、白猿の湯・小天狗の湯は内風呂。よって「全ての露天風呂」に大湯・滝の湯・真湯の3湯とも含まれる。直前の「温泉は全て100％源泉掛け流し」と合わせてかけ流しも確認。「一切お湯に手を加えておりません」は同ページが「加水や加温など人の手が加えられ」と対比しており、加水・加温の両方がないという意味。内風呂は「直接源泉を湯船に引く」とだけあり対象外', quote: '全ての露天風呂は…湯船そのものが源泉…そのため一切お湯に手を加えておりません(同ページが「加水や加温など人の手が加えられ」と対比して述べている)', url: 'https://www.motoyugeto.com/%E6%B8%A9%E6%B3%89/', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-010': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップ「源泉100%掛け流し」(施設の温泉についての記載。浴槽ごとの記載はないため個々の湯には付けない)' },
    dilution: { water: 'unknown' },
    source: { url: 'http://www5.famille.ne.jp/~kunimihp/', checkedAt: '2026-10-17' }
  },
  'onsen-011': {
    scope: 'partial', baths: ['大浴場'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '西和賀町観光協会(data.jsの公式URL)「大浴場には信号機があり…源泉かけ流しのちょっと不思議な温泉」。貸切風呂については記載がない' },
    dilution: { water: 'unknown' },
    source: { url: 'https://www.nishiwaga.biz/hot-spring/hotto-yuda/', checkedAt: '2026-10-17' }
  },
  'onsen-012': {
    scope: 'facility', baths: ['混浴露天風呂', '宿泊者専用露天風呂', '男女別内湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「単純硫黄泉の源泉かけ流しを、内湯・露天・混浴それぞれでお楽しみ」「薄めたり循環させたりすることなく全ての浴槽にそのまま用い」「露天風呂同様…源泉掛け流し」' },
    dilution: { water: 'none', note: '公式「薄めたり循環させたりすることなく全ての浴槽に」' },
    source: { url: 'https://toushichi.com/onsen/', checkedAt: '2026-10-17' }
  },
  'onsen-015': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本秘湯を守る会の宿紹介「利用形態: 源泉かけ流し」。公式サイトに記載がなく、浴槽ごとの記載もないため個々の湯には付けない' },
    dilution: { water: 'unknown' },
    source: { url: 'https://www.hitou.or.jp/', checkedAt: '2026-10-18' }
  },
  'onsen-016': {
    scope: 'facility', baths: ['やわらぎの湯－銀の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「単純泉(銀の湯)とマグネシウム・カルシウム硫酸塩泉(金の湯)2つの自然湧出温泉は8つの湯舟に今も変わらず掛け流しで注がれ」(冬期一部使用不可)。宿の湯舟の全体(8つ)を対象にした記述で、貸切風呂やわらぎの湯－銀の湯もその湯舟の一つとして個別にも表示する(再確認で適用範囲を判断)' },
    dilution: { water: 'unknown' },
    source: { url: 'https://taenoyu.com/bath/', checkedAt: '2026-10-17' }
  },
  'onsen-017': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「源泉: 源泉かけ流し。加水・加温なし」(自館専用の源泉についての記載。浴槽ごとの記載はないため個々の湯には付けない)' },
    dilution: { water: 'none', note: '公式「加水・加温なし」' },
    source: { url: 'https://yuuzankaku.co.jp/spa/', checkedAt: '2026-10-17' }
  },
  'onsen-018': {
    scope: 'facility', baths: ['神経痛の湯', '火山風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「大小浴場・全浴槽共に100%源泉かけ流し(温度調節の為の加水のみ・源泉は共通です)」。箱蒸し風呂は蒸し風呂のため個別の湯には付けない' },
    dilution: { water: 'for_temperature', note: '公式「温度調節の為の加水のみ」' },
    source: { url: 'https://www.goshougake.com/hotspring.html', checkedAt: '2026-10-17' },
    nonBathing: [{ name: '箱蒸し風呂', reason: '蒸し風呂は湯に浸かる浴槽ではないため認定の対象外' }],
    treatment: {
      water: [{ status: 'yes', scope: 'all', coverage: '大小浴場・全浴槽', quote: '大小浴場・全浴槽共に100%源泉かけ流し(温度調節の為の加水のみ・源泉は共通です)', url: 'https://www.goshougake.com/hotspring.html', checkedAt: '2026-10-17' }]
    }
  },
  'onsen-019': {
    scope: 'partial', baths: ['大浴場', '河原野天風呂', '混浴半露天風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページの各浴場に「かけ流し／加水」(大浴場・内湯・半露天)「かけ流し／加水なし」(河原野天風呂・足湯)と浴場ごとに明記' },
    dilution: { water: 'added', note: '大浴場・内湯・半露天は加水あり、河原野天風呂・足湯は加水・加温なし(公式)' },
    source: { url: 'http://takanoyuonsen.com/温泉/', checkedAt: '2026-10-17' },
    nonBathing: [{ name: '足湯', reason: '足湯は全身を湯に浸す入浴用の浴槽ではないため、公式に「かけ流し／加水なし／加温なし」とあっても認定の対象外(代表的な湯にも載せない)' }],
    treatment: {
      water: [{ status: 'yes', scope: 'baths', baths: ['大浴場', '混浴半露天風呂'], coverage: '浴場ごとの表示', quote: '大浴場・内湯・半露天「かけ流し／加水」', url: 'http://takanoyuonsen.com/温泉/', checkedAt: '2026-10-17' },
              { status: 'none', scope: 'baths', baths: ['河原野天風呂'], coverage: '浴場ごとの表示', quote: '河原野天風呂「かけ流し／加水なし」', url: 'http://takanoyuonsen.com/温泉/', checkedAt: '2026-10-17' }]
    }
  },
  'onsen-020': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本秘湯を守る会の宿紹介「利用形態: 源泉かけ流し(加水あり)」。公式サイトに記載がなく、浴槽ごとの記載もない' },
    dilution: { water: 'added', note: '日本秘湯を守る会「加水あり」' },
    source: { url: 'https://www.hitou.or.jp/provider/detail?providerId=590', checkedAt: '2026-10-18' }
  },
  'onsen-021': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「おもな利用形態: 源泉かけ流し」(加水あり)。浴槽ごとの記載はないため個々の湯には付けない' },
    dilution: { water: 'added', note: '公式「加水あり」、泉温67度' },
    source: { url: 'https://www.doroyu.com/hotspring/hotspring.html', checkedAt: '2026-10-17' }
  },
  'onsen-023': {
    scope: 'partial', baths: ['瞑想 森の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「瞑想(meditation)と掛け流しの源泉をお楽しみください」(瞑想 森の湯)、貸切風呂「源泉かけ流しのお風呂」、分析表の見出し「天然温泉 かけ流しの湯」。大浴場など他の浴場の個別記載はない' },
    dilution: { water: 'unknown' },
    source: { url: 'https://www.yuzehotel.jp/hot_spring.html', checkedAt: '2026-10-17' }
  },
  'onsen-028': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップ「源泉かけ流しの湯は、絶えることなく湧き出し」。滝風呂の打たせ湯は温度調整の加水がある旨の記載があり、浴槽ごとの確認はできないため個々の湯には付けない' },
    dilution: { water: 'for_temperature', note: '滝風呂の打たせ湯のみ温度調整のため加水(公式)' },
    source: { url: 'https://www.shirabu-higashiya.com/', checkedAt: '2026-10-18' }
  },
  'onsen-029': {
    scope: 'facility', baths: ['大岩風呂', 'ひょうたん風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「全風呂源泉かけ流し」(露天風呂も「常時源泉かけ流し」)' },
    dilution: { water: 'unknown' },
    source: { url: 'https://3nojo.com/hotspring/', checkedAt: '2026-10-18' }
  },
  'onsen-030': {
    scope: 'facility', baths: ['かわら湯', '展望風呂(地蔵の湯・観音の湯)'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「加水、加温せず100％かけ流しで注いで」、浴槽別の表にもかわら湯・展望風呂とも「源泉100％かけ流し」' },
    dilution: { water: 'none', note: '公式「加水、加温せず」' },
    source: { url: 'https://irori.in/hotspa/', checkedAt: '2026-10-18' }
  },
  'onsen-031': {
    scope: 'facility', baths: ['岩風呂', '檜露天風呂', '混浴内風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「当館のお風呂は全て源泉掛け流し」(全ての浴槽について明記)' },
    dilution: { water: 'none', note: '公式「加水・加温・循環なし」' },
    source: { url: 'https://www.namegawa-fukushimaya.com/', checkedAt: '2026-10-18' },
    treatment: {
      water: [{ status: 'none', scope: 'all', coverage: '当館のお風呂は全て(岩風呂・檜露天風呂・混浴内風呂・女性用内風呂)', scopeNote: '再確認(2026-10-18): 公式トップ施設紹介の1つの段落に「当館のお風呂は全て源泉掛け流し。」「3つの自家源泉からは…浴槽に注がれ」「自然のものを自然のままに、加水･加温・循環消毒は一切行っていません。」と続けて書かれ、主語は同じ「当館のお風呂」(岩風呂・檜露天風呂・混浴内風呂・女性用内風呂の4浴槽)。例外の記載はなく、各浴槽の個別説明にも加水・加温の記載は無く矛盾しない。ただし「全浴槽」という語が加水・加温の文にあるわけではなく、同じ段落の流れから同じ浴槽群への記述と判断した', quote: '当館のお風呂は全て源泉掛け流し。…自然のものを自然のままに、加水･加温・循環消毒は一切行っていません。', url: 'https://www.namegawa-fukushimaya.com/', checkedAt: '2026-10-18' }],
      heating: [{ status: 'none', scope: 'all', coverage: '当館のお風呂は全て(岩風呂・檜露天風呂・混浴内風呂・女性用内風呂)', scopeNote: '再確認(2026-10-18): 公式トップ施設紹介の1つの段落に「当館のお風呂は全て源泉掛け流し。」「3つの自家源泉からは…浴槽に注がれ」「自然のものを自然のままに、加水･加温・循環消毒は一切行っていません。」と続けて書かれ、主語は同じ「当館のお風呂」(岩風呂・檜露天風呂・混浴内風呂・女性用内風呂の4浴槽)。例外の記載はなく、各浴槽の個別説明にも加水・加温の記載は無く矛盾しない。ただし「全浴槽」という語が加水・加温の文にあるわけではなく、同じ段落の流れから同じ浴槽群への記述と判断した', quote: '当館のお風呂は全て源泉掛け流し。…自然のものを自然のままに、加水･加温・循環消毒は一切行っていません。', url: 'https://www.namegawa-fukushimaya.com/', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-032': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページの基本情報「加水・加温なし」「利用形態: 源泉かけ流し」(浴槽は露天2・内湯2と同じ表に並ぶ施設の基本情報。日本秘湯を守る会「源泉かけ流し」、日本温泉協会「掛け流し浴槽: 有」も一致)。「全浴槽」などの明記や浴槽ごとの記載はないため個々の湯には付けない' },
    dilution: { water: 'none', note: '公式「加水・加温なし」' },
    source: { url: 'http://www.ubayuonsen.com/hotspring.html', checkedAt: '2026-10-18' }
  },
  'onsen-033': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本秘湯を守る会「利用形態: 源泉かけ流し」。公式サイトはリニューアル中で記載がなく、浴槽ごとの記載もない' },
    dilution: { water: 'unknown' },
    source: { url: 'https://www.hitou.or.jp/provider/736', checkedAt: '2026-10-18' }
  },
  'onsen-024': {
    scope: 'partial', baths: ['大浴場(あつ湯・ぬる湯)'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「鮮度の高い源泉温泉かけ流し」の段落が「当宿では100%源泉かけ流し」と述べ、「本館大浴場には、あつ湯とぬる湯、男女別露天風呂とございます」と浴場を挙げている。大浴場(あつ湯・ぬる湯)だけを対象にする。混浴露天風呂・貸切露天風呂(天空の湯)は段落に挙がっておらず、天空の湯はサイフォン式で湯が溢れ出ない旨の記載もあるため、施設全体の記述から広げない' },
    dilution: { water: 'unknown' },
    source: { url: 'https://gagaonsen.com/hotspring/', checkedAt: '2026-10-18' }
  },
  'onsen-026': {
    scope: 'partial', baths: ['薬湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式FAQ「鎌先の湯「薬湯」(源泉かけ流し)(男女)」と薬湯を名指しで明記。露天風呂付き大浴場(洞窟の湯)は第三者誌に「こちらの大浴場は循環」の記載があり、かけ流しの記載がないため対象外' },
    dilution: { water: 'none', note: 'Discover Japan「薬湯は源泉掛け流し／加温あり／加水なし」(加温あり)' },
    source: { url: 'https://www.ichijoh.co.jp/contact/faq/', checkedAt: '2026-10-18' },
    treatment: {
      water: [{ status: 'none', scope: 'baths', baths: ['薬湯'], coverage: '薬湯', scopeNote: '専門誌Discover Japanが薬湯を名指しして書いた第三者の記載。公式は加水・加温を書いていない', quote: '薬湯は源泉掛け流し／加温あり／加水なし', url: 'https://discoverjapan-web.com/article/15652', checkedAt: '2026-10-18' }],
      heating: [{ status: 'yes', scope: 'baths', baths: ['薬湯'], coverage: '薬湯', scopeNote: '専門誌Discover Japanが薬湯を名指しして書いた第三者の記載(源泉温度27.8度のため加温)。加温ありのため源生の湯の対象外', quote: '薬湯は源泉掛け流し／加温あり／加水なし', url: 'https://discoverjapan-web.com/article/15652', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-027': {
    scope: 'partial', baths: ['母里の湯', '薬師千人風呂', '天女風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「全て源泉掛け流しでご提供しています」。さらに2020-05-07の純温泉認定書が母里の湯(浴槽f)・薬師仙人風呂=公式の薬師千人風呂(浴槽a)・天女風呂(浴槽b)を「完全放流式」と記載。公式が掲載する各浴場を対象とし、足湯・ふかし風呂は含めない' },
    dilution: { water: 'none', note: '2020-05-07の認定書は加水なし。現在も同一処理かは未確認' },
    source: { url: 'https://www.ohnuma.co.jp/hotspring/', checkedAt: '2026-10-18' },
    nonBathing: [{ name: '足湯', reason: '足湯は全身を湯に浸す入浴用の浴槽ではないため認定の対象外' }, { name: 'ふかし風呂', reason: '蒸し風呂は湯に浸かる浴槽ではないため認定の対象外' }],
    treatment: {
      water: [{ status: 'none', scope: 'baths', baths: ['母里の湯', '薬師千人風呂', '天女風呂'], coverage: '浴槽f(母里の湯)・a(薬師仙人風呂=公式の薬師千人風呂)・b(天女風呂)', scopeNote: '2020-05-07の純温泉認定書に限定した記載。加温は同団体本文の「加温あり」と認定書の「加温なし」が矛盾しており未解決のため、加温の規則は設けない(源生の湯は未判定のまま)', quote: '浴槽a・f 加水:なし／浴槽b・c・d・e 加水:なし', url: 'https://realonsen.com/higashinaruko-oonuma/', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-034': {
    scope: 'facility', baths: ['萱ぶき湯小屋「玉子湯」', '天渓の湯', '瀬音'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップ「400年絶えず自然湧出する源泉は加温加水を一切行わず、100％源泉掛け流しを7つの湯処で堪能する」。公式の湯処ページが萱ぶき湯小屋「玉子湯」・天渓の湯・瀬音などを列挙している。足湯「のんびり足湯」は認定の対象外' },
    dilution: { water: 'none', note: '公式「加温加水を一切行わず」' },
    source: { url: 'https://tamagoyu.jp/', checkedAt: '2026-10-18' },
    nonBathing: [{ name: 'のんびり足湯', reason: '足湯は全身を湯に浸す入浴用の浴槽ではないため認定の対象外' }],
    treatment: {
      water: [{ status: 'none', scope: 'baths', baths: ['萱ぶき湯小屋「玉子湯」', '天渓の湯', '瀬音'], coverage: '公式の湯処ページに載る入浴用の3湯', scopeNote: '公式トップが「源泉は加温加水を一切行わず、」と「100％源泉掛け流しを7つの湯処で堪能する。」を続けて書き、7つの湯処は公式の湯処ページで列挙されている。3湯は湯処ページに浴槽として掲載されている。足湯は対象外。浴槽ごとの個別記載ではなく、続く2文の範囲から対応づけた', quote: '400年絶えず自然湧出する源泉は加温加水を一切行わず、／100％源泉掛け流しを7つの湯処で堪能する。', url: 'https://tamagoyu.jp/', checkedAt: '2026-10-18' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['萱ぶき湯小屋「玉子湯」', '天渓の湯', '瀬音'], coverage: '公式の湯処ページに載る入浴用の3湯', scopeNote: '公式トップが「源泉は加温加水を一切行わず、」と「100％源泉掛け流しを7つの湯処で堪能する。」を続けて書き、7つの湯処は公式の湯処ページで列挙されている。3湯は湯処ページに浴槽として掲載されている。足湯は対象外。浴槽ごとの個別記載ではなく、続く2文の範囲から対応づけた', quote: '400年絶えず自然湧出する源泉は加温加水を一切行わず、／100％源泉掛け流しを7つの湯処で堪能する。', url: 'https://tamagoyu.jp/', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-035': {
    scope: 'partial', baths: ['大気の湯(東・西)'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式の大気の湯のページが「県下一のかけ流し」「大天然露天風呂」と書いている。薬師の湯・東の湯・西の湯には個別のかけ流しの記載がなく、対象外' },
    dilution: { water: 'none', note: '第三者の取材記事「加水、加温なしのかけ流し」(大気の湯のみ)' },
    source: { url: 'https://www.adachiya.jp/hotspring/taikinoyu/index.html', checkedAt: '2026-10-18' },
    treatment: {
      water: [{ status: 'none', scope: 'baths', baths: ['大気の湯(東・西)'], evidenceType: 'third_party_reported', coverage: '改修後の大気の湯(東・西の露天風呂)', scopeNote: '第三者の記事(2025年11月公開)。2025年7月の工事で男女別に分けた露天風呂について「ミルキーブルーのにごり湯は、加水、加温なしのかけ流し温泉」と同じ段落で述べており、男女別になった東・西の大気の湯に当たる。内湯の東湯・西湯や薬師の湯、大浴場には広げない。公式の記載ではない', quote: 'ミルキーブルーのにごり湯は、加水、加温なしのかけ流し温泉で、', url: 'https://otonano-shumatsu.com/articles/507140/3', checkedAt: '2026-10-18' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['大気の湯(東・西)'], evidenceType: 'third_party_reported', coverage: '改修後の大気の湯(東・西の露天風呂)', scopeNote: '第三者の記事(2025年11月公開)。2025年7月の工事で男女別に分けた露天風呂について「ミルキーブルーのにごり湯は、加水、加温なしのかけ流し温泉」と同じ段落で述べており、男女別になった東・西の大気の湯に当たる。内湯の東湯・西湯や薬師の湯、大浴場には広げない。公式の記載ではない', quote: 'ミルキーブルーのにごり湯は、加水、加温なしのかけ流し温泉で、', url: 'https://otonano-shumatsu.com/articles/507140/3', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-036': {
    scope: 'facility', baths: ['鬼面の湯', '天狗の湯', '千寿の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「「千寿の湯」「鬼面の湯」など6つの趣の異なる湯殿が楽しめ、お湯は一切手を加えない源泉かけ流しの天然温泉」。天狗の湯も同ページの6つの湯殿の一覧に載っている。加水はJR東日本の「加水あり」と公式の「一切手を加えない」が食い違い、加温の記載もないため、加水・加温の規則は設けない' },
    dilution: { water: 'unknown', note: '公式「一切手を加えない」とJR東日本「温度を下げるため加水あり」が併存し未解決' },
    source: { url: 'https://www.nojionsen.com/spa/', checkedAt: '2026-10-18' }
  },
  'onsen-037': {
    scope: 'facility', baths: ['自噴巌風呂', '滝の湯', '檜風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「全ての温泉が自然湧出の源泉かけ流し」。同じページが自噴巌風呂・滝の湯・檜風呂を個別に紹介している。2019年に流失した旧対岸の野天風呂は含めない' },
    dilution: { water: 'for_temperature', note: '日本源泉湯宿を守る会・Yahoo!トラベルは外気温の高い時期の加水ありと記載。個人の訪問記事(2026年9月)は加水なし。食い違いは未解決' },
    source: { url: 'https://kashiwayaryokan.com/hotsprings/', checkedAt: '2026-10-18' }
  },
  'onsen-038': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本温泉協会の施設情報「掛け流し浴槽: 有」。公式サイトを取得できず、現在の浴槽の名称・稼働も確認できないため、個々の湯には付けない' },
    dilution: { water: 'unknown' },
    source: { url: 'https://www.spa.or.jp/search_f/detail_f/?F_ID=1381', checkedAt: '2026-10-18' }
  },
  'onsen-039': {
    scope: 'facility', baths: ['大浴場(内湯)', '男女別露天風呂', '貸切露天風呂(陶器2槽)'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式の館内施設ページ「湯は源泉１００％掛流し。露天風呂、大浴場、貸切風呂と３つの湯舟で楽しめる」。列挙された露天・大浴場・貸切の3種類に限って対応づけた。加水加温循環なしの記載は中ノ沢温泉の説明で、各浴槽の記載ではない' },
    dilution: { water: 'unknown', note: '公式の「加水加温循環なし」は中ノ沢温泉を主語にした説明で、各浴槽への適用は未確認' },
    source: { url: 'https://www.manyoutei.jp/facilities.html', checkedAt: '2026-10-18' }
  },
  'onsen-048': {
    scope: 'facility', baths: ['古式風呂 一乃湯', '古式風呂 二乃湯・三乃湯', '山里乃湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '施設掲載のじゃらん宿泊プラン「温泉は敷地内で湧出する自家源泉を掛け流しで注ぎ込んでおります」。同じプランが古式風呂と山里乃湯を紹介し、公式サイトも各浴場と利用状況を列挙している。循環なしだけからの推定ではない' },
    scopeNote: '施設掲載プランの家族風呂・露天風呂の利用説明を、公式に掲載される入浴用の代表3浴場群へ対応づけた。源乃湯は利用形態に食い違いがあり代表選定から外す。蒸し湯は対象外。',
    dilution: { water: 'for_temperature', note: '公式の利用状況表で山里乃湯は夏期のみ冷却のため加水。一乃湯・二乃湯・三乃湯は加水「無」だが、古い第三者資料の湯張り時の加水記載との違いを解消できず、加水なしの認定規則は作らない' },
    source: { url: 'https://www.jalan.net/yad324528/plan/plan02025828/', checkedAt: '2026-10-18' },
    nonBathing: [{ name: '源乃湯の蒸し湯', reason: '蒸し湯は全身を湯に浸す入浴用の浴槽ではないため認定の対象外' }],
    treatment: {
      water: [{ status: 'yes', scope: 'baths', baths: ['山里乃湯'], coverage: '山里乃湯の3つの湯船（夏期の冷却加水）', scopeNote: '公式の利用状況表の山里乃湯行は加水「有※1」、注記は夏期のみ。通年加水なしとは扱わない。古式風呂の加水なしは湯張り時の加水を記す古い資料との食い違いが残るため保留', quote: '※1 冷却のため、夏期のみ加水を致しております（源乃湯・山里乃湯）', url: 'http://www.naf.co.jp/shojukan/onsentop.stm', checkedAt: '2026-10-18' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['古式風呂 一乃湯', '古式風呂 二乃湯・三乃湯', '山里乃湯'], coverage: '公式表の一乃湯・二乃湯・三乃湯・山里乃湯の各行', scopeNote: '温泉利用状況表の加温列は各行とも「無」。二乃湯・三乃湯は両行を確認して1表示項目へまとめた。加水や消毒の有無を意味しない', quote: '温泉利用状況／加温：一乃湯 無、二乃湯 無、三乃湯 無、山里乃湯 無（表の各行）', url: 'http://www.naf.co.jp/shojukan/onsentop.stm', checkedAt: '2026-10-18' }],
      circulation: [{ status: 'none', scope: 'baths', baths: ['古式風呂 一乃湯', '古式風呂 二乃湯・三乃湯', '山里乃湯'], coverage: '公式表の一乃湯・二乃湯・三乃湯・山里乃湯の各行', scopeNote: '温泉利用状況表の循環列だけを記録。ろ過単独・消毒はこの表では確認できない', quote: '温泉利用状況／循環：一乃湯 無、二乃湯 無、三乃湯 無、山里乃湯 無（表の各行）', url: 'http://www.naf.co.jp/shojukan/onsentop.stm', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-040': {
    scope: 'facility', baths: ['川岸露天風呂(混浴)', '女性専用川岸露天風呂', 'やすらぎの湯・太古の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「全ての浴槽が源泉かけ流しになっております」。同ページが川岸露天風呂(混浴)・女性専用川岸露天風呂・内湯(やすらぎの湯・太古の湯)を掲載している' },
    dilution: { water: 'for_temperature', note: '公式「温度が高めの為、入浴に適した温度にするための加水をしている源泉もあります」。どの浴槽かは未確認' },
    source: { url: 'http://www.myogaya.com/onsen.stm', checkedAt: '2026-10-18' }
  },
  'onsen-041': {
    scope: 'partial', baths: ['第三露天風呂', '第一露天風呂', '利き湯 ロマンの湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップ「お部屋のユニットバス以外の全ての湯船が源泉掛け流しです」。客室ユニットバスは例外として対象外。公式の温泉ページに載る第三露天風呂・第一露天風呂・利き湯 ロマンの湯(5つの湯船)に限って対応づけた' },
    dilution: { water: 'none', note: '公式「加温・加水は一切しておりません」(客室ユニットバス以外の全ての湯船)' },
    source: { url: 'http://www.naf.co.jp/kaniyu/', checkedAt: '2026-10-18' },
    treatment: {
      water: [{ status: 'none', scope: 'baths', baths: ['第三露天風呂', '第一露天風呂', '利き湯 ロマンの湯'], coverage: '客室ユニットバス以外の全ての湯船のうち、温泉ページに載る3浴場', scopeNote: '公式トップが「お部屋のユニットバス以外の全ての湯船が源泉掛け流しです。」に続けて「加温・加水は一切しておりません。」と書き、温泉ページの「加温も加水もしません」とも一致する(2026-10-18に再確認)。対象は客室ユニットバスを除く全湯船で、温泉ページには第一・第二・第三露天風呂、利き湯 ロマンの湯(5つの湯船)、カモシカの湯、貸切露天・内湯が載っている。3浴場はこの一覧に含まれる。ロマンの湯は5つの小浴槽を1浴場群として扱う。かぶり湯用の設備・客室ユニットバスは含めない。源泉の量や混合での温度調整は加水とは別', quote: 'お部屋のユニットバス以外の全ての湯船が源泉掛け流しです。加温・加水は一切しておりません。', url: 'http://www.naf.co.jp/kaniyu/', checkedAt: '2026-10-18' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['第三露天風呂', '第一露天風呂', '利き湯 ロマンの湯'], coverage: '客室ユニットバス以外の全ての湯船のうち、温泉ページに載る3浴場', scopeNote: '公式トップが「お部屋のユニットバス以外の全ての湯船が源泉掛け流しです。」に続けて「加温・加水は一切しておりません。」と書き、温泉ページの「加温も加水もしません」とも一致する(2026-10-18に再確認)。対象は客室ユニットバスを除く全湯船で、温泉ページには第一・第二・第三露天風呂、利き湯 ロマンの湯(5つの湯船)、カモシカの湯、貸切露天・内湯が載っている。3浴場はこの一覧に含まれる。ロマンの湯は5つの小浴槽を1浴場群として扱う。かぶり湯用の設備・客室ユニットバスは含めない', quote: 'お部屋のユニットバス以外の全ての湯船が源泉掛け流しです。加温・加水は一切しておりません。', url: 'http://www.naf.co.jp/kaniyu/', checkedAt: '2026-10-18' }]
    }
  },
  'onsen-042': {
    scope: 'facility', baths: ['雪見の湯', '滝見の湯', '石楠花の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「当館自慢の源泉は、100%自然湧出のかけ流しです」。同じ段落が「すべての浴槽へ引湯している」と書き、雪見の湯・滝見の湯・石楠花の湯の3つの野天風呂が同ページに載っている' },
    dilution: { water: 'unknown', note: '日本秘湯を守る会は加水ありと記載するが、対象の浴槽・季節が不明。公式は加水について書いていない。加温も未判定: 公式の温泉説明欄は「高温泉なので、ボイラーなどによる追い炊きをしていません。」と書くが、これは追い炊き(再加熱)の否定で、給湯の途中での加温までは否定できないため、加温なしとは扱わない' },
    source: { url: 'https://www.8tyo-no-yu.co.jp/spa/', checkedAt: '2026-10-18' }
  },
  'onsen-043': {
    scope: 'partial', baths: ['高尾の湯(渓流露天風呂)'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式ページの説明文「渓流沿いのにごり湯源泉掛け流しの露天風呂」が渓流露天風呂を名指しし、温泉ページで高尾の湯の渓流露天風呂と対応する。邯鄲の湯・宝の湯は個別のかけ流しの記載がなく、施設全体の「完全放流式掛け流し」からは広げない(旅行サイトに否定の記載もあり未確認)' },
    dilution: { water: 'for_temperature', note: 'JR東日本は宝の湯の夏季加水と、高尾の湯・邯鄲の湯の季節による加温を記載。季節・旧資料との食い違いがあり、源生の湯は保留' },
    source: { url: 'https://gensenkan.com/question.htm', checkedAt: '2026-10-18' }
  },
  'onsen-044': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本温泉協会の浴場紹介「41℃から48℃まで温度によって分けられた６槽（女子は46℃までの５つ）厳しく管理された源泉かけ流しのお湯と…」と基本情報「掛け流し浴槽: 有」。「源泉かけ流し」が男湯6槽・女湯5槽のどれを指すかは文章で明示されておらず、浴槽の記載もないため、施設カードだけにして個々の湯には付けない。公式の記載ではない。かぶり湯用の設備は対象外' },
    dilution: { water: 'unknown' },
    source: { url: 'https://www.spa.or.jp/search_f/detail_f/?F_ID=1685', checkedAt: '2026-10-18' },
    nonBathing: [{ name: 'かぶり湯', reason: 'かぶり湯用の設備は全身を湯に浸す入浴用の浴槽ではないため認定の対象外' }]
  },
  'onsen-045': {
    scope: 'partial', baths: ['露天の湯', 'たいようの湯', 'ひのきの湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式FAQ「すべての浴槽は源泉掛け流し100%の温泉です」。同FAQが本館の露天の湯・ひのきの湯・たいようの湯を列挙している。別館保養の館など本館の3浴場以外には広げない' },
    dilution: { water: 'unknown', note: '旧記事のひのきの湯の無加温、冬季加温、旅行サイトの露天の湯の加温の記載が食い違い、未確認' },
    source: { url: 'https://www.itamuro-daikokuya.com/faq1/', checkedAt: '2026-10-18' },
    nonBathing: [{ name: '黄土浴アタラクシア', reason: '黄土浴の設備は全身を湯に浸す入浴用の浴槽ではないため認定の対象外' }]
  },
  'onsen-060': {
    scope: 'partial', baths: ['月見の湯', 'ほんやらの湯（露天）', '山の湯・里の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「露天風呂「月見の湯」では、効能豊かな源泉掛け流しの湯」「露天風呂は「源泉掛け流し」、内湯は「新湯注入循環方式」」「貸切風呂の山の湯・里の湯…「源泉掛け流しの湯」」。ほんやらの湯は露天風呂だけが対象で、循環式の内湯には広げない' },
    dilution: { water: 'added', note: '公式「当館ではすべての浴槽に加水しております」。月見の湯の旧記事(2015年・第三者)の極寒期加温は改修前で、現行の加温有無は未確認' },
    source: { url: 'https://chitose.tv/bath/', checkedAt: '2026-10-19' },
    treatment: {
      water: [{ status: 'yes', scope: 'baths', baths: ['月見の湯', 'ほんやらの湯（露天）', '山の湯・里の湯'], coverage: '通常の温泉浴槽(月見の水風呂は対象外)', scopeNote: '公式の全浴槽加水と引湯先の列挙を照合し、3群とも列挙範囲内', quote: '当館ではすべての浴槽に加水しております。', url: 'https://chitose.tv/bath/', checkedAt: '2026-10-19' }]
    }
  },
  'onsen-061': {
    scope: 'partial', baths: ['したの湯', 'うえの湯', 'おくの湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「大浴場」ページが共同浴場3つ(したの湯・うえの湯・おくの湯)を挙げ「栃尾又一号泉/源泉100％かけ流し」と記載。別の自在館一号泉を使う貸切風呂には広げない' },
    dilution: { water: 'unknown', note: '主浴槽は「加温せずそのまま湯船へ」(上がり湯は加温)とある一方、湯守のポリシーに冬季は浴槽底の不凍液配管で温める説明があり併存(不凍液の循環は温泉水の循環とは別)。無加水も現行の浴槽別には未確認のため、源生の湯は保留' },
    source: { url: 'https://www.jizaikan.jp/furo.html', checkedAt: '2026-10-19' }
  },
  'onsen-054': {
    scope: 'partial', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「ランプの湯」「源泉かけ流しで、冷泉のままの湯と加熱泉の２つの湯船があり」。かけ流しの記載は冷泉槽の部分範囲で、加熱泉の槽には循環併用の説明(JR東日本)があるため、ランプの湯の全体がかけ流しとは断定しない。浴場群全体に見えないよう、個々の湯には波を付けず施設カードだけにする。四季の湯・雲上の野天風呂は個別のかけ流しの記載が未確認' },
    dilution: { water: 'unknown', note: 'ランプの湯・四季の湯は冷泉(源泉のまま)と加熱泉の2槽で、槽ごとに条件が異なる。冷泉槽と加熱槽の条件は合成しない。野天風呂の無加水は未確認' },
    source: { url: 'https://www.takamine.co.jp/about/hot-springs/', checkedAt: '2026-10-19' }
  },
  'onsen-055': {
    scope: 'partial', baths: ['大浴場（内湯）', '大浴場（露天風呂）', '源泉かけ流し貸切風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「源泉近くの大浴場、庭園内にある木漏れ日の貸切風呂。いずれも源泉かけ流しとなっております。」大浴場の内湯・露天と貸切の3群に対応。非循環・無加水・無加温まで保証する記載ではない' },
    dilution: { water: 'unknown', note: '予約サイト(一休)は大浴場のかけ流しなし・加温、JTBは加温循環併用と無加水無加温放流の欄を併記し矛盾する。公式のかけ流しを優先しつつ、加水・加温・循環は温度別槽との対応が不明のため保留' },
    source: { url: 'https://nakadanasou.com/spa/', checkedAt: '2026-10-19' }
  },
  'onsen-056': {
    scope: 'facility', baths: ['男女別内湯', '露天風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「自家源泉掛け流しの奈良屋の湯。男女別内湯と露天風呂があります。」地域の外湯には広げない。「自然湧出」は足元湧出ではない' },
    dilution: { water: 'for_temperature', note: '公式「管理上季節により加水する場合もございます。」どちらの浴槽がいつ加水するかは未確認のため、個別の加水規則は付けず源生の湯は保留' },
    source: { url: 'https://nozawa-naraya.jp/hot_spring/', checkedAt: '2026-10-19' }
  },
  'onsen-057': {
    scope: 'partial', baths: ['湯元館（龍神の湯・薬師の湯）', '鬼ケ城 野天風呂', '仙人の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「当館の大浴場、露天・野天風呂、貸切風呂はすべて、自家源泉からの源泉直引き、かけ流しの湯です。」湯元館・鬼ケ城・仙人の湯の3群に限り、別館・煤香庵・客室の浴槽へは広げない' },
    dilution: { water: 'unknown', note: '公式は続けて「ご入浴の最適温にするために加温しております」と記載(加温あり)。加水・循環・ろ過・消毒は未確認' },
    source: { url: 'https://www.shirahone.net/hotspring', checkedAt: '2026-10-19' },
    treatment: {
      heating: [{ status: 'yes', scope: 'baths', baths: ['湯元館（龍神の湯・薬師の湯）', '鬼ケ城 野天風呂', '仙人の湯'], coverage: '大浴場・露天野天風呂・貸切風呂', scopeNote: '直前の大浴場・露天野天・貸切の3種すべての説明に続く文。温度だけからの推定ではない', quote: 'なお、ご入浴の最適温にするために加温しております。', url: 'https://www.shirahone.net/hotspring', checkedAt: '2026-10-19' }]
    }
  },
  'onsen-058': {
    scope: 'partial', baths: ['客室露天風呂（朝霧草・小町草）'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式客室紹介「源泉掛け流し展望露天風呂付のお部屋『朝霧草』と『小町草』」「お部屋の露天風呂には源泉かけ流し温泉が注ぎ」。客室露天だけで、展望大浴場・地上の星空(貸切)には広げない' },
    dilution: { water: 'unknown', note: '客室露天・共用浴場とも無加水・無加温の明示は未確認。サウナは源生の湯の対象外設備' },
    source: { url: 'https://nanakusanoyu.net/guestroom.html', checkedAt: '2026-10-19' },
    nonBathing: [{ name: 'サウナ', reason: 'サウナは全身を湯に浸す入浴用の浴槽ではないため認定の対象外' }]
  },
  'onsen-065': {
    scope: 'partial', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「塩化物泉と硫酸塩泉の2つの源泉が混ざったお湯です。湧出量は毎分360リットルと豊富で源泉掛け流しです。」泉質を説明する施設総論で、男性露天・女性露天・大浴場のどれに当たるかは明示されていないため、施設カードだけにして個々の湯には付けない' },
    dilution: { water: 'unknown', note: '加水・加温・循環・ろ過・消毒は未確認' },
    source: { url: 'https://www.oomaki.jp/hotspring/', checkedAt: '2026-10-19' }
  },
  'onsen-066': {
    scope: 'partial', baths: ['男女別の展望内湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉案内「白く濁る硫黄の香りの100%掛け流しのお湯が、1日の疲れを温かく癒してくれます。」男女別の展望内湯を特定した説明' },
    dilution: { water: 'none', note: '公式「源泉は地獄谷にあり、無加水・無加温、男女別の展望内湯が一つずつ。」ろ過・循環・消毒は未確認(未確認を「なし」とは扱わない)' },
    source: { url: 'https://mikuri.com/onsen/', checkedAt: '2026-10-19' },
    treatment: {
      water: [{ status: 'none', scope: 'baths', baths: ['男女別の展望内湯'], coverage: '男女別の展望内湯', scopeNote: '公式温泉案内の冒頭が男女別の展望内湯を特定して「無加水・無加温」と述べ、続く「100%掛け流し」の文も同じ浴場を指す', quote: '源泉は地獄谷にあり、無加水・無加温、男女別の展望内湯が一つずつ。', url: 'https://mikuri.com/onsen/', checkedAt: '2026-10-19' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['男女別の展望内湯'], coverage: '男女別の展望内湯', scopeNote: '公式温泉案内の冒頭が男女別の展望内湯を特定して「無加水・無加温」と述べ、続く「100%掛け流し」の文も同じ浴場を指す', quote: '源泉は地獄谷にあり、無加水・無加温、男女別の展望内湯が一つずつ。', url: 'https://mikuri.com/onsen/', checkedAt: '2026-10-19' }]
    }
  },
  'onsen-067': {
    scope: 'partial', baths: ['天然洞窟野天風呂', '大浴場'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式温泉ページ「天然の洞窟を活用した源泉掛け流しの混浴露天風呂」(天然洞窟野天風呂)、「湯船からあふれ出るたっぷりとした掛け流しのお湯が自慢です。」(大浴場の項)。蓮華の湯は浴槽別の記載が確認できないため個別の波は付けない' },
    dilution: { water: 'unknown', note: '公式ページ間に矛盾がある: 公式LPは「加水・加温・循環を行わない」、同じ公式ページに「入浴に適した温度にするため、泉質を損なわない範囲で加水する場合がございます」の注記。適用浴槽・時季が不明なため加水の規則は作らず、源生の湯は認定しない' },
    source: { url: 'https://www.ogawaonsen.co.jp/spa/', checkedAt: '2026-10-19' }
  },
  'onsen-001': {
    scope: 'facility', baths: ['上の湯', '下の湯', '混浴露天風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '施設公式サイトからリンクされた予約ページのFAQ「自噴している源泉を１００％かけ流しで浴槽に注いでおります。」施設総論で、浴槽名の列挙はない。「自噴」は足元湧出を意味しない' },
    perBathEvidence: { type: 'third_party', confidence: 'third_party_reported', note: '個別の湯(上の湯・下の湯・混浴露天風呂)は第三者資料による判定。青森県観光情報サイト「５つの源泉、２つの内風呂、そして露天風と計３つの異なる温泉があります。そのすべてが源泉かけ流し。」(北海道の知内温泉、住所・名称が一致)、JR東日本「すべての湯船で源泉かけ流し」(上の湯・下の湯・混浴露天風呂を紹介する知内温泉旅館のページ)。施設公式の浴槽別の記載ではない。上記3浴場以外へは広げない' },
    dilution: { water: 'unknown', note: '公式予約FAQ「加水等はお客様にお任せしていますので入りやすい温度で」と、入浴者による加水を容認している。常時加水とも無加水とも断定せず、浴槽別・季節別の加水は未確認。加温なしの明文もなく、高温の源泉・自噴・100%からは推定しない。循環・ろ過・消毒は未確認' },
    source: { url: 'https://siriuchionsen.booking.chillnn.com/', checkedAt: '2026-10-19' }
  },
  'onsen-068': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「５つの源泉」ページ「５つの源泉は全て天然ラジウム泉100％のかけ流しです」。施設の源泉全体についての記述で、浴槽名の列挙はないため、個々の湯(代表的な湯)へは広げない。' },
    dilution: { water: 'unknown', note: '公式ページに加水の記載はない。湯窪の湯は泉温が低いため27〜32℃に加温すると明記。他の浴槽の加温の有無は記載がない。' },
    source: { url: 'https://www.furoukaku.jp/onsen.php', checkedAt: '2026-10-22' }
  },
  'onsen-069': {
    scope: 'facility', baths: ['総桧風呂', '石造りの露天風呂', '木造りの露天風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '源泉名「奈良田温泉 七不思議の湯」。公式「七不思議の湯」ページ「浴槽への給湯：源泉100％かけ流し、加水なし（熱交換により温度調節）」「浴槽の数：総桧風呂（内湯）男女各１　露天風呂（石造り／木造り）　男女各１」。同じ表で全浴槽を列挙しており、宿泊プランのページも「こだわりの24時間源泉かけ流し！」と記載' },
    dilution: { water: 'none', note: '公式「加水なし（熱交換により温度調節）」。加温の有無は明記されていない。熱交換による温度調節は季節によって湯温を上げる場合も考えられるため、年間を通じた無加温とは扱わない(加温の規則は付けず未確認)。循環・ろ過・消毒は未確認。毎日清掃・完全換水(公式)' },
    source: { url: 'https://r.goope.jp/shiranekan/free/nanafushiginoyu', checkedAt: '2026-11-02' },
    treatment: {
      water: [{ status: 'none', scope: 'all', coverage: '総桧風呂(内湯)男女各1・露天風呂(石造り/木造り)男女各1', scopeNote: '公式の源泉表で「浴槽への給湯」の行が加水なしと述べ、同じ表の「浴槽の数」が施設の全浴槽を列挙している', quote: '浴槽への給湯：源泉100％かけ流し、加水なし（熱交換により温度調節）', url: 'https://r.goope.jp/shiranekan/free/nanafushiginoyu', checkedAt: '2026-11-02' }]
    }
  },
  'onsen-070': {
    scope: 'partial', baths: ['若鹿の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの若鹿（わか）の湯の欄「源泉 ： 白旗源泉（100％源泉掛け流し）」(男女別浴場1・地下一階・内湯のみ)。公式Q&Aも「およそ43℃ほど、100％源泉掛け流しです」。Q&Aに出てくる貸切風呂ひょうたんは浴槽別の記載がなく「お水で埋められる」とあるため、かけ流しを広げない' },
    dilution: { water: 'unknown', note: '公式は「お湯の温度を少し熱め四十三度ほどにしてあります」「かけ流しの源泉は五十度以上」と書くが、温度を下げる方法(加水の有無)は書かれていない。加温の記載もない。加水・加温とも未確認のため規則は付けず、源生の湯は判定しない。循環・ろ過・消毒は未確認' },
    source: { url: 'https://yamamotokan.com/%e6%b8%a9%e6%b3%89/', checkedAt: '2026-11-03' }
  },
  'onsen-071': {
    scope: 'facility', baths: ['露天風呂', '大浴場'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「お風呂」ページ「湯本館のお風呂は24時間ご利用いただける、こだわりの源泉掛け流しです。」に続けて露天風呂(貸切制)と大浴場(時間で男女入替)を紹介し、露天風呂の項も「贅沢な源泉掛け流しを堪能」と記載。客室の部屋風呂は代表的な湯に載せていない' },
    dilution: { water: 'none', note: '公式には加水・加温の記載がない。日本温泉協会の施設紹介「温泉は無色透明、全て加温加水無しで、掛け流し」、日本秘湯を守る会の宿詳細「加水・加温・減温の有無: 加水・加温なし」(いずれも第三者資料)。循環・ろ過・消毒は未確認' },
    source: { url: 'https://www.yumotokan-izu2019.com/hot_springs', checkedAt: '2026-11-03' },
    treatment: {
      water: [{ status: 'none', scope: 'all', evidenceType: 'third_party_reported', coverage: '全浴槽(日本温泉協会「全て加温加水無し」)', scopeNote: '日本温泉協会の施設紹介が「全て加温加水無しで、掛け流し」と施設の全浴槽を対象に書き、日本秘湯を守る会の宿詳細も「加水・加温なし」。公式の「お風呂は…源泉掛け流し」(露天風呂・大浴場)と矛盾しない。公式自身の加水・加温の記載はない', quote: '温泉は無色透明、全て加温加水無しで、掛け流し', url: 'https://www.spa.or.jp/search_f/detail_f/?F_ID=1011', checkedAt: '2026-11-03' }],
      heating: [{ status: 'none', scope: 'all', evidenceType: 'third_party_reported', coverage: '全浴槽(日本温泉協会「全て加温加水無し」)', scopeNote: '日本温泉協会の施設紹介が「全て加温加水無しで、掛け流し」と施設の全浴槽を対象に書き、日本秘湯を守る会の宿詳細も「加水・加温なし」。公式の「お風呂は…源泉掛け流し」(露天風呂・大浴場)と矛盾しない。公式自身の加水・加温の記載はない', quote: '温泉は無色透明、全て加温加水無しで、掛け流し', url: 'https://www.spa.or.jp/search_f/detail_f/?F_ID=1011', checkedAt: '2026-11-03' }]
    }
  },
  'onsen-072': {
    scope: 'facility', baths: ['男湯（野天風呂）', '女湯（野天風呂）', '貸切風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「山の家とは」「山の家の湯は、自噴・源泉掛け流しです。」、貸切風呂のページ「野天風呂山の家の温泉は、すべて掛け流しです。」「もちろん、こちらも自噴・源泉掛け流しです。」施設の全浴槽(男湯・女湯の野天風呂と貸切風呂)が対象' },
    dilution: { water: 'none', note: '公式トップ「自噴している温泉を、空気に触れさせず、加温や加水をせず、そのままの湯をお客様に楽しんでいただけることです。」循環・ろ過・消毒は未確認' },
    source: { url: 'https://notenburo.jp/about/', checkedAt: '2026-11-03' },
    treatment: {
      water: [{ status: 'none', scope: 'all', coverage: '施設の温泉すべて(男湯・女湯の野天風呂、貸切風呂)', scopeNote: '公式トップの「私たちの自慢」として施設の温泉全体について述べ、貸切風呂のページも「野天風呂山の家の温泉は、すべて掛け流し」と全浴槽を対象にしている', quote: '自噴している温泉を、空気に触れさせず、加温や加水をせず、そのままの湯をお客様に楽しんでいただけることです。', url: 'https://notenburo.jp/', checkedAt: '2026-11-03' }],
      heating: [{ status: 'none', scope: 'all', coverage: '施設の温泉すべて(男湯・女湯の野天風呂、貸切風呂)', scopeNote: '公式トップの「私たちの自慢」として施設の温泉全体について述べ、貸切風呂のページも「野天風呂山の家の温泉は、すべて掛け流し」と全浴槽を対象にしている', quote: '自噴している温泉を、空気に触れさせず、加温や加水をせず、そのままの湯をお客様に楽しんでいただけることです。', url: 'https://notenburo.jp/', checkedAt: '2026-11-03' }]
    }
  },
  'onsen-073': {
    scope: 'partial', baths: ['観音プリンシプル'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「観音プリンシプル」ページ「pH9.5の強アルカリ性・超軟水の『うぶ肌の湯』を100％源泉かけ流しで堪能」、日帰り温泉ページ「100％源泉かけ流しの美肌の湯」。日帰り温泉の観音プリンシプルについての記述で、宿泊者専用のガラティア観音乃湯・客室風呂へは個別に広げない(施設名「自家源泉かけ流しの宿」は総称)' },
    dilution: { water: 'unknown', note: '公式・日本温泉協会とも加水・加温の記載はない(源泉温度52℃)。加水・加温とも未確認のため規則は付けず、源生の湯は保留。循環・ろ過・消毒は未確認' },
    source: { url: 'https://www.kannon-onsen.com/hotspring/prin/', checkedAt: '2026-11-03' }
  },
  'onsen-074': {
    scope: 'facility', baths: ['殿方展望ひのき風呂', 'ご婦人展望風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式よくある質問「当館の大浴場は男女別の内風呂のみとなっており、「貸切風呂」「露天風呂」はございません。大浴場の内風呂は、いわき湯本の源泉かけ流し湯としてご利用いただいております。」公式予約サイト「松柏館ではいわき湯本の天然源泉を贅沢に引き込み、源泉掛け流しの湯としてお楽しみいただいております。」男女の展望風呂が対象で、温泉の出る客室の内風呂へは広げない' },
    dilution: { water: 'unknown', note: '公式「温泉」ページに「当館では湯加減の調節に一滴の水も使ってはおりません。」とあるが、掲載時期が不明で現在の運用を確認できていないため、確認済みとしない。加温・循環・ろ過・消毒は公式に記載がない(個人の入浴記には加水・加温なしや消毒ありの記述があるが採用しない)。規則は付けず、源生の湯は保留' },
    source: { url: 'http://www.syouhakukan.com/faq.html', checkedAt: '2026-11-05' }
  },
  'onsen-075': {
    scope: 'partial', baths: ['大浴場', '野趣露天風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページ「温泉本来のパワーがわかるよう、循環せず掛け流しています。」公式予約サイトのプラン説明「★大浴場 天然温泉掛け流し。露天風呂もございますので、夜空を見ながらのんびり入浴できます。」大浴場と露天風呂の記述で、続けて別項目で書かれる貸切風呂には掛け流しの記載がないため広げない' },
    dilution: { water: 'unknown', note: '公式予約サイトのプラン説明に宿の方針として「加水無し・加温無し・循環無し・消毒剤を入れない」とあるが、浴槽別の記載ではない。公式「温泉」ページに加水・加温の記載はなく、英語版は適温まで冷ますと書くが方法は不明。貸切風呂の加水の有無も確認できないため、加水・加温の規則は付けず、源生の湯は保留。循環なしは公式「循環せず掛け流しています」、ろ過の語は公式に記載がない' },
    source: { url: 'https://koito-inn.co.jp/onsen.htm', checkedAt: '2026-11-05' },
    treatment: {
      disinfection: [{ status: 'none', scope: 'all', coverage: '施設の温泉', scopeNote: '公式「温泉」ページが施設の温泉全体について述べている', quote: '温泉の効能を中和してしまう塩素系薬剤による消毒をしません。', url: 'https://koito-inn.co.jp/onsen.htm', checkedAt: '2026-11-05' }]
    }
  },
  'onsen-076': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'スルガ銀行「井伊部長の温泉グルメ探訪」(取材2013年7月)「源泉の温度は26.3℃」「加温はしていますが」「源泉かけ流しの天然温泉」。ニフティ温泉も掛け流しに分類。伊東市の公式観光ガイドの東海館のページにかけ流しの記載はなく、るるぶ&more.は「源泉かけ流し：なし」と記載して資料が食い違う。施設全体の第三者記述のため、大浴場・小浴場へは個別に広げない' },
    dilution: { water: 'unknown', note: '加水の有無は公式に記載がなく未確認。循環・消毒は公式に記載がない。個人の入浴記(大露天風呂の日記、2024年)に「加温はされていますが、循環消毒なしの源泉かけ流し」とあり、循環ろ過なしはこの個人の記録が根拠で、公式・第三者団体の資料ではない' },
    source: { url: 'https://onsen.surugabank.co.jp/higashiizu/1718.html', checkedAt: '2026-11-06' },
    treatment: {
      heating: [{ status: 'yes', scope: 'all', evidenceType: 'third_party_reported', coverage: '施設の温泉', scopeNote: 'スルガ銀行の取材記事が施設の温泉全体について加温を述べており、個人の入浴記も源泉温度が低いため加温と書く。公式の記載はない。加温ありのため源生の湯の対象外', quote: '源泉の温度は26.3℃。加温はしていますが、源泉かけ流しの天然温泉です。', url: 'https://onsen.surugabank.co.jp/higashiizu/1718.html', checkedAt: '2026-11-06' }]
    }
  },
  'onsen-077': {
    scope: 'facility', baths: ['男女別の内風呂', '貸切温泉'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: "公式トップ「毎分100リットルを超える100％自家源泉かけ流しの温泉」。公式英語版「Our fresh & pristine onsen water is provided directly from K's House's own sources and continuously overflow from the bathtubs 24hours a day, 365 days a year.」公式FAQに内風呂のみとあり、公式の設備欄に貸切温泉がある" },
    perBathEvidence: { type: 'third_party', confidence: 'third_party_reported', note: '公式は浴槽別に書いていない。純温泉協会の掲載(2021年)が男性用浴室・女性用浴室・貸切風呂の3浴槽とも純温泉A(加水なし、加温なし、循環ろ過なし、消毒なし、入浴剤なし)としており、個別の湯への適用はこの第三者資料による' },
    dilution: { water: 'none', note: '公式の分析書ページ「Adding water nil」「Additional Heating nil」「Circulating Filtration nil」。公式英語版「Our onsen temperature is controlled by mixing two natural spring sources at different temperatures. Absolutely no water is pumped from a tap into the tub.」温度の異なる2本の自家源泉の混合で、真水の加水ではない。泉質は公式の分析書ページのCalcium Sodium - Chloride Spring(イオン当量比はカルシウム51.65%、ナトリウム42.48%)と純温泉協会の記載に合わせてカルシウム・ナトリウム－塩化物温泉とする。公式トップの「ナトリウム・カルシウム塩化物泉」は順序が異なる' },
    source: { url: 'https://kshouse.jp/ito-e/ito-topics_e/ito-news_20150601.html', checkedAt: '2026-11-06' },
    treatment: {
      water: [{ status: 'none', scope: 'all', coverage: '施設の温泉すべて(男女別の内風呂、貸切温泉)', scopeNote: '公式の分析書ページが施設の温泉について加水なしと書き、公式英語版も浴槽への水道水の注入を否定している。個別の浴槽は純温泉協会の3浴槽とも純温泉Aとする掲載で補う', quote: 'Absolutely no water is pumped from a tap into the tub.', url: 'https://kshouse.jp/ito-e/ito-topics_e/ito-news_20150601.html', checkedAt: '2026-11-06' }],
      heating: [{ status: 'none', scope: 'all', coverage: '施設の温泉すべて(男女別の内風呂、貸切温泉)', scopeNote: '公式の分析書ページが施設の温泉について加温なしと書く。個別の浴槽は純温泉協会の3浴槽とも純温泉Aとする掲載で補う', quote: 'Additional Heating nil', url: 'https://kshouse.jp/ito-e/ito-topics_e/ito-topics_20171231.html', checkedAt: '2026-11-06' }],
      disinfection: [{ status: 'none', scope: 'all', coverage: '施設の温泉', scopeNote: '公式英語版が施設の温泉全体について、循環・ろ過をしておらず塩素消毒を必要としないと書く', quote: 'non-circulated, non-filtered, 100% pure onsen water needs NO sterilization process by chlorine.', url: 'https://kshouse.jp/ito-e/ito-topics_e/ito-news_20150601.html', checkedAt: '2026-11-06' }]
    }
  },
  'onsen-078': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '共同通信のコラム(温泉ソムリエ小松歩、2024年7月2日)が内湯と4つの野天風呂の合計5カ所を挙げて「もちろん、すべて「源泉掛け流し」で楽しむことができます。」と書き、末尾の温泉データに「◆掛け流し」とある。公式にかけ流しの記載はない。第三者資料の記述のため施設単位で登録し、個々の浴槽へは広げない' },
    dilution: { water: 'unknown', note: '同じコラムの温泉データは「加水：あり、なし／加温：なし／循環：なし／消毒：なし」で、浴槽別の対応が書かれていない。新潟県の観光サイトは総湯を「温泉の熱と成分が吹き出ているところに水を当てて温泉にしている」と書き、個人の入浴記(温泉奉行所、2020年)は仙気ノ湯で「熱ければ黒いホースから出る水で加水調整します」と書く。浴槽別の加水が確定しないため、加水・加温の規則は付けず、源生の湯は認定しない。非循環の根拠は上のコラムの「循環：なし」で、第三者資料。公式に記載はない' },
    source: { url: 'https://ovo.kyodo.co.jp/column/a-1984793', checkedAt: '2026-11-07' }
  },
  'onsen-079': {
    scope: 'partial', baths: ['大岩の湯', '小岩の湯', '露天風呂', '酸性湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「天然温泉」ページ「山の頂（いただき）近くから引かれた、2種類の源泉掛け流し天然温泉」に続けて、大岩の湯・小岩の湯・露天風呂(源泉：凌雲閣2号井)と酸性湯(源泉：凌雲閣1号井、大岩・小岩に一つずつ)を源泉名つきで紹介している。個人の入浴記(2024年)にある加温循環方式の気泡湯(休止中)は公式の紹介になく対象外のため、scopeはpartial' },
    dilution: { water: 'unknown', note: '公式に加水・加温・循環の記載はない。かみふらの十勝岳観光協会と大雪カムイミンタラDMOの施設紹介は「かけ流し式　加水無し・加温無し」と書くが、泉質はカルシウム・ナトリウム－硫酸塩泉(凌雲閣2号井に当たる)の記載だけで浴槽別ではない。ニフティ温泉の施設紹介「2種類の源泉はいずれも加温、加水、循環を一切しておりません」も施設単位の第三者資料。浴槽別に無加水・無加温・非循環を確認できないため規則は付けず、源生の湯は保留' },
    source: { url: 'https://www.ryounkaku.jp/onsen', checkedAt: '2026-11-08' }
  },
  'onsen-081': {
    scope: 'facility', baths: ['大浴場'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップ・効能ページ「弱アルカリ性単純温泉、日本一黒い湯植物性（フミン）モール温泉です。源泉100％掛け流し」。施設紹介ページの大浴場の項「日本一黒い湯の源泉掛け流しを満々とたたえた大浴場。」家族風呂には個別の掛け流しの記載がないため広げない' },
    dilution: { water: 'unknown', note: '公式に加水・加温・循環の記載はない。青森県観光情報サイトの特集(2024年)は施設について「無加温・無加水の掛け流し」と書き、施設紹介の家族風呂情報に「加水　不可」とあるが、いずれも第三者資料で、大浴場について無加水・無加温・非循環を浴槽別に示すものではない。規則は付けず、源生の湯は保留' },
    source: { url: 'http://www.touhoku-onsen.com/sisetu.html', checkedAt: '2026-11-08' }
  },
  'onsen-082': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '豊富温泉の湯治情報サイト「ミライノトウジ」の入浴施設一覧で、ニュー温泉閣ホテルの「料金・入浴設備」欄に「■源泉掛け流し」。公式サイトにかけ流しの記載はない。施設単位の第三者資料のため、個々の浴槽へは広げない' },
    dilution: { water: 'unknown', note: '公式に加水・加温・循環の記載はない。温泉情報サイト(温泉ニア)や個人の宿泊記に「加温あり、加水なし、循環なし、消毒なし」の記載があるが、浴槽別ではなく公式でもない。源泉の泉温は公式の分析情報で混合槽31.8℃。規則は付けず、源生の湯は認定しない' },
    source: { url: 'https://toyotomi-onsen.com/hotspring', checkedAt: '2026-11-08' }
  },
  'onsen-083': {
    scope: 'facility', baths: ['殿湯', '姫湯', '福寿', '長寿'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの見出し「源泉掛け流し」「源泉かけ流し100％の「黄金の湯」を思うままにご堪能ください。」の下に、大浴場の殿湯(内湯風呂・露天風呂)・姫湯(露天風呂・内湯風呂)と、ご宿泊者専用風呂の福寿(露天風呂・内湯風呂)・長寿(露天風呂・内湯風呂・壺風呂)を紹介し、「松代荘の源泉 3つの特徴」で「加熱せず、加水せず、循環ろ過せず。涌きたて、生まれたての源泉、正真正銘の100％かけ流し、豊富な湯量を、湯船にちょうど良く満たす徹底管理があってこその贅沢です。」と書く。公式のよくある質問も「天然温泉100％源泉かけ流しの温泉です」' },
    dilution: { water: 'none', note: '公式「温泉」ページ「加熱せず、加水せず、循環ろ過せず。涌きたて、生まれたての源泉、正真正銘の100％かけ流し、豊富な湯量を、湯船にちょうど良く満たす徹底管理があってこその贅沢です。」。施設の温泉と湯船全体についての記述で、紹介されている4つの浴場(殿湯・姫湯・福寿・長寿)すべてに当たる。湯口では無色透明で、空気に触れて黄金色に変わる(公式のよくある質問)。消毒の有無は公式に記載がない' },
    source: { url: 'https://www.matusirosou.com/onsen/', checkedAt: '2026-11-08' },
    treatment: {
      water: [{ status: 'none', scope: 'all', coverage: '施設の温泉すべて(大浴場の殿湯・姫湯、宿泊者専用の福寿・長寿)', scopeNote: '公式「温泉」ページの「松代荘の源泉 3つの特徴」が源泉と湯船全体について加水・加熱・循環ろ過をしないと書き、同じページが4つの浴場をすべて源泉かけ流しとして紹介している', quote: '加熱せず、加水せず、循環ろ過せず。涌きたて、生まれたての源泉、正真正銘の100％かけ流し、豊富な湯量を、湯船にちょうど良く満たす徹底管理があってこその贅沢です。', url: 'https://www.matusirosou.com/onsen/', checkedAt: '2026-11-08' }],
      heating: [{ status: 'none', scope: 'all', coverage: '施設の温泉すべて(大浴場の殿湯・姫湯、宿泊者専用の福寿・長寿)', scopeNote: '公式「温泉」ページの「松代荘の源泉 3つの特徴」が源泉と湯船全体について加水・加熱・循環ろ過をしないと書き、同じページが4つの浴場をすべて源泉かけ流しとして紹介している', quote: '加熱せず、加水せず、循環ろ過せず。涌きたて、生まれたての源泉、正真正銘の100％かけ流し、豊富な湯量を、湯船にちょうど良く満たす徹底管理があってこその贅沢です。', url: 'https://www.matusirosou.com/onsen/', checkedAt: '2026-11-08' }]
    }
  },
  'onsen-084': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式の料金ページ「午後 11:30 ～ 午前 5:00（源泉かけ流しの温泉を張り替えるため）」。入浴できない時間の理由として施設の温泉全体について書かれており、浴槽ごとの記載ではないため、個々の湯へは広げない' },
    dilution: { water: 'unknown', note: '公式に加水・加温・循環の記載はない。源生の湯は今回は判定しない' },
    source: { url: 'https://www.kurikomasanso.com/ryokin.html', checkedAt: '2026-11-08' }
  },
  'onsen-085': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページ「心も体もあたたまる源泉かけ流し天然温泉。」施設の温泉全体についての記述で、大浴場・貸切露天風呂など浴槽ごとの記載ではないため、個々の湯へは広げない' },
    dilution: { water: 'unknown', note: '公式に加水・加温・循環の記載はない(泉温35.0°C)。浴槽別に無加水・無加温・非循環を確認できないため規則は付けず、源生の湯は認定しない' },
    source: { url: 'https://kawashimaryokan.co.jp/spa', checkedAt: '2026-11-08' }
  },
  'onsen-086': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'ニッポン旅マガジンの黒湯温泉の紹介(2026年11月更新)「湯は酸性硫黄泉と単純硫化水素泉（源泉は複数あり、加水源泉かけ流しで使われています）。」公式サイトにかけ流しの記載はない。施設単位の第三者資料のため、個々の浴槽へは広げない' },
    dilution: { water: 'added', note: '同じ紹介に「加水源泉かけ流し」とある(第三者資料、浴槽別ではない)。公式に加水・加温・循環の記載はない。源生の湯は判定しない' },
    source: { url: 'https://tabi-mag.jp/ak0034/', checkedAt: '2026-11-08' }
  },
  'onsen-087': {
    scope: 'partial', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '日本温泉協会の施設情報「掛け流し浴槽　有」。かけ流しの浴槽があることを示すだけで、どの浴槽かは書かれていないため、施設の一部としてscopeはpartialとし、個々の湯へは広げない。施設の公式サイトは確認できない' },
    dilution: { water: 'unknown', note: '加水・加温・循環の記載は確認できない。源生の湯は保留' },
    source: { url: 'https://www.spa.or.jp/search_f/detail_f/?F_ID=737', checkedAt: '2026-11-08' }
  },
  'onsen-088': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式の日帰り入浴ページの見出し「信州でも有数な湯量をほこります(源泉掛け流し)」。施設の湯全体についての記述で浴槽ごとの記載ではないため、個々の湯へは広げない' },
    dilution: { water: 'unknown', note: '公式の温泉データ「加温の理由　源泉温度がぬるい為、お客様に快適にご入浴して頂ける様加温または一部加温しております。」内湯の「ぬる湯」は「源泉そのままの湯で、透明な湯。」、「あつ湯」は「加水をせず熱交換にて昇温をしております。」大野天風呂の加温の有無は浴槽別に書かれていない。源生の湯は保留' },
    source: { url: 'https://www.awanoyu-ryokan.com/gairai.html', checkedAt: '2026-11-08' },
    treatment: {
      water: [{ status: 'none', scope: 'baths', baths: ['内湯（あつ湯）'], coverage: '内湯（あつ湯）', scopeNote: '公式の内湯ページが「あつ湯」を名指しして加水しないと書く', quote: '加水をせず熱交換にて昇温をしております。', url: 'https://www.awanoyu-ryokan.com/uchiyu.html', checkedAt: '2026-11-08' }],
      heating: [{ status: 'yes', scope: 'baths', baths: ['内湯（あつ湯）'], coverage: '内湯（あつ湯）', scopeNote: '公式の内湯ページが「あつ湯」を名指しして熱交換で昇温していると書く。加温ありのため源生の湯の対象外', quote: '加水をせず熱交換にて昇温をしております。', url: 'https://www.awanoyu-ryokan.com/uchiyu.html', checkedAt: '2026-11-08' }]
    }
  },
  'onsen-090': {
    scope: 'facility', baths: ['檜造りの大風呂', '岩風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページ「檜造りの大風呂と岩風呂の二つの温泉がございます。熱めの大風呂とぬるめの岩風呂。どちらも源泉掛け流しで加温はしておりません。」施設の2つの浴場を名指しして書いている' },
    dilution: { water: 'unknown', note: '公式は2つの浴場とも加温なしと書くが、加水・循環の記載はない。加水が未確認のため源生の湯は保留' },
    source: { url: 'https://sandogoya-onsen.com/onsen/', checkedAt: '2026-11-08' },
    treatment: {
      heating: [{ status: 'none', scope: 'all', coverage: '施設の浴場すべて(檜造りの大風呂・岩風呂)', scopeNote: '公式「温泉」ページが、施設にある2つの浴場を名指しして「どちらも」加温していないと書く', quote: 'どちらも源泉掛け流しで加温はしておりません。', url: 'https://sandogoya-onsen.com/onsen/', checkedAt: '2026-11-08' }]
    }
  },
  'onsen-091': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページ「加温、加水のない百％源泉掛け流しの温泉です」。施設の温泉全体についての記述で、浴槽ごとの記載ではないため個々の湯へは広げない' },
    dilution: { water: 'none', note: '公式「加温、加水のない百％源泉掛け流しの温泉です」(施設全体の記述)。循環の有無は書かれておらず、浴槽ごとの記載もないため源生の湯は保留' },
    source: { url: 'https://shitimi-kouyoukan.com/?page_id=71', checkedAt: '2026-11-08' }
  },
  'onsen-092': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページの見出し「源泉掛け流しです」。施設の温泉全体についての記述で、浴槽ごとの記載ではないため個々の湯へは広げない' },
    dilution: { water: 'unknown', note: '公式に加水・循環の記載はない。加温は寒冷期のみありと公式に書かれている。源生の湯は認定しない' },
    source: { url: 'https://yado-miyama.com/spa/', checkedAt: '2026-11-08' },
    treatment: {
      heating: [{ status: 'yes', scope: 'all', coverage: '施設の温泉(寒冷期のみ)', scopeNote: '公式「温泉」ページが、ぬる目のお湯で寒冷期は加温していると書く。季節限定の加温だが、加温ありの期間があるため無加温とは扱わない', quote: 'ぬる目のお湯です（寒冷期は加温しています）', url: 'https://yado-miyama.com/spa/', checkedAt: '2026-11-08' }]
    }
  },
  'onsen-093': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「4つのお風呂」ページの泉質欄「すっきりと澄んで肌にやさしい単純泉（無色透明・無味無臭）、源泉かけ流し」。施設の温泉全体についての記述で、4つのお風呂それぞれの記載ではないため個々の湯へは広げない' },
    dilution: { water: 'unknown', note: '公式に加水・加温・循環の記載はない。浴槽別の無加水・無加温・非循環が確認できないため源生の湯は認定しない' },
    source: { url: 'https://aoninet.com/hotspring/', checkedAt: '2026-11-08' }
  },
  'onsen-094': {
    scope: 'partial', baths: ['冷泉'],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '公式サイトにかけ流しの記載はない(公式「温泉」ページは「源泉の温度は約13℃と低いため加温しております」「浴槽は、温泉と冷泉の2種類」)。かけ流しは冷泉の浴槽だけに付け、加温している温泉の浴槽には付けない。施設全体のかけ流しとは扱わない' },
    perBathEvidence: { type: 'third_party', confidence: 'third_party_reported', note: '冷泉の浴槽への適用は複数の現地入浴記録などの第三者資料による判断で、施設公式の浴槽別の記載ではない(公式未確認)。4travelの旅行記(2019年8月11日訪問)「加熱された熱湯とぬる湯（源泉風呂）の2槽」、@nifty温泉の利用者投稿(2009年)「源泉・加温エリアの２槽に分かれた内湯」、子連れ温泉ガイド 地熱愛好会の紹介(2022年時点、温泉ポータルyumo.toに引用)「非加熱冷鉱泉と加熱浴槽」。@nifty温泉の施設情報は施設全体に「源泉かけ流し」とするが浴槽別ではない。冷泉の浴槽そのものを「かけ流し」と書いた記録は見つかっておらず、非加熱の源泉浴槽という複数の記録と施設情報の「源泉かけ流し」をあわせた扱い' },
    dilution: { water: 'unknown', note: '冷泉の浴槽の加水・循環ろ過・消毒は未確認(公式・入浴記録とも記載なし)。源生の湯は登録しない' },
    source: { url: 'https://hpdsp.jp/kakehashi-onsen/hot_spring', checkedAt: '2026-11-15' },
    treatment: {
      heating: [
        { status: 'yes', scope: 'baths', baths: ['温泉（加温）'], coverage: '温泉（加温）の浴槽', scopeNote: '公式「温泉」ページが、源泉温度が低いため加温していると書き、温泉情報の使用位置を「摂氏42度(加熱)」とする。冷泉の浴槽には広げない', quote: '源泉の温度は約13℃と低いため加温しております。', url: 'https://hpdsp.jp/kakehashi-onsen/hot_spring', checkedAt: '2026-11-15' },
        { status: 'none', scope: 'baths', baths: ['冷泉'], evidenceType: 'third_party_reported', coverage: '冷泉の浴槽', scopeNote: '公式未確認。複数の現地入浴記録などが、加熱浴槽とは別の「源泉風呂」「非加熱冷鉱泉」の浴槽と書く', quote: '加熱された熱湯とぬる湯（源泉風呂）の2槽(4travel旅行記、2019年) / 非加熱冷鉱泉と加熱浴槽(地熱愛好会の紹介、2022年時点)', url: 'https://4travel.jp/travelogue/11528073', checkedAt: '2026-11-15' }
      ]
    }
  },
  'onsen-095': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '湯シュラン2026(一般社団法人Yuchelin)の施設情報「提供方法 源泉かけ流し、加水なし、加温あり」、評価コメント「大量の源泉を湯口から湯尻へ流し切り」。施設単位の第三者資料で、内湯・野天風呂それぞれの浴槽別の記載ではないため、個々の湯へは広げない。施設の公式サイトはなく、Facebookページにかけ流しの記載は確認できない' },
    dilution: { water: 'none', note: '湯シュラン2026の提供方法は「加水なし」、同じページの施設紹介(施設提供の文)も源泉を「加温加水なし」とする(いずれも第三者サイト上の記載)。加温は資料内で矛盾する: 提供方法は「加温あり」、施設紹介は自噴する2本の源泉を「(加温加水なし)」とする。浴槽ごとの加温・循環ろ過・消毒は未確認。源生の湯は登録しない' },
    source: { url: 'https://yuchelin.org/award/kagai-onsen-ichiyokan-2026/', checkedAt: '2026-11-20' }
  },
  'onsen-096': {
    scope: 'partial', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '湯シュラン2026(一般社団法人Yuchelin)の施設情報「提供方法 源泉かけ流し、加水なし、加温(加温浴槽のみ)」、評価コメント「21℃の源泉がまるで上から滝のようにザバザバとかけ流される感動的な源泉浴槽」。第三者資料のため個々の湯へは広げない。公式サイトにかけ流しの記載はない(公式は「打たせ湯は源泉のままで低温」「加熱によって湯治は楽になりました」と書く)' },
    dilution: { water: 'none', note: '湯シュラン2026の提供方法は「加水なし」(第三者資料)。加温は加温浴槽のみ(湯シュラン)で、公式は源泉を加熱して利用し打たせ湯は源泉のままと書く。信玄の薬湯の源泉浴槽と加温浴槽、森の温泉・内湯それぞれの循環ろ過・消毒は未確認。源生の湯は登録しない' },
    source: { url: 'https://yuchelin.org/award/okutateshina-onsen-shibu-tatsuno-kan-2026/', checkedAt: '2026-11-20' }
  },
  'onsen-097': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '湯シュラン2026(一般社団法人Yuchelin)の施設情報「提供方法 源泉かけ流し、加水あり（冬季のみ）、加温なし」。施設単位の第三者資料で浴槽別の記載ではないため、個々の湯へは広げない。施設の公式サイトは確認できない' },
    dilution: { water: 'for_temperature', note: '湯シュラン2026「冬場は加温した水道水を温度維持のために加水」(冬季のみ)。加温は「加温なし」(第三者資料)。循環ろ過・消毒は未確認。冬季に加水があるため源生の湯は登録しない' },
    source: { url: 'https://yuchelin.org/award/niitsu-onsen-2026/', checkedAt: '2026-11-20' }
  },
  'onsen-098': {
    scope: 'facility', baths: ['金蔵の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「大浴場」ページ「登別温泉最多、5つの泉質を贅沢に源泉かけ流しで湯めぐり」(施設全体の記述)と、金蔵の湯について「歴史の温もりを感じながら源泉100%かけ流しをご堪能いただけます。」浴槽単位でかけ流しを名指ししているのは金蔵の湯だけのため、ほかの浴槽(泉質・湯使いが異なる男女計35槽)には一括で広げない。湯シュラン2026も「全浴槽を源泉かけ流しで満たせる」とするが第三者資料' },
    dilution: { water: 'for_temperature', note: '湯シュラン2026の提供方法「源泉かけ流し、加水あり、加温なし」、備考「一部浴槽で加水」、評価コメント「高温の源泉は自家水源で温度を整え、『万病の湯』では湯車と湯棚で自然に冷まし、加水せずに届ける」。どの浴槽に加水しているかは浴槽別に確認できない(金蔵の湯の加水も未確認)。循環ろ過・消毒は未確認。源生の湯は登録しない' },
    source: { url: 'https://takimotokan.co.jp/ja/spa/', checkedAt: '2026-11-21' },
    treatment: {
      heating: [{ status: 'none', scope: 'all', evidenceType: 'third_party_reported', coverage: '施設の温泉', scopeNote: '湯シュラン2026の提供方法が施設の温泉について「加温なし」とする(第三者資料)。公式に加温の記載はない', quote: '源泉かけ流し、加水あり、加温なし', url: 'https://yuchelin.org/award/noboribetsu-onsen-daiichi-takimoto-kan-2026/', checkedAt: '2026-11-21' }]
    }
  },
  'onsen-099': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '豊富温泉公式の入浴施設ページ「町営温泉入浴施設 ふれあいセンター」の欄「町が運営する温泉入浴施設です。源泉掛け流しの湯。」「■源泉掛け流し」。施設の記述で、一般浴場・湯治湯それぞれの浴槽別の記載ではないため、個々の湯へは広げない。湯シュラン2026は湯治湯を「源泉掛け流し、加水なし、加温あり」とする(第三者資料)' },
    dilution: { water: 'none', note: '湯シュラン2026の湯治湯の提供方法「加水なし」(第三者資料)。一般浴場の加水は未確認。加温は湯治湯で「加温あり」(湯シュラン2026、泉温34.2℃)。循環ろ過・消毒は未確認。源生の湯は登録しない' },
    source: { url: 'https://toyotomi-onsen.com/hotspring', checkedAt: '2026-11-21' },
    treatment: {
      heating: [{ status: 'yes', scope: 'baths', baths: ['湯治湯'], evidenceType: 'third_party_reported', coverage: '湯治湯', scopeNote: '湯シュラン2026の湯治湯(受賞浴槽)の提供方法「加温あり」(第三者資料)', quote: '源泉掛け流し、加水なし、加温あり', url: 'https://yuchelin.org/award/toyotomi-onsen-toyotomi-town-fureai-center-2026/', checkedAt: '2026-11-21' }]
    }
  },
  'onsen-100': {
    scope: 'facility', baths: ['家族風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップのローマの泉(家族風呂)の紹介欄「植物性モール天然温泉 源泉掛け流し100％天然温泉ですので、贅沢な泉質をたっぷりとご利用いただけます。」「家族風呂（ファミリーバス）が11室と、サウナ付き家族風呂（ファミリーサウナ）が3室」。ローマの泉の浴槽はこの家族風呂(ファミリーバス・ファミリーサウナ)だけのため、家族風呂に付ける。同じ建物2階の公衆浴場ローマノ福の湯はこの施設に含めない。湯シュラン2026の受賞浴槽も家族風呂で「源泉かけ流し、加水なし、加温なし」' },
    dilution: { water: 'none', note: '公式「炭酸や硫黄などの成分を含むアルカリ性単純温泉（植物性モール温泉）。加温や加水をせず、ぜいたくに源泉かけ流しで提供しています。」湯シュラン2026も家族風呂を「加水なし、加温なし」とする。ただし循環ろ過・消毒の有無は確認できないため、源生の湯は保留(加水・加温の規則は付けない)' },
    source: { url: 'http://ro-ma.jp/', checkedAt: '2026-11-21' }
  },
  'onsen-101': {
    scope: 'facility', baths: ['すのこの湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「温泉」ページ「自家自噴天然掛け流し」「かわらや自慢のすのこの湯は、川原の中で源泉が湧きだしている中に、底がすのこ状の湯船を置いた状態で温泉を楽しめる事から『すのこの湯』と言われています。まさに本当の意味での源泉掛け流し100％の贅沢な温泉を満喫できます。」すのこの湯を名指ししている。湯シュラン2026の湧出形態は「自然湧出、足元湧出」' },
    dilution: { water: 'added', note: '湯シュラン2026の提供方法「源泉かけ流し、加水あり、加温なし」(第三者資料)。加水の目的・時期は書かれていない。公式に加水の記載はない。循環ろ過・消毒は未確認。加水ありのため源生の湯の対象外' },
    source: { url: 'https://www.kawarayaga.com/onsen_jiman.html', checkedAt: '2026-11-22' },
    treatment: {
      water: [{ status: 'yes', scope: 'baths', baths: ['すのこの湯'], evidenceType: 'third_party_reported', coverage: 'すのこの湯', scopeNote: '湯シュラン2026の受賞浴槽(すのこの湯)の提供方法「加水あり」(第三者資料)。加水ありのため源生の湯の対象外', quote: '源泉かけ流し、加水あり、加温なし', url: 'https://yuchelin.org/award/zao-onsen-sunoko-no-yu-kawaraya-2026/', checkedAt: '2026-11-22' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['すのこの湯'], evidenceType: 'third_party_reported', coverage: 'すのこの湯', scopeNote: '湯シュラン2026の提供方法「加温なし」(第三者資料)', quote: '源泉かけ流し、加水あり、加温なし', url: 'https://yuchelin.org/award/zao-onsen-sunoko-no-yu-kawaraya-2026/', checkedAt: '2026-11-22' }]
    }
  },
  'onsen-102': {
    scope: 'facility', baths: ['大浴槽（熱めの湯）', '小浴槽（ぬる湯）', '個室家族風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「源泉100%掛け流しは人生のご褒美です」「源泉100%掛け流し 温度・泉質の異なるモール源泉２本」。大浴場の項で小浴槽・大浴槽を挙げて「【純温泉（加水なし・塩素なし・循環なし）】」、個室家族風呂の項で「高温泉使用【純温泉】（温度調節の為最低限の加水あり・塩素なし・循環なし）」と浴槽ごとに書く' },
    perBathEvidence: { type: 'third_party', confidence: 'third_party_reported', note: '浴槽ごとの湯使いは純温泉協会の純温泉認定書(2023年2月22日)による。浴槽①②③④(大浴場の男湯・女湯。①③が大浴槽=丸美ヶ丘温泉3号泉、②④が小浴槽=2号泉)は純温泉A(完全放流式・加水なし・加温なし・循環ろ過なし・消毒なし・添加なし)、浴槽⑤〜⑭(家族風呂、3号泉)は純温泉B(完全放流式・加水あり(加水率約5%・井戸水)・加温なし・循環ろ過なし・消毒なし)。同協会の施設ページ本文の「純温泉A＝浴槽①～⑭」は認定書(⑤〜⑭は純温泉B)と食い違うため、認定書を採る。家族風呂の浴槽数は認定書の10槽に対し現在の公式は8室' },
    dilution: { water: 'for_temperature', note: '大浴場の大浴槽・小浴槽は加水なし(公式・純温泉協会の純温泉認定書(2023年2月22日))。大浴槽は「源泉約48度・浴槽内は加水せずに湯量調節で約42~43度」(公式)。個室家族風呂は温度調節のため最低限の加水あり(公式)、認定書では加水率約5%・井戸水。加温は全浴槽なし(認定書)。2号泉の源泉温度は約37℃(公式)・38.0℃(認定書)で、小浴槽はそのまま使う' },
    source: { url: 'https://bd8p1.hp.peraichi.com/marumigaokaonsenhotel', checkedAt: '2026-11-22' },
    treatment: {
      water: [
        { status: 'none', scope: 'baths', baths: ['大浴槽（熱めの湯）', '小浴槽（ぬる湯）'], coverage: '大浴場の大浴槽・小浴槽', scopeNote: '公式の大浴場の項が小浴槽・大浴槽を挙げて「純温泉（加水なし・塩素なし・循環なし）」と書く。純温泉協会の純温泉認定書(2023年2月22日)も浴槽①〜④を加水なしとする', quote: '成分・温度の異なる２本のモール泉【純温泉（加水なし・塩素なし・循環なし）】・小浴槽（源泉約37度）…・大浴槽（源泉約48度・浴槽内は加水せずに湯量調節で約42~43度）', url: 'https://bd8p1.hp.peraichi.com/marumigaokaonsenhotel', checkedAt: '2026-11-22' },
        { status: 'yes', scope: 'baths', baths: ['個室家族風呂'], coverage: '個室家族風呂', scopeNote: '公式の個室家族風呂の項。純温泉協会の純温泉認定書(2023年2月22日)も浴槽⑤〜⑭を純温泉B(加水率約5%・井戸水)とする。加水ありのため源生の湯の対象外', quote: '高温泉使用【純温泉】（温度調節の為最低限の加水あり・塩素なし・循環なし）', url: 'https://bd8p1.hp.peraichi.com/marumigaokaonsenhotel', checkedAt: '2026-11-22' }
      ],
      heating: [
        { status: 'none', scope: 'baths', baths: ['大浴槽（熱めの湯）', '小浴槽（ぬる湯）', '個室家族風呂'], evidenceType: 'third_party_reported', coverage: '浴槽①〜⑭(大浴場の大浴槽・小浴槽、家族風呂)', scopeNote: '純温泉協会の純温泉認定書(2023年2月22日)が浴槽①〜④・⑤〜⑭とも「加温：なし」とする(認定時点の第三者資料)。公式に加温の記載はないが、大浴槽は源泉約48℃を湯量で調節、小浴槽は源泉約37℃のぬる湯と書き、2026-11-22時点の公式の記述に加温と矛盾する記載はない', quote: '加温：なし(浴槽①②③④、浴槽⑤〜⑭)', url: 'https://realonsen.com/marumigaoka/', checkedAt: '2026-11-22' }
      ],
      circulation: [
        { status: 'none', scope: 'baths', baths: ['大浴槽（熱めの湯）', '小浴槽（ぬる湯）', '個室家族風呂'], coverage: '大浴場の大浴槽・小浴槽、個室家族風呂', scopeNote: '公式が大浴場・個室家族風呂とも「循環なし」と書く。純温泉協会の純温泉認定書(2023年2月22日)も浴槽①〜⑭を循環ろ過装置なしとする', quote: '【純温泉（加水なし・塩素なし・循環なし）】／（温度調節の為最低限の加水あり・塩素なし・循環なし）', url: 'https://bd8p1.hp.peraichi.com/marumigaokaonsenhotel', checkedAt: '2026-11-22' }
      ],
      disinfection: [
        { status: 'none', scope: 'baths', baths: ['大浴槽（熱めの湯）', '小浴槽（ぬる湯）', '個室家族風呂'], coverage: '大浴場の大浴槽・小浴槽、個室家族風呂', scopeNote: '公式が大浴場・個室家族風呂とも「塩素なし」と書く。純温泉協会の純温泉認定書(2023年2月22日)も浴槽①〜⑭を消毒なしとする', quote: '【純温泉（加水なし・塩素なし・循環なし）】／（温度調節の為最低限の加水あり・塩素なし・循環なし）', url: 'https://bd8p1.hp.peraichi.com/marumigaokaonsenhotel', checkedAt: '2026-11-22' }
      ]
    }
  },
  'onsen-103': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式トップ「明治から伝わる源泉掛け流しの湯治宿」「見市温泉は源泉掛け流し、泉質は含重酸土類弱塩素泉」、公式の説明文(meta)「見市温泉は明治初年から源泉かけ流しの湯治宿として代々営まれており」。施設全体の記述で、内湯・露天風呂それぞれの浴槽別の記載はないため、個々の湯へは広げない。北海道公式観光サイトも「源泉掛け流しの湯」と書く' },
    dilution: { water: 'unknown', note: '公式・北海道公式観光サイトに加水・加温・循環ろ過・消毒の記載はない。源泉は60〜70℃(公式)。@nifty温泉の利用者投稿に、熱い内湯に浴槽脇の蛇口から地下水を入れていたとの記載が複数あるが、利用者の投稿で施設の運用としては確認できない。浴槽別の湯使いが確認できないため規則は付けず、源生の湯は保留' },
    source: { url: 'https://www.kenichi-spa.com/', checkedAt: '2026-11-23' }
  },
  'onsen-104': {
    scope: 'facility', baths: ['半露天の岩風呂'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '自治体の資料: さくら市観光ナビ(運営 栃木県さくら市 産業経済部 商工観光課)「源泉かけ流しの開放感のある半露天風呂」「循環せず常に湯船からコンコンとあふれ出る新鮮なお湯が自慢で、毎朝清掃し新湯に入れ替えています」と半露天風呂を名指し。施設の公式サイトはTLS証明書の名前不一致で開けず、公式の記載は未確認。湯シュラン2026も「源泉かけ流し」「半露天の岩風呂」とする(第三者資料)。浴槽名は湯シュランの表記に基づく説明用の名称' },
    dilution: { water: 'for_temperature', note: '湯シュラン2026「外気温に合わせて加水しています」、提供方法「源泉かけ流し、加水あり、加温なし」(第三者資料)。さくら市観光ナビ「７３度無菌源泉ならではの『沸かさず、循環させず』」。「無菌源泉」は源泉の説明で、浴槽の消毒の有無は未確認。ろ過の有無は個別には書かれていない。加水ありのため源生の湯の対象外' },
    source: { url: 'https://sakura-navi.net/onsen-shukuhaku/kitsuregawa-springs/soutome/', checkedAt: '2026-11-24' },
    treatment: {
      water: [{ status: 'yes', scope: 'baths', baths: ['半露天の岩風呂'], evidenceType: 'third_party_reported', coverage: '半露天の岩風呂', scopeNote: '湯シュラン2026の施設紹介・提供方法(第三者資料)。加水ありのため源生の湯の対象外', quote: '外気温に合わせて加水しています。／源泉かけ流し、加水あり、加温なし', url: 'https://yuchelin.org/award/kitsuregawa-soutome-onsen-2026/', checkedAt: '2026-11-24' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['半露天の岩風呂'], coverage: '半露天風呂', scopeNote: 'さくら市観光ナビ(自治体)が半露天風呂の紹介で「沸かさず、循環させず」と書く。湯シュラン2026も「加温なし」', quote: '地下からくみ上げた７３度無菌源泉ならではの「沸かさず、循環させず」の清潔な温泉', url: 'https://sakura-navi.net/onsen-shukuhaku/kitsuregawa-springs/soutome/', checkedAt: '2026-11-24' }],
      circulation: [{ status: 'none', scope: 'baths', baths: ['半露天の岩風呂'], coverage: '半露天風呂', scopeNote: 'さくら市観光ナビ(自治体)の循環についての記載。ろ過単独・消毒の有無は書かれていない', quote: '循環せず常に湯船からコンコンとあふれ出る新鮮なお湯', url: 'https://sakura-navi.net/onsen-shukuhaku/kitsuregawa-springs/soutome/', checkedAt: '2026-11-24' }]
    }
  },
  'onsen-105': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '野沢温泉公式(野沢温泉マウンテンリゾート観光局の外湯ガイド)「温泉街に点在している十三の外湯は村の人たちの共有財産。…良質な天然温泉100%かけ流し」、同ページのQ&A「浴槽に常に新しい温泉を注ぎ、あふれたお湯はそのまま流してしまうという”源泉掛け流し”」。国土交通省観光庁の解説文も13の共同浴場について「全ての浴場は、地元の天然の源泉から絶えずお湯が…源泉かけ流しと呼ばれています」。13の外湯すべてについての記述で、施設(外湯)の単位にとどめ、個々の浴槽へは広げない' },
    dilution: { water: 'for_temperature', note: '公式の入浴の心得「入れる温度になったら水は止めましょう」、観光庁の解説文「熱すぎれば、冷たい水を加えて温度を調節することもできます」(13の外湯全体)。利用者が温度調節のため水を入れられる。常時の加水・加温・循環ろ過・消毒の有無は施設ごとの記載がなく未確認。規則は付けず、源生の湯は登録しない' },
    source: { url: 'https://nozawakanko.jp/hotspring/', checkedAt: '2026-11-24' }
  },
  'onsen-106': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '野沢温泉公式(野沢温泉マウンテンリゾート観光局の外湯ガイド)「温泉街に点在している十三の外湯は村の人たちの共有財産。…良質な天然温泉100%かけ流し」、同ページのQ&A「浴槽に常に新しい温泉を注ぎ、あふれたお湯はそのまま流してしまうという”源泉掛け流し”」。国土交通省観光庁の解説文も13の共同浴場について「全ての浴場は、地元の天然の源泉から絶えずお湯が…源泉かけ流しと呼ばれています」。13の外湯すべてについての記述で、施設(外湯)の単位にとどめ、個々の浴槽へは広げない' },
    dilution: { water: 'for_temperature', note: '公式の入浴の心得「入れる温度になったら水は止めましょう」、観光庁の解説文「熱すぎれば、冷たい水を加えて温度を調節することもできます」(13の外湯全体)。利用者が温度調節のため水を入れられる。常時の加水・加温・循環ろ過・消毒の有無は施設ごとの記載がなく未確認。規則は付けず、源生の湯は登録しない' },
    source: { url: 'https://nozawakanko.jp/hotspring/', checkedAt: '2026-11-24' }
  },
  'onsen-107': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '野沢温泉公式(野沢温泉マウンテンリゾート観光局の外湯ガイド)「温泉街に点在している十三の外湯は村の人たちの共有財産。…良質な天然温泉100%かけ流し」、同ページのQ&A「浴槽に常に新しい温泉を注ぎ、あふれたお湯はそのまま流してしまうという”源泉掛け流し”」。国土交通省観光庁の解説文も13の共同浴場について「全ての浴場は、地元の天然の源泉から絶えずお湯が…源泉かけ流しと呼ばれています」。13の外湯すべてについての記述で、施設(外湯)の単位にとどめ、個々の浴槽へは広げない' },
    dilution: { water: 'for_temperature', note: '公式の入浴の心得「入れる温度になったら水は止めましょう」、観光庁の解説文「熱すぎれば、冷たい水を加えて温度を調節することもできます」(13の外湯全体)。利用者が温度調節のため水を入れられる。常時の加水・加温・循環ろ過・消毒の有無は施設ごとの記載がなく未確認。@nifty温泉の利用者投稿(2024年訪問)に「泉温73.4℃を加水あり・加温なし」(平成28年の分析書)とあるが利用者の投稿で、公式の約78℃とも異なる。規則は付けず、源生の湯は登録しない' },
    source: { url: 'https://nozawakanko.jp/hotspring/', checkedAt: '2026-11-24' }
  },
  'onsen-108': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'るるぶ&more.(JTBパブリッシング)の施設情報「源泉かけ流し：あり」。施設全体の第三者資料のため、あつゆ・ぬるゆの個々の湯へは広げない。@nifty温泉の利用者投稿(2019年入浴)も「加温なし、循環・消毒なしで、かけ流し」。県・上山市観光物産協会の下大湯のページにかけ流しの記載はない。上山市のまちあるきレポート(令和8年5月、参加者の執筆)は「市内に共同浴場が4か所ありますが、澤のゆだけが塩素が入っていない、源泉からの掛け流し」と書き、下大湯の湯使いを名指ししていないが、資料に食い違いがある' },
    dilution: { water: 'for_temperature', note: '第三者資料(かみのやまさいぐべ)「加水 あり(温度調整の為)／加温 なし／循環利用 なし／循環ろ過 なし／入浴剤添加 なし／消毒処理 なし」。@nifty温泉の利用者投稿も「泉温64.3℃を加水して」。消毒は資料が食い違うため未確認とし規則を付けない: 上山市のまちあるきレポート「澤のゆだけが塩素が入っていない」、上山市観光物産協会のサイトの記事(鶴の湯管理人の談)「上山で塩素入れてない純温泉はうちだけ」は、いずれも下大湯に塩素が入っていることを示唆する。加水ありのため源生の湯の対象外' },
    source: { url: 'https://rurubu.jp/andmore/spot/80004724', checkedAt: '2026-11-25' },
    treatment: {
      water: [{ status: 'yes', scope: 'all', evidenceType: 'third_party_reported', coverage: '施設の温泉', scopeNote: '第三者資料(かみのやまさいぐべ)の施設単位の記載。県・市・観光物産協会に記載はない。加水ありのため源生の湯の対象外', quote: '加水 あり(温度調整の為)', url: 'https://www.kaminoyamasaigube.com/about-kaminoyama/onsen/', checkedAt: '2026-11-25' }],
      heating: [{ status: 'none', scope: 'all', evidenceType: 'third_party_reported', coverage: '施設の温泉', scopeNote: '第三者資料(かみのやまさいぐべ)の施設単位の記載。@nifty温泉の利用者投稿も「加温なし」', quote: '加水 あり(温度調整の為)／加温 なし', url: 'https://www.kaminoyamasaigube.com/about-kaminoyama/onsen/', checkedAt: '2026-11-25' }],
      circulation: [{ status: 'none', scope: 'all', evidenceType: 'third_party_reported', coverage: '施設の温泉', scopeNote: '第三者資料(かみのやまさいぐべ)の施設単位の記載。県・市・観光物産協会に記載はない', quote: '循環利用 なし／循環ろ過 なし', url: 'https://www.kaminoyamasaigube.com/about-kaminoyama/onsen/', checkedAt: '2026-11-25' }]
    }
  },
  'onsen-109': {
    scope: 'facility', baths: ['一号乙泉（硫黄泉）'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式「源泉掛け流しで２つの泉質をご用意した当銭湯」「100％源泉掛け流し 加温·加水することなく、源泉から自然に湧出された温泉を直接浴槽に供給しています。浴槽から溢れ出たお湯は循環されることはない」。大浴場の湯として一号乙泉(硫黄泉)を挙げる。目の湯・24号泉の混合泉の浴槽は、2023-03-16の公式のお知らせ「湯量減少の為、暫定的に浴槽の湯を鉄泉に入れ替えております」以後の再稼働の告知がなく(公式サイトの全35件の投稿を確認)、登別国際観光コンベンション協会も泉質を「硫黄泉・鉄泉」とするため、個別の湯としては付けない。サウナ・水風呂・ジャグジーは対象外' },
    dilution: { water: 'none', note: '公式「加水・加温・循環（ろ過含む）・消毒処理（又は入浴剤使用）」の四項目とも該当なし(大浴場ページ、当館全体)。目の湯の浴槽に現在入っている鉄泉の源泉名と湯使いは個別に確認できないため、源生の湯は保留。四項目の表示は義務化(2005年)の頃の文章とみられるが、現在も掲載されており、公式のお知らせ(2020〜2026年)に加水・加温・循環・浴用の消毒の告知はない' },
    source: { url: 'https://sagiriyu-noboribetsu.com/yunituite/', checkedAt: '2026-11-26' },
    treatment: {
      water: [{ status: 'none', scope: 'baths', baths: ['一号乙泉（硫黄泉）'], coverage: '大浴場の一号乙泉（硫黄泉）', scopeNote: '公式「大浴場」ページが一号乙泉(硫黄泉)と混合泉を挙げたうえで「当館では…四項目の表示について該当しておりません」と書く。公式「湯について」も「加温·加水することなく」。目の湯の浴槽は2023-03-16の公式のお知らせで鉄泉へ入れ替え中のため、この規則に含めない', quote: '一、加水 二、加温 三、循環（ろ過含む） 四、消毒処理（又は入浴剤使用） 以上の四項目の表示について該当しておりません。', url: 'https://sagiriyu-noboribetsu.com/daiyokujou/', checkedAt: '2026-11-26' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['一号乙泉（硫黄泉）'], coverage: '大浴場の一号乙泉（硫黄泉）', scopeNote: '公式「大浴場」ページが一号乙泉(硫黄泉)と混合泉を挙げたうえで「当館では…四項目の表示について該当しておりません」と書く。公式「湯について」も「加温·加水することなく」。目の湯の浴槽は2023-03-16の公式のお知らせで鉄泉へ入れ替え中のため、この規則に含めない', quote: '一、加水 二、加温 三、循環（ろ過含む） 四、消毒処理（又は入浴剤使用） 以上の四項目の表示について該当しておりません。', url: 'https://sagiriyu-noboribetsu.com/daiyokujou/', checkedAt: '2026-11-26' }],
      circulation: [{ status: 'none', scope: 'baths', baths: ['一号乙泉（硫黄泉）'], coverage: '大浴場の一号乙泉（硫黄泉）', scopeNote: '公式「大浴場」ページが一号乙泉(硫黄泉)と混合泉を挙げたうえで「当館では…四項目の表示について該当しておりません」と書く。公式「湯について」も「循環されることはない」。目の湯の浴槽は2023-03-16の公式のお知らせで鉄泉へ入れ替え中のため、この規則に含めない', quote: '一、加水 二、加温 三、循環（ろ過含む） 四、消毒処理（又は入浴剤使用） 以上の四項目の表示について該当しておりません。', url: 'https://sagiriyu-noboribetsu.com/daiyokujou/', checkedAt: '2026-11-26' }],
      disinfection: [{ status: 'none', scope: 'baths', baths: ['一号乙泉（硫黄泉）'], coverage: '大浴場の一号乙泉（硫黄泉）', scopeNote: '公式「大浴場」ページが一号乙泉(硫黄泉)と混合泉を挙げたうえで「当館では…四項目の表示について該当しておりません」と書く。目の湯の浴槽は2023-03-16の公式のお知らせで鉄泉へ入れ替え中のため、この規則に含めない', quote: '一、加水 二、加温 三、循環（ろ過含む） 四、消毒処理（又は入浴剤使用） 以上の四項目の表示について該当しておりません。', url: 'https://sagiriyu-noboribetsu.com/daiyokujou/', checkedAt: '2026-11-26' }]
    }
  },
  'onsen-110': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '風間浦村の観光ポータル「下北ゆかい村」(運営 風間浦村産業振興課。海峡の湯は村営)の温泉ページ「この下風呂温泉郷では、すべての温泉が源泉掛け流し。」と、海峡の湯のページ「『大湯』『新湯』２つの系統の温泉を楽しめます」。温泉郷全体の記述のため施設単位とし、浴槽単位の判定は保留。@nifty温泉の記事(2026年5月、第三者資料)は窓際の大湯・新湯の浴槽と「熱湯」の浴槽を源泉かけ流しとする' },
    dilution: { water: 'unknown', note: '公式「温泉の湯温が非常に高くなっているため、浸かる前にシャワーの水で調節してからご利用ください」。浴槽への加水・加温・循環ろ過・消毒の公式の表示は見つからない。個人の訪問記(2021年)に「加水あり 加温循環消毒なし」とあるが根拠には使わない。四条件を確認できないため源生の湯は登録しない' },
    source: { url: 'https://www.yukaimura.com/onsen.html', checkedAt: '2026-11-28' }
  },
  'onsen-111': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '摩周湖観光協会の「弟子屈なび」の施設ページが「源泉かけ流し」の関連キーワードを付ける(施設全体の第三者資料)。浴槽単位の記載はなく、あつ湯・浅い湯船・ぬる湯の個々の湯へは広げない。施設・運営者の公式の本文にかけ流しの記載は見つからない' },
    dilution: { water: 'unknown', note: '公式・観光協会に加水・加温・循環ろ過・消毒の記載はない。個人の入湯記(2024年10月)は、脱衣所の掲示を「4項目該当なし」とする一方、源泉浴槽と子ども風呂は熱交換で冷ました源泉、真湯浴槽(ぬる湯)は熱交換した源泉と地下水を湯口で混合と書き、ぬる湯は加水にあたる可能性がある。個人の記録で施設の運用としては確認できないため規則は付けず、源生の湯は登録しない' },
    source: { url: 'https://www.masyuko.or.jp/enjoy/kawayukosyu/', checkedAt: '2026-11-28' }
  },
  'onsen-112': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: '摩周湖観光協会の「弟子屈なび」の施設ページが「源泉かけ流し」の関連キーワードを付ける(施設の第三者資料)。浴槽はひとつだが、第三者資料のため個々の湯へは広げない' },
    dilution: { water: 'unknown', note: '公式・観光協会に加水・加温・循環ろ過・消毒の記載はない。観光協会は「温度管理は11:00〜15:00のみ」とするが、方法(加水など)は書かれていない。四条件を確認できないため規則は付けず、源生の湯は登録しない' },
    source: { url: 'https://www.masyuko.or.jp/enjoy/kotannoyu/', checkedAt: '2026-11-28' }
  },
  'onsen-113': {
    scope: 'facility', baths: ['うなぎ湯', '茜の湯'],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '公式のうなぎ湯のページ「その後は源泉かけ流しで源泉の量だけで温度調整しています。(源泉率約90パーセント)」、茜の湯のページ「※源泉掛け流しでご提供させていただいております。」。宿の温泉はこの2つ(公式「三種類の温泉」の残る1つ、滝の湯は隣の別施設 onsen-114)' },
    dilution: { water: 'for_temperature', note: 'うなぎ湯は公式の温泉の利用状態で加水「有(浴槽水の入れ替え時のみ加水)」、加温・循環・消毒処理・入浴剤は「無」。茜の湯は同じ表で加水・加温・循環・消毒処理・入浴剤とも「無」だが、本文は「限りなく加水せずに温度調整をしております」と書き、加水を全くしないとは言い切っていない。さらに2026年9月21日更新の公式のお知らせで熊の出没を受けて当面の間休止中。現在入浴できない浴槽を源生の湯として表示・集計しない方針とし、本文の表現の差も残るため、茜の湯には加水・加温の規則を付けない(未判定)。再開時に公式の表示を再確認する' },
    source: { url: 'https://www.yusaya.co.jp/unagi-yu/', checkedAt: '2026-11-28' },
    treatment: {
      water: [{ status: 'yes', scope: 'baths', baths: ['うなぎ湯'], coverage: 'うなぎ湯(男女の浴槽)', scopeNote: '公式のうなぎ湯のページの温泉の利用状態の表。浴槽水の入れ替え時だけの加水でも加水ありとして扱う', quote: '加水 有 浴槽水の入れ替え時のみ加水／うなぎ湯の源泉は高温（90.2℃）のため浴槽水の入れ替えの時だけ水を加えて適温に調整しています。', url: 'https://www.yusaya.co.jp/unagi-yu/', checkedAt: '2026-11-28' }],
      heating: [{ status: 'none', scope: 'baths', baths: ['うなぎ湯'], coverage: 'うなぎ湯(男女の浴槽)', scopeNote: '公式のうなぎ湯のページの温泉の利用状態の表', quote: '温泉の利用状態（うなぎ湯）：加温 無', url: 'https://www.yusaya.co.jp/unagi-yu/', checkedAt: '2026-11-28' }],
      circulation: [{ status: 'none', scope: 'baths', baths: ['うなぎ湯'], coverage: 'うなぎ湯(男女の浴槽)', scopeNote: '公式のうなぎ湯のページの温泉の利用状態の表', quote: '温泉の利用状態（うなぎ湯）：循環 無', url: 'https://www.yusaya.co.jp/unagi-yu/', checkedAt: '2026-11-28' }],
      disinfection: [{ status: 'none', scope: 'baths', baths: ['うなぎ湯'], coverage: 'うなぎ湯(男女の浴槽)', scopeNote: '公式のうなぎ湯のページの温泉の利用状態の表。レジオネラ検査は年4回(公式)', quote: '温泉の利用状態（うなぎ湯）：消毒処理 無', url: 'https://www.yusaya.co.jp/unagi-yu/', checkedAt: '2026-11-28' }]
    }
  },
  'onsen-114': {
    scope: 'facility', baths: [],
    evidence: { type: 'third_party', confidence: 'third_party_reported', note: 'るるぶ&more.(JTBパブリッシング)の施設情報「源泉かけ流し：あり」。施設全体の第三者資料のため、第1浴槽・第2浴槽の個々の湯へは広げない。運営者(滝の湯保存会)の公式ページ・大崎市・鳴子観光・旅館案内センターの本文にかけ流しの記載は見つからない' },
    dilution: { water: 'none', note: '隣のゆさや旅館の公式ページ(滝の湯の運営者ではない)の温泉の利用状態で、滝の湯は加水・加温・循環・消毒処理・入浴剤とも「無」。運営者の公式ページ・大崎市の資料に加水・加温・循環・消毒の記載はない。かけ流しが第三者資料で浴槽単位でもないため、源生の湯は登録しない' },
    source: { url: 'https://rurubu.jp/andmore/spot/80003655', checkedAt: '2026-11-28' },
    treatment: {
      water: [{ status: 'none', scope: 'all', evidenceType: 'third_party_reported', coverage: '滝の湯の温泉', scopeNote: '隣のゆさや旅館の公式ページの施設単位の表(運営者の掲示ではない)', quote: '温泉の利用状態（滝の湯）：加水 無', url: 'https://www.yusaya.co.jp/takinoyuu/', checkedAt: '2026-11-28' }],
      heating: [{ status: 'none', scope: 'all', evidenceType: 'third_party_reported', coverage: '滝の湯の温泉', scopeNote: '隣のゆさや旅館の公式ページの施設単位の表(運営者の掲示ではない)', quote: '温泉の利用状態（滝の湯）：加温 無', url: 'https://www.yusaya.co.jp/takinoyuu/', checkedAt: '2026-11-28' }],
      circulation: [{ status: 'none', scope: 'all', evidenceType: 'third_party_reported', coverage: '滝の湯の温泉', scopeNote: '隣のゆさや旅館の公式ページの施設単位の表(運営者の掲示ではない)', quote: '温泉の利用状態（滝の湯）：循環 無', url: 'https://www.yusaya.co.jp/takinoyuu/', checkedAt: '2026-11-28' }],
      disinfection: [{ status: 'none', scope: 'all', evidenceType: 'third_party_reported', coverage: '滝の湯の温泉', scopeNote: '隣のゆさや旅館の公式ページの施設単位の表(運営者の掲示ではない)', quote: '温泉の利用状態（滝の湯）：消毒処理 無', url: 'https://www.yusaya.co.jp/takinoyuu/', checkedAt: '2026-11-28' }]
    }
  },
  'onsen-115': {
    scope: 'facility', baths: [],
    evidence: { type: 'official_text', confidence: 'confirmed', note: '福島県の公式サイト「ふくしま尾瀬」(福島県 生活環境部 自然保護課)のコラム第25回(南会津町 舘岩地域編)「岩を掘り出した湯船の足元から温泉が湧き出ているため、空気に触れていないフレッシュな源泉を掛け流しで楽しめます。」。記事の見出しは「木賊温泉」で、24時間・混浴・湯あみ着の記述と問い合わせ先(舘岩観光センター)・リンク先(南会津町観光物産協会の岩風呂のページ)から、共同浴場の岩風呂を指すと判断。登録規則に従い施設単位とし、代表的な湯(岩風呂)への浴槽単位の波アイコンは付けない。南会津町観光物産協会・南会津町のページは「足元湧出」「空気に触れることなく源泉100％」までで、かけ流しの語はない' },
    dilution: { water: 'unknown', note: '福島県・南会津町観光物産協会・南会津町のどれにも加水・加温・循環ろ過・消毒の記載はない。個人の入浴記(2022年)も温泉の利用状況の掲示は見当たらないと書く。四条件を確認できないため規則は付けず、源生の湯は保留(登録しない)' },
    source: { url: 'https://www.pref.fukushima.lg.jp/w4/oze/column/column025.html', checkedAt: '2026-12-05' }
  }
};

// 「源生の湯」: 本サイト独自の称号。次の3条件がすべて確認できた浴槽にだけ付く(泉質・効能の優劣は意味しない)。
//   1. 源泉かけ流し  2. 加水なし  3. 加温なし   消毒の有無は別属性で、この判定には使わない。
// 認定は上の表から自動で計算する(手動の認定リストは持たない)。
//   certified=3条件すべて確認済み / excluded=いずれかが「あり」と確認済み(非該当) / pending=情報不足(未判定)
//   not_applicable=足湯・蒸し風呂など入浴用浴槽ではない(3条件が揃っていても対象外)
//   各規則の scopeNote に、記述がどの浴槽群を対象にしていると判断したかの根拠を記録する
(function () {
  const NON_BATHING = /足湯|蒸し風呂|蒸し湯|砂湯|サウナ/;
  function ruleStatus(rules, name) {
    const hit = (rules || []).filter(r => r.scope === 'all' || (r.baths || []).includes(name));
    if (hit.some(r => r.status === 'yes')) return 'yes';
    if (hit.some(r => r.status === 'none')) return 'none';
    return 'unknown';
  }
  function evaluate(entry, bathName) {
    if (!entry) return { kake: false, water: 'unknown', heating: 'unknown', result: 'pending' };
    if (NON_BATHING.test(bathName) || (entry.nonBathing || []).some(n => n.name === bathName)) return { kake: (entry.baths || []).includes(bathName), water: 'unknown', heating: 'unknown', result: 'not_applicable' };
    const kake = (entry.baths || []).includes(bathName) || (entry.otherBaths || []).includes(bathName);
    const t = entry.treatment || {};
    const water = ruleStatus(t.water, bathName), heating = ruleStatus(t.heating, bathName);
    const result = water === 'yes' || heating === 'yes' ? 'excluded' : (kake && water === 'none' && heating === 'none' ? 'certified' : 'pending');
    return { kake, water, heating, result };
  }
  function certifiedBaths(entry) {
    if (!entry) return [];
    return [...new Set([...(entry.baths || []), ...(entry.otherBaths || [])])].filter(n => evaluate(entry, n).result === 'certified');
  }
  window.ONSEN_GENSEI = { evaluate, certifiedBaths };
})();
