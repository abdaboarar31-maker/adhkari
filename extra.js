(function(){
var R=Math.PI/180,sn=function(a){return Math.sin(a*R)},cs=function(a){return Math.cos(a*R)};
function fx(a,b){return a-b*Math.floor(a/b)}
function calc(dt,la,ln){
var tz=-dt.getTimezoneOffset()/60,jd=Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate(),12)/864e5+2440587.5,D=jd-2451545,
g=fx(357.529+.98560028*D,360),q=fx(280.459+.98564736*D,360),Lm=fx(q+1.915*sn(g)+.02*sn(2*g),360),e=23.439-4e-7*D,
d=Math.asin(sn(e)*sn(Lm))/R,ra=fx(Math.atan2(cs(e)*sn(Lm),cs(Lm))/R/15,24),eq=q/15-ra;eq-=24*Math.round(eq/24);
var dh=12+tz-ln/15-eq;
function T(a){var x=(-sn(a)-sn(d)*sn(la))/(cs(d)*cs(la));return Math.acos(Math.max(-1,Math.min(1,x)))/R/15}
var as=T(-Math.atan(1/(1+Math.tan(Math.abs(la-d)*R)))/R),h=[dh-T(18),dh-T(.833),dh+.017,dh+as,dh+T(.833),dh+T(17)],b=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()).getTime();
return h.map(function(x){return new Date(b+Math.round(x*60)*6e4)})}
if(typeof document=="undefined"){module.exports=calc;return}
var $=function(x){return document.getElementById(x)},L=localStorage,N=["الفجر","الشروق","الظهر","العصر","المغرب","العشاء"],cur=null;
function ld(k,d){try{return JSON.parse(L.getItem(k))||d}catch(e){return d}}
function sv(k,v){try{L.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function p2(n){return(n<10?"0":"")+n}
function tf(d){var h=d.getHours();return((h%12)||12)+":"+p2(d.getMinutes())+" "+(h<12?"ص":"م")}
var P=ld("pos",{la:21.4225,ln:39.8262,s:0});
function nx(){var n=new Date(),a=calc(n,P.la,P.ln),i;for(i=0;i<6;i++)if(i!=1&&a[i]>n)return{i:i,t:a[i]};
return{i:0,t:calc(new Date(n.getTime()+864e5),P.la,P.ln)[0]}}
function cd(t){var s=Math.max(0,Math.floor((t-new Date())/1e3));return p2(Math.floor(s/3600))+":"+p2(Math.floor(s%3600/60))+":"+p2(s%60)}
var TI=["صلاة الفجر","صلاة الظهر","صلاة العصر","صلاة المغرب","صلاة العشاء","أذكار الصباح","أذكار المساء","أذكار النوم","صلاة الضحى","صلاة الوتر","ورد من القرآن الكريم"];
function dk(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function tsv(){return ld("trk",{})[dk()]||[]}
function ts(){return Math.round(tsv().length/TI.length*100)}
function home(){var x=cur=nx(),h=new Date().getHours(),k=h>=4&&h<12?"morning":h<21&&h>=12?"evening":"sleep",hj="";
try{hj=new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura",{dateStyle:"full"}).format(new Date())}catch(e){}
$("v-home").innerHTML='<div class="cd hero"><small>'+hj+'</small><small>الصلاة القادمة</small><h2>'+N[x.i]+'</h2><b id="hc">'+cd(x.t)+'</b><small>'+tf(x.t)+(P.s?'':' — الموقع تقريبي، حدّده من صفحة الصلاة')+'</small></div><button class="cd go" data-k="'+k+'"><span>'+D[k].n+'</span><small>الذكر المناسب لوقتك الآن، اضغط للقراءة</small></button><div class="cd"><span>متابعة عبادات اليوم</span><div class="bar"><i style="width:'+ts()+'%"></i></div><small>'+ts()+'%</small></div>'}
function pr(){var n=new Date(),a=calc(n,P.la,P.ln),x=nx(),same=x.t.getDate()==n.getDate();
$("v-prayer").innerHTML='<div class="cd"><button class="test" id="loc">تحديد موقعي</button><small>'+(P.s?'تم تحديد موقعك':'الموقع غير محدّد، والأوقات تقريبية')+'</small></div>'+a.map(function(t,i){return'<div class="cd pr'+(same&&i==x.i?' nxt':'')+'"><span>'+N[i]+'</span><b>'+tf(t)+'</b></div>'}).join("")+'<div class="cd"><span>اتجاه القبلة</span><div class="qb"><div id="qa">↑</div></div><small id="qt"></small><button class="test" id="cmp">تفعيل البوصلة</button></div><p class="note">الحساب بطريقة رابطة العالم الإسلامي، وقد يختلف عن التقويم المعتمد في بلدك بدقيقة أو دقيقتين.</p>';
qa(null)}
function qb(){var dl=39.8262-P.ln,y=sn(dl)*cs(21.4225),x=cs(P.la)*sn(21.4225)-sn(P.la)*cs(21.4225)*cs(dl);return fx(Math.atan2(y,x)/R,360)}
function qa(h){var b=qb();$("qa").style.transform="rotate("+(h==null?b:b-h)+"deg)";$("qt").textContent="زاوية القبلة: "+Math.round(b)+"° من الشمال"+(h==null?"":" (البوصلة تعمل)")}
function cmp(){var go=function(){var f=function(e){var h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.alpha!=null?360-e.alpha:null);if(h!=null&&$("qa"))qa(h)};addEventListener("deviceorientationabsolute",f);addEventListener("deviceorientation",f)};
if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().then(function(r){if(r=="granted")go();else st("لم يُسمح باستخدام البوصلة.")}).catch(function(){st("تعذّر تفعيل البوصلة.")});else go()}
$("v-prayer").onclick=function(e){var i=e.target.id;if(i=="cmp")cmp();if(i=="loc"){if(!navigator.geolocation){st("الموقع غير مدعوم في هذا الجهاز.");return}navigator.geolocation.getCurrentPosition(function(p){P={la:p.coords.latitude,ln:p.coords.longitude,s:1};sv("pos",P);pr();st("تم تحديد موقعك.")},function(){st("لم يُسمح بتحديد الموقع.")},{timeout:12000})}};
function tk(){var s=tsv();$("v-track").innerHTML='<div class="cd"><span>عبادات اليوم</span><div class="bar"><i style="width:'+ts()+'%"></i></div><small>'+ts()+'%</small></div>'+TI.map(function(t,i){return'<label class="cd ck"><span>'+t+'</span><input type="checkbox" data-i="'+i+'"'+(s.indexOf(i)>=0?" checked":"")+'></label>'}).join("")}
$("v-track").onchange=function(e){var i=+e.target.dataset.i,o=ld("trk",{}),s=o[dk()]||[],j=s.indexOf(i);if(j<0)s.push(i);else s.splice(j,1);o[dk()]=s;var ks=Object.keys(o);if(ks.length>60)delete o[ks[0]];sv("trk",o);tk()};
var TS=ld("tsb",{n:0,g:33});
function mn(){var M=ld("mine",[]);$("v-mine").innerHTML='<div class="cd"><span>السبحة</span><button id="tb" class="tbtn"><b>'+TS.n+'</b></button><div class="tg">'+[33,100,0].map(function(g){return'<button data-g="'+g+'"'+(TS.g==g?' class="on"':'')+'>'+(g?g:"مفتوح")+'</button>'}).join("")+'<button id="tr">تصفير</button></div></div><div class="cd"><span>أضف ذكرًا أو دعاءً خاصًا بك</span><textarea id="mt" rows="2" maxlength="400" placeholder="نص الذكر أو الدعاء"></textarea><input id="mc" type="number" min="1" max="1000" value="1" aria-label="عدد مرات التكرار"><button class="test" id="ma">إضافة</button></div>'+M.map(function(m,i){return'<div class="cd it"><p>'+esc(m.t)+'</p><div class="ir"><button class="ic2" data-i="'+i+'">'+m.n+' / '+m.c+'</button><button class="dl" data-d="'+i+'">حذف</button></div></div>'}).join("")}
$("v-mine").onclick=function(e){var t=e.target,b=t.closest("button"),M;if(!b)return;
if(b.id=="tb"||b.parentNode.id=="tb"){TS.n=(TS.g&&TS.n>=TS.g)?1:TS.n+1;b.firstChild.textContent=TS.n;if(navigator.vibrate)navigator.vibrate(TS.g&&TS.n==TS.g?[60,40,60]:12);if(TS.g&&TS.n==TS.g)st("اكتمل العدد المطلوب.");sv("tsb",TS)}
else if(b.id=="tr"){TS.n=0;sv("tsb",TS);mn()}
else if(b.dataset.g!=null){TS.g=+b.dataset.g;TS.n=0;sv("tsb",TS);mn()}
else if(b.id=="ma"){var x=$("mt").value.trim();if(!x){st("اكتب نص الذكر أولًا.");return}M=ld("mine",[]);M.push({t:x,c:Math.max(1,Math.min(1000,+$("mc").value||1)),n:0});sv("mine",M);mn()}
else if(b.dataset.d!=null){M=ld("mine",[]);M.splice(+b.dataset.d,1);sv("mine",M);mn()}
else if(b.dataset.i!=null){M=ld("mine",[]);var m=M[+b.dataset.i];m.n=m.n<m.c?m.n+1:0;sv("mine",M);b.textContent=m.n+" / "+m.c;if(navigator.vibrate)navigator.vibrate(12)}};
var V=["home","adhkar","prayer","mine","track"],F={home:home,prayer:pr,mine:mn,track:tk};
function go(v){V.forEach(function(x){$("v-"+x).classList.toggle("on",x==v)});Array.prototype.forEach.call(document.querySelectorAll("#bn button"),function(b){b.classList.toggle("on",b.dataset.v==v)});if(F[v])F[v]()}
$("bn").onclick=function(e){var b=e.target.closest("button");if(b)go(b.dataset.v)};
$("v-home").onclick=function(e){var b=e.target.closest(".go");if(!b)return;var t=document.querySelector('.tab[data-k="'+b.dataset.k+'"]');if(t)t.click();go("adhkar")};
setInterval(function(){if(cur&&$("hc")){if(cur.t<=new Date())home();else $("hc").textContent=cd(cur.t)}},1000);
go(/[?&]c=/.test(location.search)?"adhkar":"home");
})();
