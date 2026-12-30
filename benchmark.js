const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8')
const sources=[read('baseline-v05.js'),read('index.html').split('<script id="engine">')[1].split('</script>')[0]]
const inputs=['evaluation.txt','fresh.txt'].flatMap(f=>read(f).trim().split(/\r?\n/).filter(line=>line&&!line.startsWith('#')))
const median=arr=>arr.slice().sort((a,b)=>a-b)[Math.floor(arr.length/2)]
const stats=sources.map(()=>({init:[],scan:[]}))
for(let round=0;round<25;round++){
 for(const index of round%2?[1,0]:[0,1]){
  const ctx=vm.createContext({inputs})
  const start=performance.now()
  new vm.Script(sources[index]).runInContext(ctx)
  const init=performance.now()-start
  const batch=new vm.Script('inputs.map(m=>analyze(m).high)')
  const warm=batch.runInContext(ctx)
  const time=performance.now()
  const results=batch.runInContext(ctx)
  const scan=performance.now()-time
  assert.deepEqual(results,warm)
  if(round>=4){stats[index].init.push(init);stats[index].scan.push(scan)}
 }
}
console.log('Node '+process.version+' '+process.platform+' '+process.arch+' · median of 21 alternating trials · '+inputs.length+' messages')
stats.forEach((s,i)=>console.log((i?'v'+require('./package.json').version:'v0.5')+' '+median(s.init).toFixed(3)+' ms init, '+median(s.scan).toFixed(3)+' ms per warm batch'))
