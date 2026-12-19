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
var P=ld("pos",null);if(!P){var z="";try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(x){}P=/Jerusalem|Hebron|Gaza/.test(z)?{la:31.2,ln:34.9,s:0}:{la:21.4225,ln:39.8262,s:0}}
window.sunTimes=function(d){return calc(d,P.la,P.ln)};
function nx(){var n=new Date(),a=calc(n,P.la,P.ln),i;for(i=0;i<6;i++)if(i!=1&&a[i]>n)return{i:i,t:a[i]};
return{i:0,t:calc(new Date(n.getTime()+864e5),P.la,P.ln)[0]}}
function cd(t){var s=Math.max(0,Math.floor((t-new Date())/1e3));return p2(Math.floor(s/3600))+":"+p2(Math.floor(s%3600/60))+":"+p2(s%60)}
var TI=["صلاة الفجر","صلاة الظهر","صلاة العصر","صلاة المغرب","صلاة العشاء","أذكار الصباح","أذكار المساء","أذكار النوم","صلاة الضحى","صلاة الوتر","ورد من القرآن الكريم"];
function dk(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function tsv(){return ld("trk",{})[dk()]||[]}
// المهام الخاصة: r تتكرر يوميًا، x تاريخ آخر إنجاز
function mt(){return ld("tasks",[])}
function td(){var k=dk();return mt().filter(function(t){return t.r||!t.x||t.x==k})}
function tdn(t){return t.r?t.x==dk():!!t.x}
function cnt(){var m=td();return{d:tsv().length+m.filter(tdn).length,n:TI.length+m.length}}
function ts(){var c=cnt();return Math.round(c.d/c.n*100)}
window.taskLine=function(){var c=cnt();$("tsn").textContent="أُنجز "+c.d+" من "+c.n};
function pr(){var n=new Date(),a=calc(n,P.la,P.ln),x=nx(),same=x.t.getDate()==n.getDate();
cur=x;$("v-prayer").innerHTML='<div class="cd hero"><small>الصلاة القادمة</small><h2>'+N[x.i]+'</h2><b id="hc">'+cd(x.t)+'</b><small>'+tf(x.t)+'</small></div><div class="cd"><button class="test" id="loc">تحديد موقعي</button><small>'+(P.s?'تم تحديد موقعك':'الموقع غير محدّد، والأوقات تقريبية')+'</small></div>'+a.map(function(t,i){return'<div class="cd pr'+(same&&i==x.i?' nxt':'')+'"><span>'+N[i]+'</span><b>'+tf(t)+'</b></div>'}).join("")+'<div class="cd"><span>اتجاه القبلة</span><div class="qb"><div id="qa">↑</div></div><small id="qt"></small><button class="test" id="cmp">تفعيل البوصلة</button></div><p class="note">الحساب بطريقة رابطة العالم الإسلامي، وقد يختلف عن التقويم المعتمد في بلدك بدقيقة أو دقيقتين.</p>';
qa(null)}
function qb(){var dl=39.8262-P.ln,y=sn(dl)*cs(21.4225),x=cs(P.la)*sn(21.4225)-sn(P.la)*cs(21.4225)*cs(dl);return fx(Math.atan2(y,x)/R,360)}
function qa(h){var b=qb();$("qa").style.transform="rotate("+(h==null?b:b-h)+"deg)";$("qt").textContent="زاوية القبلة: "+Math.round(b)+"° من الشمال"+(h==null?"":" (البوصلة تعمل)")}
function cmp(){var go=function(){var f=function(e){var h=e.webkitCompassHeading!=null?e.webkitCompassHeading:(e.alpha!=null?360-e.alpha:null);if(h!=null&&$("qa"))qa(h)};addEventListener("deviceorientationabsolute",f);addEventListener("deviceorientation",f)};
if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().then(function(r){if(r=="granted")go();else st("لم يُسمح باستخدام البوصلة.")}).catch(function(){st("تعذّر تفعيل البوصلة.")});else go()}
$("v-prayer").onclick=function(e){var i=e.target.id;if(i=="cmp")cmp();if(i=="loc"){if(!navigator.geolocation){st("الموقع غير مدعوم في هذا الجهاز.");return}navigator.geolocation.getCurrentPosition(function(p){P={la:p.coords.latitude,ln:p.coords.longitude,s:1};sv("pos",P);pr();paint();st("تم تحديد موقعك.")},function(){st("لم يُسمح بتحديد الموقع.")},{timeout:12000})}};
function tk(){var s=tsv(),m=td(),c=cnt();
$("v-track").innerHTML='<div class="cd"><span>أنجزت '+c.d+' من '+c.n+'</span><div class="bar"><i style="width:'+ts()+'%"></i></div></div>'+
'<div class="cd add"><input id="nt" maxlength="80" placeholder="أضف مهمة جديدة" aria-label="مهمة جديدة" autocomplete="off"><button class="test" id="na">إضافة</button><label class="rp"><input type="checkbox" id="nr" checked><span>تتكرر كل يوم</span></label></div>'+
(m.length?'<h2>مهامي</h2>':'')+m.map(function(t){return'<div class="cd ck"><label><input type="checkbox" data-t="'+t.i+'"'+(tdn(t)?" checked":"")+'><span>'+esc(t.t)+(t.r?'':' <small>مرة واحدة</small>')+'</span></label><button class="rm" data-del="'+t.i+'" aria-label="حذف المهمة">✕</button></div>'}).join("")+
'<h2>عبادات اليوم</h2>'+TI.map(function(t,i){return'<div class="cd ck"><label><input type="checkbox" data-i="'+i+'"'+(s.indexOf(i)>=0?" checked":"")+'><span>'+t+'</span></label></div>'}).join("")}
function keep(f){var y=$("v-track").scrollTop;f();tk();$("v-track").scrollTop=y}
$("v-track").onchange=function(e){var t=e.target;hap(false);
if(t.dataset.t!=null)keep(function(){var m=mt();m.forEach(function(x){if(x.i==t.dataset.t)x.x=t.checked?dk():""});sv("tasks",m)});
else if(t.dataset.i!=null)keep(function(){var i=+t.dataset.i,o=ld("trk",{}),s=o[dk()]||[],j=s.indexOf(i);if(j<0)s.push(i);else s.splice(j,1);o[dk()]=s;var ks=Object.keys(o);if(ks.length>60)delete o[ks[0]];sv("trk",o)});
if(cnt().d==cnt().n)st("أتممت مهام اليوم، تقبّل الله منك.")};
function addT(){var v=$("nt").value.trim(),r=$("nr").checked;if(!v){st("اكتب المهمة أولًا.");return}
keep(function(){var m=mt().filter(function(t){return t.r||!t.x||t.x==dk()});m.push({i:Date.now(),t:v,r:r?1:0,d:dk(),x:""});sv("tasks",m)});st("أُضيفت المهمة.")}
$("v-track").onclick=function(e){var b=e.target.closest("button");if(!b)return;if(b.id=="na")addT();else if(b.dataset.del)keep(function(){sv("tasks",mt().filter(function(t){return t.i!=b.dataset.del}))})};
$("v-track").onkeydown=function(e){if(e.key=="Enter"&&e.target.id=="nt"){e.preventDefault();addT()}};
function mn(){var M=ld("mine",[]);$("v-mine").innerHTML='<div class="cd"><span>أضف ذكرًا أو دعاءً خاصًا بك</span><textarea id="mt" rows="2" maxlength="400" placeholder="نص الذكر أو الدعاء"></textarea><input id="mc" type="number" min="1" max="1000" value="1" aria-label="عدد مرات التكرار"><button class="test" id="ma">إضافة</button></div>'+M.map(function(m,i){return'<div class="cd it"><p>'+esc(m.t)+'</p><div class="ir"><button class="ic2" data-i="'+i+'">'+m.n+' / '+m.c+'</button><button class="dl" data-d="'+i+'">حذف</button></div></div>'}).join("")}
$("v-mine").onclick=function(e){var t=e.target,b=t.closest("button"),M;if(!b)return;
if(b.id=="ma"){var x=$("mt").value.trim();if(!x){st("اكتب نص الذكر أولًا.");return}M=ld("mine",[]);M.push({t:x,c:Math.max(1,Math.min(1000,+$("mc").value||1)),n:0});sv("mine",M);mn()}
else if(b.dataset.d!=null){M=ld("mine",[]);M.splice(+b.dataset.d,1);sv("mine",M);mn()}
else if(b.dataset.i!=null){M=ld("mine",[]);var m=M[+b.dataset.i];m.n=m.n<m.c?m.n+1:0;sv("mine",M);b.textContent=m.n+" / "+m.c;hap(m.n==m.c)}};
var V=["home","adhkar","prayer","mine","track","beads","dua","card"],NM={dua:"دعاء باسم شخص",card:" ",prayer:"مواقيت الصلاة",mine:"أذكاري الخاصة",track:"مهام يومية",beads:"المسبحة"},F={home:function(){paint();taskLine()},prayer:pr,mine:mn,track:tk,beads:function(){beads()},dua:function(){duaView()},card:function(){cardView()}};
window.go=function(v){document.body.dataset.v=v;V.forEach(function(x){$("v-"+x).classList.toggle("on",x==v)});$("ttl").textContent=NM[v]||(v=="adhkar"?D[c].n:"");if(F[v])F[v]();fit();shareBtn()};
setInterval(function(){if(cur&&$("hc")&&document.body.dataset.v=="prayer"){if(cur.t<=new Date())pr();else $("hc").textContent=cd(cur.t)}},1000);
if(/[?&]v=dua/.test(location.search))duaOpen();else go(/[?&]c=/.test(location.search)?"adhkar":"home");paint();
})();
