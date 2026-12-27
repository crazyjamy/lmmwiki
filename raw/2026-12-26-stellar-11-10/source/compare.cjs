const {chromium}=require(process.cwd()+'/../dustgame/node_modules/playwright-core')
const {execFileSync}=require('child_process'),assert=require('node:assert/strict'),path=require('path')
const pub=execFileSync(process.execPath,[__dirname+'/pack.cjs'],{env:{...process.env,BASELINE:'yes'},encoding:'utf8'}).trim()
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const outcomes=await Promise.all([pub,path.resolve(__dirname,'../sky.html')].map(async (file,i)=>{
  const p=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,locale:'ko-KR'})
  const errors=[];p.on('pageerror',e=>errors.push(e.message))
  const actions=[]
  p.setDefaultTimeout(5500)
  await p.goto('file://'+file);await p.waitForTimeout(650)
  for(const [group,essence] of [['pop','spark'],['daily','moon']]){
   await p.tap('#glowTrigger')
   for(const [k,v] of [['group',group],['rarity','common'],['essence',essence]])await p.selectOption('#pick-'+k,v)
   await p.tap('#summon');await p.waitForSelector('#welcome');await p.waitForTimeout(900)
   await p.screenshot({path:'/tmp/compare110-'+i+group+'.png'})
   const s=await p.evaluate(()=>JSON.parse(window.demo114.getItem('tiny-dust-club-v1')))
   actions.push([await p.innerText('#welcome'),s.gold,s.sparkles,s.materials,s.collectionBook,s.selectedUid,s.dusts.map(d=>[d.uid,d.id,d.xp,d.stored,d.readStories,Object.keys(d).sort()]),Object.keys(s).sort()])
   await p.reload();await p.waitForTimeout(650)
  }
  assert.deepEqual(errors,[])
  return actions
 }))
 assert.deepEqual(...outcomes);console.log('PASS: public 93 and candidate, two births, primary action, inventory, roster, book and save keys')
 }finally{await browser.close()}
})()
