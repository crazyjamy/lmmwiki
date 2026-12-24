const fs=require('fs'),assert=require('node:assert/strict')
const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
;(async()=>{const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage()
 await p.goto(require('url').pathToFileURL(process.cwd()+'/space-4-3.html').href)
 const rows=await p.evaluate(()=>{
 const rows=[]
 for(const twins of [true,false]){
 const src=Model.fresh(twins),places=Model.layout(src)
 for(const target of places)for(const style of ['solo','auto','near']){
 const next=Model.move(src,target.id,style),out=Model.layout(next)
 const change=out.filter(v=>!v.zone&&v.pair!==places[v.id-1].pair)
 const fixed=Model.layout(Model.kept(src,target.id,style));const held=fixed.filter(v=>!v.zone&&v.pair!==places[v.id-1].pair).length;rows.push([twins,target.id,target.pair,style,out[target.id-1].pair,out[target.pair-1].pair,change.length,Model.gold(src),Model.gold(next),out.length,held])
 }}
 return rows
 })
 for(const [twins,i,f,style,p,q,n,g,h,len] of rows){
 assert.equal(len,50);assert.equal(g,h);assert.equal(p,style==='near'?f:0)
 if(style==='near')assert.equal(q,i)
 }
 fs.writeFileSync('neighbors.csv','twins,id,friend,style,newPair,friendPair,otherChanges,goldBefore,goldAfter,count,heldChanges\n'+rows.map(x=>x.join(',')).join('\n')+'\n')
 for(const col of [6,10])for(const style of ['solo','auto','near']){
 const a=rows.filter(r=>r[3]===style).map(r=>r[col]).sort((a,b)=>a-b)
 console.log(style,a.length,a[0],a[49],a[50],a.at(-1),a.filter(n=>n>0).length)
 }
}finally{await b.close()}})()
