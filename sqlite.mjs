import { DatabaseSync } from "node:sqlite"
import { homedir } from "node:os"
import { mkdirSync } from "node:fs"
import { join } from "node:path"
// Keep local campaigns separate from source, assets and web responses.
const folder=join(homedir(),".lantern-table")
const memory=process.env.LANTERN_EPHEMERAL==="1"
if(!memory)mkdirSync(folder,{recursive:true})
const conn=new DatabaseSync(memory?":memory:":join(folder,"rooms.sqlite"))
conn.exec("CREATE TABLE IF NOT EXISTS rooms (code TEXT PRIMARY KEY NOT NULL,revision INTEGER NOT NULL,data TEXT NOT NULL)")
export const db={
 prepare(sql){
 const stmt=conn.prepare(sql)
 return {bind(...args){return {
 first:()=>stmt.get(...args),run:()=>({meta:stmt.run(...args)})
 }}}
 }
}
