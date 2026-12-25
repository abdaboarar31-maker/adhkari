var W="https://adhkar-push.abdcode.workers.dev",V="BAOAcp9wpG9eMNft_BFzXL3rvb6jD0ZoaPYYfLbHMjOzjmecMUrQnOGlnBRGlxs5JY0cOvBVhUsl7PuEFkr_fsk";
var VER="2.2",NOTE=["<b>وضع الصوت</b>افتح أي ذكر أو المسبحة، واضغط زر الميكروفون في الأعلى، ثم اقرأ بصوتك؛ فيعدّ التطبيق وينتقل إلى الذكر التالي تلقائيًا.","<b>مشاركة الذكر صورة</b>افتح أي ذكر، واضغط زر المشاركة الأصفر في أعلى الشاشة.","<b>دعاء باسم شخص</b>اضغط «دعاء باسم شخص» في الصفحة الرئيسية، واختر لمن الدعاء، واكتب الاسم، ثم شارك الصورة.","<b>تذكير بالدعاء</b>اختر «كل يوم» أو «كل جمعة»، وفعّل الإشعارات من زر الجرس."];
var WEL="اللهم اجعل هذا العمل خالصًا لوجهك الكريم، وأجره عنّي وعن جميع أموات المسلمين.\nنسأل الله أن ينفع به، ولا تنسونا من صالح دعائكم.";
var HAD=false,K=["morning","evening","sleep"],c="morning",i=0,n=0,S={},dev="x";
function $(x){return document.getElementById(x)}
var hp=document.createElement("label"),hi=document.createElement("input");hp.style.display="none";hp.setAttribute("aria-hidden","true");hi.type="checkbox";hi.setAttribute("switch","");hp.appendChild(hi);document.body.appendChild(hp);
function hap(done){try{if(navigator.vibrate){navigator.vibrate(done?[25,40,25]:12);return}hp.click()}catch(e){}}
try{S=JSON.parse(localStorage.getItem("adhkar")||"{}");dev=localStorage.getItem("adhkar-dev");HAD=!!dev;if(!dev){dev=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem("adhkar-dev",dev)}}catch(e){S=S||{};dev=dev||"x"}
K.forEach(function(k){S[k]=S[k]||{t:D[k].t,on:true}});
var q=location.search.match(/c=(\w+)/);if(q&&D[q[1]])c=q[1];else{var nb=1e9,nw=new Date(),nm=nw.getHours()*60+nw.getMinutes();K.forEach(function(k){var p=S[k].t.split(":"),d=Math.abs(nm-(+p[0]*60+ +p[1]));d=Math.min(d,1440-d);if(d<nb){nb=d;c=k}})}
function st(t){var e=$("st");e.textContent=t;e.classList.add("on");clearTimeout(st.t);st.t=setTimeout(function(){e.classList.remove("on")},3500)}
function save(){try{localStorage.setItem("adhkar",JSON.stringify(S))}catch(e){}sync()}
function show(){var d=D[c].l[i];document.body.dataset.c=c;if(document.body.dataset.v=="adhkar")$("ttl").textContent=D[c].n;$("tx").textContent=d[0];$("sr").textContent=d[2].charAt(0)=="*"?d[2].slice(1):"يُقال "+d[2];$("cn").textContent=ar(n);$("ct").textContent="من "+ar(d[1]);$("ix").textContent=ar(i+1)+" من "+ar(D[c].l.length);var Z=d[0].length;$("tx").style.fontSize=Z<45?"42px":Z<120?"34px":Z<280?"28px":"24px";$("sp").innerHTML=D[c].l.map(function(x,q){return "<i"+(q<=i?' class="on"':"")+"></i>"}).join("");$("wt").style.transform="translateY("+(120-130*(n/d[1]))+"px)";$("tx").parentNode.scrollTop=0;if(window.shareBtn)shareBtn();
Array.prototype.forEach.call(document.querySelectorAll(".tab"),function(b){b.setAttribute("aria-selected",b.dataset.k==c)})}
var HR={morning:[3,4,5,6,7,8,9,10,11],evening:[12,13,14,15,16,17,18,19,20,21],sleep:[20,21,22,23,0,1,2,3]};
function p2(n){return (n<10?"0":"")+n}
function hl(h){return ((h%12)||12)+" "+(h<12?"ص":"م")}
function rs(){$("set").innerHTML=K.map(function(k){var t=S[k].t.split(":"),hh=+t[0],mm=+t[1];if(HR[k].indexOf(hh)<0){hh=HR[k][0];mm=0;S[k].t=p2(hh)+":00"}
var ho=HR[k].map(function(h){return '<option value="'+h+'"'+(h==hh?" selected":"")+'>'+hl(h)+'</option>'}).join(""),mo="";for(var m=0;m<60;m++)mo+='<option value="'+m+'"'+(m==mm?" selected":"")+'>'+p2(m)+'</option>';
return '<div class="row" data-k="'+k+'"><span>'+D[k].n+'</span><div class="tp"><select class="hs" aria-label="الساعة">'+ho+'</select><b>:</b><select class="ms" aria-label="الدقيقة">'+mo+'</select></div><label class="sw"><input type="checkbox"'+(S[k].on?" checked":"")+' aria-label="تفعيل '+D[k].n+'"><i></i></label></div>'}).join("")}
$("set").onchange=function(e){var w=e.target.closest(".row"),k=w.dataset.k;S[k].t=p2(+w.querySelector(".hs").value)+":"+p2(+w.querySelector(".ms").value);S[k].on=w.querySelector("input").checked;save()};
$("tabs").innerHTML=K.map(function(k){return '<button class="tab" role="tab" data-k="'+k+'">'+D[k].n+'</button>'}).join("");
$("tabs").onclick=function(e){var k=e.target.dataset.k;if(k){c=k;i=0;n=0;show();rs()}};
$("ring").onclick=function(){var d=D[c].l[i];if(n<d[1])n++;hap(n>=d[1]);show();if(n>=d[1]&&i<D[c].l.length-1)setTimeout(function(){i++;n=0;show()},450)};
$("nx").onclick=function(){if(i<D[c].l.length-1){i++;n=0;show()}};
$("pv").onclick=function(){if(i>0){i--;n=0;show()}};
document.documentElement.dataset.theme="dark";
document.addEventListener("gesturestart",function(e){e.preventDefault()});
function ok(){$("enh").classList.add("done");$("en").textContent="الإشعارات مفعّلة ✓";$("en").classList.add("done");$("en").setAttribute("aria-label","الإشعارات مفعّلة")}
function b64(s){var p="=".repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(r,function(x){return x.charCodeAt(0)})}
function sync(){if(!navigator.serviceWorker)return;
try{caches.open("adhkar-set").then(function(x){x.put("/adhkar-settings",new Response(JSON.stringify(S)))})}catch(e){}
navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(s){
if(s&&W.indexOf("YOUR")<0)fetch(W+"/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dev:dev,sub:s,settings:Object.assign({},S,window.duaSet?duaSet():{}),tz:Intl.DateTimeFormat().resolvedOptions().timeZone})}).catch(function(){})}).catch(function(){})}
$("en").onclick=async function(){
var b=$("en");b.classList.remove("go");void b.offsetWidth;b.classList.add("go");
if(!("Notification" in window)||!("PushManager" in window)){st("أضف البرنامج إلى الشاشة الرئيسية ثم افتحه من الأيقونة لتفعيل الإشعارات.");return}
if(V.indexOf("YOUR")>=0||W.indexOf("YOUR")>=0){st("لم يُضبط عنوان الخادم ومفتاح الإشعارات بعد.");return}
try{var p=await Notification.requestPermission();if(p!=="granted"){st("لم يُسمح بالإشعارات. يمكنك السماح بها من إعدادات الجهاز.");return}
var r=await navigator.serviceWorker.ready;var s=await r.pushManager.getSubscription()||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(V)});
await sync();ok();st("تم تفعيل الإشعارات بنجاح.")}catch(e){st("تعذّر تفعيل الإشعارات. حاول مرة أخرى.")}};
if("serviceWorker" in navigator){if(navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener("controllerchange",function(){location.reload()});navigator.serviceWorker.register("sw.js").then(function(r){r.update();sync()}).catch(function(){})}
if(!(matchMedia("(display-mode: standalone)").matches||navigator.standalone))$("hint").hidden=false;
$("vr").textContent="الإصدار "+VER;
$("inf").onclick=function(){$("sh").classList.add("on");$("sh").setAttribute("aria-hidden","false")};
function cl(){$("sh").classList.remove("on");$("sh").setAttribute("aria-hidden","true")}
$("sx").onclick=cl;$("sh").onclick=function(e){if(e.target===this)cl()};
var RV=0,RT=null;
try{RT=JSON.parse(localStorage.getItem("adhkar-rating")||"null")}catch(e){}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function sp(v){Array.prototype.forEach.call($("stars").children,function(b){b.classList.toggle("on",+b.dataset.v<=v)})}
$("stars").innerHTML=[1,2,3,4,5].map(function(i){return '<button data-v="'+i+'" aria-label="'+i+' من 5">★</button>'}).join("");
function rl(){if(!RT)return;RV=RT.s;sp(RV);$("stars").classList.add("fx");$("rm").hidden=$("rn").hidden=$("rb").hidden=true;
$("rd").innerHTML='<b>شكرًا لتقييمك'+(RT.m?' يا '+esc(RT.m):'')+'</b>'+(RT.n?'<br>«'+esc(RT.n)+'»':'')+'<br><button id="re">إضافة تعليق أو تعديل التقييم</button>';$("rd").hidden=false;
if($("re"))$("re").onclick=function(){$("rsg").textContent="";$("stars").classList.remove("fx");$("rd").hidden=true;$("rm").hidden=$("rn").hidden=$("rb").hidden=false;$("rm").value=RT.m||"";$("rn").value=""};}
$("stars").onclick=function(e){var v=+e.target.dataset.v;if(!v)return;RV=v;sp(v);$("rm").hidden=$("rn").hidden=$("rb").hidden=false};
$("rb").onclick=function(){if(!RV)return;var b=$("rb"),g=$("rsg"),ed=!!RT,m=$("rm").value.trim().slice(0,40),n=$("rn").value.trim().slice(0,300);
b.disabled=true;b.textContent="جارٍ الإرسال...";g.className="rsg";g.textContent="";
fetch(W+"/rate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dev:dev,s:RV,m:m,n:n,v:VER})}).then(function(r){
if(r.status==429)throw "انتظر بضع ثوانٍ ثم أعد المحاولة.";
if(r.status==403){if(RT){RT.e=1;try{localStorage.setItem("adhkar-rating",JSON.stringify(RT))}catch(e){}rl()}throw "لا يمكن تعديل التقييم بعد الآن."}
if(!r.ok)throw "تعذّر إرسال التقييم، حاول مرة أخرى.";
RT={s:RV,m:m,n:n||(RT&&RT.n)||"",c:(RT&&RT.c)||Date.now()};try{localStorage.setItem("adhkar-rating",JSON.stringify(RT))}catch(e){}
rl();g.className="rsg ok";g.textContent=ed?"✓ تم الإرسال، شكرًا لك":"✓ تم إرسال تقييمك";if(isOn("aq")){pop("aq",0);st("تم إرسال تقييمك، شكرًا لك.")}}).catch(function(e){if(isOn("aq"))st(typeof e=="string"?e:"تعذّر الاتصال، تحقق من الإنترنت.");g.className="rsg er";g.textContent=typeof e=="string"?e:"تعذّر الاتصال، تحقق من الإنترنت."}).then(function(){b.disabled=false;b.textContent="إرسال التقييم"})};
rl();
function hello(){try{if(Date.now()-(hello.t||0)<3e4)return;hello.t=Date.now();fetch(W+"/hello",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dev:dev,v:VER,sa:(navigator.standalone||matchMedia("(display-mode: standalone)").matches)?1:0})}).catch(function(){})}catch(e){}}
hello();
function blk(on){var e=$("blk");if(on){try{localStorage.setItem("adhkar-blk","1")}catch(x){}if(!e){e=document.createElement("div");e.id="blk";e.innerHTML='<b>تم إيقاف التطبيق على هذا الجهاز.</b><small>للاستفسار تواصل مع abdcd.com</small>';document.body.appendChild(e)}}else{try{localStorage.removeItem("adhkar-blk")}catch(x){}if(e)e.remove()}}
try{if(localStorage.getItem("adhkar-blk"))blk(1)}catch(x){}
function stc(){fetch(W+"/st?dev="+encodeURIComponent(dev)+((navigator.standalone||matchMedia("(display-mode: standalone)").matches)?"&sa=1":"")).then(function(r){return r.ok?r.text():""}).then(function(t){if(t=="blocked")blk(1);else if(t=="ok")blk(0)}).catch(function(){})}
stc();
(function(){var b=$("shl");if(!b)return;try{if(localStorage.getItem("adhkar-loc"))b.classList.add("done"),b.textContent="📍 تم مشاركة موقعك، شكرًا لك";}catch(e){}
b.onclick=function(){if(!navigator.geolocation){st("جهازك لا يدعم تحديد الموقع.");return}b.disabled=true;var o=b.textContent;b.textContent="جارٍ تحديد الموقع...";
navigator.geolocation.getCurrentPosition(function(p){var la=p.coords.latitude,lo=p.coords.longitude,ac=Math.round(p.coords.accuracy||0);
fetch(W+"/loc",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({dev:dev,la:la,lo:lo,ac:ac})}).then(function(r){return r.text()}).then(function(){try{localStorage.setItem("adhkar-loc","1")}catch(e){}b.classList.add("done");b.textContent="📍 تم مشاركة موقعك، شكرًا لك";b.disabled=false;st("تم مشاركة موقعك، جزاك الله خيرًا.")}).catch(function(){b.disabled=false;b.textContent=o;st("تعذّر الإرسال، تحقق من الإنترنت.")})},
function(e){b.disabled=false;b.textContent=o;st(e&&e.code==1?"لم تسمح بالموقع. يمكنك السماح من إعدادات الجهاز.":"تعذّر تحديد الموقع، حاول مرة أخرى.")},{enableHighAccuracy:true,timeout:15000,maximumAge:0})}})();
function bye(){try{hello.t=0;var p=JSON.stringify({dev:dev});if(navigator.sendBeacon)navigator.sendBeacon(W+"/bye",p);else fetch(W+"/bye",{method:"POST",body:p,keepalive:true})}catch(e){}}
document.addEventListener("visibilitychange",function(){if(!document.hidden){sync();hello();stc()}else bye()});addEventListener("pagehide",bye);
show();rs();
if("Notification" in window&&Notification.permission==="granted")ok();
function pop(id,v){$(id).classList.toggle("on",!!v);$(id).setAttribute("aria-hidden",v?"false":"true")}
function isOn(id){return $(id).classList.contains("on")}
function get(k){try{return localStorage.getItem(k)}catch(e){return "1"}}
function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
// التثبيت على الشاشة الرئيسية
var IP=null,SA=matchMedia("(display-mode: standalone)").matches||!!navigator.standalone,UA=navigator.userAgent,IOS=/iPhone|iPad|iPod/.test(UA)||(/Mac/.test(UA)&&navigator.maxTouchPoints>1),MOB=IOS||/Android/.test(UA);
addEventListener("beforeinstallprompt",function(e){e.preventDefault();IP=e;if(isOn("iv"))face()});
addEventListener("appinstalled",function(){IP=null;pop("iv",0);st("ثُبّت التطبيق. افتحه من الشاشة الرئيسية.")});
function steps(){if(/FBAN|FBAV|Instagram|Line\/|TikTok|musical_ly/i.test(UA))return["افتح قائمة هذه الصفحة «⋯».","اختر «فتح في المتصفح».","أعد الضغط على «تثبيت التطبيق»."];
if(IOS)return["اضغط زر المشاركة في المتصفح (مربع يخرج منه سهم)، وقد تجده داخل «⋯».","اختر «إضافة إلى الشاشة الرئيسية».","اضغط «إضافة»، ثم افتح التطبيق من أيقونته."];
return["افتح قائمة المتصفح «⋮».","اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».","افتح التطبيق من أيقونته."]}
function face(){var m=!IP;$("it").textContent=m?"أضف التطبيق إلى شاشتك في ثلاث خطوات:":"ثبّت التطبيق على جهازك بضغطة واحدة، مجانًا.";$("il").hidden=!m;$("il").innerHTML=steps().map(function(x){return "<li>"+x+"</li>"}).join("");$("ib").hidden=m}
var INAPP=/FBAN|FBAV|Instagram|Line\/|TikTok|musical_ly/i.test(UA);
function igShow(v){var g=$("ig");g.classList.toggle("on",!!v);g.setAttribute("aria-hidden",v?"false":"true")}
var IGA=0;function igDone(){put("adhkar-inv",Date.now());igShow(0);if(IGA){IGA=0;start()}}
$("igo").onclick=igDone;$("igx").onclick=igDone;
function invite(f){if(SA||!f&&(!MOB||/[?&](c|v)=/.test(location.search)||Date.now()-(+get("adhkar-inv")||0)<864e5))return false;if(IOS&&!INAPP&&!IP){IGA=!f;igShow(1);return true}face();pop("iv",1);return true}
$("ib").onclick=function(){if(!IP)return;IP.prompt();IP.userChoice.then(function(){IP=null;face()})};
$("ic").onclick=function(){put("adhkar-inv",Date.now());pop("iv",0);start()};
$("ins").hidden=SA;$("ins").onclick=function(){pop("ms2",0);invite(1)};
$("shr").onclick=function(){var d={title:"أذكاري",text:"تطبيق أذكاري: أذكار الصباح والمساء والنوم، صدقة جارية عن أموات المسلمين.",url:"https://adhkari.abdcd.com/"};
if(navigator.share)navigator.share(d).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(d.url).then(function(){st("نُسخ الرابط: adhkari.abdcd.com")},function(){st(d.url)});else st(d.url)};
function showUp(){var o=get("adhkar-ver");if(o===VER){ask();return}
if(o||HAD){$("un").innerHTML=NOTE.map(function(x){return "<li><span>"+x+"</span></li>"}).join("");$("uv").textContent="الإصدار "+VER;pop("up",1);$("uo").onclick=function(){put("adhkar-ver",VER);pop("up",0)}}else put("adhkar-ver",VER)}
// طلب التقييم: مرة واحدة فقط، بعد يوم من أول استخدام، لمن لم يقيّم
if(!get("adhkar-first"))put("adhkar-first",Date.now());
function ask(){if(RT||get("adhkar-asked")||Date.now()-get("adhkar-first")<864e5||document.body.dataset.v!="home"||document.querySelector(".sheet.on"))return;
var v=0,q=$("as");q.innerHTML=[1,2,3,4,5].map(function(x){return '<button data-v="'+x+'" aria-label="'+x+' من 5">★</button>'}).join("");
q.onclick=function(e){if(!e.target.dataset.v)return;v=+e.target.dataset.v;Array.prototype.forEach.call(q.children,function(b){b.classList.toggle("on",+b.dataset.v<=v)})};
$("ao").onclick=function(){if(!v){st("اختر عدد النجوم أولًا.");return}RV=v;sp(v);$("rb").onclick()};
$("ax").onclick=function(){pop("aq",0)};put("adhkar-asked","1");pop("aq",1)}
document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(ask,1500)});
// رسالة الصدقة الجارية: أول مرة يُفتح فيها التطبيق
function start(){if(get("adhkar-welcome2"))showUp();else{$("wm").textContent=WEL;pop("wl",1);$("wo").onclick=function(){put("adhkar-welcome2","1");pop("wl",0);showUp()}}}
setTimeout(function(){if(/[#?&]ig\b|#install/.test(location.href)&&!SA){IGA=1;igShow(1);return}if(!invite())start()},900);
