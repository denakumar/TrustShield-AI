// Only package assets served by the local scanner.
const fs=require('node:fs'),path=require('node:path')
const {assets,languages}=require('./server')
const root=path.resolve(__dirname,process.env.TRUSTSHIELD_TEST_OUTPUT||'dist')
fs.mkdirSync(root,{recursive:true})
if(fs.readdirSync(root).length)throw Error('Build requires an empty dist folder')
for(const [route,source] of Object.entries(assets)){
 if(route==='/')continue
 const target=path.join(root,route)
 fs.mkdirSync(path.dirname(target),{recursive:true})
 fs.copyFileSync(path.join(__dirname,source),target)
}
for(const name of ['jsqr','tesseract.js','tesseract.js-core',...languages.map(code=>'@tesseract.js-data/'+code)]){
 const dir=path.join(__dirname,'node_modules',name)
 for(const file of fs.readdirSync(dir).filter(s=>/^licen[cs]e|^notice/i.test(s))){
  fs.copyFileSync(path.join(dir,file),path.join(root,name.replace('/','-')+'-'+file+'.txt'))
 }
}

for(const name of ['tesseract.min.js','worker.min.js']){
 const notice=name+'.LICENSE.txt'
 fs.copyFileSync(path.join('node_modules/tesseract.js/dist',notice),path.join(root,notice))
}
for(const name of ['LICENSE','PRIVACY.md','TERMS.md','COPYRIGHT.md','DISCLAIMER.md','SECURITY.md','THIRD_PARTY_NOTICES.md']){
 fs.copyFileSync(name,path.join(root,name+'.txt'))
}
// Render the app icon at install sizes, then fingerprint the entire offline bundle.
const {Resvg}=require('@resvg/resvg-js')
const icon=fs.readFileSync('shield.svg')
for(const size of [192,512]){
 const svg=new Resvg(icon,{fitTo:{mode:'width',value:size}})
 fs.writeFileSync(path.join(root,'shield-'+size+'.png'),svg.render().asPng())
}
for(const name of ['manifest.json'])fs.copyFileSync(name,path.join(root,name))
// ICO directory with one embedded 32px PNG, scoped to the Pages project.
const png=new Resvg(icon,{fitTo:{mode:'width',value:32}}).render().asPng()
const directory=Buffer.from([0,0,1,0,1,0,32,32,0,0,1,0,32,0,0,0,0,0,22,0,0,0])
directory.writeUInt32LE(png.length,14)
fs.writeFileSync(path.join(root,'favicon.ico'),Buffer.concat([directory,png]))
const page=path.join(root,'index.html')
fs.writeFileSync(page,fs.readFileSync(page,'utf8').replace('<!-- install -->','<link rel="manifest" href="manifest.json"><link rel="icon" href="./favicon.ico" sizes="32x32"><link rel="apple-touch-icon" href="./shield-192.png">'))
const offline=fs.readdirSync(root,{recursive:true}).filter(name=>fs.statSync(path.join(root,name)).isFile()&&!name.endsWith('.txt')).sort()
const worker=fs.readFileSync('sw.js','utf8')
const hash=require('node:crypto').createHash('sha256').update(worker)
for(const name of offline)hash.update(name).update(fs.readFileSync(path.join(root,name)))
fs.writeFileSync(path.join(root,'sw.js'),'const version='+JSON.stringify(hash.digest('hex'))+',assets='+JSON.stringify(offline.map(name=>name.split(path.sep).join('/')))+'\n'+worker)
