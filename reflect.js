/* تأمّل: قِصَر العمر. نسخة تجربة مخفية: تظهر فقط بعد الضغط خمس مرات على رقم الإصدار في نافذة التفاصيل */
(function(){
var $=function(x){return document.getElementById(x)},ON=false,KEY="adhkar-reflect";
function rd(k){try{return localStorage.getItem(k)}catch(e){return null}}
function wr(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
var taps=0,tm;
$("vr").addEventListener("click",function(){clearTimeout(tm);tm=setTimeout(function(){taps=0},2500);if(++taps<5)return;taps=0;
if(rd(KEY)){wr(KEY,null);st("أُخفي قسم «تأمّل».");setTimeout(function(){location.reload()},900);return}
wr(KEY,"1");boot();$("sx").onclick();go("home");st("ظهر قسم «تأمّل» في الصفحة الرئيسية.")});
function unit(n,a,b,c,d){return n==1?a:n==2?b:n%100>=3&&n%100<=10?n+" "+c:n+" "+d}
// اليوم كألف سنة: كل سنة 1.44 دقيقة
window.reflectCalc=function(y,now){var ok=y>=now-120&&y<=now,a=ok?now-y:0,min=Math.round(a*1.44),h=Math.floor(min/60),m=min%60,
mt=unit(m,"دقيقة","دقيقتان","دقائق","دقيقة"),uh=Math.round((now-622)*.024);
return{ok:ok,a:a,time:!ok?"—":!a?"أقل من دقيقتين":!h?mt:(h==1?"ساعة":"ساعتان")+(m?" و"+mt:""),
age:ok?"عمرك "+(a?unit(a,"سنة واحدة","سنتان","سنوات","سنة"):"أقل من سنة"):"اكتب سنة ميلادك",
uy:unit(now-622,"","","سنوات","سنة"),ut:"يوم و"+unit(uh-24,"ساعة","ساعتان","ساعات","ساعة")}};
function boot(){if(ON)return;ON=true;split();sheets();bell();install();var v2=document.createElement("script");v2.src="voice2.js";document.body.appendChild(v2);
var s=document.createElement("style");s.textContent=
'#rbg{position:absolute;inset:0 0 90px;opacity:0;transition:opacity .35s;background:linear-gradient(rgba(20,16,44,.45),rgba(20,16,44,.4) 52%,rgba(20,16,44,0) 62%,rgba(20,12,24,.55) 76%,rgba(20,12,24,.8)),url(card-set.jpg) 92% 50%/cover}'+
'body[data-v="reflect"] #rbg{opacity:1}'+
'.hm [data-v="track"]{background:#bfe8c8;color:#173530;border-color:transparent}.hm [data-v="track"] small{color:#2f5547}'+
'.hm #rfb{grid-column:1/-1;height:min(54px,6.6dvh);justify-content:center;font-size:15px;font-weight:500}'+
'#v-reflect{align-items:center;gap:0;text-align:center;color:#fff;scrollbar-width:none;line-height:1.5}'+
'#v-reflect .ay{font:700 clamp(21px,3dvh,26px)/1.75 Amiri,serif;color:#ffe08f;text-wrap:balance;margin:0}'+
'#v-reflect small{font-size:13px}'+
'#rfa{position:relative;flex:none;width:min(350px,100%,44dvh);margin-top:min(20px,2dvh)}#rfa svg{display:block;overflow:visible;width:100%;height:auto}'+
'#rfa .c{position:absolute;left:14%;right:14%;bottom:18%;font-size:15px}#rft{font-size:34px;font-weight:600;line-height:1.45;white-space:nowrap}#rft.l{font-size:min(23px,2.9dvh)}'+
'#rfa .e{display:flex;justify-content:space-between;font-size:13px;margin-top:4px}'+
'#v-reflect .s{font-size:14px;margin-top:min(10px,1dvh)}#v-reflect .g{font-size:19px;font-weight:600;color:#ffe08f}'+
'#v-reflect .u{margin-top:min(18px,1.6dvh);padding:7px 20px;border-radius:20px;background:rgba(24,18,46,.62)}#v-reflect .u b{display:block;font-size:17px;font-weight:600}'+
'#v-reflect .f{margin-top:auto;width:100%;padding-top:10px}#v-reflect .y{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:500;margin-bottom:12px}#v-reflect .y label{flex:1;text-align:right}'+
'#v-reflect .y button{width:48px;height:48px;border:0;border-radius:24px;background:rgba(255,255,255,.18);color:#fff;font-size:24px;line-height:1;cursor:pointer}'+
'#ryr{width:96px;height:48px;text-align:center;border:1px solid rgba(255,255,255,.4);border-radius:24px;background:rgba(255,255,255,.18);color:#fff;font-size:19px;font-weight:600;-webkit-user-select:text;user-select:text}#ryr::placeholder{color:#e3dfe6;font-weight:400}'+
'#v-reflect .f small{display:block;margin-top:10px}';
document.head.appendChild(s);
var bg=document.createElement("div");bg.id="rbg";$("scene").appendChild(bg);
var b=document.createElement("button");b.id="rfb";b.dataset.v="reflect";
b.innerHTML='<svg aria-hidden="true" width="40" height="28" viewBox="0 0 44 32" fill="none" stroke-linecap="round"><path d="M40 28A18 18 0 0 0 4 28" stroke="rgba(255,255,255,.55)" stroke-width="2.5" stroke-dasharray="1 5"/><path d="M2 29H42" stroke="rgba(255,255,255,.75)" stroke-width="1.8"/><circle cx="35" cy="16" r="6" fill="#ffd88a"/></svg><span>تأمّل في قِصَر العمر</span>';
var d=document.querySelector('.hm [data-v="dua"]');d.parentNode.insertBefore(b,d);
var v=document.createElement("div");v.className="view";v.id="v-reflect";
v.innerHTML='<p class="ay">﴿وَإِنَّ يَوْمًا عِندَ رَبِّكَ كَأَلْفِ سَنَةٍ مِّمَّا تَعُدُّونَ﴾</p><small>سورة الحج، 47</small>'+
'<div id="rfa"><svg viewBox="0 0 350 184" fill="none" stroke-linecap="round" role="img" aria-label="مسار الشمس هو اليوم كله، وموضعها ما مضى من العمر"><path d="M325 180A150 150 0 0 0 25 180" stroke="rgba(255,255,255,.45)" stroke-width="3" stroke-dasharray="1 10"/><path id="rtr" d="M325 180A150 150 0 0 0 25 180" stroke="#ffd88a" stroke-width="5"/><path d="M6 180H344" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/><g id="rsn"><circle r="24" fill="rgba(255,216,138,.28)"/><circle r="14" fill="#ffd88a"/></g></svg><div class="c"><div id="rag"></div><div id="rft"></div></div><div class="e"><span>أول اليوم</span><span>آخر اليوم</span></div></div>'+
'<div class="s">إن كان اليوم كألف سنة، فهنا شمس عمرك تقريبًا</div><div class="g">فاغتنم ما بقي</div>'+
'<div class="u"><small id="ruy"></small><b id="rut"></b></div>'+
'<div class="f"><div class="y"><label for="ryr">سنة الميلاد</label><button type="button" id="rmi" aria-label="سنة أقل">−</button><input id="ryr" inputmode="numeric" maxlength="4" placeholder="السنة" autocomplete="off"><button type="button" id="rpl" aria-label="سنة أكثر">+</button></div><button type="button" class="big" id="rgo">ابدأ أذكارك</button><small>تأمّل في قِصَر العمر، والله أعلم</small></div>';
$("v-card").parentNode.appendChild(v);
$("ryr").value=rd("adhkar-by")||"";
function draw(){var now=new Date().getFullYear(),r=reflectCalc(+$("ryr").value,now),t=Math.PI*r.a/1000;
$("rag").textContent=r.age;$("rft").textContent=r.time;$("rft").className=r.time.length>9?"l":"";
$("rtr").setAttribute("stroke-dasharray",(r.a*.4712).toFixed(1)+" 480");$("rtr").style.opacity=r.a?1:0;
$("rsn").setAttribute("transform","translate("+(175+150*Math.cos(t)).toFixed(1)+" "+(180-150*Math.sin(t)).toFixed(1)+")");
$("ruy").textContent="أمّة محمد ﷺ منذ الهجرة، "+r.uy;$("rut").textContent=r.ut+" تقريبًا";if(r.ok)wr("adhkar-by",$("ryr").value)}
function add(k){return function(){var now=new Date().getFullYear(),y=+$("ryr").value;$("ryr").value=y>=now-120&&y<=now?Math.min(now,Math.max(now-120,y+k)):1995;draw()}}
$("rmi").onclick=add(-1);$("rpl").onclick=add(1);
$("ryr").oninput=function(){this.value=this.value.replace(/[٠-٩]/g,function(c){return c.charCodeAt(0)-1632}).replace(/\D/g,"");draw()};
$("ryr").onkeydown=function(e){if(e.key=="Enter")this.blur()};
$("rgo").onclick=function(){$("nw").click()};
var old=window.go;window.go=function(x){old(x);var on=x=="reflect";v.classList.toggle("on",on);if(on){$("ttl").textContent="تأمّل";draw()}};
}
// النوافذ بطاقات عائمة: لا فراغ أسفلها أيًّا كان ارتفاع الشاشة
function sheets(){
var s=document.createElement("style");s.textContent='.sheet{padding:0 10px var(--sb,10px)}.sheet .box{border-radius:28px;padding:18px 18px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35)}.sheet .box .lt{margin-bottom:-8px}html,body{transition:background-color .25s}.hm{transition:opacity .25s}.so .hm{opacity:0}';document.head.appendChild(s);
// أسفل الشاشة: مسافة الأمان كانت تُحسب مرتين فيبقى فراغ تحت آخر الأزرار
s.textContent+=':root{padding-bottom:0}.app{padding-bottom:var(--pb,10px)}.view{padding-bottom:0}.hm{padding-bottom:0}body[data-v="beads"] #vbar{bottom:calc(var(--pb,10px) + 116px)}';
// حين تنتهي الصفحة قبل حافة الشاشة لا حاجة إلى مسافة الأمان السفلية
function gap(){var g=SA&&IOS&&innerHeight>innerWidth?screen.height-innerHeight:0;document.documentElement.style.setProperty("--sb",g>=20?"6px":"max(10px,calc(env(safe-area-inset-bottom,0px) - 8px))");document.documentElement.style.setProperty("--pb",g>=20?"2px":"max(12px,calc(env(safe-area-inset-bottom,0px) - 12px))");if(window.fit)fit()}
gap();addEventListener("resize",gap);
// لون الشريط أسفل الشاشة: يطابق الصفحة دائمًا، ويعتم مع النافذة ولا يتغير ما دامت مفتوحة
var B=document.body.style,H=document.documentElement.style,base=B.backgroundColor,mine=null;
function dimc(x){return "rgb("+(x.match(/\d+/g)||[0,0,0]).slice(0,3).map(function(v){return Math.round(v*.55)}).join(", ")+")"}
function sync(){var o=!!document.querySelector(".sheet.on"),cur=B.backgroundColor;if(cur!=mine)base=cur;
var w=document.body.dataset.v=="reflect"?RC:base;if(o)w=dimc(w);mine=w;
if(cur!=w)B.backgroundColor=w;if(H.backgroundColor!=w)H.backgroundColor=w;if(document.body.classList.contains("so")!=o)document.body.classList.toggle("so",o)}
var mo=new MutationObserver(sync);mo.observe(document.body,{attributes:true,attributeFilter:["style","data-v"]});
Array.prototype.forEach.call(document.querySelectorAll(".sheet"),function(x){mo.observe(x,{attributes:true,attributeFilter:["class"]})});
var pv=document.querySelector("#sh .pv");if(pv)pv.remove()}
var RC="rgb(27, 18, 28)";
// صفحة الإضافة إلى الشاشة على الآيفون. لا يسمح النظام للموقع بفتح قائمة الإضافة، فالخطوات بصور الأزرار
function install(){
// العربية دائمًا، وتحتها لغة الهاتف كما تظهر في قائمته
var T=["إضافة إلى الشاشة الرئيسية","مشاركة"],T2={he:["הוספה למסך הבית","שיתוף","הוסף"],ar:["","",""]}[(navigator.language||"ar").slice(0,2)]||["Add to Home Screen","Share","Add"],
SF=/Version\/(\d+)/.test(UA)&&!/CriOS|FxiOS|EdgiOS|GSA/.test(UA)&&/iPhone/.test(UA),VN=SF?+UA.match(/Version\/(\d+)/)[1]:0,RTL=/^(he|ar|fa|ur)/.test(navigator.language||"ar"),
AX=VN>=27?(RTL?73:27):VN==26?(RTL?10:90):50;
var s=document.createElement("style");s.textContent='#ad{position:fixed;inset:0;z-index:40;display:none;color:#fff;text-align:center;background:linear-gradient(rgba(14,12,34,.66),rgba(14,12,34,.56) 45%,rgba(14,12,34,.92)),url(card-set.jpg) 92% 50%/cover #1b1424}#ad.on{display:flex;flex-direction:column;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 26px) 22px calc(env(safe-area-inset-bottom,0px) + 10px);overflow-y:auto}'+
'#ad .ico{width:84px;height:84px;border-radius:20px;box-shadow:0 12px 34px rgba(0,0,0,.45);margin-top:min(3dvh,24px);animation:adi 6s infinite}#ad h2{font:600 24px/1.5 "Readex Pro",Tahoma,sans-serif;color:#fff;margin:14px 0 2px}#ad p{font-size:15px;line-height:1.75;color:#ece6f2;max-width:330px}'+
'#ad ol{list-style:none;padding:0;margin:16px 0 0;width:100%;max-width:350px;display:grid;gap:10px}#ad li{border-radius:20px;padding:11px 14px 13px;background:rgba(255,255,255,.12);border:2px solid transparent;text-align:right;font-size:15.5px;font-weight:500;line-height:1.7;animation:adl 6s infinite}#ad li:nth-child(2){animation-delay:2s}#ad li:nth-child(3){animation-delay:4s}'+
'#ad .t{display:flex;align-items:center;gap:10px}#ad .t b{flex:none;width:26px;height:26px;border-radius:50%;background:#ffd88a;color:#14202a;display:grid;place-items:center;font-weight:600;font-size:14px}'+
'#ad .k{display:flex;align-items:center;justify-content:space-between;gap:14px;background:#fff;color:#111;border-radius:12px;padding:9px 14px;margin-top:8px;font:500 16px -apple-system,system-ui,"Readex Pro",sans-serif}#ad .k.c{width:46px;height:46px;border-radius:23px;padding:0;margin:0 auto 0 0;justify-content:center;flex:none}#ad .k svg{flex:none}#ad .k span{line-height:1.45}#ad .k small{display:block;text-align:right;font-size:15px;font-weight:600;color:#0f4a45}'+
'#ad .ub{display:flex;align-items:center;justify-content:space-between;gap:10px;height:46px;border-radius:23px;background:#2c2630;border:1px solid rgba(255,255,255,.2);padding:0 5px;margin-top:8px;font:500 15px -apple-system,system-ui,sans-serif;color:#fff}#ad .ub span{flex:1;text-align:center}#ad .ub i{width:38px;height:38px;border-radius:19px;background:#ffd88a;color:#14202a;display:grid;place-items:center;flex:none}#ad .nt{font-size:12.5px;font-weight:400;color:#e6dfee;margin-top:6px}#ad .nt svg{vertical-align:-3px}#ad .st{width:100vw;margin-top:auto;padding:14px 22px 0;box-sizing:border-box;direction:rtl}#ad .aw{direction:ltr;margin:0 -22px}#ad .sec{max-width:350px;margin:0 auto}#ad .ar{display:block;margin:8px 0 0;position:relative;transform:translateX(-50%);animation:adb 1.1s ease-in-out infinite}@keyframes adb{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,8px)}}@keyframes adl{0%,30%{background:rgba(255,216,138,.24);border-color:#ffd88a}36%,96%{background:rgba(255,255,255,.12);border-color:transparent}100%{background:rgba(255,216,138,.24);border-color:#ffd88a}}@keyframes adi{0%,90%{transform:none}95%{transform:scale(1.1)}100%{transform:none}}'+
'#adc{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);left:12px;width:44px;height:44px;border:0;background:none;color:#fff;font-size:16px;opacity:0;pointer-events:none;transition:opacity .6s;cursor:pointer}#adc.v{opacity:.6;pointer-events:auto}'+
'@media (max-height:800px){#ad .ico{width:56px;height:56px;border-radius:14px;margin-top:0}#ad h2{margin-top:8px;font-size:22px}#ad.on{padding-top:calc(env(safe-area-inset-top,0px) + 16px)}#ad ol{margin-top:12px}}'+
'@media (max-height:640px){#ad .ico{width:54px;height:54px;border-radius:13px;margin-top:0}#ad h2{margin-top:6px;font-size:21px}#ad p{font-size:14px}#ad.on{padding-top:calc(env(safe-area-inset-top,0px) + 14px)}#ad ol{gap:7px;margin-top:10px}#ad li{padding:7px 12px 9px;font-size:14.5px}#ad .k{margin-top:5px;padding:7px 12px}#ad .k.c{width:38px;height:38px;margin-top:0}#ad .st{padding-top:8px}#ad .sec{height:44px}#ad .ar{height:26px}#ad .ub{height:38px;margin-top:5px}#ad .ub i{width:30px;height:30px}#ad .nt{margin-top:3px;font-size:12px}#ad .ico{display:none}#ad h2{margin-top:0}}';
document.head.appendChild(s);
var plus='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.500" y="3.500" width="17" height="17" rx="4.500"/><path d="M12 8v8M8 12h8"/></svg>',
shr='<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3.500M8 7.500l4-4 4 4M7.500 10.500H5V21h14V10.500h-2.500"/></svg>',
dots='<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>';
function chip(x){return '<div class="k c">'+x+'</div>'}
function line(q,x){return '<div class="k"><span>'+T[q]+(T2[q]?'<small dir="auto">'+T2[q]+'</small>':"")+'</span>'+x+'</div>'}
var add=["انزل في القائمة، ثم اضغط:","",line(0,plus)],fin=["اضغط «إضافة»"+(T2[2]?" <bdi>("+T2[2]+")</bdi>":"")+"، ثم افتح التطبيق من أيقونته.","",""],
bars='<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"><path d="M4 7h16M4 12h16M9 17h11"/></svg>',
// نظام 27: زر القائمة داخل شريط العنوان. نظام 26: ثلاث نقاط بجانبه. الأقدم: زر المشاركة ظاهر
ub='<div class="ub" dir="ltr">'+(RTL?'<span>adhkari.abdcd.com</span><i>'+bars+'</i>':'<i>'+bars+'</i><span>adhkari.abdcd.com</span>')+'</div>',
nt='<div class="nt">إن كان زر المشاركة '+shr.replace(/22/g,"16")+' ظاهرًا، فاضغطه مباشرة.</div>',sh2=["ثم اضغط:","",line(1,shr)],
L=VN>=27?[["اضغط الخطوط الثلاثة في شريط العنوان:","",ub+nt],sh2,add]:VN==26?[["اضغط هذا الزر أسفل الشاشة:",chip(dots),nt],sh2,add]:[[SF?"اضغط هذا الزر أسفل الشاشة:":"اضغط هذا الزر في شريط المتصفح:",chip(shr),""],add,fin],
a=document.createElement("div");a.id="ad";a.setAttribute("role","dialog");a.setAttribute("aria-label","إضافة التطبيق إلى الشاشة");a.setAttribute("aria-hidden","true");
a.innerHTML='<button type="button" id="adc" aria-label="إغلاق">✕</button><img class="ico" src="icon-192.png" alt="شعار أذكاري"><h2>أضف «أذكاري» إلى شاشتك</h2><p>ليصلك التذكير بأذكارك. ثلاث ضغطات فقط:</p><ol>'+
L.map(function(x,q){return '<li><div class="t"><b>'+(q+1)+'</b><span>'+x[0]+'</span>'+x[1]+'</div>'+x[2]+'</li>'}).join("")+'</ol>'+
'<div class="st"><button type="button" class="sec" id="ady">أضفته</button>'+(SF?'<div class="aw"><svg class="ar" style="left:'+AX+'vw" aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#ffd88a" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15M5 13l7 7 7-7"/></svg></div>':'')+'</div>';
document.body.insertBefore(a,$("st"));
var xt=0;
window.igShow=function(v){a.classList.toggle("on",!!v);a.setAttribute("aria-hidden",v?"false":"true");clearTimeout(xt);$("adc").classList.remove("v");if(v)xt=setTimeout(function(){$("adc").classList.add("v")},4000)};
$("ady").onclick=function(){put("adhkar-added","1");igDone();st("افتح «أذكاري» من أيقونته على شاشتك.")};$("adc").onclick=function(){igDone()};
// نافذة الأندرويد: علامة إغلاق بدل زر المتابعة
var ic=$("ic");if(ic){ic.className="x";ic.textContent="✕";ic.setAttribute("aria-label","إغلاق");ic.parentNode.insertBefore(ic,ic.parentNode.firstChild)}
// من أكّد الإضافة لا تظهر له الصفحة مرة أخرى
var oi=window.invite;window.invite=function(f){return !f&&rd("adhkar-added")?false:oi(f)}}
// تنبيه إلى زر الإشعارات: يتحرك الجرس ومعه كلمة صغيرة حتى تُفعّل الإشعارات
function bell(){
if(!("Notification" in window)||!("PushManager" in window)||Notification.permission!="default")return;
var s=document.createElement("style"),b=$("enh"),t=document.createElement("span");
s.textContent='#enh.ask{position:relative;background:#ffd88a;color:#14202a}#enh.ask .bell{animation:swing 1s ease-in-out infinite;animation-delay:.4s}@keyframes askb{0%,100%{box-shadow:0 0 0 0 rgba(255,216,138,.55)}60%{box-shadow:0 0 0 9px rgba(255,216,138,0)}}#enh.ask{animation:askb 2s infinite}'+
'#enh .tip{position:absolute;top:calc(100% + 9px);left:50%;transform:translateX(-50%);white-space:nowrap;background:#ffd88a;color:#14202a;border-radius:13px;padding:3px 11px;font-size:12.5px;font-weight:600;line-height:20px}#enh .tip::before{content:"";position:absolute;bottom:100%;left:50%;margin-left:-5px;border:5px solid transparent;border-top:0;border-bottom-color:#ffd88a}.askon .vs{margin-top:42px}';
document.head.appendChild(s);t.className="tip";t.textContent="فعّل الإشعارات";b.appendChild(t);b.classList.add("ask");$("v-home").classList.add("askon");
function off(){if(Notification.permission=="default")return;clearInterval(k);b.classList.remove("ask");t.remove();$("v-home").classList.remove("askon");if(window.fit)fit()}
var k=setInterval(off,1000)}
// الأذكار الأساسية أولًا، وبقية الأذكار في جزء مستقل لمن أراد الزيادة
var ESS={morning:[0,1,2,3,6,14],evening:[0,1,2,3,6,14,19],sleep:[0,1,2,3,9,10,11,14]},RN={morning:"الصباح",evening:"المساء",sleep:"النوم"};
function num(n){return unit(n,"ذكر واحد","ذكران","أذكار","ذكرًا")}
function split(){
Object.keys(ESS).forEach(function(k){var L=D[k].l;D[k+"2"]={n:"بقية أذكار "+RN[k],l:L.filter(function(x,q){return ESS[k].indexOf(q)<0})};D[k].l=ESS[k].map(function(q){return L[q]})});
var e=document.createElement("div");e.className="sheet";e.id="es";e.setAttribute("aria-hidden","true");
e.innerHTML='<div class="box" role="dialog" aria-label="أتممت الأذكار الأساسية"><h3 id="eh"></h3><p id="ep"></p><button type="button" class="big" id="em" style="margin-top:14px"></button><button type="button" class="lt" id="eo">العودة إلى الرئيسية</button></div>';
document.body.insertBefore(e,$("st"));
var m=document.createElement("div");m.innerHTML='<div class="lb">بقية الأذكار</div><div class="cps">'+Object.keys(RN).map(function(k){return '<button type="button" data-r="'+k+'">'+RN[k]+'</button>'}).join("")+'</div>';
document.querySelector("#ms2 .box").appendChild(m);
m.onclick=function(x){var k=x.target.dataset.r;if(k){pop("ms2",0);openSet(k+"2")}};
var seen=false,ds=window.show;
function end(done){var k=c,q=D[k+"2"].l.length;$("eh").textContent=done?"أتممت الأذكار الأساسية":"نهاية الأذكار الأساسية";$("ep").textContent=(done?"تقبّل الله منك. ":"")+"بقي "+num(q)+" من "+D[k].n+" لمن أراد الزيادة.";$("em").textContent="متابعة بقية الأذكار";
$("em").onclick=function(){pop("es",0);openSet(k+"2")};pop("es",1)}
$("eo").onclick=function(){pop("es",0);go("home")};e.onclick=function(x){if(x.target===e)pop("es",0)};
function last(){return i==D[c].l.length-1}
window.show=function(){ds.apply(this,arguments);document.body.dataset.c=c.replace("2","");
var f=last()&&n>=D[c].l[i][1];if(!f){seen=false;return}if(seen)return;seen=true;
if(ESS[c])setTimeout(function(){if(seen&&document.body.dataset.v=="adhkar")end(true)},600);else if(/2$/.test(c))st("أتممت "+D[c].n+"، تقبّل الله منك.")};
var nx=$("nx").onclick;$("nx").onclick=function(){if(last()&&ESS[c])end(n>=D[c].l[i][1]);else nx.apply(this,arguments)};
i=0;n=0;show()}
// رابط التجربة أُلغي: في المتصفح يعود التطبيق إلى النسخة العامة
if(!SA&&rd(KEY))wr(KEY,null);
if(rd(KEY)){boot();if(document.body.dataset.v=="home")fit()}
})();
