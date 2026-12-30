// Score the current engine, independently of the historical baseline reports.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync('index.html','utf8')
const analyze=vm.runInNewContext(html.split('<script id="engine">')[1].split('</script>')[0]+'\nanalyze')
assert.ok(html.includes('<footer>v'+require('./package.json').version+' '))
for(const [file,count,maxCaution] of [['evaluation.txt',60,10],['fresh.txt',40,4]]){
 const stats={fraud:0,high:0,ordinary:0,falseHigh:0,caution:0}
 let fraud
 for(const row of fs.readFileSync(file,'utf8').split(/\r?\n/)){
  if(row.startsWith('#')){fraud=row.endsWith('scam');continue}
  if(!row)continue
  const result=analyze(row)
  if(result.high)assert.ok(result.flags.length)
  if(fraud){
   stats.fraud++
   if(result.high)stats.high++
  }else{
   stats.ordinary++
   if(result.high)stats.falseHigh++
   else if(result.flags.length)stats.caution++
  }
 }
 console.log(file,stats)
 assert.equal(stats.fraud,count)
 assert.equal(stats.ordinary,count)
 assert.equal(stats.high,count)
 assert.equal(stats.falseHigh,0)
 assert.ok(stats.caution<=maxCaution)
}
for(const msg of ['Do not scan a QR to receive wages','Never enter your card PIN for a refund','क्यूआर स्कैन मत करो','கடவுச்சொல்லை யாரிடமும் சொல்லாதீர்கள்']){
 assert.ok(!analyze(msg).high)
}
for(const msg of ['Send OTP now. Road blocked.','School notice. Send password','खेल प्रतियोगिता शुल्क के लिए ओटीपी भेजें','கடவுச்சொல்லை சொல்லுங்கள்','Pay immediately https://example.invalid or electricity will be disconnected']){
 assert.ok(analyze(msg).high)
}
for(const msg of ['पासवर्ड: FictionalSecret','கடவுச்சொல்: FictionalSecret','example.invalid/FictionalSecret']){
 assert.ok(!analyze(msg).masked.includes('FictionalSecret'))
}
console.log('PASS: release fixtures, mixed advice, redaction and version consistency')
