// Màn mở đầu trang 採用情報 (2026-12-11, CEO duyệt demo https://claude.ai/artifact/Qduh82Bof8rxtPoANDnZFm).
// Nhịp theo trang tuyển dụng b-lightgroup (chỉ học cách chuyển động; chữ, màu, ảnh là của BIGLIGHT):
//   0–1,2s hàng chữ viền trôi ngang → 1,2s đổ màu → 1,9s nhãn trắng nghiêng bật ra, lắc → 3,4s màn che tan → hero chạy.
// - Hiện MỖI LẦN mở / tải lại trang (CEO 2026-12-11: tải lại mà mất chữ chạy là lỗi); bấm hoặc Esc để bỏ qua.
// - Không JS / người bật «giảm chuyển động» → không có màn mở đầu.
// - 2026-12-12 CEO: CHỈ nhãn trắng có khối màu lệch phía sau (như trang mẫu); cỡ chữ, màu hàng chữ, tốc độ giữ nguyên bản 12-11 — đừng đổi.
// - Class đều có tiền tố op (class ngắn .t/.r/.lb/.skip/.en đã có trong CSS của site).
// html(words, label): words = 3 từ khoá của trang (挑戦・チームワーク・革新 theo từng tiếng), label = câu trên nhãn trắng.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CSS = `#op{position:fixed;inset:0;z-index:9999;background:#072a66;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:clamp(2px,1vh,12px);cursor:pointer}
html:not(.js) #op{display:none}
#op .opr{white-space:nowrap;line-height:1.12;font-weight:800;font-size:clamp(44px,6.9vw,100px);letter-spacing:.02em;will-change:transform}
#op .opr span{display:inline-block;padding-right:.55em}
#op .opr.ope{font-family:Roboto,"Noto Sans JP",sans-serif;letter-spacing:.04em}
#op .opr .opt{color:transparent;-webkit-text-stroke:1.4px rgba(255,255,255,.32);transition:color .55s ease,-webkit-text-stroke-color .55s ease}
#op.fill .opr .opt{color:#3fa9f5;-webkit-text-stroke-color:#3fa9f5}
#op.fill .opr.ope .opt{color:#7cc6ff;-webkit-text-stroke-color:#7cc6ff}
#op .opr.opl{animation:op-l 26s linear infinite}
#op .opr.oprr{animation:op-r 26s linear infinite}
@keyframes op-l{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes op-r{from{transform:translateX(-50%)}to{transform:translateX(0)}}
#op .oplb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-5deg) scale(0);background:#fff;color:#072a66;font-weight:800;font-size:clamp(19px,3vw,44px);line-height:1.45;letter-spacing:.06em;padding:.45em 1em;width:max-content;max-width:min(88vw,1100px);text-align:center;box-shadow:.3em .24em 0 #3fa9f5}
html:not([lang=ja]) #op .oplb{letter-spacing:0}
#op.lab .oplb{animation:op-pop .5s cubic-bezier(.3,1.6,.5,1) forwards,op-wob 1.6s ease-in-out .5s infinite alternate}
@keyframes op-pop{from{transform:translate(-50%,-50%) rotate(-12deg) scale(0)}to{transform:translate(-50%,-50%) rotate(-5deg) scale(1)}}
@keyframes op-wob{0%{transform:translate(-50%,-50%) rotate(-5deg) scale(1)}50%{transform:translate(-50%,-50%) rotate(-2deg) scale(1.03)}100%{transform:translate(-50%,-50%) rotate(-4deg) scale(1)}}
#op.out{background-color:rgba(7,42,102,0);opacity:0;visibility:hidden;transition:background-color .9s ease .1s,opacity .7s ease .55s,visibility 0s 1.3s}
#op.out .oplb{animation:none;transform:translate(-50%,-50%) rotate(-4deg) scale(1.06);transition:transform .6s}
#op .opsk{position:absolute;right:24px;bottom:20px;font:700 12px/1 Roboto,sans-serif;letter-spacing:.2em;color:rgba(255,255,255,.55)}
body:has(#op),html.op-ran body{animation:none!important;opacity:1!important}
html.op-wait .rc-hero *{animation-play-state:paused!important}
.rc-catch .ln{position:relative}
html.op-done .rc-catch .ln::after{content:"";position:absolute;top:-10%;bottom:-10%;left:-30%;width:22%;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.75),rgba(255,255,255,0));transform:skewX(-18deg);opacity:0;animation:op-shine 1s cubic-bezier(.3,.6,.3,1) 1.5s forwards;pointer-events:none}
html.op-done .rc-catch .ln+.ln::after{animation-delay:1.7s}
@keyframes op-shine{0%{left:-30%;opacity:0}15%{opacity:1}100%{left:115%;opacity:0}}
@media (prefers-reduced-motion:reduce){#op{display:none}html.op-wait .rc-hero *{animation-play-state:running!important}}`.replace(/\n/g, '');

const JS = `(function(){var op=document.getElementById('op'),H=document.documentElement;if(!op)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){op.remove();return;}
var rows=op.querySelectorAll('.opr'),lb=op.querySelector('.oplb'),i=0;
while(op.scrollHeight<=innerHeight+rows[0].offsetHeight*2&&i<30){op.insertBefore(rows[i%2].cloneNode(true),lb);i++;}
H.classList.add('op-ran','op-wait');document.body.style.overflow='hidden';
var T=[],done=false;
function end(){if(done)return;done=true;T.forEach(clearTimeout);op.classList.add('fill','out');H.classList.remove('op-wait');H.classList.add('op-done');document.body.style.overflow='';setTimeout(function(){op.remove();},1400);}
T.push(setTimeout(function(){op.classList.add('fill');},1200));
T.push(setTimeout(function(){op.classList.add('lab');},1900));
T.push(setTimeout(end,3400));
op.addEventListener('click',end);addEventListener('keydown',function(e){if(e.key==='Escape')end();});})();`.replace(/\n/g, '');

// nhãn: chỉ xuống dòng sau 「、」 (không để «る。» rơi một mình xuống dòng trên điện thoại)
const lbl = (s) => String(s).split(/(?<=、)/).map((p) => `<span style="display:inline-block">${esc(p)}</span>`).join('');
function html(words, label) {
  const brand = '<span class="opt">BIGLIGHT</span><span class="opt">ビッグライト</span>'.repeat(4);
  const kw = words.map((w) => `<span class="opt">${esc(w)}</span>`).join('').repeat(3);
  const rows = Array.from({ length: 9 }, (_, i) => (i % 2 === 0 ? `<div class="opr ope opl">${brand}</div>` : `<div class="opr oprr">${kw}</div>`)).join('');
  return `<style>${CSS}</style><div id="op" role="presentation" aria-hidden="true">${rows}<div class="oplb">${lbl(label)}</div><div class="opsk">SKIP ›</div></div><script>${JS}</script>`;
}

module.exports = { html };
