/* أسعار حية: ذهب من api.gold-api.com وعملات من open.er-api.com (بدون مفاتيح) */
var OZ=31.1035, PREMIUM=3;
function fmtN(x,d){return Number(x).toLocaleString('ar-EG',{maximumFractionDigits:d==null?0:d})}
function getJSON(u){return fetch(u).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function loadMarket(){
 return Promise.all([getJSON('https://api.gold-api.com/price/XAU'),getJSON('https://open.er-api.com/v6/latest/USD')]).then(function(a){
  var usdOz=a[0].price,rates=a[1].rates,egp=rates.EGP;
  return {usdOz:usdOz,egp:egp,rates:rates,goldAt:a[0].updatedAt,fxAt:a[1].time_last_update_utc,g24intl:usdOz/OZ*egp};
 });
}
function g24Local(m,prem){return m.g24intl*(1+(prem==null?PREMIUM:prem)/100)}
