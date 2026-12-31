const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const server=require('./server')
async function run(){
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
 let browser
 try{
  browser=await chromium.launch(process.env.TRUSTSHIELD_BROWSER==='chrome'?{channel:'chrome'}:process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{})
  const page=await browser.newPage({viewport:{width:360,height:800}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.name))
  await page.goto('http://127.0.0.1:'+server.address().port)
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
  const violations=new Set()
  async function audit(){
   const results=await page.evaluate(async()=>{
    const options={runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}
    const report=await axe.run(document,options)
    return report.violations.flatMap(rule=>rule.nodes.map(node=>rule.id+' '+node.target.join(' ')))
   })
   results.forEach(id=>violations.add(id))
  }
  await audit()
  // Deterministic voice doubles exercise selection, failure and cancellation without playing audio.
  await page.evaluate(()=>{
   const state=window.fixture={voices:[],queue:[],cancelled:0}
   Object.defineProperty(window,'speechSynthesis',{value:{
    getVoices:()=>state.voices,
    speak:u=>state.queue.push(u),
    cancel:()=>state.cancelled++
   }})
   window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
  })
  const voices=async list=>page.evaluate(list=>{
   fixture.voices=list.map(([lang,localService])=>({lang,localService}))
  },list)
  await page.fill('#msg','Send OTP 000000. PrivateFixture https://example.invalid')
  await page.click('#scan')
  await page.click('#easy')
  await page.click('#slow')
  for(const language of ['1','2']){
   await page.selectOption('#language',language)
   await voices([['en-US',false],['ta-IN',false],['hi-IN',false]])
   await page.focus('#voice');await page.keyboard.press('Enter')
   assert.ok(await page.isHidden('#approx'))
   assert.ok(await page.locator('#audioSteps li').count()>=3)
   // Reproduce a queued toggle delivered after a new keyboard-initiated guide.
   await page.dispatchEvent('#recovery','toggle')
   assert.ok(await page.isVisible('#audioGuide'))
   assert.ok(await page.locator('#audioSteps li').count()>=3)
   await page.click('#recover')
   await page.waitForSelector('#audioGuide',{state:'hidden'})
   await page.click('#recover')
   await voices([['en-US',true],['en-IN',true]])
   const before=await page.evaluate(()=>fixture.queue.length)
   await page.click('#voice')
   assert.ok(await page.isVisible('#approx'))
   assert.equal(await page.evaluate(()=>fixture.queue.length),before)
   await page.click('#approx')
   assert.ok(await page.evaluate(()=>fixture.queue.at(-1).lang==='en-IN'&&fixture.queue.at(-1).rate===0.75))
   await page.evaluate(()=>{
    for(let i=0;i<8&&!document.querySelector('#audioGuide').hidden;i++)fixture.queue.at(-1).onend()
   })
   assert.ok(await page.isHidden('#audioGuide'))
   assert.ok(await page.evaluate(()=>fixture.queue.at(-1).text.includes('one nine three zero')))
   await voices([['en-IN',true],['ta-IN',true],['hi-IN',true]])
   await page.click('#voice')
   assert.equal(await page.evaluate(()=>fixture.queue.at(-1).lang),language==='1'?'ta-IN':'hi-IN')
   await page.evaluate(()=>fixture.queue.at(-1).onerror())
   assert.ok(await page.isVisible('#approx'))
   await page.click('#recover')
   await page.selectOption('#incident','shared')
   await page.click('#voice')
   await audit()
   await page.click('#voice')
   assert.ok(await page.isHidden('#audioGuide'))
   await page.click('#recover')
  }
  await page.selectOption('#language','0')
  await page.click('#voice')
  await page.click('#clear')
  const n=await page.evaluate(()=>fixture.queue.length)
  await page.evaluate(()=>fixture.queue.at(-1).onend())
  assert.equal(await page.evaluate(()=>fixture.queue.length),n)
  assert.ok(await page.evaluate(()=>fixture.cancelled>=3&&fixture.queue.every(u=>u.voice.localService&&!/000000|PrivateFixture|example.invalid/.test(u.text))))
  await page.fill('#msg','🚀🎉')
  await page.click('#scan')
  await audit()
  await page.click('#voice')
  assert.match(await page.evaluate(()=>fixture.queue.at(-1).text),/words or numbers/)
  await page.click('#upi')
  await page.fill('#amount','0')
  await page.click('#scan')
  await audit()
  await page.click('#voice')
  assert.match(await page.evaluate(()=>fixture.queue.at(-1).text),/greater than zero/)
  await page.click('#clear')
  for(const value of ['Hello','Pay now','Send OTP now']){
   await page.fill('#msg',value);await page.click('#scan');await audit()
  }
  await page.emulateMedia({forcedColors:'active',reducedMotion:'reduce'})
  assert.ok(await page.isVisible('#level'))
  assert.ok(await page.isVisible('#urgentCall'))
  assert.deepEqual(errors,[])
  assert.deepEqual([...violations],[])
  console.log('PASS: 8 axe scans, keyboard, forced colors, voice selection, cancellation and privacy')
 }finally{await browser?.close();server.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
