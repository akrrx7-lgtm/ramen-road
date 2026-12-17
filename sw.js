'use strict';
const ROOT=self.registration.scope;
const PREFIX='ramen-road-static:'+ROOT+':';
const CACHE=PREFIX+'v1.1.2';
const FILES=['index.html','apple-touch-icon.png','icon-192.png','icon-512.png','manifest.webmanifest'].map(x=>new URL(x,ROOT).href);
const INDEX=FILES[0];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const url=r.url;if(r.mode==='navigate'&&(url===ROOT||url===INDEX)){e.respondWith((async()=>{try{const response=await fetch(r);if(response.ok)return response}catch{}return (await (await caches.open(CACHE)).match(INDEX))||Response.error()})());return}if(FILES.includes(url))e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(url))||fetch(r)})())});
