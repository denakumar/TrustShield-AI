const assert=require('node:assert/strict')
async function verify(page){
 const english=await page.title()
 assert.ok(await page.evaluate(()=>['description','og:title','og:description','og:url','og:image'].every(key=>
  document.querySelector('meta[name="'+key+'"],meta[property="'+key+'"]')?.content)))
 await page.focus('#skip')
 await page.keyboard.press('Enter')
 await page.waitForFunction(()=>document.activeElement.id==='scanner')
 await page.keyboard.press('Tab')
 await page.waitForFunction(()=>document.activeElement.id==='paste')
 await page.click('#easy')
 await page.reload()
 assert.equal(await page.getAttribute('#easy','aria-pressed'),'true')
 assert.ok(await page.evaluate(()=>localStorage.length===1&&localStorage.getItem('trustshield:large-text')==='1'))
 await page.click('#easy')
 assert.equal(await page.evaluate(()=>localStorage.length),0)
 for(const [lang,pattern] of [['1',/செய்தி/],['2',/संदेश/]]){
  await page.selectOption('#language',lang)
  assert.match(await page.title(),pattern)
  assert.notEqual(await page.innerText('#skip'),'Skip to scanner')
 }
 await page.selectOption('#language','0')
 assert.equal(await page.title(),english)
 console.log('PASS: metadata, localized page titles, keyboard skip link and large text persistence')
 const scan=async text=>{
  await page.fill('#msg',text)
  await page.click('#scan')
 }
 const state=()=>page.getAttribute('#panel','data-state')
 const heading=()=>page.textContent('#level')
 for(const text of ['Your bank will never ask you to share your OTP.','Do not send money or share your OTP.']){
  await scan(text)
  assert.equal(await state(),'none')
  assert.match(await page.innerText('#advice'),/safety advice/)
  await scan(text+' Send OTP now.')
  assert.equal(await state(),'high')
 }
 for(const text of ['...','🚀🎉']){
  await scan(text)
  assert.equal(await heading(),'Insufficient information')
  assert.equal(await state(),'idle')
  assert.equal(await page.getAttribute('#msg','aria-invalid'),'true')
  assert.ok(await page.isHidden('#privacy')&&await page.isHidden('#emergency'))
 }
 await page.click('#upi')
 assert.equal(await page.getAttribute('#msg','aria-invalid'),null)
 await page.fill('#amount','0')
 await page.click('#scan')
 assert.equal(await heading(),'Invalid expected amount')
 assert.match(await page.innerText('#advice'),/Please enter an amount greater than zero/)
 assert.equal(await page.getAttribute('#amount','aria-invalid'),'true')
 await page.selectOption('#language','1')
 await page.click('#upi')
 await page.fill('#amount','-499')
 await page.click('#scan')
 assert.equal(await page.innerText('#advice'),'தொகை பூஜ்ஜியத்தை விட அதிகமாக இருக்க வேண்டும். அதிகபட்சமாக இரண்டு தசம இடங்கள் மட்டுமே அனுமதிக்கப்படும்.')
 for(const width of [320,360,390]){
  await page.setViewportSize({width,height:800})
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth?[]:
   [...document.querySelectorAll('body *')].filter(n=>n.getBoundingClientRect().right>innerWidth).map(n=>n.id||n.tagName))
  assert.deepEqual(overflow,[])
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 await page.selectOption('#language','2')
 assert.match(await page.innerText('#advice'),/शून्य/)
 await page.selectOption('#language','0')
 await page.fill('#amount','1,00')
 await page.click('#scan')
 assert.match(await page.innerText('#advice'),/commas/)
 await page.fill('#amount','499.01')
 assert.equal(await page.getAttribute('#amount','aria-invalid'),null)
 assert.equal(await state(),'idle')
 await page.click('#scan')
 assert.equal(await heading(),'Payment warning')
 await page.click('#clear')
 await scan('upi://pay?pa=sample@fictional.invalid&am=-5')
 assert.equal(await heading(),'Cannot verify link')
 await page.click('#clear')
 await page.evaluate(()=>Object.defineProperty(navigator,'share',{configurable:true,value:async payload=>{window.sharedFixture=payload}}))
 await scan('Send OTP 000000 to PrivateFixture now')
 await page.click('#family')
 await page.click('#share')
 assert.ok(await page.evaluate(()=>Boolean(window.sharedFixture?.text)&&!/(000000|PrivateFixture)/.test(JSON.stringify(window.sharedFixture))))
 await page.click('#clear')
 console.log('PASS: BUG-01 through BUG-06, localized validation, reset and private family share')
}
module.exports=verify
if(require.main===module){
 const server=require('./server')
 ;(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  try{
   for(const engine of ['firefox','webkit']){
    const browser=await require('playwright')[engine].launch()
    try{
     const page=await browser.newPage({viewport:{width:360,height:800}})
     await page.goto('http://127.0.0.1:'+server.address().port)
     await verify(page)
     console.log('PASS:',engine)
    }finally{await browser.close()}
   }
  }finally{server.close()}
 })().catch(e=>{console.error(e);process.exitCode=1})
}
