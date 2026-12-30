// Generate a printable test page using only fictional local fixtures.
const QR=require('qrcode')
const fs=require('node:fs')
const [fixed,open]=require('./merchant-fixtures.json')
const cases=[
 [fixed,'Fixed amount','Expect DEMO SHOP and ₹49.50.','Enter ₹99 as the expected amount and scan again. Look for a mismatch.'],
 [open,'Open amount','Expect the same UPI ID with no preset amount.','Check that the previous ₹49.50 does not carry over.'],
 [fixed.replace('49.50','49.51'),'Changed amount','Expect a verification warning because the checksum is wrong.','The scanner must not present ₹49.51 as verified payment details.']
]
const lines=[
 '<svg xmlns="http://www.w3.org/2000/svg" width="210mm" height="297mm" viewBox="0 0 840 1188">',
 '<rect width="840" height="1188" fill="white"/>',
 '<g font-family="sans-serif" fill="#11383c">',
 '<text x="52" y="78" font-size="32" font-weight="bold">TrustShield AI  /  Merchant QR checks</text>',
 '<text x="52" y="120" font-size="19" fill="#942117">Fictional codes. Use TrustShield only. Never authorize a payment.</text>',
 '<text x="52" y="158" font-size="17">Print at actual size. Photograph one code at a time. Repeat offline at an angle.</text>'
]
cases.forEach(([value,title,expected,note],i)=>{
 const {modules}=QR.create(value,{errorCorrectionLevel:'M'})
 const y=200+i*294
 lines.push('<path stroke="#aacbc3" d="M52 '+y+'h736"/>')
 const scale=240/(modules.size+8)
 let path=''
 for(let row=0;row<modules.size;row++)for(let col=0;col<modules.size;col++){
  if(modules.get(row,col))path+='M'+(col+4)+' '+(row+4)+'h1v1h-1z'
 }
 lines.push('<path fill="black" shape-rendering="crispEdges" transform="translate(52 '+(y+22)+') scale('+scale+')" d="'+path+'"/>')
 lines.push('<text x="316" y="'+(y+75)+'" font-size="23" font-weight="bold">'+(i+1)+'  '+title+'</text>')
 lines.push('<text x="316" y="'+(y+122)+'" font-size="17">'+expected+'</text>')
 const parts=note.match(/.{1,49}(?: +|$)/g)
 parts.forEach((part,j)=>lines.push('<text x="316" y="'+(y+165+j*27)+'" font-size="16">'+part+'</text>'))
})
lines.push('<text x="52" y="1128" font-size="17">Expected test ID for codes 1 and 2   •   demo@fictional.invalid</text>','</g></svg>')
fs.writeFileSync('merchant-print.svg',lines.join('\n')+'\n')
