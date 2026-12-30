// Synthetic camera view of a square QR tilted away from the viewer.
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const jsQR=require('jsqr'),QR=require('qrcode')
const html=fs.readFileSync('index.html','utf8')
const context={jsQR}
vm.runInNewContext(html.slice(html.indexOf('function rectifyQR'),html.indexOf('// Run expensive pixel')),context)
const width=640,height=540
const sample='upi://pay?pa=sample@fictional.invalid&am=31'
function tilt(ratio,value=sample){
 const {modules}=QR.create(value,{errorCorrectionLevel:'H'})
 const pixels=new Uint8ClampedArray(width*height*4).fill(255)
 for(let y=0;y<460;y++){
  const t=y/460,span=ratio+(1-ratio)*t
  const row=Math.floor(t/span*modules.size)
  for(let x=0;x<width;x++){
   const col=Math.floor(((x-320)/(560*span)+0.5)*modules.size)
   if(col<0||col>=modules.size||!modules.get(row,col))continue
   const offset=((y+40)*width+x)*4
   pixels[offset]=pixels[offset+1]=pixels[offset+2]=0
  }
 }
 return pixels
}
module.exports={width,height,tilt}
if(require.main===module){
 let recovered=0
 for(const ratio of [.3,.35,.4,.45,.5,.55,.6,.65,.7,.8]){
  const data=tilt(ratio)
  const direct=jsQR(data,width,height)
  const corrected=context.rectifyQR(data,width,height)
  assert.ok(corrected?.data===sample)
  if(!direct)recovered++
 }
 assert.ok(recovered>0)
 const merchant=require('./merchant-fixtures.json')[0]
 for(const ratio of [.5,.65,.8]){
  const pixels=tilt(ratio,merchant)
  const result=jsQR(pixels,width,height)||context.rectifyQR(pixels,width,height)
  assert.equal(result?.data===merchant,true)
 }
 console.log('PASS: 3 tilted merchant QR views')
 assert.equal(context.rectifyQR(new Uint8ClampedArray(40*40*4).fill(255),40,40),null)
 assert.equal(context.rectifyQR(new Uint8ClampedArray(40*40*4),40,40),null)
 console.log('PASS: 10 synthetic perspective angles, '+recovered+' extra decodes and two blank images')
}
