// Canlı bilgiler: public.canli_bilgiler (salt okunur) -> ana sayfa kutusu, 30 sn'de bir yenilenir
function canliBilgi(){
  var k=document.getElementById('canli-bilgi'),A=window.TJKD_UYELIK;if(!k||!A||!A.url)return;
  var L=k.querySelector('.cb-l'),G=k.querySelector('.cb-g'),B=k.querySelector('.cb-t'),hepsi=false,veri=[],son='';
  function sd(t){return new Date(t).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Istanbul'})}
  function el(e,c,t){var x=document.createElement(e);if(c)x.className=c;if(t)x.textContent=t;return x}
  function gunBasi(){var g=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Istanbul'});return g+'T00:00:00+03:00'}
  function ciz(){
    k.hidden=!veri.length;if(!veri.length)return;
    var im=JSON.stringify([veri.map(function(v){return v.id}),hepsi]);
    var dk=Math.max(0,Math.round((Date.now()-new Date(veri[0].zaman))/6e4));
    G.textContent=dk<1?'şimdi güncellendi':dk<60?dk+' dk önce güncellendi':'son bilgi '+sd(veri[0].zaman);
    if(im===son)return;son=im;L.textContent='';
    (hepsi?veri:veri.slice(0,4)).forEach(function(v){
      var m=el('li','cb-m'),u=el('p','cb-u');u.appendChild(el('b','',sd(v.zaman)));
      u.appendChild(el('span','',[v.kosu,v.saat].filter(Boolean).join(' · ')));
      u.appendChild(el('i','cb-r'+(v.tur==='SONUÇ'?' cb-s':''),v.tur));m.appendChild(u);
      m.appendChild(el('h3','',v.baslik));if(v.metin)m.appendChild(el('p','cb-y',v.metin));L.appendChild(m)});
    B.hidden=veri.length<5;B.textContent=hepsi?'Daha az göster':'Bugünün bütün notları ('+veri.length+')';
  }
  function al(){
    if(document.hidden)return;
    fetch(A.url+'/rest/v1/canli_bilgiler?select=id,zaman,kosu,saat,tur,baslik,metin&zaman=gte.'+encodeURIComponent(gunBasi())+'&order=zaman.desc,id.desc&limit=80',{headers:{apikey:A.anon}})
      .then(function(r){return r.ok?r.json():Promise.reject()}).then(function(j){veri=j;ciz()}).catch(function(){});
  }
  B.addEventListener('click',function(){hepsi=!hepsi;ciz()});
  document.addEventListener('visibilitychange',al);al();setInterval(al,30000);
}
if(window.TJKD_UYELIK||document.readyState==='complete')canliBilgi();else document.addEventListener('DOMContentLoaded',canliBilgi);
