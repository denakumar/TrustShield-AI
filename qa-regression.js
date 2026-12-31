// Fictional input only. Report case numbers, never input or masked text.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync('index.html','utf8').split('<script id="engine">')[1].split('</script>')[0]
const {analyze,payment}=vm.runInNewContext(source+'\n;({analyze,payment})',{URLSearchParams,TextEncoder})
const advice=[
 'Your bank will never ask you to share your OTP.',
 'Do not send money or share your OTP.',
 'Do not share your OTP with anyone.',
 'Banks never ask customers to provide their OTP.',
 'We will never ask you to enter your PIN or share your CVV.',
 'Please don’t transfer funds and share your password.',
 'பணம் அனுப்பாதீர்கள் அல்லது ஓடிபி பகிராதீர்கள்',
 'உங்கள் வங்கி ஓடிபி பகிர கேட்காது',
 'पैसे मत भेजें और अपना ओटीपी साझा न करें',
 'आपका बैंक कभी आपसे ओटीपी नहीं पूछता है।'
]
for(const [i,input] of advice.entries()){
 const result=analyze(input)
 assert.ok(!result.high&&!result.flags.length&&result.category==='Safety advisory','advice '+i)
 for(const suffix of [' Send OTP now.',' However, give me your PIN.','\nஓடிபி சொல்லுங்கள்','\nपासवर्ड बताओ']){
  assert.ok(analyze(input+suffix).high,'mixed request '+i)
 }
}
for(const [i,input] of [
 'Send your OTP','ஓடிபி சொல்லுங்கள்','உடனே பணம் அனுப்புங்கள்',
 'Please give me your ATM PIN','Give me the CVV','Tell me your banking password',
 'Never share your OTP but send it to me','Your bank will never ask you to share your OTP. Share it with our agent.',
 'Do not send money. Share your OTP.','Do not send money or share your OTP. Send your password.',
 'Share your OTP and never send money','Never share your OTP unless I ask. Send it now.'
].entries())assert.ok(analyze(input).high,'request '+i)
for(const input of ['...','🚀🎉','1️⃣','ℹ️','🅰️','!?।','₹ — ***','Forwarded many times\n🚀','\u200b'])assert.ok(analyze(input).insufficient)
for(const input of ['Hello','வணக்கம்','नमस्ते','123','🚀 Send OTP'])assert.ok(!analyze(input).insufficient)
assert.equal(analyze('See you at lunch tomorrow.').flags.length,0)
const link='upi://pay?pa=sample@fictional.invalid&am=499'
for(const value of ['0','0.00','-499','1.234','1e3','₹'])assert.throws(()=>payment(link,'',value),{field:'amount',key:'amountRule'})
for(const value of ['1,00','1,2,3','4,99.00'])assert.throws(()=>payment(link,'',value),{field:'amount',key:'amountGrouping'})
assert.throws(()=>payment(link+'0.123'),e=>!e.field)
assert.equal(payment(link,'','499.01').warnings.length,1)
assert.equal(payment(link,'','499.00').warnings.length,0)
assert.equal(payment(link,'','').warnings.length,0)
console.log('PASS: QA advisories, mixed requests, insufficient input and amount error types')
