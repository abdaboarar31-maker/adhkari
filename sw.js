importScripts("adhkar.js");
var C="adhkar-v39",FC="adhkar-fonts",F=["./","style.css","app.js","extra.js","reflect.js","voice2.js","extra.css","dua.js","card-set.jpg","card-night.jpg","card-beads.jpg","adhkar.js","manifest.json","icon-192.png","icon-512.png","logo.png","scene.js","scene.css","bead0.webp","bead1.webp","bead2.webp","bead3.webp","cloth.jpg","land-day.webp","land-gold.webp","land-night.webp","mark.webp","moon.webp","sky-day.jpg","sky-night.jpg","sky-rise.jpg","sky-set.jpg","sun-disc.webp","sun-high.jpg","sun-low.jpg","tassel.webp"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(x){return x.addAll(F.map(function(u){return new Request(u,{cache:"reload"})}))}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x!==FC&&x!=="adhkar-set"}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener("fetch",function(e){var q=e.request;if(q.method!=="GET")return;var u=new URL(q.url);
if(u.hostname.indexOf("fonts.g")==0){e.respondWith(caches.open(FC).then(function(c){return c.match(q).then(function(r){return r||fetch(q).then(function(t){c.put(q,t.clone());return t})})}));return}
if(u.origin!==location.origin)return;
e.respondWith(caches.match(q,{ignoreSearch:true}).then(function(r){
var net=fetch(q,{cache:"no-cache"}).then(function(t){if(t.ok){var k=t.clone();caches.open(C).then(function(c){c.put(q,k)})}return t}).catch(function(){return null});
return r||net.then(function(t){return t||caches.match("./")})}))});
function pick(){return caches.open("adhkar-set").then(function(x){return x.match("/adhkar-settings")}).then(function(r){return r?r.json():{}}).then(function(S){
var n=new Date(),m=n.getHours()*60+n.getMinutes(),best="morning",bd=1e9;
Object.keys(D).forEach(function(k){if(S[k]&&S[k].on===false)return;var t=(S[k]&&S[k].t)||D[k].t,p=t.split(":"),d=Math.abs(m-(+p[0]*60+ +p[1]));d=Math.min(d,1440-d);if(d<bd){bd=d;best=k}});return best}).catch(function(){return "morning"})}
// إشعار تذكير واحد لكل وقت، ومعه ذكر قصير كامل من أذكار الوقت نفسه، يتغيّر كل يوم
function brief(k,now){var L=D[k].l.map(function(x){return x[0]}).filter(function(t){return t.length<=125&&t.indexOf("\n")<0&&t.indexOf("\u06DD")<0});
var d=now||new Date(),n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);return L.length?L[n%L.length]:""}
function remind(k){return self.registration.showNotification("حان وقت "+D[k].n,{body:(brief(k)?brief(k)+"\n":"")+"اضغط هنا لقراءة أذكارك.",tag:"adhkar-"+k,lang:"ar",dir:"rtl",icon:"icon-192.png",badge:"icon-192.png",data:{k:k}})}
// تذكير الدعاء: الاسم من هذا الجهاز، ولا يمر بالخادم
function duaPush(){return caches.open("adhkar-set").then(function(x){return x.match("/adhkar-dua")}).then(function(r){return r?r.json():{}}).catch(function(){return{}}).then(function(u){var t=u.d=="friday"?"دعاء الجمعة":"دعاء اليوم";
return self.registration.showNotification(t+(u.n?" لـ«"+u.n+"»":"")+" جاهز",{body:"اضغط هنا لعرضه ومشاركته.",tag:"adhkar-dua",lang:"ar",dir:"rtl",icon:"icon-192.png",badge:"icon-192.png",data:{u:"./?v=dua"}})})}
self.addEventListener("push",function(e){var p=null;try{p=e.data&&e.data.json()}catch(x){}e.waitUntil(p&&p.k=="up"?self.registration.showNotification(p.t||"تحديث جديد في أذكاري",{body:p.b||"",tag:"adhkar-up",lang:"ar",dir:"rtl",icon:"icon-192.png",badge:"icon-192.png",data:{u:"./"}}):p&&p.k=="dua"?duaPush():p&&D[p.k]?remind(p.k):pick().then(remind))});
self.addEventListener("notificationclick",function(e){e.notification.close();var k=(e.notification.data||{}).k||"morning";
e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(l){var d=e.notification.data||{},u=d.u||"./?c="+k;if(l.length){l[0].navigate(u);return l[0].focus()}return clients.openWindow(u)}))});
