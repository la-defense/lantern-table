const {build}=require('esbuild')
const fs=require('fs')
const path=require('path')
;(async()=>{
const local={name:'virtual',setup(b){
 b.onResolve({filter:/.*/},arg=>{
 if(arg.path.startsWith('node:')||arg.path.startsWith('/')||b.initialOptions.external?.includes(arg.path))return {path:arg.path,external:true}
 const here=arg.importer?path.resolve(__dirname,path.dirname(arg.importer)):__dirname
 const id=arg.kind==='entry-point'||arg.path.startsWith('.')?path.resolve(here,arg.path):arg.path
 const name=path.isAbsolute(id)?[id,id+'.ts',id+'.tsx',id+'.js'].find(x=>fs.existsSync(x)):require.resolve(id,{paths:[here,__dirname]})
 return {path:path.relative(__dirname,name).split(path.sep).join('/'),namespace:'v'}
 })
 b.onLoad({filter:/.*/,namespace:'v'},({path:p})=>({contents:fs.readFileSync(path.resolve(__dirname,p),'utf8'),loader:path.extname(p).slice(1).replace('cjs','js')}))
}}
const common={absWorkingDir:__dirname,plugins:[local],nodePaths:(process.env.NODE_PATH||'').split(require('path').delimiter),bundle:true,jsx:'automatic',legalComments:'eof'}
await build({...common,entryPoints:['host.ts'],outfile:'host.cjs',platform:'node',target:'node22'})
})().catch(e=>{console.error(e.message);process.exit(1)})
