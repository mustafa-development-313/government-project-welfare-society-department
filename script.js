var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var n=$('#nav'),FZ=100,LANG='en';
$('#menu').onclick=function(){n.classList.toggle('open')};
n.onclick=function(){n.classList.remove('open')};
$('#fp').onclick=function(){FZ=Math.min(140,FZ+10);document.documentElement.style.fontSize=FZ+'%'};
$('#fm').onclick=function(){FZ=Math.max(80,FZ-10);document.documentElement.style.fontSize=FZ+'%'};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
$$('.rv').forEach(function(e){io.observe(e)});
/* Urdu: headings and labels. Please have a native speaker review. */
var UR={'Helpline':'ہیلپ لائن','Home':'ہوم','Who we help':'ہم کس کی مدد کرتے ہیں','How to get help':'مدد کیسے حاصل کریں','About us':'ہمارے بارے میں','Contact':'رابطہ','Social Welfare Department':'محکمہ سماجی بہبود','No one left behind.':'کوئی پیچھے نہ رہے۔','Our promise':'ہمارا وعدہ','Remember one number':'ایک نمبر یاد رکھیں','Call now':'ابھی کال کریں','Share this number':'یہ نمبر شیئر کریں','Get help':'مدد حاصل کریں','Every person matters':'ہر انسان اہم ہے','Women':'خواتین','Children':'بچے','Older people':'بزرگ افراد','People with disabilities':'معذور افراد','Simple steps':'آسان مراحل','Call us':'ہمیں کال کریں','Tell us what you need':'ہمیں اپنی ضرورت بتائیں','We support you':'ہم آپ کی مدد کرتے ہیں','What we offer':'ہم کیا فراہم کرتے ہیں','Services':'خدمات','Safety for women':'خواتین کا تحفظ','Support for disability':'معذوری میں معاونت','A fresh start':'نئی شروعات','Caring for people in need':'ضرورت مند افراد کی دیکھ بھال','Our leaders':'ہمارے رہنما','News':'خبریں','Latest news':'تازہ ترین خبریں','Need help? Reach out.':'مدد چاہیے؟ ہم سے رابطہ کریں۔','Questions':'سوالات','Send us a message':'ہمیں پیغام بھیجیں','Name':'نام','Phone':'فون نمبر','Message':'پیغام','Send':'بھیجیں','Our work':'ہمارا کام','Our work in pictures':'تصویروں میں ہمارا کام','More moments':'مزید لمحات','At a glance':'ایک نظر میں','Learn more':'مزید جانیں','Capacity Building':'صلاحیت سازی','Community Development':'کمیونٹی ڈویلپمنٹ','Attached Formations':'منسلک ادارے','Our focus areas':'ہمارے ترجیحی شعبے'};
$('#lg').onclick=function(){LANG=LANG==='ur'?'en':'ur';var ur=LANG==='ur',r=document.documentElement;r.dir=ur?'rtl':'ltr';r.lang=ur?'ur':'en';
$$('body *').forEach(function(e){if(e.children.length||/^(SCRIPT|STYLE)$/.test(e.tagName))return;var o=e.dataset.o||e.textContent.trim();if(UR[o]){e.dataset.o=o;e.textContent=ur?UR[o]:o}});
this.textContent=ur?'EN':'اردو'};
$('#rf').onsubmit=function(e){e.preventDefault();var f=e.target,ok=true,v=function(k){return f[k].value.trim()};
['name','phone','msg'].forEach(function(k){var bad=!v(k)||(k==='phone'&&!/^[0-9+\-\s]{7,15}$/.test(v(k)));f[k].parentNode.querySelector('.err').textContent=bad?'Please check this field':'';if(bad)ok=false});
if(!ok)return;
var ref='SWD-'+Math.floor(10000+Math.random()*90000),r=$('#res');
r.style.display='block';r.textContent='Thank you, '+v('name')+'. Your reference number is '+ref+'. This form is not connected yet, so please also call 081-920-1502 so we can help you.'};

/* Remember-one-number */
var bn=$('#bn');bn.innerHTML=bn.textContent.split('').map(function(ch,i){return '<span style="--i:'+i+'">'+ch+'</span>'}).join('');io.observe(bn);
function hearts(x,y){for(var i=0;i<8;i++){var s=document.createElement('span');s.className='hrt';s.textContent=['❤️','💚','🤝'][i%3];s.style.left=(x+(Math.random()*120-60))+'px';s.style.top=(y-10)+'px';s.style.animationDelay=(i*.08)+'s';document.body.appendChild(s);setTimeout(function(){s.remove()},2200)}}
$('#sh').onclick=function(e){hearts(e.clientX,e.clientY);var t='If you or someone you know needs help, call the Social Welfare Department Balochistan: 081-920-1502. No one left behind.',m=$('#shm');
if(navigator.share){navigator.share({text:t}).catch(function(){})}
else if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){m.textContent='Copied! Paste it in WhatsApp or SMS.'},function(){m.textContent=t})}
else m.textContent=t};

/* progress bar, falling leaves, counters */
addEventListener('scroll',function(){var m=document.documentElement.scrollHeight-innerHeight;$('#bar').style.width=(scrollY/m*100)+'%'},{passive:true});
for(var k=0;k<9;k++){var l=document.createElement('i');l.className='lf';l.textContent='🍃';l.style.left=(Math.random()*95)+'%';l.style.animationDuration=(9+Math.random()*8)+'s';l.style.animationDelay=(-Math.random()*12)+'s';$('.hero').appendChild(l)}
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var t=+e.target.dataset.n,i=0,h=setInterval(function(){e.target.textContent=++i;if(i>=t)clearInterval(h)},260)})},{threshold:.6});
$$('[data-n]').forEach(function(e){co.observe(e)});
$$('.head').forEach(function(e){io.observe(e)});

var lb=$('#lb');$('#thumbs').onclick=function(e){var f=e.target.closest('figure');if(!f)return;var i=f.querySelector('img'),b=lb.querySelector('img');b.src=i.src;b.alt=i.alt;lb.querySelector('p').textContent=f.querySelector('figcaption').textContent;lb.hidden=false};
lb.onclick=function(){lb.hidden=true};addEventListener('keydown',function(e){if(e.key==='Escape')lb.hidden=true});
