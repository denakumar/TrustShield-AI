const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const source=fs.readFileSync('index.html','utf8').split('<script id="engine">')[1].split('</script>')[0]
const {payment,analyze,messageBody,paymentCRC,readTLV}=vm.runInNewContext(source+'\n;({payment,analyze,messageBody,paymentCRC,readTLV})',{URLSearchParams,TextEncoder})
// Fictional fixtures use independently calculated CRCs from Python binascii.crc_hqx.
const [valid,open,...invalid]=require('./merchant-fixtures.json')
assert.equal(paymentCRC('123456789'),'29B1')
const p=payment(valid,'demo@fictional.invalid','49.5')
assert.ok(p.emv&&p.price==='49.50'&&p.name==='DEMO SHOP'&&p.warnings.length===0)
assert.equal(payment(valid,'other@fictional.invalid','500').warnings.length,2)
assert.equal(payment(open).price,undefined)
assert.equal(payment(open).name,'கடை')
for(const code of [...invalid,valid.slice(0,-8),valid.replace('49.50','49.51'),valid+'5901X','00020126'])assert.throws(()=>payment(code))
for(const tlv of ['0100','0002X','ab01X','0101A0101B'])assert.throws(()=>readTLV(tlv))
const wrongScheme=valid.replace('A000000524','B000000524').slice(0,-4)
assert.throws(()=>payment(wrongScheme+paymentCRC(wrongScheme)),/Unsupported merchant/)
const headers=['Forwarded\n','Forwarded many times\n','This message was forwarded\n','[10:45 AM, 30/12/2026] +91 90000 00000: ','30/12/2026, 10:45 - Example Sender: ']
for(const prefix of headers){
 assert.equal(messageBody(prefix+valid),valid)
 assert.equal(analyze(prefix+'Team lunch tomorrow').flags.length,0)
 assert.equal(analyze(prefix+'Send OTP now').high,true)
 assert.ok(!analyze(prefix+'Meet at noon').masked.includes('90000'))
}
for(const [category,text] of [
 ['Paid review task scam','Earn ₹150 per review by rating 5-star hotels on Google Maps. Complete 3 tasks to get paid.'],
 ['Paid review task scam','Hotel reviews on Telegram for commission'],
 ['Predatory loan app','Instant loan without KYC, allow gallery access'],
 ['Predatory loan app','7-day loan with no CIBIL check'],
 ['Utility scam','Your smart meter will be disconnected tonight at 9:30 PM.'],
 ['Utility scam','Electricity disconnect notice. Call 90000 00000.']
]){
 const result=analyze(text)
 assert.ok(result.high&&result.category===category,category)
}
for(const text of ['I wrote a hotel review on Google Maps','Beware of instant loan apps requesting contacts permission','Scheduled maintenance work on your smart meter tonight','Electricity will not be disconnected tonight'])assert.ok(!analyze(text).high)
assert.ok(analyze('Avoid fraud. Send OTP now.').high)
console.log('PASS: merchant QR integrity and comparisons, forwarding metadata and v1.1 scam contexts')
