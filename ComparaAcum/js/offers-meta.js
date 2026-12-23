/* ComparaAcum.ro — data verificării și numărul de oferte, luate din baza de date.
 * Se afișează cea mai VECHE dată dintre ofertele active, ca pagina să nu pară mai actuală decât este. */
(function(){
  var RO=['ianuarie','februarie','martie','aprilie','mai','iunie','iulie','august','septembrie','octombrie','noiembrie','decembrie'];
  var EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
  function set(sel,val){Array.prototype.forEach.call(document.querySelectorAll(sel),function(el){el.textContent=val;});}
  window.CAMeta=function(rows){
    if(!Array.isArray(rows)||!rows.length) return;
    var isEN=(document.documentElement.lang||'ro').toLowerCase().indexOf('en')===0;
    var names={}; rows.forEach(function(r){if(r.provider) names[r.provider]=1;});
    set('[data-ca-count]',rows.length);
    if(Object.keys(names).length) set('[data-ca-providers]',Object.keys(names).length);
    var dates=rows.map(function(r){return String(r.verifiedAt||'').slice(0,10);}).filter(function(d){return /^\d{4}-\d{2}-\d{2}$/.test(d);}).sort();
    if(!dates.length) return;
    var p=dates[0].split('-'), month=(isEN?EN:RO)[+p[1]-1]+' '+p[0];
    set('[data-ca-date="month"]',month);
    set('[data-ca-date="long"]',+p[2]+' '+month);
  };
})();
