const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
const url=require('node:url').pathToFileURL(process.cwd()+'/merge.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 for(const [width,height] of [[390,844],[320,568],[430,932]]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===430?'reduce':'no-preference'})
 const errors=[]
 p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)})
 p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
 p.setDefaultTimeout(3300)
 await p.goto(url)
 const tap=s=>p.tap(s)
 const shot=async n=>{
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(width===390)await p.screenshot({path:n+'.png'})
 }
 await shot('start')
 await tap('#keepBoth');await tap('#back')
 for(let j=0;j<4;j++)for(let k=0;k<2;k++){
 await p.selectOption('#preset',String(j))
 assert.ok(await p.isDisabled('#preview'))
 await tap('[data-i="'+(1-k)+'"]');await tap('#preview');await tap('#swap')
 assert.equal(await p.getAttribute('[data-i="'+k+'"]','aria-pressed'),'true')
 if(j===0&&k===0){
 await shot('review');await tap('#keepBoth');await shot('stay');await tap('#back')
 await tap('[data-i="0"]');await tap('#preview')
 }
 if(j===3&&k===0)await shot('same')
 const expected=await p.evaluate(k=>cases[+preset.value].twins[k],k)
 assert.ok((await p.innerText('#confirm')).includes(expected.name))
 await tap('#confirm')
 assert.equal(await p.locator('.star').count(),1)
 assert.equal(await p.getAttribute('.star','data-i'),String(k))
 assert.equal(await p.innerText('.star .note'),['빛 굴리기','구름 그리기'][expected.play]||'놀이 기록 없음')
 if(j===0&&k===0)await shot('result')
 if(j===2&&k===1)assert.equal(await p.locator('#archive').count(),0)
 else{
 await tap('#archive');await tap('#again')
 assert.equal(await p.getAttribute('.star','data-i'),String(1-k))
 if(j===0&&k===0){await p.waitForTimeout(2100);await shot('scene')}
 await tap('#close')
 assert.equal(await p.getAttribute('.star','data-i'),String(k))
 }
 await tap('#reset')
 }
 assert.deepEqual(errors,[])
 console.log(width,height,'통과 · 4조건 양방향, 두 별 유지, 선택 교체, 이름·놀이 구분, 지난 장면과 복귀, 초기화')
 await p.close()
 }
 }finally{await b.close()}
})()
