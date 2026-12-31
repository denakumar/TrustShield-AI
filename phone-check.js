// Use only with a dedicated, already authorized Android test phone running Chrome.
const {execFileSync}=require('node:child_process')
const assert=require('node:assert/strict')
function adb(...args){
 return execFileSync('adb',args,{encoding:'utf8',timeout:15000,stdio:['ignore','pipe','pipe']}).trim()
}
function pss(output){
 const values=[...output.matchAll(/TOTAL PSS:\s*(\d+)/g)].map(m=>Number(m[1]))
 return values.length?values.reduce((a,b)=>a+b,0):null
}
async function onPhone(port,run){
 let forward,reverse,browser,page
 try{
  if(adb('get-state')!=='device')throw Error()
  forward=adb('forward','tcp:0','localabstract:chrome_devtools_remote')
  if(!/^\d+$/.test(forward))throw Error()
  adb('reverse','--no-rebind','tcp:'+port,'tcp:'+port)
  reverse=true
  browser=await require('playwright').chromium.connectOverCDP('http://127.0.0.1:'+forward,{timeout:15000})
  page=await browser.contexts()[0].newPage()
  assert.ok(await page.evaluate(()=>/Android/.test(navigator.userAgent)))
  const samples=[]
  const sample=()=>{
   try{
    const value=pss(adb('shell','dumpsys','meminfo','--package','com.android.chrome'))
    if(value!==null)samples.push(value)
   }catch{ /* Some phone builds restrict memory reports. */ }
  }
  sample()
  await run(page,sample)
  console.log('Chrome package PSS samples in KiB, before and after scans:',samples.length===11?samples:'unavailable')
 }finally{
  await page?.close().catch(()=>{})
  await browser?.close().catch(()=>{})
  if(reverse)try{adb('reverse','--remove','tcp:'+port)}catch{console.warn('Check adb reverse cleanup')}
  if(forward)try{adb('forward','--remove','tcp:'+forward)}catch{console.warn('Check adb forward cleanup')}
 }
}
async function alternate(page,photo,text,sample=()=>{}){
 await page.selectOption('#imageLanguage','eng')
 const qr={name:'paper.jpg',mimeType:'image/jpeg',buffer:photo}
 const ocr={name:'fixture.png',mimeType:'image/png',buffer:text}
 for(let i=0;i<10;i++){
  await page.click('#clear')
  const started=Date.now()
  if(i===4)await page.setInputFiles('#photo',ocr)
  if(i%2){
   await page.setInputFiles('#photo',ocr)
   await page.waitForSelector('#level:has-text("High concern")',{timeout:90000})
   assert.ok(/OTP/i.test(await page.inputValue('#msg')))
  }else{
   await page.setInputFiles('#qr',qr)
   await page.waitForSelector('#signals li:has-text("₹49.50")',{timeout:90000})
   assert.ok(await page.inputValue('#msg')===require('./merchant-fixtures.json')[0])
  }
  assert.equal(page.workers().length,0)
  console.log('PASS: alternating scan',i+1,Date.now()-started,'ms')
  sample()
 }
}
module.exports={alternate,onPhone,pss}
