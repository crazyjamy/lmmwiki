const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:390,height:844},offline:true})
 await p.goto('file://'+__dirname+'/night.html')
 const paths=await p.evaluate(()=>{
  const reset=()=>{state=fresh();teaching=pet=null;advance(0);controls();render()}
  const go=s=>{advance(s-state.time);render()}
  const summary=()=>({turns:state.turns,learned:state.learned,pair:state.pair.slice(),goal:state.goal,views:state.observed,selected:state.selected,log:state.log.slice()})
  const results=[]
  for(let input of [false,true]){
   reset()
   for(let j=1;j<=3000;j++){
    go(j/10)
    if(!input)continue
    switch(j){
    case 300:tap(0);teach(1);break
    case 380:catalog();catalog(36);panel.querySelector('button').click();break
    case 580:sheet.close();break
    case 970:$('journal').click();break
    case 1020:sheet.close();break
    case 1200:tap(1);teach(0);break
    case 1350:catalog(1);panel.querySelector('button').click();break
    }
   }
   results.push(summary())
  }
  const delays=[]
  for(let i=0;i<3;i++){
   const waits=[]
   for(let at=0;at<=270;at++){
    reset();go(at);tap(i);teach(1);go(at+6)
    for(let j=1;j<=160;j++){
     advance(1)
     if(state.learned){waits.push(j);break}
    }
   }
   waits.sort((a,b)=>a-b)
   delays.push({i,total:waits.length,median:waits[135],max:waits.at(-1),within30:waits.filter(x=>x<=30).length})
  }
  return {results,delays}
 })
 console.log(JSON.stringify(paths))
 assert.equal(paths.results[0].turns,6);assert.equal(paths.results[1].learned,2)
 assert(paths.delays.every(d=>d.total===271))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
