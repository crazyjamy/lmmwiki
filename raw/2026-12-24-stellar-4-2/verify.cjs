const {chromium}=require(require.resolve('playwright-core',{paths:[process.env.GAME]}))
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[320,568],[390,844],[1100,900]]){
 const page=await browser.newPage({viewport:{width,height}})
 const errors=[];page.on('pageerror',e=>errors.push(e.message))
 await page.goto(require('node:url').pathToFileURL(require('node:path').resolve('space-4-2.html')).href)
 for(const w of ['320','390']){
 await page.selectOption('select',w)
 for(let i=0;i<9;i++){
 await page.locator('nav button').nth(i).click()
 await page.evaluate(()=>document.querySelector('img').decode())
 await page.check('#heat')
 await page.click('#go')
 const valid=await page.evaluate(()=>{
 let r=q('img').getBoundingClientRect(),x=r.left+target.x*r.width/row.w,y=r.top+target.y*r.width/row.w
 let all=row.points.every(p=>p.y*r.width/row.w+r.top>q('#stage').getBoundingClientRect().top)
 q('#photo').dispatchEvent(new MouseEvent('click',{clientX:x,clientY:y}))
 return [all,q('#result').textContent.includes('빗나감 0회'),document.documentElement.scrollWidth<=innerWidth]
 })
 assert.deepEqual(valid,[true,true,true],w+' '+i)
 await page.click('#go');await page.click('#go')
 assert.match(await page.innerText('#result'),/민트색/)
 }}
 assert.deepEqual(errors,[])
 console.log(width,'18 views OK')
 await page.close()
 }
 }finally{await browser.close()}
})()
