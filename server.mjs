import {createServer} from "node:http"
import {POST} from "./route.ts"
import {bundle} from "./bundle.mjs"
const html=await bundle()
const port=Number(process.env.PORT||5173)
const origin="http://127.0.0.1:"+port
createServer(async(req,res)=>{
 try{
 if(req.method==="POST"&&req.url==="/api/room"){
 if(req.headers.origin&&req.headers.origin!==origin&&req.headers.origin!=="http://localhost:"+port){res.writeHead(403);res.end();return}
 let body="",bytes=0
 req.setEncoding("utf8")
 for await(const str of req){bytes+=Buffer.byteLength(str);if(bytes>20000){res.writeHead(413);res.end();return}body+=str}
 const reply=await POST(new Request(origin+req.url,{body,method:"POST",headers:{"Content-Type":req.headers["content-type"]||""}}))
 res.writeHead(reply.status,Object.fromEntries(reply.headers));res.end(await reply.text());return
 }
 if(req.method==="GET"&&["/","/index.html"].includes(new URL(req.url,origin).pathname)){res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(html);return}
 res.writeHead(404);res.end()
 }catch{res.writeHead(500);res.end()}
}).listen(port,"127.0.0.1",()=>console.log("暮火纪事  "+origin))
