// Serve only the scanner and explicitly allowed local assets.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const assets={
 '/':'index.html','/index.html':'index.html',
 '/qr.js':'node_modules/jsqr/dist/jsQR.js',
 '/ocr.js':'node_modules/tesseract.js/dist/tesseract.min.js',
 '/worker.js':'node_modules/tesseract.js/dist/worker.min.js',
}
const languages=['eng','tam','hin']
for(const code of languages){
 assets['/'+code+'.traineddata.gz']='node_modules/@tesseract.js-data/'+code+'/4.0.0_best_int/'+code+'.traineddata.gz'
}
for(const variant of ['','-lstm','-simd','-simd-lstm']){
 const file='tesseract-core'+variant+'.wasm.js'
 assets['/core/'+file]='node_modules/tesseract.js-core/'+file
}
for(const filename of ['ort.min.js','ort-wasm-simd-threaded.wasm','ort-wasm-simd-threaded.mjs'])assets['/'+filename]='node_modules/onnxruntime-web/dist/'+filename
const intent=require('./make-intent')
const server=http.createServer((req,res)=>{
 if(req.method==="GET"&&req.url==="/intent.onnx")return res.end(intent)
 const file=Object.hasOwn(assets,req.url)&&assets[req.url]
 if(!file||req.method!=='GET'||!fs.existsSync(path.join(__dirname,file))){
   res.writeHead(404);return res.end()
 }
 res.writeHead(200,{'Content-Type':file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.wasm')?'application/wasm':/\.m?js$/.test(file)?'text/javascript':'application/octet-stream',
 'Content-Security-Policy':"default-src 'none'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; worker-src 'self' blob:; connect-src 'self' blob:; img-src 'self' blob: data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; style-src 'unsafe-inline'"})
 fs.createReadStream(path.join(__dirname,file)).pipe(res)
})
if(require.main===module)server.listen(4173,'127.0.0.1',()=>console.log('Open http://127.0.0.1:4173'))
module.exports=Object.assign(server,{assets,languages})
