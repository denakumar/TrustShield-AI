// Dependency-free Chromium test runner. A temporary copy contains only synthetic test inputs.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os')
const {pathToFileURL}=require('node:url'),{spawnSync}=require('node:child_process')
function scenarios(){
 const get=id=>document.getElementById(id)
 function check(ok,label){if(!ok)throw Error(label)}
 const click=id=>get(id).click()
 try{
  check(document.documentElement.scrollWidth<=innerWidth,'horizontal overflow')
  click('bank');click('scan')
  check(get('level').textContent==='High concern','bank')
  check(!get('masked').value.includes('000000'),'mask')
  click('family');check(!get('summary').value.includes('000000'),'family')
  click('clear');check(get('note').hidden&&!get('msg').value,'clear')
  click('upi');check(get('level').textContent==='Payment warning','mismatch')
  get('amount').value='499';click('scan')
  check(get('level').textContent==='Payment details','comparison')
  click('ta');get('language').value='1';get('language').dispatchEvent(new Event('change'))
  check(get('level').textContent==='அதிக ஆபத்து','Tamil')
  click('academy');click('no');click('next');click('yes');click('next');click('no')
  check(get('answer').textContent.includes('3/3'),'quiz')
  check(document.documentElement.scrollWidth<=innerWidth,'Tamil overflow')
  document.title='PASS '+innerWidth
 }catch(error){document.title='FAIL '+error.message}
}
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'trustshield-'))
const file=path.join(dir,'smoke.html')
fs.writeFileSync(file,fs.readFileSync('index.html','utf8').replace('</html>','<script>('+scenarios.toString()+')()</script></html>'))
for(const w of [390,1366]){
 const args=['--headless','--disable-background-networking','--disable-gpu','--no-first-run','--user-data-dir='+path.join(dir,'profile'+w),'--window-size='+w+',900','--dump-dom',pathToFileURL(file).href]
 const out=spawnSync(process.argv[2]||'chromium',args,{timeout:20000,encoding:'utf8',windowsHide:true})
 const result=out.stdout?.match(/<title>(.*?)<\/title>/)?.[1]
 console.log(w,result||out.error?.message||out.stderr?.slice(-300)||out.status)
 if(!result?.startsWith('PASS '))process.exitCode=1
}
