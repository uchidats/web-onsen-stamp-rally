'use strict';
// 背景地図の画像を、外部のサーバー(tile.openstreetmap.org)の代わりに手元で返す。
// 本物を取りに行くと、応答が遅いときに「画像がそろうまで」「ページの読み込みが終わるまで」の待ちが時間切れになり、
// 地図を開くテスト(背景地図・座標・アクセス解析など)がたまに失敗した。
// 本物の地図で画面を見たいときは、環境変数 ONSEN_E2E_REAL_TILES=1 を付けて実行する。
const zlib = require('node:zlib');
const PATTERN = 'https://tile.openstreetmap.org/*', SIZE = 256;

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, 'latin1'), data]), out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(zlib.crc32(body), body.length + 4);
  return out;
}
// 256×256の薄緑の画像。並び方のずれが画面写真で分かるように、左端と上端に青い線を入れる。
function tilePng() {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(SIZE, 0); header.writeUInt32BE(SIZE, 4); header[8] = 8; header[9] = 3;
  const rows = Buffer.alloc((SIZE + 1) * SIZE);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) rows[y * (SIZE + 1) + 1 + x] = x === 0 || y === 0 ? 1 : 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header),
    chunk('PLTE', Buffer.from([220, 235, 214, 120, 160, 200])), chunk('IDAT', zlib.deflateSync(rows)), chunk('IEND', Buffer.alloc(0))]);
}

// client はテスト本体とは別の接続にする。Fetch.enable は接続ごとに独立なので、テスト側の通信の差し替えや遮断と混ざらない。
async function serveTiles(client) {
  const body = tilePng().toString('base64');
  client.ws.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.method !== 'Fetch.requestPaused') return;
    // 返す前に地図が閉じられた要求は、もう存在しないのでエラーになる。待つ側には影響しない。
    client.send('Fetch.fulfillRequest', { requestId: message.params.requestId, responseCode: 200, body,
      responseHeaders: [{ name: 'Content-Type', value: 'image/png' }] }).catch(() => {});
  });
  await client.send('Fetch.enable', { patterns: [{ urlPattern: PATTERN }] });
}

module.exports = { serveTiles, tilePng };
