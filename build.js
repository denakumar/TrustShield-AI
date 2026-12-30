// Only package assets served by the local scanner.
const fs=require('node:fs'),path=require('node:path')
const {assets}=require('./server')
const root=path.resolve(__dirname,'dist')
fs.mkdirSync(root,{recursive:true})
if(fs.readdirSync(root).length)throw Error('Build requires an empty dist folder')
for(const [route,source] of Object.entries(assets)){
 if(route==='/')continue
 const target=path.join(root,route)
 fs.mkdirSync(path.dirname(target),{recursive:true})
 fs.copyFileSync(path.join(__dirname,source),target)
}
fs.writeFileSync(path.join(root,'intent.onnx'),require('./make-intent'))
for(const name of ['onnxruntime-web','jsqr','tesseract.js','tesseract.js-core','@tesseract.js-data/eng']){
 const dir=path.join(__dirname,'node_modules',name)
 for(const file of fs.readdirSync(dir).filter(s=>/^licen[cs]e|^notice/i.test(s))){
  fs.copyFileSync(path.join(dir,file),path.join(root,name.replace('/','-')+'-'+file+'.txt'))
 }
}
