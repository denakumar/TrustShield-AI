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
