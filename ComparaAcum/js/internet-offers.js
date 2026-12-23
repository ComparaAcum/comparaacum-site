/* ComparaAcum.ro — internet fix (fibră), prețuri de listă reale
 * Surse: digi.ro, orange.ro, vodafone.ro (prețuri de listă publicate de operatori).
 * Verificat: 23 decembrie 2026. Prețurile promoționale/condiționate sunt marcate explicit. */
(function(){
  var OFFERS = [
    {"provider": "Digi (RCS & RDS)", "offer": "FiberLink 500", "price": 33, "euro": "6,25 €", "down": "500 Mbps", "up": "250 Mbps", "cond": "tarif în euro, plătit în lei la cursul BNR (≈5,35 lei/€); cu voucherul reducere50: −50% în primele 4 luni", "condEn": "priced in euro, paid in RON at the BNR rate (≈5.35 RON/€); with voucher reducere50: 50% off the first 4 months", "features": ["Fibră optică", "Primul router gratuit", "Contract 12 sau 24 luni"], "featuresEn": ["Optical fibre", "First router free", "12 or 24-month contract"], "badge": "Cel mai mic preț", "badgeEn": "Lowest price", "url": "https://www.digi.ro/servicii/internet/internet-fix"},
    {"provider": "Digi (RCS & RDS)", "offer": "FiberLink 1000", "price": 44, "euro": "8,25 €", "down": "940 Mbps", "up": "450 Mbps", "cond": "tarif în euro, plătit în lei la cursul BNR (≈5,35 lei/€); cu voucherul reducere50: −50% în primele 4 luni", "condEn": "priced in euro, paid in RON at the BNR rate (≈5.35 RON/€); with voucher reducere50: 50% off the first 4 months", "features": ["Fibră optică", "Ideal pentru familii", "Contract 12 sau 24 luni"], "featuresEn": ["Optical fibre", "Great for families", "12 or 24-month contract"], "url": "https://www.digi.ro/servicii/internet/internet-fix"},
    {"provider": "Orange", "offer": "Fibră 1000", "price": 44, "down": "940 Mbps", "up": "480 Mbps", "cond": "preț de listă; promoție 31 lei/lună pentru contracte noi pe 24 de luni", "condEn": "list price; promo 31 RON/month for new 24-month contracts", "features": ["Router Wi-Fi 6 inclus", "Instalare gratuită", "Contract 24 luni"], "featuresEn": ["Wi-Fi 6 router included", "Free installation", "24-month contract"], "url": "https://www.orange.ro/internet/"},
    {"provider": "Vodafone", "offer": "Ultra Net (500 / 1000 Mbps)", "price": 51, "euro": "9,50 €", "down": "până la 940 Mbps", "downEn": "up to 940 Mbps", "up": "50 Mbps", "cond": "preț standard de la luna 25; promoție de Crăciun (clienți noi, 24 luni, până la 31 dec. 2026): 6 €/lună (~32 lei) în primele 12 luni, 8 € în lunile 13–24", "condEn": "standard price from month 25; Christmas promo (new customers, 24 months, until 31 Dec 2026): €6/month (~32 RON) for the first 12 months, €8 in months 13–24", "features": ["Ultra Wi-Fi Booster inclus", "Instalare gratuită (contract 24 luni)", "Rețea HFC (coaxial)"], "featuresEn": ["Ultra Wi-Fi Booster included", "Free installation (24-month contract)", "HFC (coaxial) network"], "url": "https://www.vodafone.ro/serviciifixe/internet"}
  ];

  function render(){
    var box=document.getElementById('net-app');
    if(!box) return;
    var isEN=(document.documentElement.lang||'ro').toLowerCase().indexOf('en')===0;
    var t=isEN?{perMonth:'RON/month',see:'See provider offer →',down:'Download',up:'Upload',from:'from '}
              :{perMonth:'lei/lună',see:'Vezi oferta furnizorului →',down:'Download',up:'Upload',from:'de la '};
    var sorted=OFFERS.slice().sort(function(a,b){return a.price-b.price;});
    var html='<div class="results-list">';
    sorted.forEach(function(o){
      var badge=o.badge?('<span class="saving-badge">'+(isEN?o.badgeEn:o.badge)+'</span>'):'';
      var feats=(isEN?o.featuresEn:o.features).map(function(f){return '<span class="feature-badge">✓ '+f+'</span>';}).join('');
      var euro=o.euro?(' <span style="font-size:.75rem;color:var(--text-muted);">('+(isEN&&o.euroEn?o.euroEn:o.euro)+')</span>'):'';
      var cond=o.cond?('<p style="font-size:.75rem;color:var(--text-muted);margin:.6rem 0 0;">'+(isEN?o.condEn:o.cond)+'</p>'):'';
      html+='<div class="result-card"><div class="result-card-top"><div>'+
        '<div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.35rem;flex-wrap:wrap;"><span style="font-size:1.5rem;"><svg class="ca-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13a10 10 0 0 1 14 0"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 9.5a15 15 0 0 1 20 0"/><circle cx="12" cy="20" r="1" fill="currentColor" stroke="none"/></svg></span><div class="result-provider">'+o.provider+'</div>'+badge+'</div>'+
        '<div style="font-size:.9rem;color:var(--text-primary);font-weight:600;">'+o.offer+'</div>'+
        '<div style="margin-top:.5rem;font-size:.85rem;color:var(--text-secondary);">'+t.down+': '+(isEN&&o.downEn?o.downEn:o.down)+(o.up!=='—'?(' · '+t.up+': '+o.up):'')+'</div>'+
        '</div><div class="result-price">'+
        '<div class="result-price-main">'+(o.from?t.from:'')+o.price+' RON</div>'+
        '<div class="result-price-period">/ '+(isEN?'month':'lună')+euro+'</div>'+
        '</div></div>'+
        '<div class="result-features">'+feats+'</div>'+cond+
        '<div class="result-actions"><a class="btn-select" href="'+(o.id?('/api/go/'+o.id):o.url)+'" target="_blank" rel="noopener nofollow sponsored">'+t.see+'</a></div>'+
        '</div>';
    });
    html+='</div>';
    box.innerHTML=html;
  }

  window.CANet={render:render};
  function loadOffers(){try{fetch('/api/offers?cat=internet').then(function(r){return r.ok?r.json():Promise.reject();}).then(function(rows){if(Array.isArray(rows)&&rows.length){OFFERS=rows;render();if(window.CAMeta) window.CAMeta(rows);}}).catch(function(){});}catch(e){}}
  function boot(){render();loadOffers();}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot);
  else boot();
})();
