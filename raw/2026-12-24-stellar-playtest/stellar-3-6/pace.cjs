const {chromium}=require('../dustgame/node_modules/playwright-core')
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../stellar-2-4B-3/stellar-2-4B-3.html')).href
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
 const p=await b.newPage({viewport:{width:390,height:760}})
 await p.goto(url)
 const result=await p.evaluate(()=>{
  cancelAnimationFrame(raf)
  const out=['pace,stories,seed,starts30,starts120,starts300,types300,repeated300,uniquePairs30']
  for(const pace of (typeof spaced36==='undefined'?[false]:[false,true]))for(const stories of [0,4])for(let r=1;r<=100;r++){
   if(typeof spaced36!=='undefined')spaced36=pace
   let seed=r*104729
   Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
   actors.forEach(a=>a.reset());quiet(1.15);t=6;classic=false;together=true;preview=null
   rounds=0;bag=[];recentSender=-1;previousPair=-1;lastQuiet=false;afterShort=false;skipNext=true
   memories=new Set(storyIds.slice(0,stories));favorite=stories?'roll':null
   let n=0,first,second
   const types=new Set(),pairs=new Set()
   for(let i=1;i<=6000;i++){
    const old=meeting;socialTick(.05)
    if(meeting&&meeting!==old){
     const {from,to,nod,sola,play,invite}=meeting
     n++;types.add([from,to,nod,sola,play,invite].join(':'))
     if(i<=600)pairs.add([from,to].sort().join(':'))
    }
    if(i===600)first=n
    if(i===2400)second=n
   }
   out.push([pace?'rest':'mixed',stories,r,first,second,n,types.size,n-types.size,pairs.size].join(','))
  }
  return out
 })
 console.log(result.join('\n'))
}finally{await b.close()}
})()
