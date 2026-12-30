const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=file=>fs.readFileSync(file,'utf8')
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu,'')
function engine(code){
 const ctx={}
 vm.runInNewContext(code+'\nthis.training=corpus.flat();this.groups=corpus.map(a=>a.length);this.stems=typeof templates==="undefined"?[]:templates.flatMap(g=>g.slice(1).flatMap(x=>x.split("|")))',ctx)
 return ctx
}
const current=engine(read('index.html').split('<script id="engine">')[1].split('</script>')[0])
const old=engine(read('baseline-v04.js'))
assert.equal(new Set(current.training.map(norm)).size,1024)
assert.equal(current.groups.join(','),'512,512')
const earlier=read('evaluation.txt').split(/\r?\n/).filter(s=>s&&!s.startsWith('#'))
console.log('# Detector comparison · v0.5.0\n\nThe fresh set has 80 fictional messages, 10 per class per language group. The detector was frozen before authorship. Both versions see identical inputs. The same developer wrote all examples. Vocabulary and scenario overlap remain. This is a synthetic comparison, not an independent field study.\n\nHigh means high concern. Any includes check carefully. Model is the standalone classifier. TP and TN are correct scam and ordinary labels. FP means false alarm and FN means missed scam. Each language has only ten positives and ten negatives on the fresh set.')
for(const [file,version,ctx] of [['fresh.txt','0.4',old],['fresh.txt','0.5',current],['evaluation.txt','0.5',current]]){
 const fresh=file==='fresh.txt'
 const seen=new Set([...current.training,...old.training,...(fresh?[...earlier,...current.stems]:[])].map(norm)),rows=[]
let lang,label
for(const line of read(file).split(/\r?\n/)){
 if(!line)continue
 if(line.startsWith('# ')){[,lang,label]=line.split(' ');continue}
 assert.ok(['ordinary','scam'].includes(label))
 const key=norm(line)
 assert.ok(!seen.has(key),'duplicate or training overlap: '+line)
 seen.add(key)
 const result=ctx.analyze(line)
 rows.push({lang,scam:label==='scam',line,high:result.high,any:!!result.flags.length,model:!!ctx.learned(line).length})
}
assert.equal(rows.length,fresh?80:120)
assert.equal(rows.filter(r=>r.scam).length,fresh?40:60)
function pct(n,d){return d?(100*n/d).toFixed(1)+'%':'—'}
if(fresh)for(const l of ['en','ta','hi','tanglish'])for(const label of [true,false])assert.equal(rows.filter(r=>r.lang===l&&r.scam===label).length,10)
console.log('\n## '+(fresh?'Fresh set':'Development set (used while tuning)')+' · v'+version+'\n')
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

}
