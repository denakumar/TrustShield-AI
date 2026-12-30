const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8')
const load=code=>vm.runInNewContext(code+'\nanalyze')
const prev=load(read('baseline-v06.js')),current=load(read('index.html').split('<script id="engine">')[1].split('</script>')[0])
const examples=require('./examples.json')
function report(rows,fn){
 let hit=0,fp=0,tp=0,neg=0,correct=0
 rows.forEach(([label,msg],i)=>{
 const r=fn(msg),pos=label!=='Legitimate',warn=!!r.flags.length
 if(pos){tp++;if(warn)hit++}else{neg++;if(warn)fp++}
 if(pos?r.category===label:!warn)correct++
 else if(fn===current)console.log('Mismatch',i+1,label,r.category)
 })
 console.log({hit,tp,fp,neg,correct})
 return correct
}
report(examples,prev)
assert.equal(report(examples,current),32)
const separate=require('./challenge.json')
assert.equal(new Set([...examples,...separate].map(r=>r[1].normalize('NFKC').toLowerCase())).size,72)
console.log('Separate synthetic comparison')
report(separate,prev)
assert.ok(report(separate,current)>=34)
for(const msg of ['Urgent software update. Share OTP now','Send your password to pay for lunch','Transfer lunch money at https://unknown.invalid']){
 assert.ok(current(msg).flags.length)
}
