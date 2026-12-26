const {chromium}=require((process.env.GAME||process.cwd()+'/../../../dustgame')+'/node_modules/playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome'}),errors=[]
 try{
 for(const [width,height,m] of [[390,844,''],[320,568,'last'],[430,932,'discovery'],[360,740,'away'],[375,667,'blank']]){
 const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,reducedMotion:width===320?'reduce':'no-preference'})
 p.setDefaultTimeout(4000)
 p.on('pageerror',e=>errors.push(e.message))
 p.on('request',r=>{if(/^http/.test(r.url()))errors.push(r.url())})
 const e=x=>p.evaluate(x),ok=async x=>assert(await e(x),x),tap=async(...args)=>{for(const a of args)await p.tap('[data-a="'+a+'"]')},shot=f=>p.screenshot({path:f+'.png'})
 await p.goto(require('url').pathToFileURL(process.cwd()+'/sky.html').href+'#'+m)
 await ok('area.clientHeight===area.scrollHeight && document.body.scrollWidth===innerWidth && new Set(all().map(d=>d.id)).size===50')
 await shot(''+width)
 if(!m){
 await ok("grown()===50 && box().length===45 && pub.checkMix(r.s,{}).reason==='allComplete'&&pub.checkMix(r.s,(({group,rarity,essence})=>({group,rarity,essence}))(info('pink'))).reason==='allComplete'")
 const state=await e('JSON.stringify(r.s)')
 await tap('play','send:오른쪽','home');await p.waitForTimeout(1600)
 await ok("r.plays[3]==='왼쪽'")
 await tap('play','send:오른쪽');await p.waitForTimeout(650);await shot('light');await p.waitForTimeout(1000)
 await tap('home','book');await shot('book');await tap('letter','backBook','friends','pick:51','book','next','mark')
 await ok("r.marks[51]===3&&r.marks[3]===0&&pub.status(r.s,ori,day).sender==='솔라'")
 await p.reload();await ok("active().uid===51&&r.plays[3]==='오른쪽'&&r.marks[51]===3")
 await tap('dex','species:pink');await shot('pair');await tap('pick:3')
 assert.equal(await e('JSON.stringify(r.s)'),state)
 await tap('pet');await p.waitForTimeout(1150)
 await tap('friends','pick:51','profile')
 for(let i=0;i<3;i++){await tap('pet');await p.waitForTimeout(1150)}
 await ok('active().xp===10&&!pub.finalStar(r.s,active())')
 await tap('story','read');await shot('grown')
 await ok('pub.finalStar(r.s,active())&&find(3).xp===10&&r.s.finalObservations.pink.oldUid===3')
 await tap('friends','pick:4','swap:3','friends','pick:3','swap:4')
 await ok("active().uid===3&&r.marks[3]===0&&r.plays[3]==='오른쪽'")
 console.log('PASS interrupt, completed play, reading, sender, unchanged game state, reload, twins, care, story, swap')
 }else if(m==='last'){
 await ok('grown()===49');await tap('profile','confirm','profile','confirm','observe')
 await ok("full()&&active().uid===3&&room().length===6&&all().length===51")
 await tap('play','send:오른쪽','dex');await ok("r.plays[3]==='오른쪽'&&!q('[data-a=mix]')");await shot('complete')
 }else if(m==='discovery'){
 await ok('grown()===0');await tap('dex','mix');await p.waitForFunction(()=>all().length===52);await ok('box().length===46')
 }else if(m==='away'){
 await tap('friends','pick:3','invite');await ok("active().uid===3&&r.marks[3]===0&&room().length===6")
 }else{
 await ok('!Object.keys(r.plays).length&&!Object.keys(r.marks).length');await tap('book','next','home');await ok('!Object.keys(r.marks).length')
 }
 console.log('PASS',width,height,m||'full')
 await p.close()
 }
 assert.deepEqual(errors,[]);console.log('PASS no page errors or external requests')
 }finally{await b.close()}
})().catch(e=>{console.error(e.message.slice(0,350),e.stack.split('\n').slice(-3));process.exitCode=1})
