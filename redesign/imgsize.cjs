// 2026-12-26 Đọc [rộng, cao] của ảnh từ phần đầu file (WebP / PNG / JPEG) — không cần thư viện.
// Dùng cho srcset (mô tả «…w») của bản ảnh nhỏ <tên>-w<N>.webp (redesign/tools/img-variants.sh). Dùng chung cho biglight.jp và tokutei.
const fs = require('fs'), path = require('path');
function size(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') {
    const t = b.toString('ascii', 12, 16);
    if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >>> 14) & 0x3fff) + 1]; }
  }
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i + 9 < b.length;) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + b.readUInt16BE(i + 2);
    }
  }
  throw new Error('imgsize: không đọc được kích thước ' + file);
}
// Các bản nhỏ của một ảnh gốc: <dir>/<tên>-w<N>.webp → [{ f:'<tên>-w<N>.webp', w:N }] xếp từ nhỏ tới lớn
function variants(dir, file) {
  const base = file.replace(/\.[a-z0-9]+$/i, '');
  const re = new RegExp('^' + base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '-w(\\d+)\\.webp$');
  return fs.readdirSync(dir).map((f) => { const m = f.match(re); return m ? { f, w: +m[1] } : null; }).filter(Boolean).sort((a, b) => a.w - b.w);
}
module.exports = { size, variants };
