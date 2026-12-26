const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[320,568],[390,844],[430,932]]){
 const p=await b.newPage({viewport:{width,height},hasTouch:true,isMobile:true})
 p.setDefaultTimeout(3000)
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 for(const N of [20,50])for(const M of [0,1,2]){
 const times=[]
 for(const route of ['recent','favorite','list','book']){
 await p.evaluate(([N,M,r])=>{
 fresh(N,M)
 if(r==='recent'){data.recent=1;data.pin=0;save()}
 },[N,M,route])
 const start=Date.now()
 await p.tap('#return')
 if(route==='favorite')await p.tap('#favorite')
 if(route==='list'){await p.tap('#find');await p.tap('[data-friend="1"]')}
 if(route==='book'){await p.tap('#book');await p.tap('[data-type="1"]');await p.tap('[data-friend="1"]')}
 assert(await p.evaluate(()=>focus===1&&state.selectedUid===2&&home(1)===z&&shown.includes(1)&&!$('play').disabled))
 times.push(Date.now()-start)
 }
 console.log(width,N,M,...times)
 }
 await p.close()
 }
 }finally{await b.close()}
})()
