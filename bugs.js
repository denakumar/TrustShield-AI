const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync(process.argv[2]||'index.html','utf8')
const ui={}
for(const [,id] of html.matchAll(/ id="(\w+)"/g))ui[id]={focus(){},setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]},replaceChildren(){},append(){},value:''}
const c={URLSearchParams,document:{documentElement:{},getElementById:id=>ui[id],createElement:()=>({})},location:{protocol:'https:'}}
for(const [,code] of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))vm.runInNewContext(code,c)
let failed=0
function check(ok,label){console.log(ok?'PASS':'FAIL',label);if(!ok)failed++}
const bad=['Download this APK to update your SBI YONO: sbi-kyc.apk','Earn 5000 daily by liking YouTube videos. Contact on Telegram @earnfast','I sent 5000 to you by mistake, please return it to this number','Share 0TP now','Sh@re O.T.P with me','S H A R E  O T P','This is CBI officer. A parcel in your name contains drugs. You are under digital arrest. Stay on video call']
bad.forEach((s,i)=>check(c.analyze(s).high,'high risk '+(i+1)))
;['Please send the parcel tracking code','I will send you the wifi password later','Interview scheduled for the software job on Monday'].forEach((s,i)=>check(!c.analyze(s).flags.length,'routine context '+(i+1)))
;[['my password is hunter2',/hunter2/],['bit.ly/abc',/bit\.ly/],['My name is Ravi Kumar, live at 12 Anna Nagar Chennai',/Ravi|Kumar|Anna|Chennai/]].forEach(([s,re],i)=>check(!re.test(c.analyze(s).masked),'masked '+(i+1)))
const upi='upi://pay?pa=shop@okaxis&pn=Shop&cu=INR'
for(const extra of ['','&am=']){
 try{check(!c.payment(upi+extra).warnings.length,'open amount '+(extra||'omitted'))}catch{check(false,'open amount '+(extra||'omitted'))}
}
for(const [expected,val] of [['₹100',100],['1,000',1000],['₹1,00,000.50',100000.5]]){
 try{check(!c.payment(upi+'&am='+val,'',expected).warnings.length,'amount '+expected)}catch{check(false,'amount '+expected)}
}
for(const a of ['1,00','1,2,3','₹','5e2','1,000,'])assert.throws(()=>c.payment(upi,'',a))
const language=n=>{ui.language.value=n;ui.language.onchange()}
async function run(){
 const input=()=>({files:[{}]})
 c.extract=async()=> 'https://sbi-kyc-update.example.invalid/login'
 await c.readFile(input(),true)
 check(ui.level.textContent==='High concern','web QR routes directly to screening')
 ui.msg.value='keep my input'
 c.extract=async()=>{throw Error('No readable QR')}
 await c.readFile(input(),true)
 check(ui.msg.value==='keep my input','preserve input')
 ui.clear.onclick()
 let complete;c.extract=()=>new Promise(resolve=>complete=resolve)
 const pending=c.readFile(input(),false)
 await new Promise(resolve=>setImmediate(resolve))
 language(1);complete({text:'Send OTP',confidence:92});await pending
 check(ui.msg.value==='Send OTP'&&ui.level.textContent==='அதிக ஆபத்து','pending OCR language change')
 ui.no.onclick();language(2);ui.no.onclick()
 check(ui.answer.textContent.includes('1/1')&&ui.no.disabled,'answer counted once')
 ui.clear.onclick();ui.scan.onclick()
 check(/संदेश/.test(ui.advice.textContent),'Hindi empty message')
 language(0)
 c.extract=async()=>({text:'Team lunch tomorrow',confidence:36})
 await c.readFile(input(),false)
 check(ui.panel['data-state']==='check'&&ui.advice.textContent.includes('Some words'),'uncertain OCR prompts review')
 language(2)
 check(ui.panel['data-state']==='check'&&ui.advice.textContent.includes('छूट'),'review survives language switch')
 ui.msg.oninput();ui.scan.onclick()
 check(ui.panel['data-state']==='none','review cleared on manual correction')
 c.extract=async()=>({text:'Send OTP now',confidence:20})
 await c.readFile(input(),false)
 check(ui.panel['data-state']==='high','uncertain OCR never downgrades risk')
 ui.clear.onclick()
 check(ui.msg.value===''&&ui.panel['data-state']==='idle','clear after OCR')
 let activeWorkers=0,peakWorkers=0
 c.extract=async()=>{
  activeWorkers++
  peakWorkers=Math.max(peakWorkers,activeWorkers)
  await new Promise(resolve=>setImmediate(resolve))
  activeWorkers--
  return {text:'Send OTP',confidence:91}
 }
 const first=c.readFile(input(),false)
 await new Promise(resolve=>setImmediate(resolve))
 const second=c.readFile(input(),false)
 await Promise.all([first,second])
 check(peakWorkers===1&&activeWorkers===0,'OCR jobs never overlap')
 const previous=c.readFile(input(),false)
 await new Promise(resolve=>setImmediate(resolve))
 const next=c.readFile(input(),true)
 await Promise.all([previous,next])
 check(peakWorkers===1&&activeWorkers===0,'QR waits for OCR cleanup')
 if(failed)process.exitCode=1
}
run().catch(e=>{console.error(e);process.exitCode=1})
