const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync('index.html','utf8')
const elements={}
for(const [,id] of html.matchAll(/ id="(\w+)"/g))elements[id]={focus(){},setAttribute(k,v){this[k]=v},replaceChildren(){},append(){}}
const c={URLSearchParams,document:{getElementById:id=>elements[id],createElement:()=>({})}}
for(const [,code] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))vm.runInNewContext(code,c)
for(const [s,n] of [['Hello',0],['Never share your OTP',0],['Share OTP',1],['OTP sollunga',1],['ओटीपी भेजें',1],['ஓடிபி சொல்லுங்கள்',1],['pay now',1],['job offer pay immediately',3],['https://example.invalid',1],['send O\u200bTP',1],['Never share OTP. Send OTP',1],['lottery',1]])assert.equal(c.analyze(s).flags.length,n,s)
for(const s of ['0000 0000 0000','ABCDE1234F','a@example.invalid','https://example.invalid/test','000-000-0000'])assert.match(c.analyze(s).masked,/^\[\w+\]$/)
for(const k of ['bank','job','ta']){
 elements[k].onclick();elements.scan.onclick();assert.equal(elements.level.textContent,'High concern')
}
elements.msg.oninput();assert.equal(elements.masked.value,'');assert.ok(elements.privacy.hidden)
elements.clear.onclick();elements.scan.onclick();assert.equal(elements.advice.textContent,'Enter a message first.')
console.log('PASS: 12 signal cases, 5 masking cases, 3 demo flows, edit reset and empty input')
assert.equal(c.analyze('password: fictional').masked,'password [hidden]'); console.log('PASS: labelled secret masking')

const base='upi://pay?pa=demo%40fictional.invalid&pn=Test&cu=INR'
const link=base+'&am=99.50'
assert.equal(c.payment(link,'demo@fictional.invalid','99.5').warnings.length,0)
assert.equal(c.payment(link,'other@fictional.invalid','9').warnings.length,2)
assert.equal(c.payment(base).warnings.length,0)
for(const s of ['&pa=sub@bank','&AM=10','&pn=X','&am=1','&x=%xx','#test','&p%61=foo@bar'])assert.throws(()=>c.payment(link+s))
for(const s of ['0','-1','NaN','1e6','1.234','   '])assert.throws(()=>c.payment(base+'&am='+s))
for(const s of ['https://example.invalid','upi://pay?pa=test','upi://pay?pa=x@y&cu=USD'])assert.throws(()=>c.payment(s))
for(const s of ['CVV: 123','Name: Fictional Tester','DOB: 01/01/2000','१२३४५६७८९०','+91 (000) 000-0000',link])assert.ok(!c.analyze(s).masked.includes(s.split(' ').pop()))
elements.upi.onclick();assert.equal(elements.level.textContent,'Payment warning')
elements.clear.onclick();assert.equal(elements.amount.value,'')
console.log('PASS: payment validation, mismatches, extended masking and reset')
async function delayed(){
 c.location={protocol:'http:'}
 let finish
 c.extract=()=>new Promise(resolve=>finish=resolve)
 const pending=c.readFile({files:[{}]},false)
 await new Promise(resolve=>setImmediate(resolve))
 elements.clear.onclick();finish('late result');await pending
 assert.equal(elements.msg.value,'')
 console.log('PASS: discarded stale OCR result')
}

assert.ok(c.analyze('double money crypto').flags.some(x=>x.startsWith('Model')))
assert.equal(c.analyze('team lunch tomorrow').flags.length,0)
assert.equal(c.analyze('team lunch tomorrow. send OTP').high,true)
assert.equal(c.analyze('wallet wallet wallet').flags.length,0)
assert.ok(c.learned('பணம் இரட்டிப்பு').length)
assert.ok(c.learned('पैसा दोगुना').length)
c.document.documentElement={}
for(const [i,result] of ['High concern','அதிக ஆபத்து','अधिक जोखिम'].entries()){
 elements.msg.value='Send OTP 000000'
 elements.language.value=i;elements.language.onchange()
 assert.equal(elements.level.textContent,result)
 elements.family.onclick()
 assert.ok(elements.summary.value&&!elements.summary.value.includes('000000'))
 elements.voice.onclick();assert.ok(elements.audioStatus.textContent);assert.equal(elements.audioGuide.hidden,false)
 elements.clear.onclick();assert.equal(elements.summary.value,'')
}
for(const id of ['no','yes','no']){
 elements[id].onclick();assert.match(elements.answer.textContent,/✓/)
 elements.next.onclick()
}
assert.match(elements.prompt.textContent,/^1 \/ 3/)
console.log('PASS: model, language selection, safe family draft, voice fallback and quiz')

for(const input of ['ஓடிபி சொல்ல வேண்டாம்','ओटीपी मत भेजना','OTP solla koodathu','Never provide your PIN']){
 assert.equal(c.analyze(input).high,false,input)
}
for(const input of ['Never share a code. Send me your PIN','Forward this verification code','ரகசிய எண்ணை சொல்லவும்','पासवर्ड बताओ','OTP anupunga']){
 assert.equal(c.analyze(input).high,true,input)
}
assert.equal(c.analyze('Deposit successfully credited').flags.length,0)
assert.equal(c.analyze('Pay now').high,false)
console.log('PASS: multilingual requests, negated advice and receipt context')

for(const s of ['I lost my phone, please send rent','புதிய எண் அவசர உதவி வேண்டும்','नए नंबर से बोल रहा हूं मदद करो','pudhu number kaasu kudu'])assert.ok(c.analyze(s).high)
assert.equal(c.analyze('Here is my new number').high,false)
const promo=c.analyze('Free mobile ringtone text club weekly optout')
assert.ok(promo.flags.some(s=>s.startsWith('Possible bulk')))
assert.equal(promo.high,false)
console.log('PASS: identity changes and separate promotional signal')
delayed().catch(e=>{console.error(e);process.exitCode=1})
// The former 8-by-3 INT8 matrix has only 256 possible binary inputs.
for(let mask=0;mask<256;mask++){
 const x=Array.from({length:8},(_,i)=>(mask>>i)&1)
 assert.deepEqual(Array.from(c.similarity(x)),[3*x[0]+4*x[1]+x[2],3*x[3]+4*x[4]+x[5],4*x[6]+3*x[7]])
}
console.log('PASS: 256 binary vectors match the original intent matrix')
