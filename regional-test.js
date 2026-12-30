// Render fictional screenshots with pinned test-only fonts, independent of OS font support.
const fs=require('node:fs'),assert=require('node:assert/strict')
async function regionalTest(page){
 const samples=[
  ['tam+eng','tamil','ஓடிபி சொல்லுங்கள்',/ஓடிபி/],
  ['hin+eng','devanagari','पासवर्ड बताओ',/पासवर्ड/]
 ]
 for(const [language,script,phrase,expected] of samples){
  const font=fs.readFileSync('node_modules/@fontsource/noto-sans-'+script+'/files/noto-sans-'+script+'-'+script+'-400-normal.woff2')
  const png=await page.evaluate(async({data,phrase})=>{
   const bytes=Uint8Array.from(atob(data),x=>x.charCodeAt(0))
   const face=new FontFace('Fixture',bytes.buffer)
   await face.load()
   document.fonts.add(face)
   const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
   canvas.width=1024;canvas.height=200
   ctx.fillStyle='white';ctx.fillRect(0,0,1024,200)
   ctx.fillStyle='black';ctx.font='64px Fixture';ctx.fillText(phrase,40,120)
   document.fonts.delete(face)
   return canvas.toDataURL().split(',')[1]
  },{data:font.toString('base64'),phrase})
  await page.click('#clear')
  await page.selectOption('#imageLanguage',language)
  await page.setInputFiles('#photo',{name:'fictional.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')})
  await page.waitForFunction(()=>document.querySelector('#panel').getAttribute('aria-busy')==='false',null,{timeout:90000})
  assert.ok(expected.test(await page.inputValue('#msg')),script+' recognition')
  assert.equal(await page.textContent('#level'),'High concern')
  console.log('PASS: '+script+' screenshot recognition and warning')
 }
}
module.exports=regionalTest
