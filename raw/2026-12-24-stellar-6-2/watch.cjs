const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const page=await browser.newPage({viewport:{width:390,height:844},offline:true})
await page.goto('file://'+__dirname+'/night.html')
await page.evaluate(()=>{b=true;c=true;setup();seek(100)})
const seen=await page.evaluate(async()=>{
 let last='',out=[]
 const stamp=performance.now()
 while(performance.now()-stamp<30100){
  let state=actors.map(a=>a.dataset.state).join(',')
  if(last!==state){out.push([t.toFixed(2),state]);last=state}
  await new Promise(resolve=>setTimeout(resolve,100))
 }
 return {end:t,changes:out}
})
console.log(JSON.stringify(seen))
if(seen.end<130||seen.changes.length<3)throw Error('incomplete')
}finally{await browser.close()}
})()
