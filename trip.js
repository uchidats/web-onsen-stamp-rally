// 「次の休みに行ける湯」: これからの土日祝ごとに、使えるきっぷと、その日に営業しているまだ行っていない湯を挙げる。
// きっぷと祝日は tickets.js、営業期間と冬の行き方は seasons.js、駅からの目安は access.js のデータを使う。
// 計算はすべてブラウザの中で行い、訪問記録を外へ送る処理は持たない。日付は 'YYYY-MM-DD' の文字列(日本時間)で扱う。
window.OnsenTrip = (() => {
  const DAY = 86400000, EDGE_DAYS = 14, PAGE = 6, RUNS = 8, WEEK = '日月火水木金土';
  const T = window.ONSEN_TICKETS, S = window.ONSEN_SEASONS;
  const ms = d => Date.parse(d + 'T00:00:00Z'), addDays = (d, n) => new Date(ms(d) + n * DAY).toISOString().slice(0, 10);
  const weekday = d => new Date(ms(d)).getUTCDay(), inRange = (d, [from, to]) => from <= d && d <= to, inAny = (d, ranges) => (ranges || []).some(r => inRange(d, r));
  const todayJst = (now = new Date()) => new Date(now.getTime() + 9 * 3600000).toISOString().slice(0, 10);
  const isHoliday = d => T.holidays.includes(d), isOff = d => weekday(d) === 0 || weekday(d) === 6 || isHoliday(d);

  // 今日から先の、続いた休み(土日祝)。祝日データの終わりを越えたら打ち切り、祝日の抜けた連休を出さない
  function offRuns(today, count = RUNS) {
    const runs = [];
    for (let d = today; runs.length < count && d <= T.holidaysThrough; d = addDays(d, 1)) {
      if (!isOff(d)) continue;
      const days = [d];
      while (isOff(addDays(d, 1))) days.push(d = addDays(d, 1));
      runs.push(days);
    }
    return runs;
  }

  // その休みでの、きっぷの最もよい使い方。休みの日数を多く含む使い始めを選び、同じなら購入に余裕がある遅いほうにする
  function ticketPlan(ticket, run, today) {
    let best = null;
    for (let start = addDays(run[0], 1 - ticket.days); start <= run[run.length - 1]; start = addDays(start, 1)) {
      const window_ = Array.from({ length: ticket.days }, (_, i) => addDays(start, i)), end = window_[window_.length - 1];
      if (!inRange(start, ticket.use) || !inRange(end, ticket.use) || window_.some(d => inAny(d, ticket.blackout))) continue;
      const lastBuy = addDays(start, -ticket.buyBefore), buyBy = lastBuy < ticket.sale[1] ? lastBuy : ticket.sale[1];
      if (buyBy < today || buyBy < ticket.sale[0]) continue;
      const days = run.filter(d => window_.includes(d));
      if (!best || days.length >= best.days.length) best = { ticket, start, end, days, buyBy, buyFrom: ticket.sale[0] > today ? ticket.sale[0] : '' };
    }
    return best;
  }
  const ticketPlans = (run, today) => T.tickets.map(t => ticketPlan(t, run, today)).filter(Boolean);

  // きっぷで最寄り駅まで行けるか。行けるなら補足(別料金など。無ければ空文字)、行けないなら null
  function coverage(ticket, station, dayCount) {
    if (Object.hasOwn(ticket.stations, station)) return ticket.stations[station];
    if (dayCount >= 3 && ticket.far && Object.hasOwn(ticket.far, station)) return ticket.far[station];
    return null;
  }

  // 最寄り駅かバス・送迎の起点のどちらかへ行ければよい。別料金なしで行ける駅があれば、補足は出さない
  function coverageAny(ticket, stations, dayCount) {
    const extras = stations.map(s => coverage(ticket, s, dayCount)).filter(v => v !== null);
    return extras.length ? extras.includes('') ? '' : extras[0] : null;
  }

  const openRanges = s => Array.isArray(s.open[0]) ? s.open : [s.open];
  const isOpenOn = (s, d) => !inAny(d, s.closed) && (!s.open || inAny(d.slice(5), openRanges(s)));
  const isStayOnly = x => /^(基本)?(宿泊のみ|日帰り入浴不可)/.test(x.bathing || '');
  const dayOfYear = md => Math.round((ms('2027-' + md) - ms('2027-01-01')) / DAY);
  // state: 'closed'(どの日も休み) / 'season'(決まった期間だけの営業で、その日は営業) / 'year'(冬も営業) / 'unknown'(未確認)
  function seasonStatus(id, days) {
    const s = S[id];
    if (!s) return { state: 'unknown' };
    if (s.suspended) return { state: 'closed' };
    const open = days.filter(d => isOpenOn(s, d));
    if (!open.length) return { state: 'closed' };
    const base = { state: s.open ? 'season' : 'year', partial: open.length < days.length, noDayBath: open.every(d => inAny(d, s.noDayBath)), noStay: open.every(d => inAny(d, s.noStay)) };
    if (!s.open) return base;
    const ranges = openRanges(s).map(r => r.map(dayOfYear)), at = open.map(d => dayOfYear(d.slice(5)));
    return { ...base, length: ranges.reduce((sum, [from, to]) => sum + to - from + 1, 0), edge: !!s.approx && at.some(n => ranges.some(([from, to]) => from <= n && n <= to && (n - from < EDGE_DAYS || to - n < EDGE_DAYS))) };
  }
  // days のうちに湯に入れるか。日帰りで入れる日があるか、泊まれて翌日も休み(run の中)の日があればよい。営業期間が未確認の施設は、開いているものとして見る
  function canBathe(x, days, run) {
    const s = S[x.id] || {};
    return days.some(d => isOpenOn(s, d) && (!isStayOnly(x) && !inAny(d, s.noDayBath) || !inAny(d, s.noStay) && run.includes(addDays(d, 1))));
  }
  const seasonText = id => { const s = S[id]; return s ? s.text || '冬も営業' : ''; };
  const winterText = id => (S[id] || {}).winter || '';
  const isWinter = days => days.some(d => ['12', '01', '02', '03'].includes(d.slice(5, 7)));

  // おすすめ。休業の湯(closed)と、泊まらないと入れないのに翌日が休みでない湯(needStay)は分けて返す。北海道は鉄道のきっぷでは遠いので含めず、件数だけ返す。並び順は きっぷで行ける(元を取りやすい県が先) → 営業期間が短い → 冬も営業 → 未確認、同じなら上りが少ない順
  function recommend({ data, isVisited, run, plans, ticketId }) {
    const left = data.filter(x => !isVisited(x)), items = [], closed = [], needStay = [], plan = plans.find(p => p.ticket.id === ticketId);
    for (const x of left) {
      if (x.prefecture === '北海道') continue;
      const station = window.OnsenAccess.station(x), hub = window.OnsenAccess.hub(x), stations = hub ? [station, hub.station] : [station];
      const covered = plans.map(p => ({ plan: p, extra: coverageAny(p.ticket, stations, p.days.length) })).filter(c => c.extra !== null);
      if (plan && !covered.some(c => c.plan === plan)) continue;
      const days = plan ? plan.days : run, status = seasonStatus(x.id, days);
      (status.state === 'closed' ? closed : canBathe(x, days, run) ? items : needStay).push({ x, station, hub, status, covered });
    }
    const group = { season: 0, year: 1, unknown: 2 }, climb = x => (window.OnsenAccess.route(x) || { climbM: Infinity }).climbM;
    const value = i => !i.covered.length ? 2 : i.covered.some(c => !c.plan.ticket.worth || c.plan.ticket.worth.includes(i.x.prefecture)) ? 0 : 1;
    const key = i => [value(i), group[i.status.state], i.status.length || 0, climb(i.x), i.x.number];
    items.sort((a, b) => { const p = key(a), q = key(b), n = p.findIndex((v, k) => v !== q[k]); return n < 0 ? 0 : p[n] - q[n]; });
    return { items, closed, needStay, hokkaido: left.filter(x => x.prefecture === '北海道').length };
  }

  const md = d => Number(d.slice(5, 7)) + '/' + Number(d.slice(8)), dayName = d => '(' + WEEK[weekday(d)] + (isHoliday(d) ? '・祝' : '') + ')';
  const dateText = d => md(d) + dayName(d);
  const spanText = days => days.length === 1 ? dateText(days[0]) : dateText(days[0]) + '〜' + dateText(days[days.length - 1]);

  function create({ container, data, isVisited, onDetail, now }) {
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const link = (url, text, cls = 'trip-link') => '<a class="' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(text) + '（新しいタブで開く）">' + esc(text) + '</a>';
    const today = todayJst(now), runs = offRuns(today), find = s => container.querySelector(s);
    if (!runs.length) { container.closest('section').hidden = true; return { refresh() {} }; }
    let index = 0, ticketId = '', shown = PAGE, drawnFor = null;
    container.innerHTML = '<div class="trip-runs" role="group" aria-label="休みを選ぶ">' + runs.map((r, i) => '<button type="button" class="trip-run" data-run="' + i + '"><span>' + esc(spanText(r)) + '</span><small>' + (r.length > 2 ? r.length + '連休・' : '') + (n => n ? 'きっぷ' + n + '種' : 'きっぷなし')(ticketPlans(r, today).length) + '</small></button>').join('') + '</div>'
      + '<h3 class="trip-subhead">この休みに使えるきっぷ</h3><div class="trip-tickets"></div>'
      + '<h3 class="trip-subhead trip-results-head" tabindex="-1">行ける湯</h3><p class="trip-count" role="status"></p><ul class="trip-list"></ul><button type="button" class="btn trip-more">さらに表示</button><details class="trip-closed"><summary></summary><ul></ul></details><div class="trip-foot"></div>';

    function ticketCard(p) {
      const t = p.ticket, on = t.id === ticketId, name = (t.members ? '大人の休日倶楽部会員' : '');
      return '<article class="trip-ticket' + (on ? ' is-on' : '') + '"><h4>' + esc(t.name) + '</h4>' + (name ? '<span class="tag gold">' + name + '限定</span>' : '')
        + '<dl><dt>値段</dt><dd>' + esc(t.price) + '</dd><dt>使い方</dt><dd>' + esc(dateText(p.start)) + 'から連続' + t.days + '日間' + (p.days.length < t.days || p.days.length < runs[index].length ? '（この休みは' + (p.days.length < runs[index].length ? esc(spanText(p.days)) + 'だけ' : p.days.length + '日分') + '）' : '') + '</dd>'
        + '<dt>購入</dt><dd><strong>' + (p.buyFrom ? esc(dateText(p.buyFrom)) + '〜' : '') + esc(dateText(p.buyBy)) + (p.buyFrom ? '' : 'まで') + '</strong></dd></dl><p class="trip-ticket-note">' + esc(t.note) + '</p>'
        + '<div class="trip-ticket-actions"><button type="button" class="stamp" data-ticket="' + esc(t.id) + '" aria-pressed="' + on + '" aria-label="' + esc(t.name) + 'で行ける湯に絞る">' + (on ? '絞り込みを解除' : 'このきっぷで行ける湯') + '</button>' + link(t.url, t.by) + '</div></article>';
    }
    function itemRow(i, days) {
      const { x, station, hub, status } = i, route = window.OnsenAccess.routeText(x), flags = [];
      if (status.edge) flags.push('営業の始まり・終わりの時期です。営業日を要確認');
      if (status.partial) flags.push('休みの一部は休業です');
      if (isStayOnly(x)) flags.push('入浴は宿泊者のみ'); else if (status.noDayBath) flags.push('この日は日帰り入浴を休止中');
      if (status.noStay) flags.push('この日は宿泊を休止中');
      return '<li class="trip-item"><div class="trip-item-head"><button type="button" class="trip-name" data-trip-detail="' + esc(x.id) + '">' + esc(x.facility) + '</button><span class="trip-onsen">' + esc(x.onsen) + '・' + esc(x.prefecture) + '</span></div>'
        + '<p class="trip-route">' + esc(station || '最寄り駅は未登録') + (route ? '（' + esc(route) + '）' : '') + (hub ? '<br>バス・送迎の起点：' + esc(hub.station) + '（' + esc(hub.text) + '）' : '') + '</p>'
        + '<p class="trip-season' + (status.state === 'unknown' ? ' is-unknown' : '') + '">営業期間：' + (status.state === 'unknown' ? '未確認' : esc(seasonText(x.id))) + '</p>'
        + (isWinter(days) && winterText(x.id) ? '<p class="trip-winter">冬の行き方：' + esc(winterText(x.id)) + '</p>' : '')
        + (flags.length ? '<p class="trip-flag">' + flags.map(esc).join('。') + '。</p>' : '')
        + (i.covered.length ? '<ul class="trip-tags">' + i.covered.map(c => '<li class="tag">' + esc(c.plan.ticket.name) + (c.extra ? '（' + esc(c.extra) + '）' : '') + '</li>').join('') + '</ul>' : '') + '</li>';
    }
    function refresh() {
      const run = runs[index], plans = ticketPlans(run, today);
      if (!plans.some(p => p.ticket.id === ticketId)) ticketId = '';
      const { items, closed, needStay, hokkaido } = recommend({ data, isVisited, run, plans, ticketId }), plan = plans.find(p => p.ticket.id === ticketId), days = plan ? plan.days : run, unknown = items.filter(i => i.status.state === 'unknown').length, out = closed.length + needStay.length;
      container.querySelectorAll('.trip-run').forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
      find('.trip-tickets').innerHTML = plans.length ? plans.map(ticketCard).join('') : '<p class="note">この休みに使える、登録済みのきっぷはありません。</p>';
      find('.trip-count').textContent = items.length ? spanText(days) + (plan ? '・' + plan.ticket.name : '') + '：まだ行っていない湯 ' + items.length + '施設' + (unknown ? '（うち営業期間が未確認 ' + unknown + '施設）' : '') : out ? '条件に合うまだ行っていない湯は、この日はどこも入れません。' : '条件に合うまだ行っていない湯はありません。';
      find('.trip-list').innerHTML = items.slice(0, shown).map(i => itemRow(i, days)).join('');
      find('.trip-more').hidden = items.length <= shown;
      const box = find('.trip-closed'); box.hidden = !out;
      box.querySelector('summary').textContent = 'この日は入れないため外した湯（' + out + '施設）';
      box.querySelector('ul').innerHTML = [...closed.map(i => [i.x, seasonText(i.x.id)]), ...needStay.map(i => [i.x, '宿泊者のみ。翌日が休みではないため、泊まれません'])].map(([x, why]) => '<li><button type="button" class="trip-name" data-trip-detail="' + esc(x.id) + '">' + esc(x.facility) + '</button><span>' + esc(why) + '</span></li>').join('');
      const oneWay = window.OnsenAccess.oneWayUrl({ prefecture: '福島県' });
      find('.trip-foot').innerHTML = '<ul class="trip-foot-links"><li>' + link(oneWay, '片道GO!の車を探す（東北発）') + '<small>東北からの帰りに。非公式ビューア</small></li>'
        + (hokkaido ? T.flights.map(f => '<li>' + link(f.url, f.name) + '<small>北海道のまだ行っていない' + hokkaido + '施設は、飛行機が必要なため上の一覧に含めていません</small></li>').join('') : '') + '</ul>'
        + '<details class="trip-upcoming"><summary>日程が未発表のきっぷ</summary><ul>' + T.upcoming.map(u => '<li>' + esc(u.name) + '：' + esc(u.text) + '</li>').join('') + '</ul></details>'
        + '<p class="note">東京発・土日祝の場合です。きっぷと営業期間は' + esc(T.checkedAt.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1年$2月$3日')) + 'に確認しました。購入や予約の前に公式サイトで確かめてください。</p>';
    }
    container.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.tripDetail) return onDetail(b.dataset.tripDetail);
      if (b.dataset.run) { index = Number(b.dataset.run); shown = PAGE; refresh(); }
      else if (b.dataset.ticket) { const id = b.dataset.ticket; ticketId = ticketId === id ? '' : id; shown = PAGE; refresh(); container.querySelector('[data-ticket="' + id + '"]').focus({ preventScroll: true }); }
      else if (b.classList.contains('trip-more')) { shown += PAGE; refresh(); }
    });
    // 検索や絞り込みでも呼ばれるので、訪問記録が変わったときだけ描き直す
    return { refresh() { const key = data.filter(isVisited).map(x => x.id).join(); if (key !== drawnFor) { drawnFor = key; refresh(); } } };
  }
  return { create, todayJst, offRuns, ticketPlan, ticketPlans, coverage, seasonStatus, canBathe, seasonText, winterText, recommend, spanText };
})();
