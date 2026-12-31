// build.js prefixes an asset list and content version. Only public assets enter Cache Storage.
const prefix='trustshield:'+self.registration.scope+':'
const cacheName=prefix+version
const absolute=path=>new URL(path,self.registration.scope).href
const files=new Set(assets.map(absolute))
const optional=new Set(assets.filter(path=>path.startsWith('core/')||path.endsWith('.traineddata.gz')||['ocr.js','worker.js'].includes(path)).map(absolute))
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.filter(path=>!optional.has(absolute(path))).map(path=>new Request(absolute(path),{cache:'reload'})))))
})
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
  await self.clients.claim()
 })())
})
async function share(request){
 const form=await request.formData()
 const text=[form.get('text'),form.get('url')].filter(Boolean).join('\n')||form.get('title')||''
 const shell=await (await caches.open(cacheName)).match(absolute('index.html'))
 // Return the app directly, with inert text in its editor. Never put input in a URL or cache.
 const value=text.length<=6000?text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'):''
 const html=(await shell.text()).replace('</textarea>',()=>value+'</textarea>')
 return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer'}})
}
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method==='POST'&&request.url===absolute('share')){
  event.respondWith(share(request))
  return
 }
 if(request.method!=='GET')return
 // Only scanner navigations share a cache key. Keep asset requests exact.
 let url=request.url
 if(request.mode==='navigate'){
  const target=new URL(url)
  target.search=''
  target.hash=''
  if(target.href===absolute('./')||target.href===absolute('index.html'))url=absolute('index.html')
 }else if(url===absolute('./'))url=absolute('index.html')
 if(optional.has(url)){
  event.respondWith((async()=>{
   const cache=await caches.open(cacheName)
   const saved=await cache.match(url)
   if(saved)return saved
   const response=await fetch(request)
   if(response.ok){
    await cache.put(url,response.clone())
   }
   return response
  })())
  return
 }
 if(files.has(url))event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(url))||fetch(request)))
})
