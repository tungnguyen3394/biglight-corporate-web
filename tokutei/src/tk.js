/* 2026-12-26 Google Fonts không chặn lần vẽ đầu: <head> chỉ preload CSS font (<link rel="preload" as="style" id="gf">), ở đây mới gắn thành stylesheet.
   CSP của site: script-src 'self' → không dùng được onload= hay script inline, nên làm trong file này. Tắt JS: <noscript> trong <head> lo. */
/* 2027-01-01 ảnh chính (fetchpriority="high") tải xong mới gắn font, chậm nhất 2,5 giây: file chữ không tranh đường truyền với ảnh (LCP) */
(function(){var l=document.getElementById('gf'),h=document.querySelector('img[fetchpriority="high"]');if(!l)return;
  /* 2027-01-02 CLS: 字が 1 本ずつ 入れ替わると 途中で 行が 折り返し直す → 全部 届くまで html.fw（代わりの 字の まま）、そろったら 1 回で 切り替える。遅くとも 4 秒 */
  function on(){var d=document.documentElement,f=document.fonts,t;
    if(f&&f.load&&window.Promise){d.classList.add('fw');t=function(){d.classList.remove('fw');};
      l.addEventListener('load',function(){var x=document.body.innerText||'';
        Promise.all([f.load('16px "Noto Sans JP"',x),f.load('500 16px Inter',x),f.load('700 16px Inter',x),f.load('800 16px Inter',x)]).then(t,t);});
      l.addEventListener('error',t);setTimeout(t,4000);}
    l.rel='stylesheet';}
  if(!h||h.complete)on();else{h.addEventListener('load',on);h.addEventListener('error',on);setTimeout(on,2500);}})();
/* 2027-01-01 お取引企業 の ロゴ（img[data-ds]）: 最初の 写真を 読み終えて（遅くとも 4 秒）、帯が 近くに 来てから まとめて 読む。
   横に 流れる 帯なので 1 枚ずつの lazy は 使わない（右から 来る ロゴが 空に 見える） */
(function(){
  var im=[].slice.call(document.querySelectorAll('.ptn img[data-ds]'));if(!im.length)return;
  function load(){im.forEach(function(i){i.src=i.getAttribute('data-ds');i.removeAttribute('data-ds');});im=[];}
  function watch(){if(!('IntersectionObserver' in window))return load();
    var o=new IntersectionObserver(function(e){if(e.some(function(x){return x.isIntersecting;})){o.disconnect();load();}},{rootMargin:'200px 0px'});o.observe(document.querySelector('.ptn'));}
  var h=document.querySelector('img[fetchpriority="high"]'),d=0;function go(){if(!d){d=1;watch();}}
  if(!h||h.complete)go();else{h.addEventListener('load',go);h.addEventListener('error',go);setTimeout(go,4000);}
})();
/* Đếm lượt đọc bài → bấm nút → gửi 資料請求 (2026-12-17, CEO duyệt audit SEO): gửi về CRM api-crm.biglight.jp/mktbot/t
   giống biglight.jp (bl-track.js) nhưng KHÔNG dùng Cookie / sessionStorage / localStorage — chỉ gửi đường dẫn trang, nhãn nút, loại form.
   view = mở bài /articles/<slug>/ ; cta = bấm 資料 / 無料相談 / điện thoại trong bài ; conv = gửi form 資料請求 thành công.
   conv gắn với bài vừa đọc (document.referrer cùng site, /articles/<slug>/), không có thì '/articles/' (để CRM biết là tokutei). */
var TKT=(function(){
  var API='https://api-crm.biglight.jp/mktbot/t',path=location.pathname;
  var isArticle=/^\/articles\/(?!page\/)[^\/]+\/?$/.test(path);
  function post(o){try{var b=JSON.stringify(o);if(navigator.sendBeacon&&navigator.sendBeacon(API,b))return;fetch(API,{method:'POST',body:b,keepalive:true,mode:'no-cors'}).catch(function(){});}catch(e){}}
  if(isArticle)post({e:'view',p:path});
  function label(a){var h=a.getAttribute('href')||'';if(/^tel:/i.test(h))return '電話';if(/\/download\//.test(h))return '資料ダウンロード';if(/\/contact\/?/.test(h))return '無料相談';return '';}
  document.addEventListener('click',function(e){if(!isArticle)return;var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var l=label(a);if(l)post({e:'cta',p:path,l:l});},true);
  function src(){try{var r=document.referrer?new URL(document.referrer):null;if(r&&r.origin===location.origin&&/^\/articles\/(?!page\/)[^\/]+\/?$/.test(r.pathname))return r.pathname;}catch(e){}return '/articles/';}
  return {conv:function(kind){var sid=(Date.now().toString(36)+Math.random().toString(36).slice(2,12)).replace(/[^a-z0-9]/g,'');post({e:'conv',p:path,k:kind,s:sid,src:src()});}};
})();

/* ===== 2026-12-24 流入元: 問い合わせが どの ページ・外部サイトから 来たかを フォームと 一緒に 送る =====
   ・保存しない（Cookie・sessionStorage・localStorage を 使わない）。使うのは document.referrer と アドレスの ?from= ?ref= だけ。
   ・送るのは パス（例 tokutei.biglight.jp/articles/xxx/）と 外部サイトの ホスト名（例 google.com）だけ。検索語・個人は 送らない。
   ・フォーム（/contact/・/download/）へ 行く リンクを 押したとき、いまの ページを ?from= に、外から 来た サイトを ?ref= に 付けて 渡す。 */
var BLSRC=(function(){
  var H=location.hostname,P=location.pathname,from='',ref='';
  function okFrom(t){t=String(t||'').toLowerCase();return /^([a-z0-9-]+\.)*biglight\.jp\/[a-z0-9\-_\/.%]*$/.test(t)&&t.length<=160?t:'';}
  function okRef(t){t=String(t||'').toLowerCase().replace(/^www\./,'');return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(t)&&!/(^|\.)biglight\.jp$/.test(t)&&t.length<=80?t:'';}
  try{var r=document.referrer?new URL(document.referrer):null;
    if(r){if(/(^|\.)biglight\.jp$/.test(r.hostname)){if(r.hostname+r.pathname!==H+P)from=okFrom(r.hostname+r.pathname);}else ref=okRef(r.hostname);}}catch(e){}
  try{var q=new URLSearchParams(location.search);from=okFrom(q.get('from'))||from;ref=okRef(q.get('ref'))||ref;}catch(e){}
  function isForm(h,p){return (h==='biglight.jp'&&/^\/([a-z]{2}\/)?contact\//.test(p))||(h==='tokutei.biglight.jp'&&/^\/download\//.test(p));}
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a||isForm(H,P))return;
    try{var u=new URL(a.href);if(!isForm(u.hostname,u.pathname))return;
      u.searchParams.set('from',H+P);if(ref)u.searchParams.set('ref',ref);a.href=u.toString();}catch(x){}
  },true);
  return {get:function(){var o={page:H+P};if(from)o.from=from;if(ref)o.ref=ref;return o;}};
})();

/* 特定技能ノート — menu điện thoại + form 資料請求.
   Form đi y như biglight.jp/contact/#request (redesign/src/js/bl-track.js):
   1) CRM POST /materials/request → CRM tạo link tài liệu và gửi mail cho khách, ghi vào 資料請求 (sales + admin xem chung)
   2) admin POST /api/inquiry (kind có chữ 特定技能ノート) → báo mail người phụ trách + lưu lịch sử. CRM hỏng vẫn còn bước 2. */
(function(){
  var b=document.querySelector('.menu-b'),n=document.getElementById('mnav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus();}});}
})();

/* menu 記事 ▾ / 分野 ▾ (PC): bấm để mở/đóng, bấm ra ngoài hoặc Esc thì đóng */
(function(){
  var gs=[].slice.call(document.querySelectorAll('.gn-g'));if(!gs.length)return;
  var shut=function(x){gs.forEach(function(g){if(g!==x){g.classList.remove('open');g.querySelector('.gn-b').setAttribute('aria-expanded','false');}});};
  gs.forEach(function(g){var b=g.querySelector('.gn-b');b.addEventListener('click',function(){var o=g.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');shut(g);});});
  document.addEventListener('click',function(e){if(!e.target.closest('.gn-g'))shut(null);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')shut(null);});
})();

(function(){
  var f=document.getElementById('dlf');if(!f)return;
  var ADMIN='https://admin.biglight.jp/api/',CRM='https://api-crm.biglight.jp/';
  var btn=f.querySelector('button[type=submit]'),sel=document.getElementById('dl-sel');
  var st={aft:'',cft:'',token:'',wid:null};
  var FAIL='送信に失敗しました。お手数ですが、お電話（0120-300-832、通話無料）でもご連絡ください。';

  /* chống bot: Turnstile + mã thời gian của admin, mã thời gian của CRM */
  fetch(ADMIN+'form-config',{cache:'no-store'}).then(function(r){return r.ok?r.json():{};}).catch(function(){return {};}).then(function(c){
    st.aft=c.ft||'';if(!c.turnstileSiteKey)return;
    var s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.async=true;
    s.onload=function(){if(!window.turnstile)return;st.wid=window.turnstile.render(f.querySelector('.send'),{sitekey:c.turnstileSiteKey,appearance:'interaction-only',language:'ja','refresh-expired':'auto',
      callback:function(t){st.token=t;},'expired-callback':function(){st.token='';},'error-callback':function(){st.token='';}});};
    document.head.appendChild(s);});
  var getCft=function(){return fetch(CRM+'materials/config',{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){st.cft=j.ft||'';}).catch(function(){});};
  getCft();

  var picked=function(){return [].slice.call(f.querySelectorAll('input[name=item]:checked'));};
  var upd=function(){var p=picked();sel.textContent=p.length?p.map(function(c){return c.getAttribute('data-name');}).join('・'):'なし';btn.disabled=!p.length;
    btn.lastChild.nodeValue=p.length?'資料を請求する（'+p.length+'点）':'資料を選んでください';};
  f.addEventListener('change',function(e){if(e.target.name==='item')upd();
    var w=e.target.closest('.fld');if(w&&w.classList.contains('bad'))w.classList.remove('bad');});
  var m=/[?&]doc=([a-z-]{2,30})/.exec(location.search);if(m){var pre=f.querySelector('input[name=item][value="'+m[1]+'"]');if(pre)pre.checked=true;}
  upd();

  var val=function(k){var i=f.elements[k];if(!i)return '';if(i.length&&!i.tagName){for(var x=0;x<i.length;x++)if(i[x].checked)return i[x].value;return '';}return String(i.value||'').trim();};
  var check=function(){var ok=true,first=null;
    ['company','name','email','field'].forEach(function(k){var i=f.elements[k],v=val(k),bad=!v||(k==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      i.closest('.fld').classList.toggle('bad',bad);i.setAttribute('aria-invalid',bad?'true':'false');if(bad&&!first)first=i;if(bad)ok=false;});
    var stg=f.querySelector('fieldset.fld');var sb=!val('stage');stg.classList.toggle('bad',sb);if(sb){ok=false;first=first||f.querySelector('input[name=stage]');}
    var ag=f.elements.agree;if(!ag.checked){ok=false;first=first||ag;alert('個人情報の取扱いへの同意をお願いします。');}
    if(first)first.focus();return ok;};

  var admin=function(kind,names){
    var msg='【資料請求】'+names.join('・')+'\n分野：'+val('field')+'\n検討状況：'+val('stage')+'\n\n――\n特定技能ノート（tokutei.biglight.jp）から'+(document.referrer&&document.referrer.indexOf(location.origin)===0?'\n直前に見たページ：'+document.referrer:'');
    return fetch(ADMIN+'inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({company:val('company'),name:val('name'),email:val('email'),tel:val('tel')||'未入力',kind:kind,message:msg,website:val('website'),ft:st.aft,turnstile:st.token,src:BLSRC.get()})})
      .then(function(r){return r.ok;}).catch(function(){return false;});};
  var finish=function(mailed){
    TKT.conv('download');
    document.getElementById('dl-msg').textContent=mailed?'ご入力のメールアドレスに資料をお送りしました。届かない場合は、迷惑メールフォルダもご確認ください。':'内容を確認のうえ、担当者より3営業日以内に資料をお送りします。';
    f.hidden=true;var d=document.getElementById('dl-done');d.hidden=false;d.focus();d.scrollIntoView({block:'center',behavior:'smooth'});};
  var fail=function(msg){btn.disabled=false;upd();try{if(window.turnstile&&st.wid!=null)window.turnstile.reset(st.wid);}catch(e){}st.token='';getCft();alert(msg);};

  f.addEventListener('submit',function(e){e.preventDefault();if(btn.disabled||!check())return;
    var p=picked();if(!p.length)return;
    var names=p.map(function(c){return c.getAttribute('data-name');}),items=p.map(function(c){return c.value;});
    btn.disabled=true;btn.lastChild.nodeValue='送信中…';
    fetch(CRM+'materials/request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({company:val('company'),name:val('name'),email:val('email'),tel:val('tel'),items:items,price:false,website:val('website'),ft:st.cft})})
      .then(function(r){return r.json().catch(function(){return {};}).then(function(j){return {s:r.status,j:j};});})
      .then(function(x){
        if(x.s===200){return admin(x.j.mailed?'資料請求（自動送付・特定技能ノート）':'資料請求（特定技能ノート）',names).then(function(ok){
          if(!(x.j.links||[]).length&&!ok)return fail(FAIL);finish(!!x.j.mailed);});}
        if(x.s===400||x.s===429)return fail(x.j.error||FAIL);
        throw new Error('crm');})
      .catch(function(){admin('資料請求（特定技能ノート）',names).then(function(ok){if(ok)finish(false);else fail(FAIL);});});
  });
})();

/* 2026-12-31 トップページ（スマホ）: 省庁の公式情報は 折りたたむ（HTML は <details open> — JS が 無い とき・PC は 開いたまま） */
(function(){var d=document.querySelector('.gov-d');if(!d)return;var m=window.matchMedia('(max-width:640px)');if(m.matches)d.removeAttribute('open');})();
/* 2026-12-31 Cookie の お知らせ（同意では なく 通知: このサイトは 解析・広告の Cookie を 使わない）。
   「OK」を 押した 記録だけを localStorage（tk_ck）に 残す。保存できない ブラウザでは その ページを 閉じるまで 消すだけ。 */
(function(){var b=document.getElementById('ck'),k=document.getElementById('ck-ok');if(!b||!k)return;var seen=false;try{seen=localStorage.getItem('tk_ck')==='1';}catch(e){}
  if(seen)return;b.hidden=false;k.addEventListener('click',function(){b.hidden=true;try{localStorage.setItem('tk_ck','1');}catch(e){}});})();
