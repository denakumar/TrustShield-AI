// Run with an extracted UCI SMSSpamCollection file outside the repository.
const fs=require('node:fs'),vm=require('node:vm')
const ctx={}
vm.runInNewContext(fs.readFileSync(__dirname+'/index.html','utf8').split('<script id="engine">')[1].split('</script>')[0],ctx)
function external(raw,analyze){
 const rows=raw.trimEnd().split(/\r?\n/).map(s=>{
 const i=s.indexOf('\t')
 if(!['spam','ham'].includes(s.slice(0,i)))throw Error('Invalid label')
 return [s.slice(0,i)==='spam',s.slice(i+1)]
 })
 if(rows.length!==5574)throw Error('Expected UCI SMS Spam Collection v1')
 const clean=new Map()
 for(const r of rows)clean.set(r[1],r)
 const percent=(a,b)=>(100*a/b).toFixed(1)+'%'
 const lines=['# External SMS screening · v0.5.0','','Source: Almeida and Hidalgo, [SMS Spam Collection](https://doi.org/10.24432/C5CC84), UCI, CC BY 4.0. Tested without retraining. Only aggregate results are published.','','Spam is the positive label. This older English dataset includes advertising and does not identify confirmed fraud. These figures cannot measure protection against current Indian payment scams. The unique subset keeps the last label per exact message.','','| Sample | Threshold | Spam flagged | Spam missed | Ordinary flagged | Ordinary unflagged | Precision | Recall | False alarm rate |','|---|---|---:|---:|---:|---:|---:|---:|---:|']
 for(const [sample,data] of [['All',rows],['Unique',[...clean.values()]]]){
 const scores=data.map(([spam,msg])=>{const a=analyze(msg);return [spam,a.high,Boolean(a.flags.length)]})
 for(const k of [1,2]){
 const n=(s,p)=>scores.filter(r=>r[0]===s&&r[k]===p).length
 const a=n(true,true),b=n(true,false),c=n(false,true),d=n(false,false)
 lines.push('| '+[sample+' ('+data.length+')',k===1?'High':'Any',a,b,c,d,percent(a,a+c),percent(a,a+b),percent(c,c+d)].join(' | ')+' |')
 }
 }
 return lines.join('\n')+'\n'
}
if(!process.argv[2])throw Error('Pass the path to the extracted SMSSpamCollection file')
process.stdout.write(external(fs.readFileSync(process.argv[2],'utf8'),ctx.analyze))
