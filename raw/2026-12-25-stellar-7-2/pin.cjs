const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,reducedMotion:'reduce'})
 await p.goto(require('url').pathToFileURL(__dirname+'/sky.html').href)
 const count=await p.evaluate(()=>{
 let count=0
 for(const N of [20,50])for(const M of [0,1,2])for(let k=0;k<18;k++)for(let i=0;i<N;i++)for(let pos=0;pos<countFor(M,N);pos++){
 const {a,actors}=scene(N,M,k,i,pos)
 if(a[pos]!==i||new Set(a).size!==a.length||!actors.every(j=>a.includes(j)))throw Error('selection')
 count++
 }
 return count
 })
 console.log('pinned positions checked:',count)
 await p.tap('#find');await p.fill('input','달이');await p.tap('#list button')
 await p.tap('#play')
 for(const mode of [2,0,1]){
 await p.tap('#modes button:nth-child('+ (mode+1) +')')
 assert(await p.evaluate(()=>focus===1&&shown.includes(1)))
 }
 await p.waitForFunction(()=>memory[1],null,{timeout:11000})
 await p.tap('#next')
 assert(await p.evaluate(()=>focus===1&&memory[1]&&shown.includes(1)))
 await p.screenshot({path:'pin.png'})
 console.log('reduced motion, density changes during play, memory and next scene PASS')
 }finally{await b.close()}
})()
