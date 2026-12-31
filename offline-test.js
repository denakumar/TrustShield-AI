// Run after node build.js. Serve the packaged app at a Pages-style subpath.
const http=require('node:http'),fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require('playwright'),QR=require('qrcode')
const root='/TrustShield-AI/'
const phone=process.argv.includes('--android')
const fresh=process.argv.includes('--fresh')
const dir=fresh?fs.mkdtempSync(require('node:path').join(require('node:os').tmpdir(),'trustshield-')):'dist'
if(fresh){
 process.on('exit',()=>fs.rmSync(dir,{recursive:true,force:true}))
 require('node:child_process').execFileSync(process.execPath,['build.js'],{env:{...process.env,TRUSTSHIELD_TEST_OUTPUT:dir}})
}
const files=new Set(fs.readdirSync(dir,{recursive:true}).map(s=>s.replaceAll('\\','/')))
const requests=[],packs=[],served=[]
let disconnected=false
const server=http.createServer((req,res)=>{
 requests.push(req.method)
 if(disconnected){res.writeHead(503);return res.end()}
 const name=req.url.slice(root.length)||'index.html'
 if(name.endsWith('.traineddata.gz'))packs.push(name)
 if(!req.url.startsWith(root)||!files.has(name)||req.method!=='GET'){res.writeHead(404);return res.end()}
 served.push(name)
 res.setHeader('Content-Type',name.endsWith('.ico')?'image/x-icon':name.endsWith('.png')?'image/png':name.endsWith('.svg')?'image/svg+xml':name.endsWith('html')?'text/html; charset=utf-8':name.endsWith('js')?'text/javascript':name.endsWith('json')?'application/manifest+json':name.endsWith('wasm')?'application/wasm':'application/octet-stream')
 fs.createReadStream(dir+'/'+name).pipe(res)
})
async function offlineNavigation(page,url){
 await page.focus('#skip')
 await page.keyboard.press('Enter')
 await page.waitForURL(url+'#scanner')
 for(const suffix of ['#scanner','?utm=1','?utm=1#scanner','index.html?utm=1#scanner','']){
  const target=url+suffix
  if(page.url()!==target)await page.goto(target)
  const [response]=await Promise.all([
   page.waitForNavigation({waitUntil:'domcontentloaded'}),
   page.evaluate(()=>location.reload())
  ])
  assert.ok(response?.ok()&&response.fromServiceWorker(),target)
  assert.equal(page.url(),target)
  await page.click('#bank')
  await page.click('#scan')
  assert.ok(await page.isVisible('#emergency'))
  await page.click('#clear')
  console.log('PASS: offline navigation and reload',suffix||'root')
 }
}
async function run(){
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 let browser
 try{
  if(phone)return await require('./phone-check').onPhone(server.address().port,async(page,sample)=>{
   page.setDefaultTimeout(90000)
   await page.goto('http://127.0.0.1:'+server.address().port+root)
   await page.waitForSelector('#localOnly:has-text("Offline ready")')
   for(const language of ['tam+eng','hin+eng']){
    await page.selectOption('#imageLanguage',language)
    await page.click('#downloadPack')
    await page.waitForSelector('#packState:has-text("Language ready offline")')
   }
   disconnected=true
   await page.reload()
   await page.waitForSelector('#localOnly:has-text("Offline ready")')
   await scans(page,sample)
  })
  // An empty profile directory gives each run a temporary, non-incognito context.
  browser=await chromium.launchPersistentContext('',{viewport:{width:360,height:780},...(process.env.TRUSTSHIELD_BROWSER==='chrome'?{channel:'chrome'}:process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})})
  const page=browser.pages()[0]||await browser.newPage()
  await page.addInitScript(()=>{
   Object.defineProperty(navigator,'deviceMemory',{value:2})
   const decode=window.createImageBitmap.bind(window)
   window.createImageBitmap=async(...args)=>{
    const image=await decode(...args)
    window.decodedPixels=image.width*image.height
    return image
   }
  })
  page.setDefaultTimeout(15000)
  const url='http://127.0.0.1:'+server.address().port+root
  await page.goto(url)
  await page.waitForSelector('#localOnly:has-text("Offline ready")')
  const session=await page.context().newCDPSession(page)
  const {installabilityErrors:errors}=await session.send('Page.getInstallabilityErrors')
  assert.deepEqual(errors,[])
  await session.detach()
  console.log('PASS: Chromium installability checks')
  assert.deepEqual(packs,[])
  assert.ok(!served.some(f=>/core\/|ocr\.js|worker\.js|onnx|^ort/.test(f)))
  const initial=served.reduce((total,file)=>total+fs.statSync(dir+'/'+file).size,0)
  assert.ok(initial<1000000)
  console.log('PASS: first visit with no OCR or ONNX, static response body bytes',initial)
  assert.ok(await page.evaluate(async()=>{
   const path=document.querySelector('link[href$=".ico"]').href
   const response=await fetch(path)
   const bytes=new Uint8Array(await response.arrayBuffer())
   return response.ok&&bytes[2]===1&&bytes[6]===32
  }))
  await page.selectOption('#language','1')
  assert.equal(await page.inputValue('#imageLanguage'),'eng')
  await page.selectOption('#language','0')
  await page.evaluate(()=>{
   window.prompts=0
   const event=new Event('beforeinstallprompt',{cancelable:true})
   event.prompt=()=>{window.prompts++}
   event.userChoice=Promise.resolve({outcome:'dismissed'})
   window.dispatchEvent(event)
  })
  await page.click('#installApp')
  assert.equal(await page.evaluate(()=>window.prompts),1)
  assert.ok(await page.isHidden('#installApp'))
  await page.evaluate(()=>{
   window.dispatchEvent(new Event('beforeinstallprompt',{cancelable:true}))
   window.dispatchEvent(new Event('appinstalled'))
  })
  assert.ok(await page.isHidden('#installApp'))
  assert.equal(await page.evaluate(async()=>{
   const canvas=document.createElement('canvas')
   canvas.width=361;canvas.height=593
   for(const type of ['image/jpeg','image/webp','image/png']){
    const file=await new Promise(resolve=>canvas.toBlob(resolve,type))
    const size=imageSize(await file.arrayBuffer())
    if(file.type!==type||size?.[0]!==361||size?.[1]!==593)return false
   }
   try{scanScale(4000,4001,2000000);return false}catch{}
   return scanScale(4000,4000,2000000)<.36
  }),true)
  disconnected=true;await page.context().setOffline(true)
  await offlineNavigation(page,url)
  await page.fill('#msg','Kindly remit the advance')
  await page.click('#scan')
  await page.click('#semantic')
  assert.match(await page.textContent('#meaning'),/Advance payment/)
  await page.click('#clear')
  const noModelQR=await QR.toBuffer(require('./merchant-fixtures.json')[0],{width:480})
  await page.setInputFiles('#qr',{name:'merchant.png',mimeType:'image/png',buffer:noModelQR})
  await page.waitForSelector('#signals li:has-text("₹49.50")')
  await page.click('#clear')
  await page.setInputFiles('#photo',{name:'offline.png',mimeType:'image/png',buffer:noModelQR})
  await page.waitForSelector('#advice:has-text("Connect once")')
  await page.click('#clear')
  disconnected=false;await page.context().setOffline(false)
  await page.click('#downloadPack')
  await page.waitForSelector('#packState:has-text("Language ready offline")')
  assert.deepEqual(packs,['eng.traineddata.gz'])
  for(const code of ['tam','hin']){
   await page.selectOption('#imageLanguage',code+'+eng')
   await page.click('#downloadPack')
   await page.waitForSelector('#packState:has-text("Language ready offline")')
   assert.equal(packs.at(-1),code+'.traineddata.gz')
  }
  assert.equal(packs.length,3)
  assert.equal(served.filter(f=>f.startsWith('core/')).length,1)
  assert.ok(!served.some(f=>/onnx|^ort/.test(f)))
  console.log('PASS: text, extra check and QR offline before OCR download, one OCR core for all languages')
  disconnected=true;await page.context().setOffline(true)
  await page.reload()
  await page.click('#bank');await page.click('#scan')
  assert.ok(await page.isVisible('#emergency'))
  const sample='Send OTP now </textarea><script>window.injected=true</script>'
  const html=await page.evaluate(async text=>{
   const response=await fetch('./share',{method:'POST',body:new URLSearchParams({text})})
   return response.text()
  },sample)
  assert.ok(html.includes('&lt;/textarea&gt;'))
  assert.ok(!html.includes(sample))
  await page.goto("about:blank")
  await page.evaluate(([text,url])=>{
   const form=document.createElement('form')
   form.action=url+'share';form.method='post'
   const input=document.createElement('input')
   input.name='text';input.value=text;form.append(input);document.body.append(form);form.submit()
  },[sample,url])
  await page.waitForFunction(()=>document.querySelector('#msg').value.includes('window.injected'))
  assert.equal(page.url(),url)
  assert.equal(await page.evaluate(()=>window.injected),undefined)
  assert.ok(await page.isVisible('#emergency'))
  assert.ok(!requests.includes('POST'))
  await page.click('#clear')
  assert.ok(await page.evaluate(async()=>{
   const box=document.querySelector('#msg')
   if(box.value||box.defaultValue||document.body.textContent.includes('window.injected'))return false
   if(localStorage.length||sessionStorage.length)return false
   for(const name of await caches.keys()){
    const cache=await caches.open(name)
    for(const req of await cache.keys()){
     if(req.method!=='GET'||new URL(req.url).search||req.url.endsWith('/share'))return false
     if(req.url.endsWith('index.html')&&(await (await cache.match(req)).text()).includes('window.injected'))return false
    }
   }
   return true
  }))
  await scans(page)
  console.log('PASS: install event, lazy regional models, offline reload, private share and escaped input')
 }finally{await browser?.close();server.close()}
}
async function scans(page,sample){
  const paper=await QR.toBuffer(require('./merchant-fixtures.json')[0],{width:480})
  await page.setInputFiles('#qr',{name:'merchant.png',mimeType:'image/png',buffer:paper})
  await page.waitForSelector('#signals li:has-text("₹49.50")')
  assert.match(await page.textContent('#directive'),/Merchant QR/)
  assert.ok(await page.evaluate(()=>document.querySelector('#compare').open))
  // A large compressed photograph with contrast loss, rotation and paper margins.
  const photo=await page.evaluate(async data=>{
   const img=new Image()
   img.src='data:image/png;base64,'+data
   await img.decode()
   const c=document.createElement('canvas')
   c.width=3264;c.height=2448
   const ctx=c.getContext('2d')
   ctx.fillStyle='#eee';ctx.fillRect(0,0,c.width,c.height)
   ctx.translate(1632,1224);ctx.rotate(.16);ctx.globalAlpha=.75
   ctx.drawImage(img,-800,-800,1600,1600)
   return c.toDataURL('image/jpeg',.65).split(',')[1]
  },paper.toString('base64'))
  await page.click('#clear')
  await page.setInputFiles('#qr',{name:'paper.jpg',mimeType:'image/jpeg',buffer:Buffer.from(photo,'base64')})
  await page.waitForSelector('#signals li:has-text("₹49.50")')
  if(!phone)assert.ok(await page.evaluate(()=>decodedPixels>0&&decodedPixels<=1200000))
  console.log('PASS: 8 MP merchant photo')
  const image=await QR.toBuffer('upi://pay?pa=demo@fictional.invalid&am=6')
  await page.setInputFiles('#qr',{name:'fixture.png',mimeType:'image/png',buffer:image})
  await page.waitForSelector('#level:has-text("Payment details")')
  const imageText=await page.evaluate(()=>{
   const canvas=document.createElement('canvas');canvas.width=800;canvas.height=160
   const ctx=canvas.getContext('2d')
   ctx.fillStyle='white';ctx.fillRect(0,0,800,160)
   ctx.fillStyle='black';ctx.font='bold 64px Arial';ctx.fillText('SEND OTP NOW',40,100)
   return canvas.toDataURL().split(',')[1]
  })
  await page.setInputFiles('#photo',{name:'text.png',mimeType:'image/png',buffer:Buffer.from(imageText,'base64')})
  await page.waitForSelector('#level:has-text("High concern")',{timeout:90000})
  assert.match(await page.inputValue('#msg'),/OTP/i)
  await require('./phone-check').alternate(page,Buffer.from(photo,'base64'),Buffer.from(imageText,'base64'),sample)
  await require('./regional-test')(page)
  await page.waitForFunction(()=>document.querySelector('#panel').getAttribute('aria-busy')!=='true')
  assert.equal(page.workers().length,0)
  console.log('PASS: offline QR, OCR and worker cleanup')
}
run().catch(e=>{console.error(phone?'Phone check failed. Check the authorized test connection and last completed stage.':e);process.exitCode=1})
