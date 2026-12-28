const {chromium}=require('../../../../dustgame/node_modules/playwright-core')
const assert=require('node:assert/strict'),url=process.argv[2]||'http://127.0.0.1:8297/'
;(async()=>{
const b=await chromium.launch({channel:'chrome'})
try{
await Promise.all([[390,844,1],[320,568,2],[390,844,5],[430,932,11],[1280,900,20]].map(async ([width,height,n])=>{
 const p=await b.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:true,locale:'ko',reducedMotion:n===11?'reduce':'no-preference'})
 p.setDefaultTimeout(28000)
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log(n,e.message)})
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort())
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(500)
 if(n>1){
 await p.evaluate(n=>{
 const k='tiny-dust-club-v1',s=JSON.parse(localStorage.getItem(k))
 const ids='soot puff violet star milk toast sprout moss cloud peach mint coral clover snow dew tangerine night'.split(' ')
 for(let i=1;i<n;i++)s.dusts.push({uid:i+1,id:ids[(i-1)%ids.length],xp:0,stored:false,nickname:'',readStories:[]})
 s.nextUid=n+1;s.roomLevel=Math.ceil(n/2)
 localStorage.setItem(k,JSON.stringify(s))
 if(n===20){const key='tiny-dust-settings-v1',prefs=JSON.parse(localStorage.getItem(key));prefs.language='en';localStorage.setItem(key,JSON.stringify(prefs))}
 },n)
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(650)
 }
 const read=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')))
 await p.tap('#glowTrigger')
 for(const [k,v] of [['group','pop'],['rarity','common'],['essence','spark']])await p.selectOption('#pick-'+k,v)
 await p.tap('#summon');await p.waitForSelector('.sky-visit')
 await p.waitForTimeout(1820)
 const s=await read()
 const result=await p.evaluate(()=>[document.querySelectorAll('.greeting-smile').length,document.querySelectorAll('.visit-approach').length,document.querySelectorAll('.visit-spark').length,document.querySelector('.visit-words').innerText,document.querySelector('.visit-newborn .dust-body')?.getBoundingClientRect().width])
 console.log(n,result)
 await p.screenshot({path:'/tmp/visit95-'+n+'.png'})
 assert.equal(result[0],n+1);assert.ok(result[1]<=2);assert.ok(result[4]<58)
 if(n===11)assert.equal(result[2],0)
 if(n===5){await p.tap('#roomQuestGuide');assert.equal(await p.locator('.sky-visit').count(),0)}
 else{await p.waitForSelector('#visitNext');await p.screenshot({path:'/tmp/done95-'+n+'.png'});await p.tap('#visitNext')}
 assert.equal(await p.locator('.greeting-smile,.visit-transient,.visit-spark').count(),0)
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(450)
 const final=await read()
 assert.deepEqual(final.roomPositions,s.roomPositions);assert.equal(final.dusts.length,n+1);assert.deepEqual(errors,[])
 console.log(n,'PASS')
}))
}finally{await b.close()}
})()
