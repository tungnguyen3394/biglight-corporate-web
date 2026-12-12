// Màn mở đầu trang 採用情報 (2026-12-11, CEO duyệt demo https://claude.ai/artifact/Qduh82Bof8rxtPoANDnZFm).
// Nhịp theo trang tuyển dụng b-lightgroup (chỉ học cách chuyển động; chữ, màu, ảnh là của BIGLIGHT):
//   2026-12-12 CEO: chuyển động phải GIỐNG Y HỆT trang mẫu → lấy đúng thông số của họ:
//   hàng chữ lao vào từ hai bên 0,85s (lệch nhau 80ms) + chạy ngang 14s/vòng → 1s đổ màu (.45s) → 1,55s nhãn trắng bật ra (.6s, không lắc)
//   → tan sau ≥2,6s và khi trang tải xong: hàng chữ bay ra hai bên .8s, nhãn phóng to mờ dần .45s, nền tan .55s. Cỡ chữ / màu / câu chữ GIỮ của BIGLIGHT.
// - Hiện MỖI LẦN mở / tải lại trang (CEO 2026-12-11: tải lại mà mất chữ chạy là lỗi); bấm hoặc Esc để bỏ qua.
// - Không JS / người bật «giảm chuyển động» → không có màn mở đầu.
// - 2026-12-12 CEO: CHỈ nhãn trắng có khối màu lệch phía sau (như trang mẫu); cỡ chữ, màu hàng chữ, tốc độ giữ nguyên bản 12-11 — đừng đổi.
// - Class đều có tiền tố op (class ngắn .t/.r/.lb/.skip/.en đã có trong CSS của site).
// html(words, label): words = 3 từ khoá của trang (挑戦・チームワーク・革新 theo từng tiếng), label = câu trên nhãn trắng.
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const CSS = `#op{position:fixed;inset:0;z-index:9999;background:#072a66;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:clamp(2px,1vh,12px);cursor:pointer}
html:not(.js) #op{display:none}
#op .opr{white-space:nowrap;line-height:1.12;font-weight:800;font-size:clamp(44px,6.9vw,100px);letter-spacing:.02em;will-change:transform}
#op .opr{transform:translateX(-110%);animation:op-in .85s cubic-bezier(.2,.8,.2,1) forwards;animation-delay:calc(var(--k,0)*80ms);--oc:#3fa9f5}
#op .opr.oprr{transform:translateX(110%)}
#op .opr.ope{--oc:#7cc6ff}
#op .opr>div{display:inline-block;animation:op-l 14s linear infinite}
#op .opr.oprr>div{animation-name:op-r}
#op .opr span{display:inline-block;padding-right:.55em}
#op .opr.ope{font-family:Roboto,"Noto Sans JP",sans-serif;letter-spacing:.04em}
#op .opr .opt{color:transparent;-webkit-text-stroke:1.4px rgba(255,255,255,.32);animation:op-fill .45s forwards;animation-delay:calc(1s + var(--k,0)*70ms)}
#op.fill .opr .opt{color:#3fa9f5;-webkit-text-stroke-color:#3fa9f5}
#op.fill .opr.ope .opt{color:#7cc6ff;-webkit-text-stroke-color:#7cc6ff}
@keyframes op-in{to{transform:none}}
@keyframes op-fill{to{color:var(--oc);-webkit-text-stroke-color:var(--oc)}}
@keyframes op-l{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes op-r{from{transform:translateX(-50%)}to{transform:translateX(0)}}
#op .oplb{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(8deg) scale(.3);opacity:0;animation:op-pop .6s 1.55s cubic-bezier(.3,1.7,.5,1) forwards;background:#fff;color:#072a66;font-weight:800;font-size:clamp(19px,3vw,44px);line-height:1.45;letter-spacing:.06em;padding:.45em 1em;width:max-content;max-width:min(88vw,1100px);text-align:center;box-shadow:.3em .24em 0 #3fa9f5}
html:not([lang=ja]) #op .oplb{letter-spacing:0}
@keyframes op-pop{to{opacity:1;transform:translate(-50%,-50%) rotate(-4deg) scale(1)}}
#op.out{pointer-events:none;animation:op-bg .55s .45s both}
#op.out .opr{transform:none;animation:op-outl .8s cubic-bezier(.76,0,.24,1) forwards;animation-delay:calc(var(--k,0)*50ms)}
#op.out .opr.oprr{animation-name:op-outr}
#op.out .oplb{opacity:1;transform:translate(-50%,-50%) rotate(-4deg);animation:op-chipx .45s cubic-bezier(.7,0,.8,.3) forwards}
#op.out .opsk{opacity:0}
@keyframes op-outl{to{transform:translateX(-120%)}}
@keyframes op-outr{to{transform:translateX(120%)}}
@keyframes op-chipx{to{opacity:0;transform:translate(-50%,-50%) rotate(-4deg) scale(1.6)}}
@keyframes op-bg{to{background-color:rgba(7,42,102,0)}}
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
rows=op.querySelectorAll('.opr');for(var j=0;j<rows.length;j++)rows[j].style.setProperty('--k',(rows.length>1?j*4/(rows.length-1):0).toFixed(2));
H.classList.add('op-ran','op-wait');document.body.style.overflow='hidden';
var t0=Date.now(),loaded=false,done=false;
function end(){if(done)return;done=true;op.classList.add('fill','out');H.classList.remove('op-wait');H.classList.add('op-done');document.body.style.overflow='';setTimeout(function(){op.remove();},1050);}
function tryEnd(){if(loaded&&Date.now()-t0>=2600)end();}
addEventListener('load',function(){loaded=true;setTimeout(tryEnd,Math.max(0,2600-(Date.now()-t0)));});
document.addEventListener('DOMContentLoaded',function(){setTimeout(function(){loaded=true;tryEnd();},4000);});
setTimeout(end,7000);
op.addEventListener('click',end);addEventListener('keydown',function(e){if(e.key==='Escape')end();});})();`.replace(/\n/g, '');

// nhãn: chỉ xuống dòng sau 「、」 (không để «る。» rơi một mình xuống dòng trên điện thoại)
const lbl = (s) => String(s).split(/(?<=、)/).map((p) => `<span style="display:inline-block">${esc(p)}</span>`).join('');
function html(words, label) {
  const brand = '<span class="opt">BIGLIGHT</span><span class="opt">ビッグライト</span>'.repeat(4);
  const kw = words.map((w) => `<span class="opt">${esc(w)}</span>`).join('').repeat(4);
  const rows = Array.from({ length: 9 }, (_, i) => (i % 2 === 0 ? `<div class="opr ope opl"><div>${brand}</div></div>` : `<div class="opr oprr"><div>${kw}</div></div>`)).join('');
  return `<style>${CSS}</style><div id="op" role="presentation" aria-hidden="true">${rows}<div class="oplb">${lbl(label)}</div><div class="opsk">SKIP ›</div></div><script>${JS}</script>`;
}

module.exports = { html };
