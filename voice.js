/* وضع الصوت: يستمع للذكر ويعدّه وينتقل للذكر التالي تلقائيًا */
(function(){
var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
try{if(/[#?&]voice\b/.test(location.href))localStorage.setItem("adhkar-voice","1");if(/[#?&]novoice\b/.test(location.href))localStorage.removeItem("adhkar-voice")}catch(e){}
var ON=false;try{ON=localStorage.getItem("adhkar-voice")=="1"}catch(e){}
if(!ON)return;
function N(t){return String(t).replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"").replace(/\u0671/g,"ا").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[^\u0621-\u063A\u0641-\u064A ]+/g," ").replace(/\s+/g," ").trim()}
function key(t){var w=N(t).split(" ").filter(Boolean);if(w.length>4){var k=w.slice(-3);if(k.join("").length<10)k=w.slice(-4);w=k}return w.join("")}
function find(txt,p){var m=p.length,tol=Math.max(1,Math.floor(m*.25)),C=[],j,i;for(i=0;i<=m;i++)C[i]=i;
for(j=0;j<txt.length;j++){var pr=C[0],cu;C[0]=0;for(i=1;i<=m;i++){cu=C[i];C[i]=Math.min(pr+(p[i-1]==txt[j]?0:1),C[i]+1,C[i-1]+1);pr=cu}
if(C[m]<=tol){var e=j+1;while(e<txt.length){var pr2=C[0],cu2,ch=txt[e],D2=[0];for(i=1;i<=m;i++){D2[i]=Math.min(C[i-1]+(p[i-1]==ch?0:1),C[i]+1,D2[i-1]+1)}if(D2[m]<C[m]){C=D2;e++}else break}return e}}
return -1}
var mic=document.createElement("button");mic.className="ic";mic.id="mic";mic.setAttribute("aria-label","وضع الصوت");
mic.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
var hd=document.querySelector("header.top");hd.insertBefore(mic,$("sb"));
var bar=document.createElement("div");bar.id="vbar";bar.hidden=true;
bar.innerHTML='<i class="vdot"></i><span id="vhe">اقرأ الذكر بصوتك...</span><button id="vun" aria-label="تراجع عن آخر عدّة">↩</button><button id="vst">إيقاف</button>';
document.body.appendChild(bar);
var R=null,act=false,full="",used=0,wl=null,last=0;
function view(){return document.body.dataset.v}
function wake(){try{if(navigator.wakeLock&&act&&!wl)navigator.wakeLock.request("screen").then(function(x){wl=x;x.addEventListener("release",function(){wl=null})}).catch(function(){})}catch(e){}}
function target(){if(view()=="beads")return window.bKey?key(bKey()):"";if(view()=="adhkar"){var d=D[c].l[i];return key(d[0])}return ""}
function hit(){if(view()=="beads"){bHit();return}
var d=D[c].l[i],L=D[c].l.length;if(n<d[1])n++;hap(n>=d[1]);show();
if(n>=d[1]){if(i<L-1)setTimeout(function(){i++;n=0;show()},450);else{st("أتممت "+D[c].n+"، تقبّل الله منك.");stop()}}}
function chk(){var p=target();if(!p)return;var t=full.slice(used),e=find(t,p);if(e>=0){used+=e;last=Date.now();hit();setTimeout(chk,0)}}
function begin(){try{R=new SR()}catch(e){R=null}
if(!R){st("خاصية التعرّف على الصوت غير متاحة في هذا المتصفح.");return}
R.lang="ar-SA";R.continuous=true;R.interimResults=true;R.maxAlternatives=1;full="";used=0;
R.onresult=function(ev){var a=[],k;for(k=0;k<ev.results.length;k++)a.push(ev.results[k][0].transcript);
if(a.length>1&&a[a.length-1].indexOf(a[a.length-2])==0)a=[a[a.length-1]];
var f=N(a.join(" ")).replace(/ /g,"");if(f.length<used)used=used-f.length>6||f.slice(0,8)!=full.slice(0,8)?0:f.length;full=f;
var w=N(a[a.length-1]||"").split(" ");$("vhe").textContent=w.slice(-5).join(" ")||"اقرأ الذكر بصوتك...";chk()};
R.onerror=function(ev){if(ev.error=="not-allowed"||ev.error=="service-not-allowed"){st("اسمح للتطبيق باستخدام الميكروفون والتعرّف على الكلام من إعدادات الجهاز.");stop()}};
R.onend=function(){if(act)setTimeout(function(){if(act)begin()},250)};
try{R.start()}catch(e){}}
function start(){if(!SR){st("خاصية التعرّف على الصوت غير متاحة في هذا المتصفح. حدّث نظام الجهاز ثم أعد المحاولة.");return}
act=true;mic.classList.add("on");bar.hidden=false;$("vhe").textContent="اقرأ الذكر بصوتك...";wake();begin()}
function stop(){act=false;mic.classList.remove("on");bar.hidden=true;try{R&&R.abort()}catch(e){}R=null;try{wl&&wl.release()}catch(e){}wl=null}
mic.onclick=function(){act?stop():start()};
$("vst").onclick=stop;
$("vun").onclick=function(){if(view()=="beads"){bUndo();return}if(n>0){n--;show()}else if(i>0){i--;n=Math.max(0,D[c].l[i][1]-1);show()}};
new MutationObserver(function(){if(act&&view()!="adhkar"&&view()!="beads")stop()}).observe(document.body,{attributes:true,attributeFilter:["data-v"]});
document.addEventListener("visibilitychange",function(){if(document.hidden){if(act)stop()}else wake()});
window.__vtest={N:N,key:key,find:find};
})();
