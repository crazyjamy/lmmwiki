const {chromium}=require(process.env.GAME+'/node_modules/playwright-core'),assert=require('node:assert/strict'),fs=require('fs')
const url=require('url').pathToFileURL(process.cwd()+'/home-4-10.html').href
;(async()=>{
 const b=await chromium.launch({channel:'chrome'}),rows=['width,height,residents,moa,pending,visible,centerHits,tapsGiftGoldPet,goldClaimed,storage,automationMs']
 try{await Promise.all([[320,568],[390,844],[820,1024]].map(async([width,height])=>{
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===820?'reduce':'no-preference'})
 p.setDefaultTimeout(2800)
 const errors=[]
 p.on('pageerror',e=>{console.log(width,String(e));errors.push(String(e))})
 p.on('request',r=>{if(!r.url().startsWith('file:')&&!r.url().startsWith('data:'))errors.push(r.url())})
 p.on('dialog',d=>d.accept())
 let count=0
 const tap=async id=>{count++;try{await p.tap('#'+id)}catch(e){console.log(width,id,(await p.locator('body').innerText()).slice(-230));throw e}}
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('stellar-410-home-v1')))
 const shot=t=>p.screenshot({path:width+'-'+t+'.png'})
 const check=async()=>{assert.deepEqual(errors,[]);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight+1))}
 await p.goto(url)
 for(const n of [3,20,50])for(const moa of [1,0])for(const pending of [1,0]){
 await tap('config')
 for(const [id,v] of [['scale',n],['fairy',moa],['pending',pending]])await p.selectOption('#'+id,''+v)
 await tap('reset');await check()
 const centers=await p.evaluate(()=>[...document.querySelectorAll('.actor')].filter(e=>{const r=e.getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')===e}).length)
 assert.equal(centers,n-pending)
 if(moa&&pending&&width===390)await shot('home'+n)
 if(!pending&&!moa&&n===50)await shot('fifty')
 count=0;const started=Date.now();await tap('news');await tap('gift');await tap(moa?'moa':'coins2');await tap(moa?'allgold':'gold2');await tap('pet')
 const earned=await state()
 assert.equal(earned.s.selectedUid,2);assert.equal(earned.s.sparkles,86+n-pending+1);assert(earned.s.gold>60)
 const taps=count,elapsed=Date.now()-started;assert(elapsed<30000)
 if(pending){
 await tap('travel');await tap('receive');await tap('letters')
 if(n===20&&moa)await shot('letters')
 await tap('back')
 const r=await state();assert.equal(r.s.selectedUid,2);assert.equal(r.s.adventureCount,6);assert.equal(r.owners['crumb:window'],1)
 }
 await tap('storage');await tap('out'+(n+1));if(n===50)await tap('swap51')
 const x=await state();assert.equal(x.s.selectedUid,n+1);assert.equal(x.s.dusts.find(d=>d.uid===2).stored,n===50)
 await check()
 rows.push([width,height,n,moa,pending,n-pending,centers,taps,earned.s.gold-60,n===50?'swap':'take',elapsed].join(','))
 }
 console.log(width,'matrix PASS')
 await tap('book');await p.fill('#search','달이');await tap('pick3')
 await tap('play');await tap('roll');await tap('back');await tap('skybook');await tap('share');await tap('back')
 await p.reload();assert.equal((await state()).memory[3].play,0);assert((await state()).memory[3].sky)
 await tap('config');await p.selectOption('#scale','3');await p.selectOption('#pending','1');await tap('reset')
 await tap('play');await tap('cloud');await shot('play');await tap('friend3');await tap('back')
 await tap('detail');await tap('merge3');await shot('merge');await tap('combine3')
 assert.equal((await state()).s.dusts.find(d=>d.uid===2).xp,10)
 await tap('notes');await tap('archive');await shot('archive');await tap('back')
 await tap('travel');await tap('receive');await tap('nari2');await tap('claimblanket')
 await tap('detail');await tap('story');await tap('read4');await tap('back')
 await tap('go');await tap('depart');await tap('skip');await tap('receive');await tap('back')
 await tap('book');await tap('birth');await p.waitForSelector('#pick5');await tap('pick5')
 await check();console.log(width,'long path PASS');await p.close()
 }))
 fs.writeFileSync('paths.csv',rows.join('\n')+'\n')
 }finally{await b.close()}
})()
