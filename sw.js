/* Trucou! uso sem internet. A versão muda sozinha a cada montagem. */
const VERSAO='trucou-47b3ecb569';
const ARQUIVOS=[
 "./",
 "./app.js",
 "./apple-touch-icon.png",
 "./icon-192.png",
 "./icon-512.png",
 "./index.html",
 "./inter500.woff2",
 "./inter600.woff2",
 "./inter800.woff2",
 "./lilita.woff2",
 "./manifest.json",
 "./nuvem.js",
 "./privacidade.html",
 "./style.css",
 "./textos.js",
 "./trucou-regras-argentino.png",
 "./trucou-regras-baiano.png",
 "./trucou-regras-bisca.png",
 "./trucou-regras-buraco.png",
 "./trucou-regras-burro.png",
 "./trucou-regras-cacheta.png",
 "./trucou-regras-capixaba.png",
 "./trucou-regras-catarinense.png",
 "./trucou-regras-copas.png",
 "./trucou-regras-escopa.png",
 "./trucou-regras-espadas.png",
 "./trucou-regras-espanhol.png",
 "./trucou-regras-fodinha.png",
 "./trucou-regras-gallo.png",
 "./trucou-regras-gaucho.png",
 "./trucou-regras-goiano.png",
 "./trucou-regras-mau-mau.png",
 "./trucou-regras-mineiro.png",
 "./trucou-regras-paranaense.png",
 "./trucou-regras-paulista.png",
 "./trucou-regras-pife.png",
 "./trucou-regras-sueca.png",
 "./trucou-regras-uruguaio.png",
 "./trucou-regras-venezuelano.png",
 "./vozes.js"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQUIVOS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('trucou-')&&k!==VERSAO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const guarda=async(q,r)=>{if(r.ok){const c=await caches.open(VERSAO);await c.put(q,r.clone())}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 const salvo=()=>caches.match(q,{ignoreSearch:true,cacheName:VERSAO}).then(r=>r||(q.mode==='navigate'?caches.match('./index.html',{cacheName:VERSAO}):undefined));
 // Imagens, letras e vozes quase nunca mudam: vêm do aparelho.
 if(/\.(png|woff2)$|vozes\.js$/.test(u.pathname)){e.respondWith(salvo().then(r=>r||fetch(q).then(x=>guarda(q,x))));return}
 // O resto tenta a internet primeiro, por até 3 segundos, para receber as novidades; sem ela, usa o que está guardado.
 const rede=fetch(q.url,{cache:'no-cache',credentials:'same-origin'}).then(x=>guarda(q,x));e.waitUntil(rede.catch(()=>{}));
 e.respondWith(Promise.race([rede,new Promise((_,nao)=>setTimeout(nao,3000))]).then(x=>x.ok?x:Promise.reject()).catch(async()=>await salvo()||rede))});
