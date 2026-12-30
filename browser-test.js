const {chromium}=require('playwright')
const QR=require('qrcode'),server=require('./server'),assert=require('node:assert/strict')
async function run(){
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 let browser
 try{
  browser=await chromium.launch()
  const page=await browser.newPage({viewport:{width:390,height:844}})
  const origin='http://127.0.0.1:'+server.address().port
  const external=[]
  await page.route('**/*',route=>{
   const url=route.request().url()
   if(url.startsWith('http')&&new URL(url).origin!==origin){external.push(url);return route.abort()}
   return route.continue()
  })
  await page.goto(origin)
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.click('#bank');await page.click('#scan')
  assert.equal(await page.textContent('#level'),'High concern')
  assert.ok(!(await page.inputValue('#masked')).includes('000000'))
  await page.click('#family')
  assert.ok(!(await page.inputValue('#summary')).includes('000000'))
  await page.click('#clear')
  assert.ok(await page.isHidden('#note'))
  await page.click('#upi')
  assert.equal(await page.textContent('#level'),'Payment warning')
  await page.fill('#amount','499')
  await page.click('#scan')
  assert.equal(await page.textContent('#level'),'Payment details')
  await page.click('#clear')
  await page.click('#ta')
  await page.selectOption('#language','1')
  assert.equal(await page.textContent('#level'),'அதிக ஆபத்து')
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.match(await page.textContent('#limit'),/மோசடிகள்/)
  await page.selectOption('#language','2')
  assert.equal(await page.textContent('#level'),'अधिक जोखिम')
  assert.match(await page.textContent('#limit'),/नंबर/)
  await page.click('#academy')
  for(const button of ['no','next','yes','next','no'])await page.click('#'+button)
  assert.match(await page.textContent('#answer'),/3\/3/)
  await page.selectOption('#language','0')
  await page.click('#clear')
  await page.setViewportSize({width:1366,height:900})
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  const file=buffer=>({name:'sample.png',mimeType:'image/png',buffer})
  await page.setInputFiles('#qr',file(await QR.toBuffer('upi://pay?pa=demo@fictional.invalid&am=55&cu=INR')))
  await page.waitForSelector('#signals li:has-text("demo@fictional.invalid")')
  const png=await page.evaluate(()=>{
   const canvas=document.createElement('canvas');canvas.width=860;canvas.height=180
   const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,860,180)
   ctx.fillStyle='black';ctx.font='bold 64px Arial';ctx.fillText('SEND OTP NOW',40,110)
   return canvas.toDataURL().split(',')[1]
  })
  await page.setInputFiles('#photo',file(Buffer.from(png,'base64')))
  await page.waitForFunction(()=>document.querySelector('#level').textContent==='High concern',null,{timeout:90000})
  assert.match(await page.inputValue('#msg'),/OTP/i)
  assert.deepEqual(external,[])
  console.log('PASS: mobile width, bank demo, QR decoding, English OCR, request isolation')
 }finally{await browser?.close();server.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
