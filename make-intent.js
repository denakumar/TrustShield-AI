// Minimal ONNX ModelProto. Dynamic batch x 8, INT8 prototype matrix, Cast + MatMul.
const fs=require('node:fs'),vm=require('node:vm')
const engine=fs.readFileSync(__dirname+'/index.html','utf8').split('<script id="engine">')[1].split('</script>')[0]
const weights=vm.runInNewContext(engine+'\nprototypes.map(p=>p[1])')
const n=weights[0].length,m=weights.length
function uint(v){return v<128?[v]:[(v&127)|128,...uint(v>>>7)]}
const num=(k,v)=>[...uint(8*k),...uint(v)]
function field(k,v){
 const bytes=typeof v==='string'?[...Buffer.from(v)]:v
 return [...uint(8*k+2),...uint(bytes.length),...bytes]
}
const matrix=[...num(1,n),...num(1,m),...num(2,3),...field(8,'W'),...field(9,Array.from({length:n},(_,i)=>weights.map(row=>row[i])).flat())]
function info(name,width){
 const shape=[...field(1,field(2,'batch')),...field(1,num(1,width))]
 return [...field(1,name),...field(2,field(1,[...num(1,1),...field(2,shape)]))]
}
const cast=[...field(1,'W'),...field(2,'F'),...field(4,'Cast'),...field(5,[...field(1,'to'),...num(3,1),...num(20,2)])]
const matmul=[...field(1,'input'),...field(1,'F'),...field(2,'scores'),...field(4,'MatMul')]
const graph=[...field(1,cast),...field(1,matmul),...field(2,'intent'),...field(5,matrix),...field(11,info('input',n)),...field(12,info('scores',m))]
module.exports=Buffer.from([...num(1,8),...field(7,graph),...field(8,num(2,13))])
