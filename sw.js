const CACHE="flash-offline-aa705097bb2e92e8",FILES=["/","/THIRD-PARTY-NOTICES.txt","/apple-touch-icon.png","/assets/index-Dz3oWBBA.js","/assets/index-ynYXLaEm.css","/assets/pdf-figure-ChJXdGYo.js","/assets/pdf.worker-BFJULut3.mjs","/favicon.svg","/flash-example-figure.pdf","/flash-phase3-examples.json","/flash-phase4-example.zip","/flash-phase5-examples.json","/flash-phase5-examples.zip","/flash-phase6-examples.zip","/icon-192.png","/icon-512.png","/icon.svg","/index.html","/manifest.webmanifest","/nulliverse-graveyard.jpeg","/pdfjs/LICENSE","/pdfjs/cmaps.zip","/pdfjs/standard_fonts/FoxitDingbats.pfb","/pdfjs/standard_fonts/FoxitFixed.pfb","/pdfjs/standard_fonts/FoxitFixedBold.pfb","/pdfjs/standard_fonts/FoxitFixedBoldItalic.pfb","/pdfjs/standard_fonts/FoxitFixedItalic.pfb","/pdfjs/standard_fonts/FoxitSerif.pfb","/pdfjs/standard_fonts/FoxitSerifBold.pfb","/pdfjs/standard_fonts/FoxitSerifBoldItalic.pfb","/pdfjs/standard_fonts/FoxitSerifItalic.pfb","/pdfjs/standard_fonts/FoxitSymbol.pfb","/pdfjs/standard_fonts/LICENSE_FOXIT","/pdfjs/standard_fonts/LICENSE_LIBERATION","/pdfjs/standard_fonts/LiberationSans-Bold.ttf","/pdfjs/standard_fonts/LiberationSans-BoldItalic.ttf","/pdfjs/standard_fonts/LiberationSans-Italic.ttf","/pdfjs/standard_fonts/LiberationSans-Regular.ttf","/pdfjs/wasm/LICENSE_JBIG2","/pdfjs/wasm/LICENSE_OPENJPEG","/pdfjs/wasm/LICENSE_PDFJS_JBIG2","/pdfjs/wasm/LICENSE_PDFJS_OPENJPEG","/pdfjs/wasm/LICENSE_PDFJS_QCMS","/pdfjs/wasm/LICENSE_PDFJS_QUICKJS","/pdfjs/wasm/LICENSE_QCMS","/pdfjs/wasm/LICENSE_QUICKJS","/pdfjs/wasm/jbig2.wasm","/pdfjs/wasm/jbig2_nowasm_fallback.js","/pdfjs/wasm/openjpeg.wasm","/pdfjs/wasm/openjpeg_nowasm_fallback.js","/pdfjs/wasm/qcms_bg.wasm","/pdfjs/wasm/quickjs-eval.js","/pdfjs/wasm/quickjs-eval.wasm"];
const FLASH_PATHS=new Set(FILES);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('flash-offline-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==self.location.origin)return;
 // Explicit guard plus a Flash-owned asset allowlist. All other apps use the network/their own worker.
 if(url.pathname==='/word-pop-arcade'||url.pathname.startsWith('/word-pop-arcade/'))return;
 if(!FLASH_PATHS.has(url.pathname))return;
 // Flash has one document; do not turn unknown navigations into Flash.
 if(e.request.mode==='navigate'&&url.pathname!=='/'&&url.pathname!=='/index.html')return;
 e.respondWith(caches.open(CACHE).then(async c=>{
  const cached=await c.match(e.request,{ignoreSearch:true});
  if(cached)return cached;
  return fetch(e.request);
 }));
});
