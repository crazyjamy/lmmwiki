const assert=require('node:assert/strict')
;(async()=>{
 const load=f=>import(process.env.PUB+'/'+f+'.mjs')
 const {DUSTS}=await load('dust-data'),{personality,lifeScene,observeLife}=await load('dust-life')
 const {createState}=await load('dust-engine'),{setPropZone}=await load('galaxy-zones')
 const {goldInterval,goldProduction}=await load('economy')
 const time=Date.UTC(2026,11,25,3),groups=new Map()
 let count=0
 for(const d of DUSTS){
 const fav=personality(d.id).favorite
 if(!groups.has(fav.id))groups.set(fav.id,{name:fav.name,stars:[]})
 groups.get(fav.id).stars.push(d.name)
 const amounts=[]
 for(const [label,gap,z,active,ok] of [['near',10,0,true,true],['limit',18,0,true,true],['far',19,0,true,false],['away',10,1,true,false],['none',10,0,false,false]]){
 const s=createState(time);s.roomLevel=25
 const x=s.dusts[0];x.id=d.id;x.xp=8
 s.ownedFurniture=[fav.id];s.furnitureLevels={[fav.id]:3};s.decorations=active?[fav.id]:[]
 setPropZone(s,fav.id,z)
 s.roomPositions.dust[1]={x:30,y:42};s.roomPositions.furniture[fav.id]={x:30+gap,y:42}
 x.goldAt=time+goldInterval(s,x)
 assert.equal(lifeScene(s).get(1).near,ok)
 observeLife(s,time);observeLife(s,time+1)
 assert.equal(s.life.memories.filter(id=>id==='1').length,Number(ok))
 if(active)amounts.push(goldProduction(s,x,time+300000).amount)
 count++
 }
 assert.equal(new Set(amounts).size,1)
 }
 console.log(JSON.stringify({count,groups:Object.fromEntries(groups)},null,2))
})()
