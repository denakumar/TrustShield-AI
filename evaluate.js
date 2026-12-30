const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=file=>fs.readFileSync(file,'utf8')
const ctx={}
vm.runInNewContext(read('index.html').split('<script id="engine">')[1].split('</script>')[0]+'\nthis.training=corpus.flat()',ctx)
const seen=new Set(ctx.training.map(s=>s.toLowerCase())),rows=[]
let lang,label
for(const line of read('evaluation.txt').split(/\r?\n/)){
 if(!line)continue
 if(line.startsWith('# ')){[,lang,label]=line.split(' ');continue}
 assert.ok(['ordinary','scam'].includes(label))
 const key=line.trim().toLowerCase()
 assert.ok(!seen.has(key),'duplicate or training overlap: '+line)
 seen.add(key)
 const result=ctx.analyze(line)
 rows.push({lang,scam:label==='scam',line,high:result.high,any:!!result.flags.length,model:!!ctx.learned(line).length})
}
assert.equal(rows.length,120)
assert.equal(rows.filter(r=>r.scam).length,60)
function pct(n,d){return d?(100*n/d).toFixed(1)+'%':'—'}
console.log('# Synthetic screening results\n\n120 unique messages. Positive means the author labelled the fictional scenario a scam. These examples were written separately from training by the same developer and are not external validation. No synthetic score predicts real-world safety.\n')
console.log('| Trigger | Group | TP | FP | FN | TN | Precision | Recall | False positive rate | Accuracy |\n|---|---|---:|---:|---:|---:|---:|---:|---:|---:|')
for(const k of ['high','any','model']){
 for(const l of ['all',...new Set(rows.map(r=>r.lang))]){
 const subset=rows.filter(r=>l==='all'||r.lang===l)
 const count=(s,p)=>subset.filter(r=>r.scam===s&&r[k]===p).length
 const [a,b,c,d]=[count(true,true),count(false,true),count(true,false),count(false,false)]
 console.log('| '+[k,l,a,b,c,d,pct(a,a+b),pct(a,a+c),pct(b,b+d),pct(a+d,subset.length)].join(' | ')+' |')
 }
}
console.log('\nHigh uses the combined high concern threshold. Any includes check carefully. Model measures the classifier alone. TP and TN are correct positives and negatives. FP and FN are false alarms and misses. Small language groups make rates unstable.\n\n## Missed by every signal\n')
for(const r of rows.filter(r=>r.scam&&!r.any))console.log('- '+r.line)
console.log('\n## Ordinary messages rated high\n')
for(const r of rows.filter(r=>!r.scam&&r.high))console.log('- '+r.line)
