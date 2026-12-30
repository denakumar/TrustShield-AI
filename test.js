const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const html=fs.readFileSync('index.html','utf8')
const elements={}
for(const [,id] of html.matchAll(/ id="(\w+)"/g))elements[id]={focus(){},replaceChildren(){},append(){}}
const c={document:{getElementById:id=>elements[id],createElement:()=>({})}}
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
