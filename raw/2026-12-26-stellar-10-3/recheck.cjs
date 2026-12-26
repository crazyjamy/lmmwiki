const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process')
const game=path.resolve(process.env.GAME||path.join(__dirname,'../../../dustgame'))
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'stellar103-'))
const source=step=>path.join(__dirname,'../2026-12-26-stellar-'+step)
const run=f=>cp.execFileSync(process.execPath,[f],{cwd:tmp,env:{...process.env,GAME:game},encoding:'utf8',timeout:150000})
try{
 for(const [tag,sha] of [['공개 92','964c2337a6b29923e8e14574e21d2d8770ecc667'],['테스트판','dbe9aa2b45fce55a7f8f383cbed62800692ee955']]){
  const raw=fs.readFileSync(source('10-2')+'/verify.mjs','utf8')
  const original='820ffaacd3f482afbd683ce6122fe230d67a1225'
  if(!raw.includes(original))throw Error('10-2 기준 확인 필요')
  fs.writeFileSync(tmp+'/check.mjs',raw.replace(original,sha))
  console.log(tag,run('check.mjs'))
 }
 for(let i=1;i<=6;i++){
  for(const f of ['sky.html','verify.cjs'])fs.copyFileSync(source('9-'+i)+'/'+f,tmp+'/'+f)
  console.log('9-'+i,run('verify.cjs').trim().split('\n').at(-1))
 }
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
