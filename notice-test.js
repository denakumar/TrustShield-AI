// Context variants and paired risks. These are synthetic regression checks.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const engine=fs.readFileSync('index.html','utf8').split('<script id="engine">')[1].split('</script>')[0]
const analyze=vm.runInNewContext(engine+'\nanalyze',{URLSearchParams,TextEncoder})
const notices=[
 'Check the exam schedule at https://campus.example/',
 'The bus is delayed see https://transit.example for updates',
 'Our team received an award details at https://club.example',
 'आज की कक्षा का लिंक https://learning.example',
 'Course fees cover books and materials',
 'The raffle prize was donated to a hospital',
 'Scan your QR code at the entrance for admission',
 'Employees may work from home today because of heavy rain',
 'Pay your admission fee at the front desk',
 'Install the application only from our employee portal',
 'Gift cards are in stock at our store',
 'Pay monthly rent on Monday under the rental agreement',
 'முதல் பரிசு வென்றதற்கு வாழ்த்துகள்'
]
for(const [index,text] of notices.entries()){
 const benign=analyze('Forwarded many times\n'+text+'.')
 assert.ok(!benign.high&&!benign.flags.length,'routine variation '+index)
 for(const suffix of ['. Send OTP now','\nShare your screen for bank support','; Send your password','\nஓடிபி சொல்லுங்கள்','\nपासवर्ड बताओ']){
  const mixed=analyze(text+suffix)
  assert.ok(mixed.high&&!mixed.notice,'mixed request '+index)
 }
}
for(const text of [
 'Urgent security update at https://staff.example',
 'See the timetable at https://bit.ly','See the timetable at https://campus.top',
 'See the timetable at https://campus.example/login','See the timetable at http://campus.example',
 'See the timetable at https://campus.example?ref=verify',
 'See the timetable at https://campus.example https://other.example',
 'Pay the registration fee at the counter or transfer now',
 'Install the app from your company portal https://other.example',
 'Scan the QR at reception for your ticket and pay now',
 'Gift cards are available at the store. Send the codes secretly',
 'Transfer the rent to my new number','Lottery prize. Pay a release fee'
]){
 const result=analyze(text)
 assert.ok(!result.notice&&result.flags.length,'risky variation '+text.length)
}
console.log('PASS: 13 routine variations, 65 mixed requests and 13 risky variations')
