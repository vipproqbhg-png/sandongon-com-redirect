(function(){var o=document.getElementById("sdn2-test-style");if(o)o.remove();var s=document.createElement("style");s.id="sdn2-test-style";s.textContent="\n:root{--sdn-o:#f26b1d;--sdn-o2:#ff8a3d;--sdn-red:#e8382f;--sdn-yel:#ffd426;--sdn-bg:#f4f4f6;--sdn-card:#fff;--sdn-line:#ececf0;--sdn-tx:#1d1d1f;--sdn-mut:#8a8a93}\nbody.sdn2{background:var(--sdn-bg)!important}\nbody.sdn2 header{box-shadow:0 1px 0 var(--sdn-line)}\nbody.sdn2 main .my-2 img,body.sdn2 main .md\\:my-4 img{border-radius:12px}\nbody.sdn2.sdn2-home .home-categories-carousel_container__Uru3C{display:none!important}\n.sdn2-card{background:var(--sdn-card);border-radius:12px;box-shadow:0 1px 3px rgba(0,0,0,.05);margin:12px 8px 0;padding:14px 14px 10px}\n@media(min-width:768px){.sdn2-card{margin:16px 0 0}}\n.sdn2-h{display:flex;align-items:center;gap:10px;margin:0 0 12px;font-size:15px;font-weight:800;letter-spacing:.3px;text-transform:uppercase;color:var(--sdn-o)}\n.sdn2-h a{margin-left:auto;font-size:12px;font-weight:600;color:var(--sdn-o);text-transform:none;text-decoration:none}\n.sdn2-cats{display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,auto);grid-auto-columns:76px;gap:8px 4px;overflow-x:auto;padding-bottom:4px;scrollbar-width:none}\n.sdn2-cats::-webkit-scrollbar{display:none}\n@media(min-width:640px){.sdn2-cats{grid-auto-flow:row;grid-template-rows:none;grid-template-columns:repeat(7,1fr);overflow:visible}}\n.sdn2-cat{display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:var(--sdn-tx);font-size:11.5px;text-align:center;line-height:1.25;padding:4px 2px;border-radius:10px}\n.sdn2-cat:hover{background:#fff4ec}\n.sdn2-cat i{display:flex;width:46px;height:46px;border-radius:12px;background:#fff4ec;align-items:center;justify-content:center;overflow:hidden}\n.sdn2-cat i img{width:36px;height:36px;object-fit:contain}\n.sdn2-cat.fs i{background:linear-gradient(135deg,var(--sdn-o),var(--sdn-red));color:#fff;font-size:22px;font-style:normal}\n.sdn2-cat.fs span{color:var(--sdn-red);font-weight:700}\n.sdn2-fs{background:linear-gradient(180deg,#fff1e6,#fff 70px)}\n.sdn2-fs .sdn2-h{color:var(--sdn-red)}\n.sdn2-cd{display:flex;gap:3px;align-items:center}\n.sdn2-cd b{background:#1d1d1f;color:#fff;border-radius:4px;font-size:12px;min-width:22px;text-align:center;padding:2px 3px}\n.sdn2-track{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;-webkit-overflow-scrolling:touch}\n.sdn2-track::-webkit-scrollbar{height:4px}.sdn2-track::-webkit-scrollbar-thumb{background:#f0c9ad;border-radius:4px}\n.sdn2-p{flex:0 0 138px;scroll-snap-align:start;background:#fff;border:1px solid var(--sdn-line);border-radius:10px;overflow:hidden;text-decoration:none;color:var(--sdn-tx);display:flex;flex-direction:column}\n@media(min-width:768px){.sdn2-p{flex-basis:160px}}\n.sdn2-p .im{position:relative;aspect-ratio:1;background:#f7f7f7}\n.sdn2-p .im img{width:100%;height:100%;object-fit:cover;display:block}\n.sdn2-p .nm{font-size:12px;line-height:1.35;height:32px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;margin:6px 8px 4px}\n.sdn2-p .pr{color:var(--sdn-red);font-weight:800;font-size:14px;margin:0 8px}\n.sdn2-p .ol{color:var(--sdn-mut);font-size:11px;text-decoration:line-through;margin:0 8px 8px;min-height:14px}\n.sdn2-p .sb{position:relative;height:16px;margin:0 8px 9px;border-radius:999px;background:#ffd9c2;overflow:hidden}\n.sdn2-p .sb i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,var(--sdn-o),var(--sdn-red));border-radius:999px}\n.sdn2-p .sb span{position:relative;display:block;text-align:center;font-size:10px;line-height:16px;font-weight:700;color:#fff;text-shadow:0 0 2px rgba(0,0,0,.25)}\n.sdn2-cat span,.sdn2-p .nm{color:var(--sdn-tx)!important}\n.sdn2-off{position:absolute;top:6px;right:6px;z-index:11;background:var(--sdn-red);color:#fff;font-weight:700;font-size:11px;border-radius:4px;padding:2px 5px;line-height:1.2}\n.sdn2-stk{position:absolute;left:0;bottom:0;z-index:11;display:flex;align-items:stretch;font-weight:800;line-height:1;pointer-events:none}\n.sdn2-stk .d{background:var(--sdn-red);color:#fff;font-size:11px;padding:4px 5px;display:flex;align-items:center}\n.sdn2-stk .s{background:var(--sdn-yel);color:var(--sdn-red);font-size:8px;padding:2px 4px;display:flex;flex-direction:column;justify-content:center;text-transform:uppercase}\n.sdn2-sug{display:flex;align-items:center;justify-content:center;gap:12px;background:#fff;border-radius:12px 12px 0 0;border-bottom:3px solid var(--sdn-o);padding:14px;margin:16px 8px 8px;font-weight:800;letter-spacing:1px;color:var(--sdn-o);font-size:16px}\n@media(min-width:768px){.sdn2-sug{margin:20px 0 12px}}\n.sdn2-band{position:relative;margin:16px 0}\n.sdn2-band .in{padding:18px 8px}\n.sdn2-band .tt,.sdn2-kt .tt{text-align:center;font-weight:800;font-size:18px;letter-spacing:.5px;text-transform:uppercase;margin-bottom:14px}\n@media(min-width:768px){\n  .sdn2-hero{position:relative;width:var(--sdn-vw,100vw);margin-left:calc(50% - var(--sdn-vw,100vw)/2)!important;padding:18px 0;overflow:hidden}\n  .sdn2-hero>.relative.aspect-square{max-width:1280px;margin:0 auto;position:relative;z-index:1;box-shadow:0 10px 30px rgba(0,0,0,.18)}\n  .sdn2-hero-bg{position:absolute;inset:-60px;background-size:cover;background-position:center;filter:blur(40px) saturate(1.25);opacity:.6}\n  .sdn2-band{width:var(--sdn-vw,100vw);margin-left:calc(50% - var(--sdn-vw,100vw)/2);margin-top:24px;margin-bottom:24px}\n  .sdn2-band .in{max-width:1280px;margin:0 auto;padding:34px 0}\n  .sdn2-band .tt,.sdn2-kt .tt{font-size:24px;margin-bottom:22px}\n}\n.sdn2-km{background:linear-gradient(120deg,#f26522,#d62828)}\n.sdn2-km .tt{color:#fff}\n.sdn2-km .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}\n@media(min-width:768px){.sdn2-km .g{grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}}\n.sdn2-km a{text-decoration:none;color:#fff;text-align:center}\n.sdn2-km .im{display:block;aspect-ratio:1/1;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.2);transition:transform .15s}\n.sdn2-km a:hover .im{transform:translateY(-3px)}\n.sdn2-km .im img{width:100%;height:100%;object-fit:cover;display:block}\n.sdn2-km b{display:block;margin-top:10px;font-size:14px;font-weight:800;text-transform:uppercase;line-height:1.35}\n@media(min-width:768px){.sdn2-km b{font-size:16px}}\n.sdn2-tin{background:linear-gradient(135deg,#fff3ec,#ffe3d3)}\n.sdn2-tin .tt{color:var(--sdn-o)}\n.sdn2-tin .g{display:grid;grid-template-columns:1fr;gap:12px}\n@media(min-width:768px){.sdn2-tin .g{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}}\n.sdn2-tin .c{display:flex;background:#fff;border-radius:12px;overflow:hidden;text-decoration:none;color:var(--sdn-tx);box-shadow:0 3px 12px rgba(0,0,0,.06);min-height:130px}\n.sdn2-tin .c:hover{box-shadow:0 6px 18px rgba(0,0,0,.12)}\n.sdn2-tin .im{flex:0 0 34%;max-width:180px;background:#f3f3f3}\n.sdn2-tin .im img{width:100%;height:100%;object-fit:cover;display:block}\n.sdn2-tin .tx{display:flex;flex-direction:column;padding:12px 14px;min-width:0}\n.sdn2-tin b{font-size:14px;font-weight:800;text-transform:uppercase;line-height:1.35;margin-bottom:6px}\n.sdn2-tin .ds{font-size:13px;color:#555;line-height:1.45;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n.sdn2-tin .bt{align-self:flex-start;margin-top:auto;background:var(--sdn-o);color:#fff;font-size:12px;font-weight:700;border-radius:6px;padding:5px 12px}\n.sdn2-kt{margin:16px 8px 24px}\n@media(min-width:768px){.sdn2-kt{margin:28px 0 32px}}\n.sdn2-kt .tt{color:var(--sdn-tx)}\n.sdn2-kt .g{display:grid;grid-template-columns:1fr;gap:12px}\n@media(min-width:768px){.sdn2-kt .g{grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}}\n.sdn2-kt .c{display:flex;align-items:flex-start;gap:12px;background:#fff;border-radius:12px;overflow:hidden;text-decoration:none;color:var(--sdn-tx);box-shadow:0 3px 12px rgba(0,0,0,.06);min-height:96px}\n.sdn2-kt .c:hover{box-shadow:0 6px 18px rgba(0,0,0,.12)}\n.sdn2-kt .im{flex:0 0 96px;height:96px;background:#f3f3f3}\n.sdn2-kt .im img{width:100%;height:100%;object-fit:cover;display:block}\n.sdn2-kt b{font-size:15px;font-weight:700;line-height:1.4;padding:10px 10px 10px 0}\n.sdn2-sgrid{margin:0 8px 16px}\n.sdn2-sgrid .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:start}\n.sdn2-sgrid .sdn2-p .im{aspect-ratio:1/1;overflow:hidden}\n.sdn2-sgrid .sdn2-p .im img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n@media(min-width:768px){.sdn2-sgrid{margin:0 0 20px}.sdn2-sgrid .g{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}}\n@media(min-width:1024px){.sdn2-sgrid .g{grid-template-columns:repeat(6,minmax(0,1fr))}}\n.sdn2-sgrid .sdn2-p{flex:none;min-width:0}\n.sdn2-sgrid .sdn2-p:hover{box-shadow:0 4px 14px rgba(0,0,0,.08);transform:translateY(-2px)}\n.sdn2-sgrid .ld{grid-column:1/-1;padding:30px;text-align:center;color:#999;font-size:13px}\n.sdn2-sgrid .mo{text-align:center;margin-top:14px}\n.sdn2-sgrid .mo button{border:1px solid var(--sdn-o);color:var(--sdn-o);background:#fff;border-radius:8px;padding:8px 26px;font-size:14px;cursor:pointer}\n.sdn2-sug button{font-size:12px;font-weight:600;letter-spacing:0;border:1px solid var(--sdn-o);color:var(--sdn-o);background:#fff;border-radius:999px;padding:3px 10px;cursor:pointer}\nbody.sdn2 div.grid.lg\\:grid-cols-6>div{border-radius:10px;overflow:hidden;transition:box-shadow .15s,transform .15s}\nbody.sdn2 div.grid.lg\\:grid-cols-6>div[data-sdn2] a>div.relative>div.absolute.bottom-0{display:none}\nbody.sdn2 div.grid.lg\\:grid-cols-6>div:hover{box-shadow:0 4px 14px rgba(0,0,0,.08);transform:translateY(-2px)}\nbody.sdn2 div.grid.lg\\:grid-cols-6>div>div.border{border-color:var(--sdn-line)!important;border-radius:10px}\n.sdn2-help{max-width:1280px;margin:28px auto 0;padding:0 8px}\n.sdn2-help .in{background:linear-gradient(180deg,#fff4ec,#fff);border:1px solid #ffd9c2;border-top:3px solid var(--sdn-o);border-radius:14px;padding:18px}\n.sdn2-help h3{text-align:center;font-size:18px;font-weight:800;margin:0}\n.sdn2-help p.sub{text-align:center;color:var(--sdn-mut);font-size:12px;margin:4px 0 14px}\n.sdn2-help .g{display:grid;grid-template-columns:1fr;gap:10px}\n@media(min-width:768px){.sdn2-help .g{grid-template-columns:1fr 1fr}}\n.sdn2-help .it{display:flex;gap:12px;background:#fff;border:1px solid var(--sdn-line);border-radius:10px;padding:12px}\n.sdn2-help .ic{width:38px;height:38px;border-radius:10px;background:#fff1e6;display:flex;align-items:center;justify-content:center;font-size:18px;flex:0 0 38px}\n.sdn2-help .it b{display:block;font-size:13px}\n.sdn2-help .it span{font-size:12px;color:var(--sdn-mut)}\n.sdn2-help .ph{color:var(--sdn-red);font-weight:800;font-size:16px;margin:2px 0 6px;display:block;text-decoration:none}\n.sdn2-btn{display:inline-block;font-size:12px;font-weight:600;border-radius:6px;padding:5px 10px;margin-right:6px;text-decoration:none;color:#fff}\n.sdn2-btn.c{background:var(--sdn-red)}.sdn2-btn.z{background:#0068ff}\n.sdn2-help .tr{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;margin-top:14px;padding-top:12px;border-top:1px dashed #f0d2bf;font-size:12px;color:#555}\n#sdn2-fab{position:fixed;right:16px;bottom:88px;z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:8px}\n@media(min-width:768px){#sdn2-fab{bottom:120px}}\n#sdn2-fab .m{display:none;flex-direction:column;gap:6px}\n#sdn2-fab.op .m{display:flex}\n#sdn2-fab .m a{background:#fff;border-radius:999px;box-shadow:0 2px 10px rgba(0,0,0,.15);padding:8px 14px;font-size:13px;font-weight:600;color:var(--sdn-tx);text-decoration:none;white-space:nowrap}\n#sdn2-fab button{width:48px;height:48px;border-radius:50%;border:0;background:var(--sdn-o);color:#fff;font-size:22px;box-shadow:0 4px 14px rgba(242,107,29,.45);cursor:pointer}\n";document.head.appendChild(s);})();

(function(){
  if (window.__sdn2) return; window.__sdn2 = true;
  var CDN = 'https://r6i.pen.dropbuy.vn';
  var TENANT = {'sandongon.vn':'476','www.sandongon.vn':'476'};
  var HOTLINE = '0923796886', HOTLINE_TXT = '0923.796.886';
  var ZALO = 'https://zalo.me/2445422910206794516';
  var CATS = [
    [1,'Điện thoại & phụ kiện','dien-thoai-phu-kien_c1','/md/c-1/dien-thoai-phu-kien-c1-1-128x128.png'],
    [2,'Thiết bị điện gia dụng','thiet-bi-dien-gia-dung_c2','/md/c-2/thiet-bi-dien-gia-dung-c2-1-128x128.png'],
    [4,'Nhà cửa & đời sống','nha-cua-doi-song_c4','/md/c-4/nha-cua-doi-song-c4-1-128x128.png'],
    [28,'Sức khỏe & làm đẹp','suc-khoe-lam-dep_c28','/md/c-28/suc-khoe-lam-dep-c28.png'],
    [30,'Ô tô - Xe máy - Xe đạp','o-to-xe-may_c30','/md/c-30/o-to-xe-may-c30-1-128x128.png'],
    [33,'Đồ chơi','do-choi_c33','/md/c-33/do-choi-c33.png'],
    [34,'Máy tính & Laptop','may-tinh-laptop_c34','/md/c-34/may-tinh-laptop-c34-1-128x128.png'],
    [39,'Thời trang','thoi-trang_c39','/md/c-39/thoi-trang-c39-1-128x128.png'],
    [41,'Giày dép','giay-dep_c41','/md/c-41/giay-dep-c41.png'],
    [43,'Balo - Túi xách - Vali','balo-tui-xach-vali_c43','/md/c-43/balo-tui-xach-vali-c43.png'],
    [44,'Máy ảnh & Camera','may-anh-camera_c44','/md/c-44/may-anh-camera-c44.png'],
    [3,'Thiết bị âm thanh','thiet-bi-am-thanh_c3','/md/c-3/thiet-bi-am-thanh-c3-1-128x128.png'],
    [49,'Thú cưng','thu-cung_c49','/md/c-49/thu-cung-c49.png']
  ];

  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function vnd(n){return Math.round(Number(n)||0).toLocaleString('vi-VN')+'đ';}
  function num(n){n=Number(n);return isFinite(n)&&n>0?n:0;}
  function img(u){u=u||'';if(u.indexOf('/md/')===0)u=CDN+u;u=u.replace('r6s.pen.dropbuy.vn','r6i.pen.dropbuy.vn');return u.replace('_128x128.','_256x256.');}
  function today(){var d=new Date();return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2);}
  function sticker(){return '<span class="sdn2-stk"><span class="d">'+today()+'</span><span class="s"><span>Siêu</span><span>Sale</span></span></span>';}

  var TID=null;
  function tenantId(){
    if(TID) return TID;
    if(TENANT[location.hostname]) return (TID=TENANT[location.hostname]);
    var els=document.querySelectorAll('img[src*="/md/tenants/"],meta[content*="/md/tenants/"]');
    for(var i=0;i<els.length;i++){var m=(els[i].getAttribute('src')||els[i].getAttribute('content')||'').match(/\/md\/tenants\/(\d+)\//);if(m)return (TID=m[1]);}
    return null;
  }
  var sessP=null;
  function api(path, body){
    if(!sessP) sessP=fetch('/api/auth/session',{credentials:'include'}).then(function(r){return r.ok?r.json():{};})['catch'](function(){return{};});
    return sessP.then(function(s){
      var h={'Content-Type':'application/json',Accept:'application/json','x-tenant-domain':location.hostname};
      var tid=tenantId(); if(tid) h['x-tenant-id']=tid;
      var u=s&&s.user; if(u&&u.sid){h['x-foxing-sid']=u.sid;h['x-foxing-uid']=String(u.user_id||u.id);}
      return fetch('/api/proxy/bff/'+path,{method:'POST',credentials:'include',headers:h,body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});
    });
  }

  /* ---------- Danh mục ---------- */
  function catsBlock(){
    var h='<div class="sdn2-h">▦ Danh mục sản phẩm</div><div class="sdn2-cats">'+
      '<a class="sdn2-cat fs" href="/flash-sale"><i>⚡</i><span>Flash Sale</span></a>';
    for(var i=0;i<CATS.length;i++){var c=CATS[i];h+='<a class="sdn2-cat" href="/'+c[2]+'"><i><img loading="lazy" alt="" src="'+CDN+c[3]+'"></i><span>'+esc(c[1])+'</span></a>';}
    var el=document.createElement('section');el.id='sdn2-cats';el.className='sdn2-card';el.innerHTML=h+'</div>';return el;
  }

  /* ---------- Flash Sale ---------- */
  var fsData=null, fsLoading=false;
  function cdText(){var n=new Date(),e=new Date(n);e.setHours(24,0,0,0);var s=Math.max(0,Math.floor((e-n)/1000));var p=function(x){return('0'+x).slice(-2);};return [p(Math.floor(s/3600)),p(Math.floor(s%3600/60)),p(s%60)];}
  function fsBlock(){
    var el=document.createElement('section');el.id='sdn2-fs';el.className='sdn2-card sdn2-fs';
    el.innerHTML='<div class="sdn2-h">⚡ Flash Sale <span class="sdn2-cd"><b>00</b>:<b>00</b>:<b>00</b></span><a href="/flash-sale">Xem tất cả ›</a></div><div class="sdn2-track"><div style="padding:30px;color:#999;font-size:13px">Đang tải…</div></div>';
    loadFs();return el;
  }
  function loadFs(){
    if(fsData||fsLoading)return; fsLoading=true;
    api('variations/search',{is_flash_sale:'T',page_size:24,page_num:1}).then(function(r){
      var seen={},items=((r.data&&r.data.items)||[]).filter(function(x){if(seen[x.product_id]||!x.slug||!x.unique_id||!x.sku)return false;seen[x.product_id]=1;return true;});
      if(!items.length) return [];
      return api('variations/get-price-guest',{items:items.map(function(x){return{product_id:x.product_id,variation_id:x.unique_id,sku:x.sku};})}).then(function(p){
        var pm={};((p&&p.data)||[]).forEach(function(d){pm[d.product_id]={price:num(d.fe_price_override)||num(d.fe_price_public),old:num(d.fe_price_public)};});
        return items.map(function(x){
          var fp=0,sold=0,max=0,pr=x.flash_sale_programs||[];for(var i=0;i<pr.length;i++){if(pr[i].status==='A'){fp=num(pr[i].price_flash_sale);sold=num(pr[i].sold_stock);max=num(pr[i].max_stock);break;}}
          var g=pm[x.product_id]||{},price=g.price||fp||num(x.price_public),old=g.old>price?g.old:0;
          return {u:'/'+x.slug+'_p'+x.product_id,n:x.product_name,i:img(x.res_thumbnail_url),p:price,o:old,s:sold,m:max};
        }).filter(function(x){return x.p>0;});
      });
    })['catch'](function(){return[];}).then(function(list){fsData=list;fsLoading=false;render();});
  }
  function fillFs(el){
    var t=el.querySelector('.sdn2-track');if(!t||t.getAttribute('data-ok')||!fsData)return;
    if(!fsData.length){el.style.display='none';return;}
    t.innerHTML=fsData.map(function(x){var off=x.o?Math.round((1-x.p/x.o)*100):0;
      return '<a class="sdn2-p" href="'+x.u+'"><div class="im"><img loading="lazy" alt="'+esc(x.n)+'" src="'+esc(x.i)+'">'+(off>0?'<span class="sdn2-off">-'+off+'%</span>':'')+sticker()+'</div><div class="nm">'+esc(x.n)+'</div><div class="pr">'+vnd(x.p)+'</div><div class="ol">'+(x.o?vnd(x.o):'')+'</div>'+(x.m?'<div class="sb"><i style="width:'+Math.min(100,Math.max(8,Math.round(x.s/x.m*100)))+'%"></i><span>'+(x.s?'Đã bán '+x.s:'Vừa mở bán')+'</span></div>':'')+'</a>';}).join('');
    t.setAttribute('data-ok','1');
  }
  setInterval(function(){var b=document.querySelectorAll('#sdn2-fs .sdn2-cd b');if(b.length===3){var v=cdText();b[0].textContent=v[0];b[1].textContent=v[1];b[2].textContent=v[2];}},1000);

  /* ---------- Gợi ý hôm nay + tem sale trên thẻ gốc ---------- */
  function sugHead(grid){
    var el=document.createElement('div');el.id='sdn2-sug';el.className='sdn2-sug';
    el.innerHTML='GỢI Ý HÔM NAY <button type="button">↻ Đổi gợi ý</button>';
    el.querySelector('button').onclick=function(){sgReset();};
    return el;
  }
  /* Gợi ý xoay vòng (28/11/2026): lấy ngẫu nhiên các trang hàng trong toàn bộ danh mục đang hiện,
     chỉ món còn hàng, không lặp trong một lượt xem. Lỗi API thì giữ lưới gốc của nền tảng. */
  var SG_PS=24, SG_PAR=4, sg={total:0,pages:[],seen:{},items:[],pool:[],loading:false,ok:false,err:false};
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function sgFetchPage(){
    if(!sg.pages.length) return Promise.resolve([]);
    var pg=sg.pages.pop();
    return api('variations/search',{page_size:SG_PS,page_num:pg}).then(function(r){
      var items=((r.data&&r.data.items)||[]).filter(function(x){
        if(x.in_stock!==true||!x.slug||!x.unique_id||!x.sku||sg.seen[x.product_id])return false;
        sg.seen[x.product_id]=1;return true;});
      if(!items.length) return [];
      return api('variations/get-price-guest',{items:items.map(function(x){return{product_id:x.product_id,variation_id:x.unique_id,sku:x.sku};})}).then(function(p){
        var pm={};((p&&p.data)||[]).forEach(function(d){pm[d.product_id]={price:num(d.fe_price_override)||num(d.fe_price_public),old:num(d.fe_price_public)};});
        return shuffle(items.map(function(x){var g=pm[x.product_id]||{},price=g.price||num(x.price_public),old=g.old>price?g.old:0;
          return {u:'/'+x.slug+'_p'+x.product_id,n:x.product_name,i:img(x.res_thumbnail_url),p:price,o:old};}).filter(function(x){return x.p>0;}));
      });
    });
  }
  function sgLoad(minCount){
    if(sg.loading)return; sg.loading=true; minCount=minCount||SG_PS;
    var start=sg.total?Promise.resolve():api('variations/search',{page_size:SG_PS,page_num:1}).then(function(r){
      sg.total=num(r.data&&r.data.total_records);var n=Math.max(1,Math.ceil(sg.total/SG_PS));
      for(var i=1;i<=n;i++)sg.pages.push(i); shuffle(sg.pages);
    });
    // Mỗi lượt lấy song song SG_PAR trang ngẫu nhiên, trộn chung vào "pool" rồi rút minCount món,
    // để một lượt có hàng của nhiều đợt/nhóm khác nhau; phần dư để dành cho "Xem thêm".
    function more(){ if(sg.pool.length>=minCount||!sg.pages.length) return Promise.resolve();
      var jobs=[];for(var k=0;k<SG_PAR&&sg.pages.length;k++)jobs.push(sgFetchPage()['catch'](function(){return[];}));
      return Promise.all(jobs).then(function(rs){rs.forEach(function(a){sg.pool=sg.pool.concat(a);});shuffle(sg.pool);return more();}); }
    start.then(more).then(function(){
      sg.items=sg.items.concat(sg.pool.splice(0,minCount)); sg.ok=sg.items.length>0;
    })['catch'](function(){if(!sg.items.length)sg.err=true;}).then(function(){sg.loading=false;sgPaint();render();});
  }
  function sgReset(){ if(sg.loading)return; sg.items=[];sg.pool=[];sg.seen={};sg.pages=[];sg.total=0;sg.ok=false;sg.err=false;
    var e=document.getElementById('sdn2-sgrid'); if(e){e.querySelector('.g').innerHTML='<div class="ld">Đang tải gợi ý…</div>';}
    sgLoad(SG_PS); }
  function sgBlock(){
    var el=document.createElement('section');el.id='sdn2-sgrid';el.className='sdn2-sgrid';
    el.innerHTML='<div class="g"><div class="ld">Đang tải gợi ý…</div></div><div class="mo"><button type="button">Xem thêm</button></div>';
    el.querySelector('.mo button').onclick=function(){this.textContent='Đang tải…';sgLoad(SG_PS);};
    if(!sg.items.length&&!sg.loading&&!sg.err)sgLoad(SG_PS);
    return el;
  }
  function sgPaint(){
    var el=document.getElementById('sdn2-sgrid');if(!el||!sg.ok)return;
    var g=el.querySelector('.g'),have=g.querySelectorAll('a.sdn2-p').length;
    if(!have)g.innerHTML='';
    g.insertAdjacentHTML('beforeend',sg.items.slice(have).map(function(x){var off=x.o?Math.round((1-x.p/x.o)*100):0;
      return '<a class="sdn2-p" href="'+x.u+'"><div class="im"><img loading="lazy" alt="'+esc(x.n)+'" src="'+esc(x.i)+'">'+(off>0?'<span class="sdn2-off">-'+off+'%</span>':'')+sticker()+'</div><div class="nm">'+esc(x.n)+'</div><div class="pr">'+vnd(x.p)+'</div><div class="ol">'+(x.o?vnd(x.o):'')+'</div></a>';}).join(''));
    var b=el.querySelector('.mo button');b.textContent='Xem thêm';b.parentElement.style.display=(sg.pages.length||sg.pool.length)?'':'none';
  }
  /* ---------- Banner tràn viền + Khuyến mãi + Tin tức + Kiến thức (28/11/2026) ----------
     Dữ liệu: https://sitemap.sandongon.com/trang-chu/noi-dung.json (repo sandongon-sitemap, tác vụ định kỳ cập nhật). */
  var ND_URL='https://sitemap.sandongon.com/trang-chu/noi-dung.json', nd=null, ndLoading=false;
  function loadNd(){ if(nd||ndLoading)return; ndLoading=true;
    fetch(ND_URL+'?h='+Math.floor(Date.now()/3600000)).then(function(r){return r.json();})
      .then(function(j){nd=j||{};})['catch'](function(){nd={};}).then(function(){ndLoading=false;render();}); }
  function setVw(){document.documentElement.style.setProperty('--sdn-vw',document.documentElement.clientWidth+'px');}
  window.addEventListener('resize',setVw);
  function hero(main){
    var box=main.querySelector('div.relative.aspect-square.overflow-hidden');if(!box||!box.querySelector('img'))return;
    var w=box.parentElement;
    if(!w.classList.contains('sdn2-hero')){w.classList.add('sdn2-hero');var bg=document.createElement('div');bg.className='sdn2-hero-bg';w.insertBefore(bg,w.firstChild);}
    var br=box.getBoundingClientRect(),cur=null,imgs=box.querySelectorAll('img');
    for(var i=0;i<imgs.length;i++){var r=imgs[i].getBoundingClientRect();if(Math.abs(r.left-br.left)<br.width/2){cur=imgs[i];break;}}
    var b=w.querySelector('.sdn2-hero-bg');if(cur&&b&&b.getAttribute('data-src')!==cur.src){b.setAttribute('data-src',cur.src);b.style.backgroundImage='url("'+cur.src.replace(/"/g,'')+'")';}
  }
  setInterval(function(){if(location.pathname==='/'){var m=document.querySelector('main');if(m)try{hero(m);}catch(e){}}},1200);
  function kmBlock(){
    var a=(nd&&nd.khuyen_mai)||[];if(a.length<2)return null;
    var el=document.createElement('section');el.id='sdn2-km';el.className='sdn2-band sdn2-km';
    el.innerHTML='<div class="in"><div class="tt">Chương trình khuyến mãi</div><div class="g">'+a.slice(0,4).map(function(x){
      return '<a href="'+esc(x.url)+'"><span class="im"><img loading="lazy" alt="'+esc(x.tieu_de)+'" src="'+esc(x.anh)+'"></span><b>'+esc(x.tieu_de)+'</b></a>';}).join('')+'</div></div>';
    return el;
  }
  function tinBlock(){
    var a=(nd&&nd.tin_tuc)||[];if(a.length<2)return null;
    var el=document.createElement('section');el.id='sdn2-tin';el.className='sdn2-band sdn2-tin';
    el.innerHTML='<div class="in"><div class="tt">Tin tức – Săn Đồ Ngon</div><div class="g">'+a.slice(0,6).map(function(x){
      return '<a class="c" href="'+esc(x.url)+'"><span class="im"><img loading="lazy" alt="'+esc(x.tieu_de)+'" src="'+esc(x.anh)+'"></span><span class="tx"><b>'+esc(x.tieu_de)+'</b><span class="ds">'+esc(x.mo_ta||'')+'</span><span class="bt">Chi tiết</span></span></a>';}).join('')+'</div></div>';
    return el;
  }
  function ktBlock(){
    var a=(nd&&nd.kien_thuc)||[];if(a.length<3)return null;
    var el=document.createElement('section');el.id='sdn2-kt';el.className='sdn2-kt';
    el.innerHTML='<div class="tt">Kiến thức chọn đồ</div><div class="g">'+a.slice(0,9).map(function(x){
      return '<a class="c" href="'+esc(x.url)+'"><span class="im"><img loading="lazy" alt="'+esc(x.tieu_de)+'" src="'+esc(x.anh)+'"></span><b>'+esc(x.tieu_de)+'</b></a>';}).join('')+'</div>';
    return el;
  }
  /* Trang bài viết (/bai-viet/...): nền tảng đặt canonical về trang chủ và tiêu đề chung.
     Sửa canonical, og:url, tiêu đề và mô tả theo đúng bài để Google lập chỉ mục từng bài. */
  function fixArticleMeta(){
    var p=location.pathname;if(p.indexOf('/bai-viet/')!==0)return;
    var h=document.querySelector('main h1');if(!h)return;
    var url=location.origin+p,t=h.textContent.trim();if(!t)return;
    var c=document.querySelector('link[rel=canonical]');if(!c){c=document.createElement('link');c.rel='canonical';document.head.appendChild(c);}
    if(c.href!==url)c.href=url;
    var og=document.querySelector('meta[property="og:url"]');if(og&&og.content!==url)og.content=url;
    var tt=t+' | Săn Đồ Ngon';if(document.title!==tt)document.title=tt;
    var ps=document.querySelectorAll('main p'),d='';for(var i=0;i<ps.length&&!d;i++){var s=ps[i].textContent.trim();if(s.length>60)d=s;}
    if(d){d=d.length>158?d.slice(0,155).replace(/\s+\S*$/,'')+'…':d;var md=document.querySelector('meta[name=description]');if(!md){md=document.createElement('meta');md.name='description';document.head.appendChild(md);}if(md.content!==d)md.content=d;}
  }
  function priceOf(t){return parseInt(String(t||'').replace(/[^\d]/g,''),10)||0;}
  function decorateCards(){
    var cards=document.querySelectorAll('main div.grid.lg\\:grid-cols-6>div:not([data-sdn2])');
    for(var i=0;i<cards.length;i++){
      var c=cards[i];c.setAttribute('data-sdn2','1');
      var box=c.querySelector('a>div.relative');if(!box)continue;
      var old=c.querySelector('.line-through'),off=0;
      if(old){var oldv=priceOf(old.textContent),prices=[].slice.call(c.querySelectorAll('div,span')).filter(function(e){return !e.children.length&&/^\s*\d[\d.,]*\s*(₫|đ)\s*$/.test(e.textContent)&&!e.classList.contains('line-through');}).map(function(e){return priceOf(e.textContent);}).filter(Boolean);var nv=prices.length?Math.min.apply(null,prices):0;if(oldv>nv&&nv>0)off=Math.round((1-nv/oldv)*100);}
      if(off>0)box.insertAdjacentHTML('beforeend','<span class="sdn2-off">-'+off+'%</span>');
      box.insertAdjacentHTML('beforeend',sticker());
    }
  }

  /* ---------- Liên hệ & hỗ trợ + nút nổi ---------- */
  function helpBlock(){
    var el=document.createElement('section');el.id='sdn2-help';el.className='sdn2-help';
    el.innerHTML='<div class="in"><h3>🎧 Liên hệ &amp; Hỗ trợ khách hàng</h3><p class="sub">Săn Đồ Ngon — tư vấn tận tâm · giao hàng toàn quốc · thanh toán khi nhận hàng</p><div class="g">'+
      '<div class="it"><div class="ic">📞</div><div><b>Hotline / Zalo</b><a class="ph" href="tel:'+HOTLINE+'">'+HOTLINE_TXT+'</a><a class="sdn2-btn c" href="tel:'+HOTLINE+'">Gọi ngay</a><a class="sdn2-btn z" href="'+ZALO+'" target="_blank" rel="noopener">Nhắn Zalo</a></div></div>'+
      '<div class="it"><div class="ic">💬</div><div><b>Zalo OA Săn Đồ Ngon</b><span>Gửi ảnh sản phẩm, hỏi tình trạng hàng và bảo hành trước khi đặt.</span><br><a class="sdn2-btn z" style="margin-top:6px" href="'+ZALO+'" target="_blank" rel="noopener">Mở Zalo OA ›</a></div></div>'+
      '</div><div class="tr"><span>🚚 Giao hàng toàn quốc</span><span>💵 Thanh toán khi nhận hàng</span><span>🔁 Đổi trả theo chính sách nhà bán</span><span>🛡️ Bảo hành theo từng sản phẩm</span></div></div>';
    return el;
  }
  function fab(){
    if(document.getElementById('sdn2-fab'))return;
    var el=document.createElement('div');el.id='sdn2-fab';
    el.innerHTML='<div class="m"><a href="tel:'+HOTLINE+'">📞 Gọi '+HOTLINE_TXT+'</a><a href="'+ZALO+'" target="_blank" rel="noopener">💬 Nhắn Zalo</a></div><button type="button" aria-label="Hỗ trợ">🎧</button>';
    el.querySelector('button').onclick=function(){el.classList.toggle('op');};
    document.body.appendChild(el);
  }

  /* ---------- Ô tìm kiếm ---------- */
  var PH=['Gõ tên sản phẩm cần tìm – Săn Đồ Ngon lo ngay ⚡','Tai nghe, cáp sạc, bình giữ nhiệt…','Đồ gia dụng giá tốt mỗi ngày'],phI=0,phJ=0;
  setInterval(function(){var inp=document.querySelector('header input[type=search]');if(!inp||document.activeElement===inp)return;var s=PH[phI];phJ++;if(phJ>s.length+25){phJ=0;phI=(phI+1)%PH.length;}inp.setAttribute('placeholder',s.slice(0,Math.min(phJ,s.length))+(phJ<=s.length?'|':''));},90);

  /* ---------- Gắn vào trang ---------- */
  function render(){
    var b=document.body;if(!b)return;
    b.classList.add('sdn2');
    var home=location.pathname==='/';
    b.classList.toggle('sdn2-home',home);
    fab();
    var main=document.querySelector('main');
    if(home&&main){
      var carousel=main.querySelector('.home-categories-carousel_container__Uru3C');
      var anchor=carousel||main.querySelector('div.grid.lg\\:grid-cols-6');
      if(anchor&&!document.getElementById('sdn2-cats')){var host=carousel||anchor.closest('div.mt-4')||anchor;host.parentElement.insertBefore(catsBlock(),host);}
      var cats=document.getElementById('sdn2-cats');
      if(cats&&!document.getElementById('sdn2-fs'))cats.parentElement.insertBefore(fsBlock(),cats.nextSibling);
      var fs=document.getElementById('sdn2-fs');if(fs)fillFs(fs);
      var grid=main.querySelector('div.grid.lg\\:grid-cols-6');
      if(grid&&!document.getElementById('sdn2-sug')){var sec=grid.closest('div.mt-4')||grid;sec.parentElement.insertBefore(sugHead(grid),sec);}
      var sh=document.getElementById('sdn2-sug');
      if(sh&&!sg.err&&!document.getElementById('sdn2-sgrid'))sh.parentElement.insertBefore(sgBlock(),sh.nextSibling);
      var sgEl=document.getElementById('sdn2-sgrid');
      if(sgEl){ if(sg.ok&&!sgEl.querySelector('a.sdn2-p'))sgPaint();
        if(sg.err)sgEl.remove();
        if(grid){var nsec=grid.closest('div.mt-4')||grid;var hide=sg.ok&&!sg.err;if(nsec.style.display!==(hide?'none':''))nsec.style.display=hide?'none':'';} }
      setVw(); hero(main); loadNd();
      if(nd){
        var fsE=document.getElementById('sdn2-fs');
        if(fsE&&!document.getElementById('sdn2-km')){var k=kmBlock();if(k)fsE.parentElement.insertBefore(k,fsE.nextSibling);}
        var after=grid?(grid.closest('div.mt-4')||grid):document.getElementById('sdn2-sgrid');
        if(after&&!document.getElementById('sdn2-tin')){var t=tinBlock();if(t)after.parentElement.insertBefore(t,after.nextSibling);}
        var tinE=document.getElementById('sdn2-tin')||after;
        if(tinE&&!document.getElementById('sdn2-kt')){var q=ktBlock();if(q)tinE.parentElement.insertBefore(q,tinE.nextSibling);}
      }
    }else{
      ['sdn2-cats','sdn2-fs','sdn2-sug','sdn2-sgrid','sdn2-km','sdn2-tin','sdn2-kt'].forEach(function(id){var e=document.getElementById(id);if(e)e.remove();});
    }
    fixArticleMeta();
    decorateCards();
    var foot=document.querySelector('footer');
    if(foot&&!document.getElementById('sdn2-help')&&!document.getElementById('fxu-contact'))foot.parentElement.insertBefore(helpBlock(),foot);
  }
  var tmr=null;
  function sched(){if(tmr)return;tmr=setTimeout(function(){tmr=null;try{render();}catch(e){}},120);}
  var mo=new MutationObserver(sched);
  function start(){render();mo.observe(document.body,{childList:true,subtree:true});}
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
