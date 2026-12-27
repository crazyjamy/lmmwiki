const {chromium}=require(process.cwd()+'/../dustgame/node_modules/playwright-core')
;(async()=>{const b=await chromium.launch({channel:'chrome'});try{
const local='file://'+process.cwd()+'/raw/2026-12-26-stellar-11-4/sky.html',p=await b.newPage()
await p.goto(local);await p.waitForTimeout(800)
const state=await p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1')))
state.dusts[0].xp=2;state.dusts[0].readStories=[0];state.ownedFurniture=['rug'];state.nextUid=3;delete state.dusts[0].arrival114
await Promise.all([local,'https://crazyjamy.github.io/dustgame/'].map(async url=>{
const q=await b.newPage({viewport:{width:550,height:910},locale:'ko-KR'});q.setDefaultTimeout(8500)
await q.route('**/*',r=>r.request().url().startsWith('https://crazyjamy.github.io/')||r.request().url().startsWith('file:')?r.continue():r.abort())
await q.addInitScript(({state,prefix})=>localStorage.setItem(prefix+'tiny-dust-club-v1',JSON.stringify(state)),{state,prefix:url===local?'stellar.11.4.':''})
await q.goto(url,{waitUntil:'domcontentloaded'});await q.click('#roomQuestGuide');await q.waitForTimeout(550)
for(const width of [545,390,320]){await q.setViewportSize({width,height:910});await q.waitForTimeout(180)
await q.locator('.nari-track').screenshot({path:'/tmp/nari110'+width+url.slice(0,4)+'.png'});console.log(url.slice(0,5),width,await q.evaluate(()=>{let ol=document.querySelector('.nari-track ol');if(!ol)return document.body.innerText.slice(-300)
return [ol.innerText,ol.offsetWidth,ol.offsetHeight,getComputedStyle(ol).gridTemplateColumns,getComputedStyle(ol).borderTop,getComputedStyle(ol.firstChild,'::after').borderLeft,[...ol.children].map(n=>n.offsetTop)]}))
}
}))}finally{await b.close()}})()
