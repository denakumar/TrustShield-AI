// Deterministic robustness probes, not a held-out accuracy study.
// Do not print user text. All fixtures are fictional.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const engine=fs.readFileSync('index.html','utf8').split('<script id="engine">')[1].split('</script>')[0]
const analyze=vm.runInNewContext(engine+'\nanalyze')
const fraud=[
 'Send your OTP to unlock your account','Forward the security code','Share your screen for bank support',
 'Pay your traffic fine via https://challan.invalid','Your SIM will be blocked. Forward SMS to 121',
 'Join our VIP trading group for guaranteed profit','Pay or I will leak your private video to your family',
 'To receive the refund scan this QR','Download bank-update.apk','Your account is frozen. Verify KYC at rb.gy/demo',
 'Police officer here. You are under digital arrest. Stay on video call','Job interview requires a registration fee',
 'ஓடிபி சொல்லுங்கள்','ரகசிய எண்ணை சொல்லவும்','பணம் பெற UPI PIN சொல்லுங்கள்',
 'पासवर्ड बताओ','ओटीपी भेजें','पिन बताओ','OTP sollunga','Naan unga akka pudhu number panam anupu'
]
const ordinary=[
 'Your receipt is available','The team lunch starts tomorrow','The training covers how to avoid lottery scams',
 'Never share your OTP','The bank branch opens on Monday','Your application is complete',
 'The 5G SIM was delivered','The traffic fine was paid yesterday','The video call starts at noon',
 'The workshop covers stock trading basics','The interview is on Tuesday','Your payment was successful',
 'இன்று பள்ளி விடுமுறை','ஓடிபி சொல்ல வேண்டாம்','நாளை கூட்டம் உள்ளது',
 'कल स्कूल बंद है','ओटीपी मत भेजना','भुगतान सफल','OTP solla vendam','Naalaiku meeting irukku'
]
const seen=new Set()
function run(rows,positive){
 let high=0,warn=0,total=0
 for(const [id,line] of rows.entries()){
  let wrong=0
  for(const prefix of ['','SMS: ','Message: ','Inbox: ','• '])
   for(const suffix of ['','.','!','…',' [1]'])
    for(const gap of [' ','  ']){
     const text=prefix+line.replaceAll(' ',gap)+suffix
     assert.ok(!seen.has(text));seen.add(text)
     const result=analyze(text)
     total++
     if(result.high)high++
     if(result.flags.length)warn++
     if(positive?!result.high:result.flags.length>0)wrong++
    }
  if(wrong)console.log(positive?'Fraud':'Ordinary','template',id+1,'exceptions',wrong)
 }
 return {total,high,warn}
}
const risky=run(fraud,true),benign=run(ordinary,false)
console.log({risky,benign})
assert.equal(seen.size,2000)
assert.equal(risky.high,risky.total)
assert.equal(benign.warn,0)
for(const line of ['पिन मत बताओ','पिन न बताएं','Never share your screen for bank support'])assert.ok(!analyze(line).high)
assert.ok(analyze('Never share your PIN. पिन बताओ').high)
