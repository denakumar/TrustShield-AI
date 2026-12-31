const assert=require('node:assert/strict')
module.exports=async function workshop(page){
 await page.setViewportSize({width:320,height:750})
 await page.fill('#msg','PrivateFixture')
 await page.evaluate(()=>{
  Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.fixtureLink=text}}})
  window.print=()=>{window.fixturePrint=document.body.innerText}
 })
 await page.click('#copySite')
 assert.equal(await page.evaluate(()=>window.fixtureLink),'https://denakumar.github.io/TrustShield-AI/')
 for(const language of ['1','2','0']){
  await page.selectOption('#language',language)
  await page.click('#about')
  await page.click('#contact')
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.click('#about')
  await page.click('#contact')
  await page.click('#teach')
  for(let step=1;step<=3;step++){
   assert.ok(await page.isVisible('#stage'))
   assert.ok(await page.evaluate(()=>document.querySelector('#stage').scrollWidth<=document.querySelector('#stage').clientWidth))
   assert.ok(!(await page.innerText('#stage')).includes('PrivateFixture'))
   await page.click('#reveal')
   assert.ok(await page.innerText('#lesson'))
   await page.keyboard.press('Enter')
  }
  assert.ok(await page.isHidden('#printAward'))
  for(const key of ['no','next','yes','next','no'])await page.click('#'+key)
  assert.ok(await page.isVisible('#stage #printAward'))
  await page.emulateMedia({media:'print'})
  await page.click('#printAward')
  const printed=await page.evaluate(()=>window.fixturePrint)
  assert.ok(printed.includes(await page.textContent('#awardTitle')))
  assert.ok(!printed.includes('PrivateFixture'))
  await page.emulateMedia({media:'screen'})
  await page.keyboard.press('Escape')
  await page.waitForSelector('#resources #academy')
  assert.equal(await page.inputValue('#msg'),'PrivateFixture')
 }
 console.log('PASS: localized group demo, quiz, private certificate and public link')
}
