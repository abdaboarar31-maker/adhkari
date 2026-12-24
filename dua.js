// الدعاء باسم شخص، ومشاركة الذكر أو الدعاء صورة
// كل دعاء: [قبل الاسم، [تتمة المذكر، تتمة المؤنث] أو null إن كان بلا اسم، المصدر]
var DU={
dead:[["اللَّهُمَّ اغْفِرْ لِـ",[" وَارْحَمْهُ، وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مُدْخَلَهُ"," وَارْحَمْهَا، وَعَافِهَا وَاعْفُ عَنْهَا، وَأَكْرِمْ نُزُلَهَا، وَوَسِّعْ مُدْخَلَهَا"],"من صحيح مسلم"],
["اللَّهُمَّ اغْفِرْ لِـ",[" وَارْفَعْ دَرَجَتَهُ فِي الْمَهْدِيِّينَ، وَافْسَحْ لَهُ فِي قَبْرِهِ، وَنَوِّرْ لَهُ فِيهِ"," وَارْفَعْ دَرَجَتَهَا فِي الْمَهْدِيِّينَ، وَافْسَحْ لَهَا فِي قَبْرِهَا، وَنَوِّرْ لَهَا فِيهِ"],"من صحيح مسلم"],
["اللَّهُمَّ إِنَّ ",[" فِي ذِمَّتِكَ وَحَبْلِ جِوَارِكَ، فَقِهِ مِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ النَّارِ، وَأَنْتَ أَهْلُ الْوَفَاءِ وَالْحَمْدِ، اللَّهُمَّ فَاغْفِرْ لَهُ وَارْحَمْهُ، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ"," فِي ذِمَّتِكَ وَحَبْلِ جِوَارِكَ، فَقِهَا مِنْ فِتْنَةِ الْقَبْرِ وَعَذَابِ النَّارِ، وَأَنْتَ أَهْلُ الْوَفَاءِ وَالْحَمْدِ، اللَّهُمَّ فَاغْفِرْ لَهَا وَارْحَمْهَا، إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ"],"من سنن أبي داود"],
["اللَّهُمَّ نَقِّ ",[" مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَأَبْدِلْهُ دَارًا خَيْرًا مِنْ دَارِهِ، وَأَهْلًا خَيْرًا مِنْ أَهْلِهِ"," مِنَ الْخَطَايَا كَمَا نَقَّيْتَ الثَّوْبَ الْأَبْيَضَ مِنَ الدَّنَسِ، وَأَبْدِلْهَا دَارًا خَيْرًا مِنْ دَارِهَا، وَأَهْلًا خَيْرًا مِنْ أَهْلِهَا"],"من صحيح مسلم"],
["اللَّهُمَّ أَدْخِلْ ",[" الْجَنَّةَ، وَأَعِذْهُ مِنْ عَذَابِ الْقَبْرِ"," الْجَنَّةَ، وَأَعِذْهَا مِنْ عَذَابِ الْقَبْرِ"],"من صحيح مسلم"]],
sick:[["أَسْأَلُ اللَّهَ الْعَظِيمَ، رَبَّ الْعَرْشِ الْعَظِيمِ، أَنْ يَشْفِيَ ",["",""],"من سنن أبي داود"],
["اللَّهُمَّ رَبَّ النَّاسِ، أَذْهِبِ الْبَاسَ عَنْ ",["، اشْفِهِ وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا","، اشْفِهَا وَأَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا"],"من صحيح البخاري"]],
parents:[["رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",null,"سورة الإسراء، 24"],["رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",null,"سورة إبراهيم، 41"]],
child:[["أُعِيذُ ",[" بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ"," بِكَلِمَاتِ اللَّهِ التَّامَّةِ، مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ"],"من صحيح البخاري"],["رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ",null,"سورة إبراهيم، 40"]],
travel:[["أَسْتَوْدِعُ اللَّهَ دِينَ ",[" وَأَمَانَتَهُ وَخَوَاتِيمَ عَمَلِهِ"," وَأَمَانَتَهَا وَخَوَاتِيمَ عَمَلِهَا"],"من سنن الترمذي"],["زَوَّدَ اللَّهُ ",[" التَّقْوَى، وَغَفَرَ ذَنْبَهُ، وَيَسَّرَ لَهُ الْخَيْرَ حَيْثُمَا كَانَ"," التَّقْوَى، وَغَفَرَ ذَنْبَهَا، وَيَسَّرَ لَهَا الْخَيْرَ حَيْثُمَا كَانَتْ"],"من سنن الترمذي"]],
family:[["رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",null,"سورة الفرقان، 74"]],
friend:[["اللَّهُمَّ أَكْثِرْ مَالَ ",[" وَوَلَدَهُ، وَبَارِكْ لَهُ فِيمَا أَعْطَيْتَهُ"," وَوَلَدَهَا، وَبَارِكْ لَهَا فِيمَا أَعْطَيْتَهَا"],"من صحيح البخاري"]],
self:[["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",null,"من صحيح مسلم"],["رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",null,"سورة البقرة، 201"]],
debt:[["اللَّهُمَّ اكْفِ ",[" بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِهِ بِفَضْلِكَ عَمَّنْ سِوَاكَ"," بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِهَا بِفَضْلِكَ عَمَّنْ سِوَاكَ"],"من سنن الترمذي"]],
worry:[["اللَّهُمَّ فَرِّجْ هَمَّ ",["، وَيَسِّرْ أَمْرَهُ، وَاشْرَحْ صَدْرَهُ","، وَيَسِّرْ أَمْرَهَا، وَاشْرَحْ صَدْرَهَا"],"دعاء عام"]],
student:[["اللَّهُمَّ فَقِّهْ ",[" فِي الدِّينِ"," فِي الدِّينِ"],"من صحيح البخاري"],["رَبِّ زِدْنِي عِلْمًا",null,"سورة طه، 114"]],
couple:[["بَارَكَ اللَّهُ لَكُمَا، وَبَارَكَ عَلَيْكُمَا، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",null,"من سنن أبي داود"]],
baby:[["اللَّهُمَّ بَارِكْ فِي ",["، وَأَنْبِتْهُ نَبَاتًا حَسَنًا، وَاجْعَلْهُ قُرَّةَ عَيْنٍ لِوَالِدَيْهِ","، وَأَنْبِتْهَا نَبَاتًا حَسَنًا، وَاجْعَلْهَا قُرَّةَ عَيْنٍ لِوَالِدَيْهَا"],"دعاء عام"]],
deadAll:[["اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا، وَشَاهِدِنَا وَغَائِبِنَا، وَصَغِيرِنَا وَكَبِيرِنَا، وَذَكَرِنَا وَأُنْثَانَا",null,"من سنن الترمذي"],["رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ",null,"سورة الحشر، 10"]]};
var DK={dead:"متوفى",sick:"مريض",parents:"الوالدان",child:"الأولاد",travel:"مسافر",friend:"صديق",family:"الأسرة",self:"نفسي",debt:"عليه دين",worry:"مهموم",student:"طالب علم",couple:"عروسان",baby:"مولود جديد",deadAll:"أموات المسلمين"},
DT=["dead","sick","parents","child","travel"],DG=[["العائلة والأحباب",["parents","child","family","friend","self"]],["حسب الحال",["dead","sick","travel","debt","worry","student","couple","baby"]],["دعاء عام",["deadAll"]]],
DN={none:"يظهر الدعاء الآن دون تذكير لاحق.",daily:"يصلك إشعار كل يوم في التاسعة صباحًا، ومعه دعاء جاهز للمشاركة.",friday:"يصلك إشعار كل يوم جمعة في التاسعة صباحًا، ومعه دعاء جاهز للمشاركة."},
LK={a:{n:"الغروب",src:"card-set.jpg",ink:"#fff",gold:"#ffe08f",bg:"#5d5078",top:.05,room:.585},b:{n:"المسبحة",src:"card-beads.jpg",ink:"#2b2119",gold:"#0f5a50",bg:"#e3dccf",top:.045,room:.64},c:{n:"الليل",src:"card-night.jpg",ink:"#fff",gold:"#f3d58a",bg:"#0b1822",top:.385,room:.48}};
var U={k:"dead",name:"",x:0,d:"none",l:"a"},CD=null,CF="home",CB=null,CN=0,DI=-1;
try{Object.assign(U,JSON.parse(localStorage.getItem("adhkar-dua")||"{}"))}catch(e){}
if(!DU[U.k])U.k="dead";if(!LK[U.l])U.l="a";
function named(){return DU[U.k].some(function(d){return d[1]})}
// ما يُرسل إلى خادم الإشعارات: الوقت واليوم فقط، دون الاسم
window.duaSet=function(){var r={on:U.d!="none",t:"09:00"};if(U.d=="friday")r.d="Fri";return{dua:r}};
function keepU(s){try{localStorage.setItem("adhkar-dua",JSON.stringify(U))}catch(e){}
try{caches.open("adhkar-set").then(function(x){x.put("/adhkar-dua",new Response(JSON.stringify({n:named()?U.name.trim():"",d:U.d,k:DK[U.k]})))})}catch(e){}
if(s)sync()}
function chipB(a,v,t,on){return '<button type="button" data-a="'+a+'" data-x="'+v+'" aria-pressed="'+!!on+'"'+(on?' class="on"':"")+">"+t+"</button>"}
function eh(s){return s.replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
window.duaView=function(){var top=DT.indexOf(U.k)>=0,per=U.d!="none"&&!("Notification" in window&&Notification.permission==="granted");
$("v-dua").innerHTML='<div class="lb">لمن الدعاء؟</div><div class="cps">'+DT.map(function(k){return chipB("k",k,DK[k],U.k==k)}).join("")+(top?chipB("more","","المزيد…"):chipB("more","",DK[U.k],1))+"</div>"+
(named()?'<label class="lb" for="dn">الاسم</label><input id="dn" maxlength="30" autocomplete="off" placeholder="اكتب الاسم" value="'+eh(U.name)+'"><div class="cps two">'+chipB("x",0,"ذكر",!U.x)+chipB("x",1,"أنثى",U.x)+"</div>":"")+
'<div class="lb">التذكير بالدعاء</div><div class="cps">'+chipB("d","none","من دون",U.d=="none")+chipB("d","daily","كل يوم",U.d=="daily")+chipB("d","friday","كل جمعة",U.d=="friday")+'</div><p class="dno">'+DN[U.d]+(per?" فعّل الإشعارات أولًا من زر الجرس في الصفحة الرئيسية.":"")+'</p><div class="btm"><button type="button" class="big" data-a="open">عرض الدعاء</button><small>الأسماء محفوظة على جهازك فقط</small></div>'};
$("v-dua").oninput=function(e){if(e.target.id=="dn"){U.name=e.target.value;keepU()}};
$("v-dua").onkeydown=function(e){if(e.key=="Enter")e.target.blur()};
$("v-dua").onclick=function(e){var b=e.target.closest("button");if(!b)return;var a=b.dataset.a,v=b.dataset.x;
if(a=="more"){$("dq").value="";moreList();pop("dm",1);return}
if(a=="open"){if(named()&&!U.name.trim()){st("اكتب الاسم أولًا.");$("dn").focus();return}keepU(1);DI=-1;nextDua();CF="dua";go("card");return}
if(a=="k"){U.k=v;DI=-1}if(a=="x")U.x=+v;if(a=="d")U.d=v;keepU(a=="d");duaView()};
function moreList(){var q=$("dq").value.trim();$("dl").innerHTML=DG.map(function(g){var r=g[1].filter(function(k){return DK[k].indexOf(q)>=0});return r.length?'<div class="lb">'+g[0]+'</div><div class="cps two">'+r.map(function(k){return chipB("k",k,DK[k],U.k==k)}).join("")+"</div>":""}).join("")||'<p class="dno">لا توجد نتيجة مطابقة.</p>'}
$("dq").oninput=moreList;$("dx").onclick=function(){pop("dm",0)};$("dm").onclick=function(e){if(e.target===this){pop("dm",0);return}var b=e.target.closest("[data-a=k]");if(b){U.k=b.dataset.x;DI=-1;keepU();pop("dm",0);duaView()}};
function nextDua(){var L=DU[U.k],n=L.length,j=Math.floor(Math.random()*n);if(n>1&&j==DI)j=(j+1)%n;DI=j;
var d=L[j],b=d[0],w="",nm=U.name.trim().replace(/\s+/g," ");if(d[1]){w=nm;if(/لِـ$/.test(b)&&/^ال/.test(nm)){b=b.slice(0,-3);w="لل"+nm.slice(2)}else if(/ْ $/.test(b)&&/^ال/.test(nm))b=b.slice(0,-2)+"ِ "}
CD={t:"الدعاء جاهز",b:b,w:w,a:d[1]?d[1][U.x?1:0]:"",s:d[2],more:n>1}}
window.duaOpen=function(){if(named()&&!U.name.trim()){CF="home";go("dua");return}DI=-1;nextDua();CF="home";go("card")};
// زر المشاركة في صفحة الذكر
var LONG=700;window.shareBtn=function(){var v=document.body.dataset.v=="adhkar",d=D[c].l[i];$("sb").style.visibility=v&&d[0].length<=LONG?"visible":"hidden"};
$("sb").onclick=function(){var d=D[c].l[i];CD={t:"مشاركة الذكر",b:d[0],w:"",a:"",s:d[2].charAt(0)=="*"?"":D[c].n+(d[1]>1?"، "+d[2]:""),more:false};CF="adhkar";go("card")};
// رسم الصورة
var IM={};function img(u){return IM[u]||(IM[u]=new Promise(function(y,n){var m=new Image();m.onload=function(){y(m)};m.onerror=function(){IM[u]=null;n()};m.src=u}))}
function fonts(t){if(!document.fonts||!document.fonts.load)return Promise.resolve();var w=Promise.all([document.fonts.load('700 60px Amiri',t),document.fonts.load('600 30px "Readex Pro"',"أذكاري"),document.fonts.load('500 36px "Readex Pro"',"من صحيح"),document.fonts.load('400 22px Marcellus',"© 2026 abdcd")]).catch(function(){});return Promise.race([w,new Promise(function(y){setTimeout(y,2500)})])}
function words(d){var o=[],glue=/\S$/.test(d.b)&&d.w;function add(t,g){t.replace(/ ?[\u06D6-\u06DC]/g,"").split("\n").forEach(function(l,q){if(q)o.push({br:1});l.split(" ").forEach(function(x){if(x)o.push({t:x,g:g})})})}
add(d.b,0);var k=o.length;add(d.w,1);if(glue&&o[k]){o[k].j=1;if(/ـ$/.test(d.b))o[k].t="\u200D"+o[k].t}
k=o.length;add(d.a,0);if(d.w&&/^\S/.test(d.a)&&o[k])o[k].j=1;
return o}
function brk(x,W,mx,sp){var L=[[]],w=0;W.forEach(function(o,q){if(o.br){L.push([]);w=0;return}var l=L[L.length-1],s=l.length&&!o.j?sp:0;if(l.length&&w+s+o.w>mx&&!o.j){L.push([o]);w=o.w}else{l.push(o);w+=s+o.w}});return L.filter(function(l){return l.length})}
function paintCard(d,k){var lk=LK[k];return Promise.all([img(lk.src),img("mark.webp"),fonts(d.b+d.w+d.a)]).then(function(r){
var cv=document.createElement("canvas"),x=cv.getContext("2d"),W=words(d),w=1080,h=1350,sz,L,lh,sp,need,mx=936;
function lay(z){sz=z;x.font="700 "+z+"px Amiri, serif";x.direction="rtl";sp=x.measureText(" ").width;W.forEach(function(o){if(o.t)o.w=x.measureText(o.t).width});L=brk(x,W,mx,sp);var n=L.length,lo=mx*.45,hi=mx;if(W.some(function(o){return o.w>mx}))return false;
for(var q=0;q<12;q++){var m=(lo+hi)/2;if(brk(x,W,m,sp).length<=n)hi=m;else lo=m}L=brk(x,W,hi,sp);lh=z*1.75;need=n*lh+(d.s?70:0);return need<=h*lk.room}
var z,ok=false;for(z=98;z>=56&&!ok;z-=3)ok=lay(z);if(!ok){h=1920;for(z=98;z>=36&&!ok;z-=3)ok=lay(z)}
cv.width=w;cv.height=h;var f=Math.max(w/r[0].naturalWidth,h/r[0].naturalHeight),iw=r[0].naturalWidth*f,ih=r[0].naturalHeight*f;x.fillStyle=lk.bg;x.fillRect(0,0,w,h);x.drawImage(r[0],(w-iw)/2,k=="b"?h-ih:(h-ih)/2,iw,ih);
if(k!="b"){var g=x.createLinearGradient(0,0,0,h),S=k=="a"?[[0,"rgba(20,16,44,.5)"],[.6,"rgba(20,16,44,.42)"],[.72,"rgba(20,16,44,.1)"],[1,"rgba(20,12,24,.5)"]]:[[0,"rgba(8,20,30,0)"],[.3,"rgba(8,20,30,0)"],[.46,"rgba(8,20,30,.74)"],[1,"rgba(8,20,30,.74)"]];S.forEach(function(s){g.addColorStop(s[0],s[1])});x.fillStyle=g;x.fillRect(0,0,w,h)}
x.direction="rtl";x.textAlign="right";x.textBaseline="alphabetic";x.font="700 "+sz+"px Amiri, serif";
var y=h*lk.top+(h*lk.room-need)/2+lh*.66;L.forEach(function(l){var t=0;l.forEach(function(o,q){t+=o.w+(q&&!o.j?sp:0)});var R=[];l.forEach(function(o){var z=R[R.length-1];if(z&&z.g==o.g&&!o.j)z.t+=" "+o.t;else R.push({t:o.t,g:o.g,j:o.j})});
t=0;R.forEach(function(o,q){o.w=x.measureText(o.t).width;t+=o.w+(q&&!o.j?sp:0)});var X=w/2+t/2;R.forEach(function(o,q){if(q&&!o.j)X-=sp;x.fillStyle=o.g?lk.gold:lk.ink;x.fillText(o.t,X,y);X-=o.w});y+=lh});
x.fillStyle=lk.ink;x.textAlign="center";if(d.s){x.font='500 36px "Readex Pro", Tahoma, sans-serif';x.fillText(d.s,w/2,y-lh*.66+52)}
x.font='600 30px "Readex Pro", Tahoma, sans-serif';var tw=x.measureText("أذكاري").width,M=46,G=12,x0=w/2+(tw+M+G)/2,by=h-118;x.save();x.beginPath();x.arc(x0-M/2,by+M/2,M/2,0,7);x.clip();x.drawImage(r[1],x0-M,by,M,M);x.restore();x.textAlign="right";x.fillText("أذكاري",x0-M-G,by+M/2+11);
x.direction="ltr";x.textAlign="center";x.font="400 22px Marcellus, Georgia, serif";if("letterSpacing" in x)x.letterSpacing="2px";x.globalAlpha=.8;x.fillText("© 2026 abdcd",w/2,h-40);x.globalAlpha=1;
return cv})}
window.cardView=function(){if(!CD){go("home");return}var id=++CN,d=CD;CB=null;$("ttl").textContent=d.t;$("ca").hidden=!d.more;$("cg").disabled=true;
$("cl").innerHTML=Object.keys(LK).map(function(k){return chipB("l",k,LK[k].n,U.l==k)}).join("");
paintCard(d,U.l).then(function(cv){if(id!=CN)return;cv.toBlob(function(b){if(id!=CN||!b)return;CB=b;var o=$("cm").src;$("cm").src=URL.createObjectURL(b);$("cm").alt=(d.b+d.w+d.a).replace("\n"," ");if(/^blob:/.test(o))URL.revokeObjectURL(o);$("cg").disabled=false},"image/jpeg",.93)}).catch(function(){if(id==CN)st("تعذّر تجهيز الصورة. حاول مرة أخرى.")})};
$("cl").onclick=function(e){var b=e.target.closest("button");if(b){U.l=b.dataset.x;keepU();cardView()}};
$("ca").onclick=function(){nextDua();cardView()};
$("cg").onclick=function(){if(!CB)return;var f=null;try{f=new File([CB],"adhkari.jpg",{type:"image/jpeg"})}catch(e){}
if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(e){if(e&&e.name!="AbortError")st("تعذّرت المشاركة. حاول مرة أخرى.")});return}
var a=document.createElement("a");a.href=$("cm").src;a.download="adhkari.jpg";document.body.appendChild(a);a.click();a.remove();st("حُفظت الصورة على جهازك.")};
window.cardBack=function(){go(CF)};
keepU();
