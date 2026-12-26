'use strict';
// data.js から「公開中の施設」(一時非公開 ONSEN_ARCHIVED を除いたもの)を読む。
// 県ごとの件数などをテストに直書きすると、施設の追加や一時非公開のたびに古くなるため、ここから数える。
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', '..', 'data.js'), 'utf8'), ctx);
const master = Array.from(ctx.window.ONSEN_DATA), archived = ctx.window.ONSEN_ARCHIVED || {};
const visible = master.filter(x => !archived[x.id]);
const inPref = pref => visible.filter(x => x.prefecture === pref);
// 画面の「N 施設 · M 温泉地」(同じ県の同じ温泉地は1つに数える)
const resultText = rows => `${rows.length} 施設 · ${new Set(rows.map(x => x.prefecture + '/' + x.onsen)).size} 温泉地`;
const prefectures = [...new Set(visible.map(x => x.prefecture))];
module.exports = { master, visible, inPref, resultText, prefectures };
