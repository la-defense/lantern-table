import {createRequire} from 'node:module'
import {existsSync} from 'node:fs'
import {join,dirname,extname} from 'node:path'
import {build} from "esbuild"
import {readdirSync,readFileSync,writeFileSync} from "node:fs"
import {pathToFileURL} from "node:url"
export async function bundle(){
 const urls={}
 for(const name of readdirSync(".").filter(n=>/^[a-z0-9-]+\.webp$/.test(n)||n==="favicon.svg")){
 if(name==="party.webp")continue;
 const mime=name.endsWith(".svg")?"svg+xml":"webp"
 const url="data:image/"+mime+";base64,"+readFileSync(name).toString("base64")
 urls[["crossing.webp","faces.webp","abbey.webp","favicon.svg"].includes(name)?"/"+name:"/art/"+name]=url
 }
 // Resolve the game's normal asset URLs without a network connection.
 const result=await build({entryPoints:["main.tsx"],bundle:true,minify:true,jsx:"automatic",write:false,legalComments:"inline",outfile:"index.js",external:["/*"],define:{"process.env.NODE_ENV":'"production"'},plugins:[{
 name:"offline-images",setup(b){
 b.onResolve({filter:/.*/},args=>{
 if(args.path.startsWith('/')) return {path:args.path,external:true}
 const dir=args.importer?dirname(args.importer):process.cwd()
 const local=join(dir,args.path)
 const file=["",".ts",".tsx",".js"].map(e=>local+e).find(p=>existsSync(p)&&extname(p))
 const path=file||createRequire(join(dir,"main.js")).resolve(args.path)
 return {path,namespace:'source'}
 })
 b.onLoad({filter:/(art\.ts|terrain\.ts|page\.tsx)$/},({path})=>{
 let contents=readFileSync(path,"utf8")
 contents=contents.replace('"/art/" + key + ".webp"','window.lanternImages["/art/" + key + ".webp"]').replaceAll('"/crossing.webp"','window.lanternImages["/crossing.webp"]').replaceAll('"/abbey.webp"','window.lanternImages["/abbey.webp"]').replaceAll('src="/favicon.svg"','src={window.lanternImages["/favicon.svg"]}')
 return {contents,loader:path.endsWith(".tsx")?"tsx":"ts"}
 })
 b.onLoad({filter:/.*/,namespace:"source"},({path})=>({contents:readFileSync(path,"utf8"),loader:extname(path).slice(1)}))
 }}]})
 const js=result.outputFiles.find(f=>f.path.endsWith(".js")).text
 const css=result.outputFiles.find(f=>f.path.endsWith(".css")).text.replace(/url\(["']?(\/[^'")]+)["']?\)/g,(m,k)=>{if(!urls[k])throw Error(k);return "var(--image-"+Object.keys(urls).indexOf(k)+")"})
 return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>暮火纪事 · 在线跑团桌</title><style>'+css+'</style><body><div id="root"></div><script>window.lanternImages='+JSON.stringify(urls)+';Object.values(window.lanternImages).forEach((url,i)=>document.documentElement.style.setProperty("--image-"+i,"url("+url+")"));'+js.replace(/<\/script/gi,"<\\/script")+'</script></body></html>'
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)writeFileSync("index.html",await bundle())
