/* ComparaAcum.ro — televiziune, prețuri de listă reale
 * Surse: digi.ro, focussat.ro, orange.ro (prețuri de listă publicate de operatori).
 * Verificat: 23 decembrie 2026. */
(function(){
  var OFFERS = [
    {"provider": "Digi (RCS & RDS)", "offer": "Digi TV Analogic (cablu)", "price": 29, "tech": "Cablu analogic", "techEn": "Analogue cable", "features": ["Minim 40 de canale locale și regionale", "Tarif 5,5 €/lună, plătit în lei la cursul BNR"], "featuresEn": ["At least 40 local and regional channels", "€5.5/month, paid in RON at the BNR rate"], "badge": "Cel mai mic preț", "badgeEn": "Lowest price", "url": "https://www.digi.ro/servicii/televiziune"},
    {"provider": "Digi (RCS & RDS)", "offer": "Digi TV Digital (cablu)", "price": 33, "tech": "Cablu digital", "techEn": "Digital cable", "features": ["Minim 122 de canale", "Zeci de canale HD", "Primul echipament digital gratuit", "Tarif 6,25 €/lună, plătit în lei la cursul BNR"], "featuresEn": ["At least 122 channels", "Dozens of HD channels", "First digital device free", "€6.25/month, paid in RON at the BNR rate"], "badge": "Cel mai bun raport preț/canale", "badgeEn": "Best price per channel", "url": "https://www.digi.ro/servicii/televiziune"},
    {"provider": "Focus Sat", "offer": "TV Satelit", "price": 47, "from": true, "tech": "Satelit", "techEn": "Satellite", "features": ["Canale românești și internaționale", "Acces gratuit în FOCUS+ (TV online și filme la cerere)"], "featuresEn": ["Romanian and international channels", "Free access to FOCUS+ (online TV and on-demand films)"], "url": "https://www.focussat.ro/"},
    {"provider": "Orange", "offer": "TV Premium (satelit)", "price": 84, "tech": "Satelit", "techEn": "Satellite", "features": ["131 de canale, din care 29 HD", "Primul receiver/CAM CI+ inclus", "Instalare gratuită", "Promoție: 42 lei/lună pentru contracte pe 24 luni"], "featuresEn": ["131 channels, 29 in HD", "First receiver/CI+ CAM included", "Free installation", "Promo: 42 RON/month on 24-month contracts"], "url": "https://www.orange.ro/tv/abonament-tv-satelit/"},
    {"provider": "Digi (RCS & RDS)", "offer": "Digi TV Satelit", "price": 0, "quote": true, "tech": "Satelit", "techEn": "Satellite", "features": ["Disponibil în zone fără cablu — verifică adresa pe site-ul Digi"], "featuresEn": ["Available in areas without cable — check your address on Digi’s site"], "url": "https://www.digi.ro/servicii/televiziune"}
  ];

  function render(){
    var box=document.getElementById('tv-app');
    if(!box) return;
    var isEN=(document.documentElement.lang||'ro').toLowerCase().indexOf('en')===0;
    var t=isEN?{see:'See provider offer →',tech:'Technology',from:'from ',quote:'price on the provider’s site',month:'month'}
              :{see:'Vezi oferta furnizorului →',tech:'Tehnologie',from:'de la ',quote:'preț pe site-ul operatorului',month:'lună'};
    var sorted=OFFERS.slice().sort(function(a,b){
      if(a.quote) return 1; if(b.quote) return -1; return a.price-b.price;
    });
    var html='<div class="results-list">';
    sorted.forEach(function(o){
      var badge=o.badge?('<span class="saving-badge">'+(isEN?o.badgeEn:o.badge)+'</span>'):'';
      var feats=(isEN?o.featuresEn:o.features).map(function(f){return '<span class="feature-badge">✓ '+f+'</span>';}).join('');
      var priceHtml=o.quote
        ? '<div class="result-price-main" style="font-size:1rem;">'+t.quote+'</div>'
        : '<div class="result-price-main">'+(o.from?t.from:'')+o.price+' RON</div><div class="result-price-period">/ '+t.month+'</div>';
      html+='<div class="result-card"><div class="result-card-top"><div>'+
        '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.35rem;flex-wrap:wrap;"><span style="font-size:1.5rem;"><svg class="ca-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="15" rx="2"/><polyline points="17 2 12 7 7 2"/></svg></span><div class="result-provider">'+o.provider+'</div>'+badge+'</div>'+
        '<div style="font-size:.9rem;color:var(--text-primary);font-weight:600;">'+o.offer+'</div>'+
        '<div style="margin-top:.5rem;font-size:.85rem;color:var(--text-secondary);">'+t.tech+': '+(isEN?o.techEn:o.tech)+'</div>'+
        '</div><div class="result-price">'+priceHtml+'</div></div>'+
        '<div class="result-features">'+feats+'</div>'+
        '<div class="result-actions"><a class="btn-select" href="'+(o.id?('/api/go/'+o.id):o.url)+'" target="_blank" rel="noopener nofollow sponsored">'+t.see+'</a></div>'+
        '</div>';
    });
    html+='</div>';
    box.innerHTML=html;
  }

  window.CATv={render:render};
  function loadOffers(){try{fetch('/api/offers?cat=tv').then(function(r){return r.ok?r.json():Promise.reject();}).then(function(rows){if(Array.isArray(rows)&&rows.length){OFFERS=rows;render();if(window.CAMeta) window.CAMeta(rows);}}).catch(function(){});}catch(e){}}
  function boot(){render();loadOffers();}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
  else boot();
})();
