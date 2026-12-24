const {chromium}=require(process.env.GAME+'/node_modules/playwright-core')
const assert=require('node:assert/strict'),fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 await Promise.all([320,390,430].map(async width=>{
 const p=await b.newPage({viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true,acceptDownloads:true})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 await p.goto(require('node:url').pathToFileURL(process.cwd()+'/review.html').href)
 if(width===390)await p.screenshot({path:'sheet.png'})
 const f=p.frameLocator('iframe')
 for(const [n,selector] of [[6,'.tile'],[3,'.star'],[4,'#letter'],[5,'.tile'],[7,'.star'],[8,'#rename'],[9,'#keepBoth'],[10,'#compare']]){
  await p.tap('#s'+n+' .launch')
  await f.locator(selector).first().waitFor()
  assert.equal(await f.locator('html').evaluate(x=>x.scrollWidth<=x.clientWidth),true)
  if(n===6){
   await f.locator('#end').tap()
   await f.getByText('50종',{exact:true}).tap()
   await f.getByText('만난 별 50 / 50').waitFor()
  }
  if(n===3){
   await f.locator('.star').first().tap()
   await f.locator('.row button').first().tap()
   await f.getByText('그만하기').tap()
   await f.getByText('누구와 놀아 볼까요?').waitFor()
  }
  if(n===8){await f.locator('#rename').tap();await f.locator('#apply').tap()}
  if(n===10){await f.locator('#compare').tap();await f.locator('table').waitFor()}
  await p.tap('#back')
  assert.ok(await p.isVisible('#s'+n+' textarea'))
 }
 await p.fill('#s10 textarea','검사 문장')
 const [d]=await Promise.all([p.waitForEvent('download'),p.tap('#download')])
 assert.ok(fs.readFileSync(await d.path(),'utf8').includes('검사 문장'))
 assert.equal(await p.evaluate(()=>localStorage.length),0)
 p.once('dialog',d=>d.accept());await p.tap('#clear')
 assert.equal(await p.inputValue('#s10 textarea'),'')
 assert.deepEqual(errors,[])
 console.log(width,'통과 · 8개 열기·복귀, 50종 전환, 놀이 중단, 별명, 골드 비교, 메모 내려받기·삭제, 로컬 저장과 외부 요청 없음')
 await p.close()
 }))
 }finally{await b.close()}
})()
