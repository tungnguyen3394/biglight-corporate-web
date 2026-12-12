// Lấy dữ liệu 特定技能ノート từ admin.biglight.jp (API công khai, chỉ những gì đã công khai trên trang):
//   /api/public/tokutei/posts → tokutei/data/posts.json  (bài viết ở tokutei.biglight.jp/admin, đã 公開)
//   /api/public/tokutei/feed  → tokutei/data/feed.json   (受入れ実績 từ CRM 雇用管理, đã bỏ dòng 非表示)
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
(async () => { await grab('/api/public/tokutei/posts', 'posts.json', true); await grab('/api/public/tokutei/feed', 'feed.json'); if (FAIL) process.exit(1); })();
