// Lấy dữ liệu 特定技能ノート từ admin.biglight.jp (API công khai, chỉ những gì đã công khai trên trang):
//   /api/public/tokutei/posts → tokutei/data/posts.json  (bài viết ở tokutei.biglight.jp/admin, đã 公開)
//   /api/public/tokutei/feed  → tokutei/data/feed.json   (受入れ実績 từ CRM 雇用管理, đã bỏ dòng 非表示)
//   /api/public/tokutei/research → tokutei/data/research.json (BIGLIGHT リサーチ: số đã bấm 公開 ở admin)
// Chạy trước build trong deploy-tokutei.yml. Lỗi mạng → giữ file cũ (nếu có), build vẫn chạy.
const fs = require('fs'); const path = require('path');
const BASE = process.env.ADMIN_PUBLIC || 'https://admin.biglight.jp';
const DIR = path.join(__dirname, 'data');
fs.mkdirSync(DIR, { recursive: true });
let FAIL = false;
async function grab(p, out, must) {
  try {
    const r = await fetch(BASE + p, { headers: { 'User-Agent': 'tokutei-build' }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(p + ' ' + r.status);
    const j = await r.json();
    if (!Array.isArray(j.items)) throw new Error(p + ' không có items');
    fs.writeFileSync(path.join(DIR, out), JSON.stringify(j.items, null, 1));
    console.log(out + ':', j.items.length);
  } catch (e) {
    console.warn('⚠ không lấy được ' + p + ' (' + e.message + ') — giữ bản cũ');
    if (!fs.existsSync(path.join(DIR, out))) { fs.writeFileSync(path.join(DIR, out), '[]'); if (must) FAIL = true; }
  }
}
// posts.json là nguồn bài chính: không lấy được và cũng không có bản cũ → thoát lỗi (deploy dừng, trang đang chạy giữ nguyên)
// BIGLIGHT リサーチ: số tổng hợp đã bấm «公開» ở admin (một object, không phải items). Chưa công bố → ghi null → build không dựng mục /research/.
async function grabResearch() {
  const out = path.join(DIR, 'research.json');
  try {
    const r = await fetch(BASE + '/api/public/tokutei/research', { headers: { 'User-Agent': 'tokutei-build' }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error('research ' + r.status);
    const j = await r.json();
    if (!('data' in j)) throw new Error('research không có data');
    // history = số chính của từng quý (admin lưu mỗi lần công bố) → build dựng bảng «これまでの推移» khi có từ 2 quý
    fs.writeFileSync(out, JSON.stringify(j.data ? Object.assign({}, j.data, { history: Array.isArray(j.history) ? j.history : [] }) : null, null, 1));
    console.log('research.json:', j.data ? j.data.asOf : 'chưa công bố');
  } catch (e) {
    console.warn('⚠ không lấy được research (' + e.message + ') — giữ bản cũ');
    if (!fs.existsSync(out)) fs.writeFileSync(out, 'null');
  }
}
// redirects.json: bài đang đăng bị đổi slug / đổi 掲載先 ở admin → URL cũ → URL mới (build.cjs sinh luật 301)
(async () => { await grab('/api/public/tokutei/posts', 'posts.json', true); await grab('/api/public/tokutei/feed', 'feed.json'); await grab('/api/public/redirects', 'redirects.json'); await grabResearch(); if (FAIL) process.exit(1); })();
