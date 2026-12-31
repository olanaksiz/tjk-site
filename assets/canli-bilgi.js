// Canlı bilgiler: public.canli_bilgiler (salt okunur) -> ana sayfa; 30 sn'de bir yenilenir, sıradaki koşuya geri sayar
function canliBilgi(){
  var k=document.getElementById('canli-bilgi'),A=window.TJKD_UYELIK;if(!k||!A||!A.url)return;
  var L=k.querySelector('.cb-l'),G=k.querySelector('.cb-g'),B=k.querySelector('.cb-t'),F=k.querySelector('.cb-f'),S=k.querySelector('.cb-sk');
  var hepsi=false,sec='',veri=[],gor={},ilk=true;
  function sd(t){return new Date(t).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Istanbul'})}
  function el(e,c,t){var x=document.createElement(e);if(c)x.className=c;if(t)x.textContent=t;return x}
  function gun(){return new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Istanbul'})}
  var ks=[];document.querySelectorAll('.hs[data-saatler]').forEach(function(a){
    var h=(a.querySelector('b')||a).textContent.trim();
    a.getAttribute('data-saatler').split(',').forEach(function(s,i){ks.push({h:h,n:i+1,s:s})})});
  function say(){
    var n=Date.now(),g=gun(),y=ks.map(function(x){return{x:x,t:new Date(g+'T'+x.s+':00+03:00').getTime()}}).filter(function(z){return z.t>n}).sort(function(a,b){return a.t-b.t})[0];
    S.textContent='';
    if(!y){S.appendChild(el('span','','Günün koşuları bitti. Yarın ilk koşudan önce yeniden buradayız.'));return}
    var d=Math.floor((y.t-n)/1e3),sa=Math.floor(d/3600),dk=Math.floor(d%3600/60),sn=d%60,p=function(v){return(v<10?'0':'')+v};
    S.appendChild(el('span','','Sıradaki: '+y.x.h+' '+y.x.n+'. koşu · '+y.x.s));
    S.appendChild(el('b','',(sa?sa+':':'')+p(dk)+':'+p(sn)));
    S.classList.toggle('cb-az',d<900);
  }
  function guncel(){if(!veri.length)return;var dk=Math.max(0,Math.round((Date.now()-new Date(veri[0].zaman))/6e4));
    G.textContent=dk<1?'şimdi güncellendi':dk<60?dk+' dk önce güncellendi':'son bilgi '+sd(veri[0].zaman)}
  function ciz(){
    k.hidden=false;guncel();
    var T=[];veri.forEach(function(v){if(T.indexOf(v.tur)<0)T.push(v.tur)});F.textContent='';F.hidden=T.length<2;
    [''].concat(T).forEach(function(t){var b=el('button',t===sec?'cb-on':'',t?t.charAt(0)+t.slice(1).toLocaleLowerCase('tr-TR'):'Tümü');b.type='button';b.setAttribute('aria-pressed',t===sec);b.onclick=function(){sec=t;hepsi=false;ciz()};F.appendChild(b)});
    var V=veri.filter(function(v){return!sec||v.tur===sec});L.textContent='';
    if(!V.length)L.appendChild(el('li','cb-bos','Bugünün ilk notu, ilk koşudan önce burada olacak.'));
    (hepsi?V:V.slice(0,4)).forEach(function(v){
      var m=el('li','cb-m'+(!ilk&&!gor[v.id]?' cb-yeni':'')),u=el('p','cb-u');u.appendChild(el('b','',sd(v.zaman)));
      u.appendChild(el('span','',[v.kosu,v.saat].filter(Boolean).join(' · ')));
      u.appendChild(el('i','cb-r'+(v.tur==='SONUÇ'?' cb-s':v.tur==='DİKKAT'||v.tur==='KOŞMAZ'?' cb-w':''),v.tur));m.appendChild(u);
      m.appendChild(el('h3','',v.baslik));if(v.metin)m.appendChild(el('p','cb-y',v.metin));
      var w=el('a','cb-p','Paylaş');w.href='https://wa.me/?text='+encodeURIComponent('🏇 '+[v.kosu,v.saat].filter(Boolean).join(' · ')+'\n*'+v.baslik+'*\n'+(v.metin||'')+'\n\nBilgi amaçlıdır, bahis tavsiyesi değildir. 18+\nhttps://tjkdetay.com');w.target='_blank';w.rel='noopener';w.setAttribute('aria-label',v.baslik+' notunu WhatsApp ile paylaş');u.appendChild(w);
      L.appendChild(m)});
    veri.forEach(function(v){gor[v.id]=1});ilk=false;
    B.hidden=V.length<5;B.textContent=hepsi?'Daha az göster':'Bütün notlar ('+V.length+')';
  }
  var iz='';
  function al(){
    if(document.hidden&&iz)return;
    fetch(A.url+'/rest/v1/canli_bilgiler?select=id,zaman,kosu,saat,tur,baslik,metin&zaman=gte.'+encodeURIComponent(gun()+'T00:00:00+03:00')+'&order=zaman.desc,id.desc&limit=80',{headers:{apikey:A.anon}})
      .then(function(r){return r.ok?r.json():Promise.reject()}).then(function(j){var y=JSON.stringify(j);if(y!==iz){iz=y;veri=j;ciz()}else guncel()}).catch(function(){});
  }
  B.addEventListener('click',function(){hepsi=!hepsi;ciz()});
  document.addEventListener('visibilitychange',al);say();setInterval(say,1000);al();setInterval(al,30000);
}
if(window.TJKD_UYELIK||document.readyState==='complete')canliBilgi();else document.addEventListener('DOMContentLoaded',canliBilgi);
