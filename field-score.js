// Score redacted, labelled text locally. Never print individual messages or errors from the engine.
const fs=require('node:fs'),vm=require('node:vm')
const source=fs.readFileSync(__dirname+'/index.html','utf8').split('<script id="engine">')[1].split('</script>')[0]
const analyze=vm.runInNewContext(source+'\nanalyze',{URLSearchParams,TextEncoder})
function score(data){
 const seen=new Map(),counts={fraud:[0,0,0],ordinary:[0,0,0]}
 let duplicates=0
 for(const line of data.replace(/^\uFEFF/,'').split(/\r?\n/)){
  if(!line.trim())continue
  const [label,body,...extra]=line.split('\t')
  if(!Object.hasOwn(counts,label)||!body?.trim()||body.length>6000||extra.length)throw Error('Invalid row')
  const key=body.trim()
  if(seen.has(key)){
   if(seen.get(key)!==label)throw Error('Conflicting labels')
   duplicates++
   continue
  }
  seen.set(key,label)
  const result=analyze(key)
  counts[label][result.high?2:result.flags.length?1:0]++
 }
 const rate=(a,b)=>b?Number((100*a/b).toFixed(2)):null
 const [miss,caution,high]=counts.fraud,[clear,review,alarm]=counts.ordinary
 const fraud=miss+caution+high,ordinary=clear+review+alarm
 if(!fraud||!ordinary)throw Error('Both classes required')
 function report(tp,fp){
  return {tp,fp,fn:fraud-tp,tn:ordinary-fp,recallPct:rate(tp,fraud),precisionPct:rate(tp,tp+fp),falseAlarmPct:rate(fp,ordinary)}
 }
 return {version:require('./package.json').version,duplicates,fraud,ordinary,high:report(high,alarm),anyWarning:report(high+caution,alarm+review)}
}
module.exports=score
if(require.main===module){
 try{console.log(JSON.stringify(score(fs.readFileSync(0,'utf8')),null,2))}
 catch{console.error('Scoring stopped. Check labels, conflicting duplicates and text length. Include both classes.');process.exitCode=1}
}
