const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:390,height:844},isMobile:true})
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 console.log(await p.evaluate(()=>{
 let cases=0
 const check=(ok,label)=>{if(!ok)throw Error(label)}
 for(const N of [20,50])for(const at of [0,9.99,10,12,49,299.9])for(const dst of [1,2])for(const both of [false,true]){
 n=N;reset();paused=true
 for(let j=0;j<at;j++){t=j;update()}
 t=at;draw()
 const saved=JSON.stringify(state)
 check(!pub.transferZone(state,state.dusts,['star-1','star-2'],dst)&&saved===JSON.stringify(state),'mixed sources')
 const old=stories.length
 const ready=()=>JSON.stringify(state.dusts.map(d=>pub.goldProduction(state,d,now())))
 const value=ready()
 relocation();$('dest').value=dst;$('buddy').value=both?'2':'-1';$('buddy').onchange();$('apply').click()
 check(home(0)===dst&&home(2)===(both?dst:0)&&focus===0&&old===stories.length,'move')
 check(ready()===value,'production clock')
 check(pub.visibleDrops(state).filter(d=>d.uid===1).length===1,'drop follows')
 visit(0);check(!pub.visibleDrops(state).some(d=>d.uid===1),'no duplicate')
 visit(dst);check(focus===0,'recall')
 const g=pub.collectGold(state,1,now()),s=pub.collectDailySparkle(state,1,now())
 check(g.ok&&s.ok,'claim')
 relocation();$('dest').value=0;$('dest').onchange();$('apply').click()
 check(!pub.collectGold(state,1,now()).ok&&!pub.collectDailySparkle(state,1,now()).ok,'no reclaim')
 cases++
 }
 return {cases,passed:true}
 }))
 }finally{await b.close()}
})()
