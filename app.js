function el(id){return document.getElementById(id)}
function num(v){v=parseFloat(v);return isNaN(v)?0:v}
function fmt(n,d){if(d===undefined)d=2;return (+n).toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:d})}

/* ====== الثانوية العامة ====== */
var TH={
 new:{
  total:320,
  tracks:{
   science:{name:'علمي علوم',subs:[['اللغة العربية',80],['اللغة الأجنبية الأولى',60],['الأحياء',60],['الفيزياء',60],['الكيمياء',60]]},
   math:{name:'علمي رياضة',subs:[['اللغة العربية',80],['اللغة الأجنبية الأولى',60],['الرياضيات',60],['الفيزياء',60],['الكيمياء',60]]},
   arts:{name:'أدبي',subs:[['اللغة العربية',80],['اللغة الأجنبية الأولى',60],['التاريخ',60],['الجغرافيا',60],['الإحصاء',60]]}
  }
 },
 old:{
  total:410,
  tracks:{
   science:{name:'علمي علوم',subs:[['اللغة العربية',80],['اللغة الأجنبية الأولى',50],['اللغة الأجنبية الثانية',40],['الفيزياء',60],['الكيمياء',60],['الأحياء',60],['الجيولوجيا وعلوم البيئة',60]]},
   math:{name:'علمي رياضة',subs:[['اللغة العربية',80],['اللغة الأجنبية الأولى',50],['اللغة الأجنبية الثانية',40],['الفيزياء',60],['الكيمياء',60],['الرياضيات البحتة',60],['الرياضيات التطبيقية',60]]},
   arts:{name:'أدبي',subs:[['اللغة العربية',80],['اللغة الأجنبية الأولى',50],['اللغة الأجنبية الثانية',40],['التاريخ',60],['الجغرافيا',60],['الفلسفة والمنطق',60],['علم النفس والاجتماع',60]]}
  }
 }
};
function thRender(){
 var sys=el('th-sys').value,track=el('th-track').value,cfg=TH[sys],t=cfg.tracks[track],box=el('th-subs'),html='';
 t.subs.forEach(function(s,i){html+='<div class="subj"><label for="ths'+i+'">'+s[0]+' <small>(من '+s[1]+')</small></label><input type="number" id="ths'+i+'" min="0" max="'+s[1]+'" step="0.5" inputmode="decimal"></div>'});
 box.innerHTML=html;
 el('th-total-note').textContent='المجموع الكلي: '+cfg.total+' درجة — نسبة النجاح في كل مادة 50%';
}
function thCalc(){
 var sys=el('th-sys').value,track=el('th-track').value,cfg=TH[sys],t=cfg.tracks[track],sum=0,rows='',bad=false;
 t.subs.forEach(function(s,i){
  var inp=el('ths'+i),v=num(inp.value);if(v>s[1]){v=s[1];inp.value=v}
  sum+=v;var pass=v>=s[1]/2;if(!pass&&inp.value!=='')bad=true;
  if(inp.value!=='')rows+='<tr><td>'+s[0]+'</td><td>'+fmt(v,1)+' / '+s[1]+'</td><td class="'+(pass?'ok':'bad')+'">'+(pass?'ناجح':'أقل من 50%')+'</td></tr>';
 });
 var pct=sum/cfg.total*100;
 el('th-big').textContent=fmt(sum,1)+' / '+cfg.total;
 el('th-pct').textContent='النسبة المئوية: '+fmt(pct,2)+'%';
 el('th-rows').innerHTML=rows;
 el('th-res').classList.add('show');
}

/* ====== الإعدادية ====== */
var ED_SUBS=[['اللغة العربية والخط',80],['اللغة الإنجليزية',60],['الرياضيات',60],['العلوم',40],['الدراسات الاجتماعية',40]];
function edRender(){
 ['1','2'].forEach(function(term){
  var box=el('ed-subs'+term),html='';
  ED_SUBS.forEach(function(s,i){html+='<div class="subj"><label for="ed'+term+'s'+i+'">'+s[0]+' <small>(من '+s[1]+')</small></label><input type="number" id="ed'+term+'s'+i+'" min="0" max="'+s[1]+'" step="0.5" inputmode="decimal"></div>'});
  box.innerHTML=html;
 });
}
function edTerm(term){
 var sum=0;ED_SUBS.forEach(function(s,i){var inp=el('ed'+term+'s'+i),v=num(inp.value);if(v>s[1]){v=s[1];inp.value=v}sum+=v});return sum;
}
function edCalc(){
 var t1=edTerm('1'),t2=edTerm('2'),year=t1+t2,pct=year/560*100,html='';
 html+='<tr><td>الفصل الدراسي الأول</td><td>'+fmt(t1,1)+' / 280</td><td class="'+(t1>=140?'ok':'bad')+'">'+(t1>=140?'فوق 50%':'أقل من 50% (140)')+'</td></tr>';
 html+='<tr><td>الفصل الدراسي الثاني</td><td>'+fmt(t2,1)+' / 280</td><td class="'+(t2>=140?'ok':'bad')+'">'+(t2>=140?'فوق 50%':'أقل من 50% (140)')+'</td></tr>';
 el('ed-big').textContent=fmt(year,1)+' / 560';
 el('ed-pct').textContent='النسبة المئوية للعام: '+fmt(pct,2)+'%';
 el('ed-rows').innerHTML=html;
 el('ed-res').classList.add('show');
}

/* ====== التنسيق ====== */
function tsCalc(){
 var v=num(el('ts-score').value);if(v>320){v=320;el('ts-score').value=320}
 var pct=v/320*100;
 el('ts-big').textContent=fmt(v,1)+' / 320';
 el('ts-pct').textContent='النسبة المئوية: '+fmt(pct,2)+'%';
 el('ts-res').classList.add('show');
}
function tsFilter(){
 var q=el('ts-q').value.trim(),rows=document.querySelectorAll('#ts-table tbody tr');
 rows.forEach(function(r){r.style.display=(q===''||r.textContent.indexOf(q)>-1)?'':'none'});
}

/* ====== الزكاة ====== */
function zkCalc(){
 var price=num(el('zk-price').value)||6634;
 var cash=num(el('zk-cash').value)+num(el('zk-bank').value)+num(el('zk-due').value);
 var goldG=num(el('zk-gold').value),goldV=goldG*price;
 var debts=num(el('zk-debts').value);
 var total=cash+goldV-debts;if(total<0)total=0;
 var nisab=85*price;
 var reached=total>=nisab,zakat=reached?total*0.025:0;
 el('zk-big').textContent=reached?fmt(zakat,2)+' جنيه':'لا زكاة عليك الآن';
 el('zk-rows').innerHTML=
  '<tr><td>النصاب (85 جرام × '+fmt(price,0)+')</td><td>'+fmt(nisab,0)+' جنيه</td></tr>'+
  '<tr><td>قيمة الذهب المملوك</td><td>'+fmt(goldV,0)+' جنيه</td></tr>'+
  '<tr><td>إجمالي المال الزكوي بعد خصم الديون</td><td>'+fmt(total,0)+' جنيه</td></tr>'+
  '<tr><td>بلغ النصاب؟</td><td class="'+(reached?'ok':'bad')+'">'+(reached?'نعم':'لا — المجموع أقل من النصاب')+'</td></tr>';
 el('zk-res').classList.add('show');
}

/* ====== المعاش ====== */
var FACTOR60={50:81.8,51:76.3,52:71.4,53:67.2,54:63.4,55:60.0,56:56.3,57:52.9,58:50.0,59:47.4,60:45.0};
var FACTOR65={50:150.0,51:132.4,52:118.4,53:107.1,54:97.8,55:90.0,56:81.8,57:75.0,58:69.2,59:64.3,60:60.0,61:56.3,62:52.9,63:50.0,64:47.4,65:45.0};
function pnCalc(){
 var wage=num(el('pn-wage').value),years=num(el('pn-years').value),age=Math.floor(num(el('pn-age').value)),cat=el('pn-cat').value;
 var tbl=cat==='65'?FACTOR65:FACTOR60;var maxAge=cat==='65'?65:60;
 if(age<50)age=50;if(age>maxAge)age=maxAge;
 var f=tbl[age],raw=wage*years/f,cap=wage*0.8,pension=Math.min(raw,cap),capped=raw>cap;
 var ratio=wage>0?pension/wage*100:0;
 el('pn-big').textContent=fmt(pension,2)+' جنيه / شهر';
 el('pn-rows').innerHTML=
  '<tr><td>المعامل المطبق (جدول 5 — سن الشيخوخة '+cat+')</td><td>'+f+'</td></tr>'+
  '<tr><td>المعاش قبل الحد الأقصى</td><td>'+fmt(raw,2)+' جنيه</td></tr>'+
  (capped?'<tr><td>تم تطبيق حد الـ 80%</td><td class="bad">نعم — الحد الأقصى '+fmt(cap,2)+' جنيه</td></tr>':'')+
  '<tr><td>نسبة المعاش من أجر التسوية</td><td>'+fmt(ratio,1)+'%</td></tr>'+
  '<tr><td>سنوات الاشتراك اللازمة لبلوغ 50% عند هذا السن</td><td>'+fmt(f/2,1)+' سنة</td></tr>';
 el('pn-res').classList.add('show');
}
