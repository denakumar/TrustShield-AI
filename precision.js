const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict')
const ctx={URLSearchParams}
vm.runInNewContext(fs.readFileSync('index.html','utf8').split('<script id="engine">')[1].split('</script>')[0],ctx)
const {analyze,payment,stem,otsu}=ctx
for(const s of ['Join us for a free workshop on how to avoid lottery scams.','The software release has an urgent bug fix.','Kindly pay for the coffee we shared on Monday.','இன்று மின் கட்டணம் செலுத்த கடைசி நாள்.','बिजली बिल की अंतिम तिथि कल है','Do not send OTP','I will send OTP'])assert.equal(analyze(s).flags.length,0,s)
for(const s of ['To receive money scan this QR','Enter your UPI PIN to get the refund','Approve collect to receive funds','Na police pesuren unga savings enakku mathunga','Mum I broke my phone can you cover rent using this number','நான் உங்கள் நண்பன் புதிய எண் அவசர உதவி வேண்டும்','Naan un akka pudhu number idhu ticket book panni kudu','दोस्त नया नंबर है पैसे भेजिएगा','CBI pesuren video call-la irunga','Cyber awareness workshop on scams. Send OTP now'])assert.ok(analyze(s).high,s)
for(const s of ['Avoid lottery scams https://example.invalid','Pay for coffee at https://example.invalid','Electricity disconnected within 2 hours','Kindly remit the advance'])assert.ok(analyze(s).flags.length,s)
assert.notEqual(analyze('Never enter UPI PIN to receive money').category,'UPI reversal/receive scam')
for(const word of ['பணத்தை','பணமாக','பணத்திற்கு','பணமும்'])assert.equal(stem(word),'பணம்')
for(const word of ['भेजो','भेजें','भेजिएगा'])assert.equal(stem(word),'भेज')
const base='upi://pay?pa=sample@ybl&pn='
assert.equal(payment(base+'Shop&mode=02').warnings.length,0)
for(const params of ['SBI%20Support','Shop&mode=11','Shop&action=collect','Shop&mandate=yes'])assert.ok(payment(base+params).warnings.length)
assert.deepEqual([...otsu(Uint8ClampedArray.from([32,32,32,255,61,61,61,255]))],[0,0,0,255,255,255,255,255])
console.log('PASS: precision, UPI, impersonation, language and thresholding')

const personal='+91 90000 00000'
const blocked='Your SBI account is blocked'
assert.equal(analyze(blocked,personal).category,'Sender mismatch')
assert.equal(analyze(blocked,'AD-HDFCBK').high,false)
assert.equal(analyze('The SBI branch opens tomorrow',personal).high,false)
assert.equal(analyze(blocked+' '+personal).category!=='Sender mismatch',true)
for(const [category,text] of [
 ['Traffic fine scam','Pay e-challan at https://parivahan.apk'],
 ['Traffic fine scam','Unpaid traffic fine at https://example.gov.in.invalid'],
 ['SIM takeover','Airtel SIM deactivation. Forward this SMS to 121'],
 ['Trading group scam','Join a VIP pre-IPO WhatsApp group for guaranteed profit'],
 ['Blackmail','Pay now or I will send your morphed video to your contacts'],
 ['Phishing','https://ѕbі.co.in'],
 ['Phishing','sbl.co.in'],
 ['Phishing','https://onlinesbi-kyc-verification.invalid'],
 ['Phishing','K.Y.C renewal at rb.gy/example'],
 ...['top','xyz','club','live','work','vip','apk','cfd'].map(t=>['Phishing','bank.'+t])
]){
 const result=analyze(text)
 assert.equal(result.category,category)
 assert.equal(result.high,true)
}
assert.notEqual(analyze('Check traffic fine at https://echallan.parivahan.gov.in').category,'Traffic fine scam')
assert.equal(analyze('Never forward an eSIM message to 121').high,false)
assert.equal(analyze('Visit the book club at books.club').high,false)
for(const params of ['Shop&asym=Y','Shop&recurrence=RULE%3DMONTHLY','Shop&tr=','Shop&url=https%3A%2F%2Fbank.top'])assert.ok(payment(base+params).warnings.length)
assert.equal(payment(base+'Shop&tr=TEST').reference,'TEST')
assert.ok(payment('upi://pay?pa=9000000000@sbi&pn=Government').warnings.length)
console.log('PASS: sender, fine, SIM, investment, blackmail, domain and mandate checks')
require('./scenario-test')
const recurring=payment(base+'Demo&recurrence=RULE%3DMONTHLY','','',true)
assert.ok(recurring.warnings.some(s=>s.startsWith('One-time')))
assert.ok(recurring.warnings.some(s=>s.startsWith('Monthly')))
assert.equal(payment(base+'Demo&recurrence=ONCE&autopay=N','','',true).warnings.length,0)
assert.equal(payment('upi://pay?pa=demo@billdesk&pn=Electricity%20Board').warnings.length,0)
assert.ok(payment('upi://pay?pa=demo@fictional.invalid&pn=Electricity%20Board').warnings.length)
assert.throws(()=>payment(base+'Demo&%20am=1'))
for(const text of ['sbi.co.in.invalid','kyc at bit[.]ly/demo','https://sbi。co。in.invalid'])assert.equal(analyze(text).high,true)
assert.equal(analyze('A photography event at workshop.club').high,false)
console.log('PASS: recurring terms, payment fields and domain boundaries')
require('./release-test')
require('./v11-test')
require('./field-test')
require('./notice-test')
require('./qa-regression')
