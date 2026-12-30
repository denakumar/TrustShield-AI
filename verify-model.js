// Trusted JavaScript sources are read from this repository. SMS data is parsed as text only.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=path=>fs.readFileSync(path,'utf8').replaceAll('\r\n','\n')
const before=read('baseline-v05.js'),after=read('index.html').split('<script id="engine">')[1].split('</script>')[0]
function partition(raw){
 const groups=new Map()
 for(const line of raw.trimEnd().split(/\r?\n/)){
  const tab=line.indexOf('\t'),label=line.slice(0,tab),msg=line.slice(tab+1)
  if(!['spam','ham'].includes(label))throw Error('Unknown label')
  const key=msg.toLowerCase().replace(/https?:\/\/\S+/g,' url ').replace(/\d+/g,'0').replace(/[^a-z0-9]+/g,' ').trim()
  if(!groups.has(key))groups.set(key,[msg,label==='spam'])
  else if(groups.get(key)[1]!== (label==='spam'))groups.get(key)[1]=null
 }
 const train=[],test=[]
 Array.from(groups.keys()).sort().forEach((key,i)=>{
  const row=groups.get(key)
  if(row[1]!==null)(i%5===0?test:train).push(row)
 })
 return {train,test}
}
function features(msg){
 const list=msg.toLowerCase().match(/[a-z]{2,}/g)||[]
 return new Set(list)
}
function fit(train){
 const stats=new Map(),sizes=[0,0]
 for(const [msg,y] of train){
  sizes[+y]++
  for(const w of features(msg)){
   if(!stats.has(w))stats.set(w,[0,0])
   stats.get(w)[+y]++
  }
 }
 const weights={}
 for(const [w,[a,b]] of stats){
  const value=Math.log((b+1)/(sizes[1]+2))-Math.log((a+1)/(sizes[0]+2))
  if(a+b>=14&&w.length<=16&&Math.abs(value)>=0.45)weights[w]=Math.round(value*100)
 }
 return weights
}
function compile(core,weights){
 const base=vm.runInNewContext(core+'\n;({vocab,counts,totals})')
 const primary={}
 for(const w of base.vocab){
  if(base.counts[0].get(w)===base.counts[1].get(w))continue
  const [a,b]=base.counts.map((m,i)=>((m.get(w)||0)+1)/base.totals[i])
  primary[w]=Math.round(Math.log(b/a)*1000)
 }
 return 'const primary='+JSON.stringify(primary)+'\nconst auxiliary='+JSON.stringify(weights)+'\n'
}
function summary(data,analyze){
 let out=[0,0,0,0,0,0]
 for(const [msg,y] of data){
  const r=analyze(msg),i=y?0:3
  out[i]++;out[i+1]+=Number(r.high);out[i+2]+=Number(!!r.flags.length)
 }
 return out
}
function compare(data){
 const lines=['| Version | Warning | Spam flagged | Ordinary flagged | Recall | False alarm rate | Precision |','|---|---|---:|---:|---:|---:|---:|']
 const pct=(n,d)=>(100*n/d).toFixed(1)+'%'
 for(const [name,analyze] of Object.entries(data.engines)){
 const [s,h,a,n,j,b]=summary(data.rows,analyze)
 for(const [label,x,y] of [['High concern',h,j],['Any signal',a,b]])lines.push('| '+[name,label,x+'/'+s,y+'/'+n,pct(x,s),pct(y,n),pct(x,x+y)].join(' | ')+' |')
 }
 return lines.join('\n')
}
function score(core){return vm.runInNewContext(core+'\nanalyze')}
const engines={'0.5':score(before),'0.6':score(after)}
let type
const dev=read('fresh.txt').trim().split(/\r?\n/).flatMap(line=>{
 if(line.startsWith('#')){type=line.endsWith('scam');return []}
 return line?[[line,type]]:[]
})
const verify=rows=>{
 const result=compare({rows,engines}).replace('Spam flagged',rows===dev?'Scams flagged':'Spam flagged')
 assert.ok(read('EFFICIENCY.md').replaceAll('\r','').includes(result),'Metrics differ')
 console.log(result)
}
verify(dev)
const embedded=vm.runInNewContext(after+'\nauxiliary')
assert.ok(after.includes(compile(before,embedded)),'Primary weights drifted')
if(process.argv[2]){
 const {train,test}=partition(read(process.argv[2]))
 assert.equal(train.length,4080);assert.equal(test.length,1020)
 const weights=fit(train)
 assert.ok(after.includes(compile(before,weights)),'Unexpected input or model mismatch')
 verify(test)
}
