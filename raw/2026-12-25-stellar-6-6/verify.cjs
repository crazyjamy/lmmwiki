const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
await Promise.all([[320,568],[360,640],[390,844],[430,932]].map(async([width,height])=>{
const p=await b.newPage({viewport:{width,height},offline:true,reducedMotion:width===360?'reduce':'no-preference'})
const errors=[];p.on('pageerror',e=>errors.push(e.message))
const ev=s=>p.evaluate(s),fit=async()=>assert(await ev('document.documentElement.scrollHeight<=innerHeight&&document.documentElement.scrollWidth<=innerWidth'),width+' '+await ev('phase+" "+document.documentElement.scrollHeight'))
await p.goto('file://'+__dirname+'/night.html')
await p.click('#pause');await ev('setTime(2.5)');await fit();await p.waitForTimeout(80);assert.equal(await ev('t'),2.5)
await ev('setTime(30)');await fit();await p.fill('textarea','<b>관찰</b>');await p.click('#next');await fit()
await p.locator('#dock button').nth(3).click();await fit()
await p.locator('#rules button').nth(1).click()
if(width===320||width===390)await p.screenshot({path:width+'.png'})
const sizes=await ev(`[1,2].map(i=>{
 rule=i;render()
 const paths=actors[0].querySelectorAll('.gift-expression>path')
 return [keys[i],...Array.from(paths).slice(0,3).map(x=>{const box=x.getBoundingClientRect();return [box.width.toFixed(2),box.height.toFixed(2)]})]
})`)
console.log(width,'SVG bounds (CSS px)',JSON.stringify(sizes))
await ev('rule=1;render()')
await p.click('#record')
assert(await ev('!$("readout").querySelector("b")&&$("readout").textContent.includes(memo)&&interest==="못 봤어요"'))
if(width===390)await p.screenshot({path:'faces.png'})
await p.click('#close')
await p.click('#lead');await p.locator('#rules button').nth(2).click()
assert(await ev('rule===1&&dalRule===2&&actors[1].dataset.face==="happy"&&actors[0].dataset.face==="base"'))
await p.click('#lead')
const report=await ev(`(()=>{
 const seq=[],seen=new Set()
 for(rule=0;rule<3;rule++){
 let activeMS=0
 for(let j=0;j<=1000;j++){
 setTime(j/100)
 const layer=actors[0].querySelector('.gift-expression')
 if(actors[0].dataset.face!=='base'){
 activeMS+=10
 if(+$('light').style.opacity>0||+$('rays').style.opacity>0)throw Error("occlusion")
 }
 if(t===9.1)seen.add(layer.getAttribute('opacity')+' '+layer.firstChild.getAttribute('d'))
 const snapshot=JSON.stringify([$('sky').innerHTML,actors.map(el=>[el.style.cssText,el.firstChild.style.cssText,el.className])])
 if(rule===0)seq.push(snapshot);else if(seq[j]!==snapshot){let k=[...snapshot].findIndex((v,i)=>v!==seq[j][i]);throw Error(j+' '+snapshot.slice(k-30,k+70)+' VS '+seq[j].slice(k-30,k+70))}
 }
 if(Math.abs(activeMS-(rule?(reduced?1100:1450):0))>10)throw Error('time '+activeMS)
 }
 if(seen.size!==3)throw Error('face')
 rule=1;setTime(9.1)
 return seq.length
})()`)
await p.click('#collision')
assert(await ev('lab.scrollHeight<=lab.clientHeight'))
const count=await ev(`(()=>{
 let count=0
 for(const i of [0,1]){
 focusStar=i;setupLab()
 for(const a of Object.keys(PRIORITY))for(const b of Object.keys(PRIORITY)){
 run(a);sampleLab(active.start+700)
 if(run(b)!==(PRIORITY[b]>PRIORITY[a]))throw Error("gate")
 if(active.kind!==(PRIORITY[b]>PRIORITY[a]?b:a))throw Error("wrong face")
 sampleLab(active.start+650)
 const g=$("sample").querySelector(".gift-expression")
 if(+g.getAttribute("opacity")!==1)throw Error("invisible")
 sampleLab(active.start+active.duration+1)
 if(active||gate.current||pose||+g.getAttribute('opacity')!==0||$('sample').getAnimations().length)throw Error('stale')
 count++
 }
 }
 return count
})()`)
await p.locator('#higher button').last().click();await p.locator('#higher button').first().click()
assert(await ev('active.kind==="gift"'));await p.click('#exitLab');await p.waitForFunction(()=>!active)
await p.click('#again');await p.waitForTimeout(150);assert(await ev('t>0&&t<2'));await p.click('#peak');assert(await ev('paused&&t===9.1'))
assert.deepEqual(errors,[]);console.log(width,height,report,'timeline samples,',count,'priority pairs OK')
await p.close()
}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
