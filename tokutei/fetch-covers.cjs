// 2026-12-26 LCP: ảnh bìa bài viết (アイキャッチ) nằm ở biglight.jp/assets/uploads — tên miền KHÁC nên trình duyệt phải mở thêm một kết nối
// (DNS + TLS ≈ 0.5 s trên 4G) rồi mới tải được ảnh lớn nhất của trang bài / trang danh sách. Chép sẵn về tokutei/data/covers/ lúc build,
// build.cjs đưa vào /img/cover/ (cùng tên miền). Không tải được ảnh nào thì trang vẫn dùng địa chỉ gốc ở biglight.jp như trước.
// Chạy: build.cjs tự gọi (node tokutei/fetch-covers.cjs). Chỉ GET ảnh công khai; không ghi gì lên máy chủ.
const fs = require('fs'); const path = require('path');
const CORP = 'https://biglight.jp';
const DIR = path.join(__dirname, 'data', 'covers');
const RE = /^https:\/\/biglight\.jp\/assets\/uploads\/([A-Za-z0-9._-]+\.(?:jpe?g|png|webp))$/;
const urlOf = (p) => { const i = String((p && (p.cover_image || p.og_image)) || ''); return i.startsWith('/') ? CORP + i : i; };
// tên file trong /img/cover/ của một địa chỉ ảnh bìa ('' = không phải ảnh ở biglight.jp/assets/uploads)
const nameOf = (u) => { const m = String(u).match(RE); return m ? m[1] : ''; };
module.exports = { DIR, nameOf };
if (require.main === module) (async () => {
  let posts = []; try { posts = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'posts.json'), 'utf8')); } catch (e) {}
  fs.mkdirSync(DIR, { recursive: true });
  const todo = [...new Set(posts.map(urlOf).filter(nameOf))].filter((u) => { try { return fs.statSync(path.join(DIR, nameOf(u))).size === 0; } catch (e) { return true; } });
  let ok = 0, ng = 0;
  const one = async (u) => {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'tokutei-build' }, signal: AbortSignal.timeout(15000) });
      if (!r.ok || !/^image\//.test(r.headers.get('content-type') || '')) throw new Error(String(r.status));
      const b = Buffer.from(await r.arrayBuffer()); if (b.length < 200 || b.length > 4e6) throw new Error('size ' + b.length);
      fs.writeFileSync(path.join(DIR, nameOf(u)), b); ok++;
    } catch (e) { ng++; console.warn('⚠ ảnh bìa không tải được (' + e.message + '): ' + u + ' — trang dùng địa chỉ gốc'); }
  };
  for (let i = 0; i < todo.length; i += 6) await Promise.all(todo.slice(i, i + 6).map(one));
  console.log('covers: tải ' + ok + ', lỗi ' + ng + ', đã có ' + (fs.readdirSync(DIR).length - ok));
})();
