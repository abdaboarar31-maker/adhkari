/* المشهد: شمس وقمر وسماء حسب الوقت، والشاشة الرئيسية، وأذكار بعد الصلاة، والمسبحة */
(function(){
var $=function(x){return document.getElementById(x)},PI=Math.PI;
var TH="لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ";
// لا تُضاف إلى adhkar.js حتى لا تدخل في الإشعارات
D.prayer={n:"أذكار بعد الصلاة",l:[
I("أَسْتَغْفِرُ اللَّهَ",3),
I("اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",1),
I(TH+"، اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",1),
I("سُبْحَانَ اللَّهِ",33),I("الْحَمْدُ لِلَّهِ",33),I("اللَّهُ أَكْبَرُ",33),I(TH,1),
I(AK,1),I(IK,1),I(FL,1),I(NS,1),
I("اللَّهُمَّ أَعِنِّي عَلَىٰ ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",1)]};
var VS={rise:["فَاذْكُرُونِي أَذْكُرْكُمْ","سورة البقرة، 152"],day:["أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ","سورة الرعد، 28"],
set:["وَسَبِّحْ بِحَمْدِ رَبِّكَ قَبْلَ طُلُوعِ الشَّمْسِ وَقَبْلَ الْغُرُوبِ","سورة ق، 39"],night:["وَبِالْأَسْحَارِ هُمْ يَسْتَغْفِرُونَ","سورة الذاريات، 18"]};
function cl(v){return Math.max(0,Math.min(1,v))}
function mix(a,b,k){return a.map(function(v,q){return Math.round(v+(b[q]-v)*k)})}
function at(id,f,op){var e=$(id);e.style.transform="translate("+(50+290*f).toFixed(1)+"px,"+(400-110*Math.sin(PI*f)).toFixed(1)+"px)";e.style.opacity=op}
function mins(d){return d.getHours()*60+d.getMinutes()}
var last="";
window.paint=function(now){
now=now||new Date();var t=sunTimes(now),up=mins(t[1]),dn=mins(t[4]),m=mins(now);
var am=m<(up+dn)/2,gold=am?cl(1-(m-up-15)/75):cl(1-(dn-15-m)/75),dark=am?cl((up-20-m)/50):cl((m-dn-20)/50);
var f=(m-up)/(dn-up),hi=cl((Math.sin(PI*f)-.12)/.4),on=f>-.16&&f<1.16?1:0,nt=1440-dn+up,fm=(m>up+60?m-dn:m+1440-dn)/nt;
$("s-rise").style.opacity=am?gold:0;$("s-set").style.opacity=am?0:gold;$("s-night").style.opacity=dark;
$("l-gold").style.opacity=gold;$("l-night").style.opacity=dark;
at("sun-h",f,on*hi);at("sun-l",f,on*(1-hi));at("sun-d",f,on*(1-hi));at("sun-s",f,on*(1-hi)*.4);
at("m-g",fm,dark);at("m-o",fm,dark);
var hd=14;try{hd=parseInt(new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{day:"numeric"}).format(now),10)||14}catch(e){}
var ag=(hd-.5)/29.53,hf=ag>.5?1-ag:ag,cs=Math.cos(2*PI*hf),s1=cl(Math.sin(PI*fm));
$("lit").setAttribute("d","M150 0A150 150 0 0 1 150 300A"+(150*Math.abs(cs)).toFixed(1)+" 150 0 0 "+(cs>0?0:1)+" 150 0Z");
$("lit").setAttribute("transform",ag>.5?"translate(300 0) scale(-1 1)":"translate(0 0)");
$("m-o").style.filter="sepia("+(.75*(1-cl(s1/.7))).toFixed(2)+") brightness("+(1.02+.06*s1).toFixed(2)+")";
var dp=mix(mix([24,62,70],[52,38,48],gold),[9,22,32],dark).join(",");
$("veil").style.background="linear-gradient(rgba(6,20,34,.46),rgba(6,20,34,.24) 25%,rgba(6,20,34,0) 39%)";
$("fade").style.background="linear-gradient(rgba("+dp+",0) 440px,rgba("+dp+",.8) 530px,rgb("+dp+") 605px)";
$("scene").style.backgroundColor="rgb("+dp+")";DP=dp;tint();
var ph=m<up-75||m>dn+50?"night":m<up+100?"rise":m<dn-75?"day":"set",as=mins(t[3]),fj=mins(t[0]);
var k=m<fj||m>dn+150?"sleep":m<up+240?"morning":m<as?"prayer":"evening";
$("vt").textContent=VS[ph][0];$("vr2").textContent=VS[ph][1];$("nw").dataset.k=k;$("nn").textContent=D[k].n;
$("ck").textContent=((now.getHours()%12)||12)+":"+(m%60<10?"0":"")+m%60;
try{$("dt").textContent=new Intl.DateTimeFormat("ar-u-nu-latn",{weekday:"long"}).format(now)+"، "+new Intl.DateTimeFormat("ar-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"long"}).format(now)}catch(e){$("dt").textContent=""}
if(last!==ph){last=ph;fit()}};
// يبقى الجبل فوق البطاقة على كل مقاسات الشاشات
// لون ما تحت الصفحة: يطابق أسفل كل صفحة حتى يمتد إلى آخر الشاشة على الآيفون
var DP="24,48,63";function tint(){var v=document.body.dataset.v,c=String(DP).split(",").map(Number);
if(v=="beads")c=[171,167,158];else if(v!="home")c=c.map(function(x,i){return Math.round(x*.33+[7,20,30][i]*.67)});
document.body.style.backgroundColor=document.documentElement.style.backgroundColor="rgb("+c.join(",")+")"}
window.tint=tint;
window.fit=function(){tint();var w=$("scene").clientWidth||innerWidth,h=$("scene").clientHeight||innerHeight,c=$("nw").getBoundingClientRect().top;
if(document.body.dataset.v=="home"&&c>0)fit.c=c;c=fit.c||h*.59;var s=Math.max(w/390,c/495);$("stage").style.transform="translateY("+Math.min(0,c-495*s).toFixed(1)+"px) scale("+s.toFixed(4)+")";
var b=$("bw");if(b.clientHeight){var z=Math.min(b.clientWidth/390,b.clientHeight/590);$("bs").style.transform="scale("+z.toFixed(4)+")"}};
window.openSet=function(k){c=k;i=0;n=0;show();go("adhkar")};
$("v-home").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.dataset.k)openSet(b.dataset.k);else if(b.dataset.v)go(b.dataset.v)});
function sheet(id,v){$(id).classList.toggle("on",v);$(id).setAttribute("aria-hidden",v?"false":"true")}
$("mr").onclick=function(){sheet("ms2",true)};$("mx").onclick=function(){sheet("ms2",false)};
$("ms2").onclick=function(e){var b=e.target.closest("[data-v]");if(b){sheet("ms2",false);go(b.dataset.v)}else if(e.target===this)sheet("ms2",false)};
$("bk").onclick=function(){if(document.body.dataset.v=="card")cardBack();else go("home")};$("enh").onclick=function(){sheet("bl",true)};$("bx").onclick=function(){sheet("bl",false)};$("bl").onclick=function(e){if(e.target===this)sheet("bl",false)};

// المسبحة
var TX=["سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ"],TS={n:0,g:33,p:0},SL=[],BE=[];
try{var o=JSON.parse(localStorage.getItem("tsb")||"{}");TS.n=o.n|0;TS.g=o.g==null?33:o.g;TS.p=o.p|0}catch(e){}
(function(){var P=[[195,377,0]],L=0,j=0,q,a,x,y,s;for(q=1;q<=2000;q++){a=PI/2+q*PI/1000;x=195+148*Math.cos(a);y=199+178*Math.sin(a);L+=Math.hypot(x-P[q-1][0],y-P[q-1][1]);P.push([x,y,L])}
for(s=0;s<38;s++){while(P[j][2]<L*s/38)j++;SL.push(P[j])}
for(q=0;q<33;q++){var e=new Image();e.className="b";e.alt="";e.src="bead"+(q*7%4)+".webp";$("bs").insertBefore(e,$("bt"));BE.push(e)}})();
window.beads=function(){var b=TS.n?(TS.n-1)%33+1:0;BE.forEach(function(e,q){var p=SL[q<b?q+1:q+5];e.style.transform="translate("+p[0].toFixed(1)+"px,"+p[1].toFixed(1)+"px)"});
$("bp").textContent=TX[TS.p];$("bn2").textContent=TS.n;$("bg2").textContent=TS.g?"من "+TS.g:"عدّ مفتوح";
$("ph").innerHTML=TX.map(function(t,q){return'<button data-p="'+q+'"'+(q==TS.p?' class="on" aria-pressed="true"':'')+'>'+t+'</button>'}).join("");
$("gl").innerHTML=[33,100,0].map(function(g){return'<button data-g="'+g+'"'+(g==TS.g?' class="on" aria-pressed="true"':'')+'>'+(g||"مفتوح")+'</button>'}).join("");fit()};
function sv(){try{localStorage.setItem("tsb",JSON.stringify(TS))}catch(e){}beads()}
$("bt").onclick=function(){if(TS.g&&TS.n>=TS.g){TS.n=0;TS.p=(TS.p+1)%3}else TS.n++;var d=TS.g&&TS.n==TS.g;hap(d);if(d)st("اكتمل العدد، المس المسبحة للذكر التالي.");sv()};
$("ph").onclick=function(e){if(e.target.dataset.p!=null){TS.p=+e.target.dataset.p;TS.n=0;sv()}};
$("gl").onclick=function(e){if(e.target.dataset.g!=null){TS.g=+e.target.dataset.g;TS.n=0;sv()}};
$("rz").onclick=function(){TS.n=0;sv()};
window.bKey=function(){return TX[TS.g&&TS.n>=TS.g?(TS.p+1)%3:TS.p]};
window.bHit=function(){if(TS.g&&TS.n>=TS.g){TS.n=0;TS.p=(TS.p+1)%3}TS.n++;var d=TS.g&&TS.n==TS.g;hap(d);if(d)st("اكتمل العدد، انتقل إلى الذكر التالي بصوتك.");sv()};
window.bUndo=function(){if(TS.n>0){TS.n--;sv()}};
addEventListener("resize",fit);document.addEventListener("visibilitychange",function(){if(!document.hidden)paint()});
setInterval(paint.bind(null,null),15000);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();
