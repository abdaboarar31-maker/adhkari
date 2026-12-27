/* وضع الصوت، عدّ بالكلمات من النص المسموع كله، مع تدريب على نطق المستخدم */
(function(){
var SR=typeof window=="undefined"?null:window.SpeechRecognition||window.webkitSpeechRecognition;
function N(t){return String(t).replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"").replace(/\u0671/g,"ا").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[^\u0621-\u063A\u0641-\u064A ]+/g," ").replace(/\s+/g," ").trim()}
function W(t){return N(t).split(" ").filter(Boolean)}
function lev(a,b){var r=[],x,y,p,t;for(y=0;y<=b.length;y++)r[y]=y;for(x=1;x<=a.length;x++){p=r[0];r[0]=x;for(y=1;y<=b.length;y++){t=r[y];r[y]=Math.min(r[y]+1,r[y-1]+1,p+(a[x-1]==b[y-1]?0:1));p=t}}return r[b.length]}
// كلمات العدّ: النص القصير كاملًا، ومن الطويل آخر ثلاث كلمات
function keyW(t){var w=W(t);if(w.length>4){var k=w.slice(-3);if(k.join("").length<10)k=w.slice(-4);w=k}return w}
function pats(kw,al){return [{s:kw.join(""),n:kw.length,t:Math.floor(kw.join("").length*.25)}].concat((al||[]).map(function(a){var w=W(a);return{s:w.join(""),n:w.length,t:Math.floor(w.join("").length*.12)}}))}
// مواضع الذكر في الكلمات من b: كل موضع [بداية، نهاية]
function scan(ws,P,b){var out=[],q=b||0;while(q<ws.length){var best=null;P.forEach(function(p){for(var k=Math.max(1,p.n-1);k<=p.n+1&&q+k<=ws.length;k++){var s=ws.slice(q,q+k).join("");if(Math.abs(s.length-p.s.length)>p.t)continue;var d=lev(s,p.s);if(d<=p.t){var z=d/p.s.length;if(!best||z<best.z||z==best.z&&k<best.k)best={z:z,k:k}}}});
if(best&&best.z>0&&q+1<ws.length){/* هل الكلمة الأولى زائدة؟ */var nb=null;P.forEach(function(p){for(var k=Math.max(1,p.n-1);k<=p.n&&q+1+k<=ws.length;k++)if(ws.slice(q+1,q+1+k).join("")==p.s)nb=1});if(nb){q++;continue}}
if(best){out.push([q,q+best.k]);q+=best.k}else q++}return out}
/* العدّاد: يحسب المرات من النص كله في كل تحديث، فلا يتأثر بتغيير المتصفح للنص.
   المرة لا تُعتمد إلا بعد ثباتها لحظة قصيرة، ولا تُحسب مرتين. */
function Counter(P,hold){this.P=P;this.b=0;this.h=0;this.seen=[];this.m=[];this.len=0;this.hold=hold}
Counter.prototype.feed=function(ws,now,fin){
if(this.len>=6&&ws.length<this.len*.4){this.b=0;this.h=0;this.seen=[]}// بدأ المتصفح نصًا جديدًا
this.len=ws.length;if(this.b>ws.length)this.b=ws.length;
this.m=scan(ws,this.P,this.b);var c=this.m.length,k;this.seen.length=Math.min(this.seen.length,Math.max(c,this.h));
for(k=this.h;k<c;k++)if(this.seen[k]==null)this.seen[k]=now;return this.take(now,fin)};
Counter.prototype.take=function(now,fin){var g=0;while(this.h<this.m.length&&(fin||now-this.seen[this.h]>=this.hold)){this.h++;g++}return g};
Counter.prototype.fresh=function(){this.b=0;this.h=0;this.seen=[];this.m=[];this.len=0};
function merge(R,android){var a=[],k,t;for(k=0;k<R.length;k++){t=N(R[k][0].transcript);if(!t)continue;
// أندرويد يعيد النص السابق كاملًا في كل نتيجة، أما الآيفون فيرسل كل مقطع وحده
if(android&&a.length&&t.indexOf(a[a.length-1])==0)a[a.length-1]=t;else a.push(t)}return a.join(" ").split(" ").filter(Boolean)}
// التعلّم: ما بقي من الكلام بعد حذف المرات المعروفة هو نطق لم يُعرف
function learn(ws,kw,al,total,others){var m=scan(ws,pats(kw,al)),need=total-m.length,runs=[],q=0;if(need<=0)return{got:m.length,add:[]};
m.concat([[ws.length,ws.length]]).forEach(function(x){if(x[0]>q)runs.push(ws.slice(q,x[0]));q=x[1]});
var add=[];if(runs.length==need)add=runs;else{var all=[].concat.apply([],runs);if(!all.length||all.length%need||runs.length>need)return{got:m.length,add:[],fail:1};var z=all.length/need;for(q=0;q<need;q++)add.push(all.slice(q*z,q*z+z))}
var L=kw.join("").length;add=add.map(function(x){return x.join(" ")}).filter(function(x,q,a){var s=x.replace(/ /g,"");return a.indexOf(x)==q&&s.length>=4&&s.length<=L*1.8&&s.length>=L*.45&&!others.some(function(o){return lev(s,o)<=Math.floor(o.length*.25)})});
return{got:m.length,add:add,fail:add.length?0:1}}
if(typeof document=="undefined"){module.exports={W:W,keyW:keyW,pats:pats,scan:scan,Counter:Counter,merge:merge,learn:learn};return}
if(!SR)return;
var $=function(x){return document.getElementById(x)},AND=/Android/.test(navigator.userAgent),HOLD=220;
["mic","vbar"].forEach(function(x){if($(x))$(x).remove()});
var mic=document.createElement("button");mic.className="ic";mic.id="mic";mic.setAttribute("aria-label","وضع الصوت");
mic.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
var hd=document.querySelector("header.top");hd.insertBefore(mic,$("sb"));
var bar=document.createElement("div");bar.id="vbar";bar.hidden=true;
bar.innerHTML='<i class="vdot"></i><span>أستمع</span><button id="vtr" style="width:auto;padding:0 10px;border-radius:12px;font:500 12px \'Readex Pro\',Tahoma,sans-serif">تدريب</button><button id="vun" aria-label="تراجع عن آخر عدّة">↩</button><button id="vst" aria-label="إيقاف وضع الصوت">✕</button>';
hd.appendChild(bar);
var AL={};try{AL=JSON.parse(localStorage.getItem("adhkar-voice")||"{}")}catch(e){}
var R=null,act=false,ws=[],wl=null,C=null,cur="",lock=false,PG=0,SP=[],tr=null,tk=0,gen=0;
function view(){return document.body.dataset.v}
function text(){return view()=="beads"?bKey():view()=="adhkar"?D[c].l[i][0]:""}
function shortT(){return W(text()).length<=4}
function aim(){var t=text();return view()+"|"+(view()=="adhkar"?c+i:"")+"|"+t}
// ذكر جديد: يبدأ العدّ من آخر مرة اعتُمدت
function retarget(){var t=text();cur=aim();lock=false;var e=C&&C.h&&C.m.length?C.m[Math.min(C.h,C.m.length)-1][1]:C?C.b:ws.length;var kw=keyW(t),n=new Counter(pats(kw,AL[kw.join(" ")]),HOLD);n.b=Math.min(e,ws.length);n.len=ws.length;C=n;PG=0;$("vtr").hidden=!shortT()}
function full(){return view()=="adhkar"&&n>=D[c].l[i][1]}
function hit(){if(view()=="beads"){bHit();if(aim()!=cur)retarget();return}
var d=D[c].l[i],L=D[c].l.length;if(n<d[1])n++;hap(n>=d[1]);show();
if(n>=d[1]){lock=true;if(i<L-1)setTimeout(function(){if(full()){i++;n=0;show()}},450);else{if(c=="prayer")st("أتممت "+D[c].n+"، تقبّل الله منك.");stop()}}}
function give(g){for(var a=cur;g>0&&act&&!lock&&aim()==a;g--)hit();PG=0;paint();
if(act&&!lock&&aim()==cur&&g<=0)return}
function step(fin){if(!act||!ws.length&&!C)return;if(tr){$("trn").textContent=scan(ws,pats(tr.kw,AL[tr.k])).length;return}
if(lock)return;if(aim()!=cur)retarget();
var g=C.feed(ws,Date.now(),fin);if(g)give(g);if(act&&!lock)prog()}
function tick(){if(act&&!tr&&!lock&&C){if(aim()!=cur){retarget();step();return}var g=C.take(Date.now());if(g)give(g)}}
// تلوين النص الطويل أثناء القراءة، وينتقل إن وصل إلى آخره ولم تُلتقط الخاتمة
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function wrap(){var tx=$("tx");SP=[];if(!act||view()!="adhkar")return;var k=-1,h=tx.textContent.split(/(\s+)/).map(function(t){if(!t.trim())return t;var w=N(t);if(w)k++;SP.push({k:k,w:w});return '<span class="vw">'+esc(t)+'</span>'}).join("");tx.innerHTML=h;var el=tx.querySelectorAll(".vw");SP.forEach(function(o,q){o.e=el[q]});paint()}
function paint(){SP.forEach(function(o){if(o.e)o.e.classList.toggle("vr",o.k<PG&&o.k>=0||(o.k<0&&PG>0))})}
function same(a,b){if(a==b)return true;var m=Math.min(a.length,b.length);return m>=4&&Math.abs(a.length-b.length)<=2&&lev(a,b)<=(m>=7?2:1)}
function prog(){if(view()!="adhkar"||!SP.length)return;var T=SP.filter(function(o){return o.w}).map(function(o){return o.w}),s=C.h&&C.m.length?C.m[Math.min(C.h,C.m.length)-1][1]:C.b,h=ws.slice(s),p=0;
h.forEach(function(w,q){for(var z=p;z<Math.min(T.length,p+8);z++)if(same(w,T[z])||(q==h.length-1&&w.length>=3&&T[z].indexOf(w)==0)){p=z+1;break}});
if(p>PG){PG=p;paint()}
if(T.length>4&&PG>=T.length&&C.m.length<=C.h){var at=gen;clearTimeout(tk);tk=setTimeout(function(){if(act&&!lock&&gen==at&&C.m.length<=C.h&&PG>=T.length){C.b=ws.length;C.h=0;C.m=[];C.seen=[];gen++;give(1)}},500)}}
function wake(){try{if(navigator.wakeLock&&act&&!wl)navigator.wakeLock.request("screen").then(function(x){wl=x;x.addEventListener("release",function(){wl=null})}).catch(function(){})}catch(e){}}
function begin(){var r;try{r=new SR()}catch(e){st("خاصية التعرّف على الصوت غير متاحة في هذا المتصفح.");stop();return}
R=r;r.lang="ar-SA";r.continuous=true;r.interimResults=true;r.maxAlternatives=1;ws=[];if(C)C.fresh();if(tr)tr.keep=tr.ws||[];
r.onresult=function(ev){if(R!==r)return;ws=merge(ev.results,AND);var l=ev.results[ev.results.length-1];if(tr){tr.ws=(tr.keep||[]).concat(ws);$("trn").textContent=scan(tr.ws,pats(tr.kw,AL[tr.k])).length;return}step(l&&l.isFinal)};
r.onerror=function(ev){if(ev.error=="not-allowed"||ev.error=="service-not-allowed"){st("اسمح للتطبيق باستخدام الميكروفون والتعرّف على الكلام من إعدادات الجهاز.");stop()}};
r.onend=function(){if(R!==r)return;if(act&&C&&!lock&&!tr){var g=C.take(Date.now(),true);if(g)give(g)}setTimeout(function(){if(act&&R===r)begin()},60)};
try{r.start()}catch(e){}}
var iv=0;
function start(){act=true;C=null;ws=[];mic.classList.add("on");bar.hidden=false;retarget();wrap();wake();begin();clearInterval(iv);iv=setInterval(tick,70)}
function stop(){act=false;clearInterval(iv);clearTimeout(tk);PG=0;SP=[];tr=null;pop("trs",0);var r=R;R=null;try{r&&r.abort()}catch(e){}mic.classList.remove("on");bar.hidden=true;try{wl&&wl.release()}catch(e){}wl=null;if(view()=="adhkar")_sh()}
var _sh=window.show;window.show=function(){_sh.apply(this,arguments);if(act){if(!lock||aim()!=cur){if(aim()!=cur)retarget()}wrap()}};
mic.onclick=function(){act?stop():start()};$("vst").onclick=stop;
$("vun").onclick=function(){if(view()=="beads"){bUndo();return}if(n>0){n--;lock=false;show()}else if(i>0){i--;n=Math.max(0,D[c].l[i][1]-1);show()}};
// التدريب على نطق المستخدم
var TN=5,sh=document.createElement("div");sh.className="sheet";sh.id="trs";sh.setAttribute("aria-hidden","true");
sh.innerHTML='<div class="box" role="dialog" aria-label="تدريب الصوت"><h3>تدريب الصوت</h3><p id="trt"></p><b id="trn" style="display:block;font-size:46px;font-weight:600;color:#ffd88a;line-height:1.4">0</b><button type="button" class="big" id="trd">انتهيت</button><button type="button" class="lt" id="trx">إلغاء</button></div>';
document.body.insertBefore(sh,$("st"));if(window.watchSheet)watchSheet(sh);
$("vtr").onclick=function(){var t=text(),kw=keyW(t);tr={kw:kw,k:kw.join(" "),ws:[],keep:[]};$("trt").textContent="قل «"+t+"» خمس مرات بنطقك المعتاد، ثم اضغط «انتهيت».";$("trn").textContent="0";pop("trs",1);restart()};
function restart(){var r=R;R=null;try{r&&r.abort()}catch(e){}setTimeout(function(){if(act)begin()},150)}
function endT(){tr=null;pop("trs",0);C=null;ws=[];retarget();restart()}
$("trx").onclick=endT;
$("trd").onclick=function(){if(!tr)return;var o=["سبحانالله","الحمدلله","اللهاكبر"].filter(function(x){return lev(x,tr.kw.join(""))>2}),r=learn(tr.ws,tr.kw,AL[tr.k],TN,o);
if(!tr.ws.length){st("لم يُسمع صوت. اقترب من الهاتف وأعد المحاولة.");return}
if(r.add.length){AL[tr.k]=(AL[tr.k]||[]).concat(r.add).slice(-8);try{localStorage.setItem("adhkar-voice",JSON.stringify(AL))}catch(e){}st("تعلّم التطبيق نطقك لهذا الذكر.")}
else if(r.fail){st("سُمعت "+r.got+" من 5. أعد المحاولة بهدوء، مع وقفة قصيرة بين كل مرة.");tr.ws=[];tr.keep=[];$("trn").textContent="0";restart();return}
else st("نطقك واضح، والعدّ صحيح.");endT()};
new MutationObserver(function(){if(act&&view()!="adhkar"&&view()!="beads")stop()}).observe(document.body,{attributes:true,attributeFilter:["data-v"]});
document.addEventListener("visibilitychange",function(){if(document.hidden){if(act)stop()}else wake()});
})();
