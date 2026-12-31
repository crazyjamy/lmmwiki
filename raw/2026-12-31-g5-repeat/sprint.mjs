import assert from 'node:assert/strict'
console.log('seconds,wind,gap,trips,elapsed,gold,basalt,crafted,remaining')
for(const seconds of [90,70]){
 const mod=n=>import('./'+(seconds===90?'base':'web')+'/'+n+'.mjs')
 const [E,T,S,{tripDuration}]=await Promise.all(['dust-engine','star-trips','one-sky','trip-duration'].map(mod))
 for(let wind=0;wind<=10;wind++)for(const gap of [0,5,7,10,20,35]){
  const start=Date.parse('2027-01-04T00:00:00Z')
  let s=S.convertSky(E.createTempoState(start)),t=start,n=0
  s.roomLevel=100;s.dusts[0].xp=8
  if(wind){s.ownedFurniture=['windchime'];s.decorations=['windchime'];s.furnitureLevels.windchime=wind}
  const duration=Math.round(tripDuration(s,2)*1000),roll=()=>0
  while(t+duration<=start+600000){
   const d=s.dusts[0]
   assert(T.depart(s,d,E.level(d.xp),E.getDust(d.id).essence,roll,t,2))
   const end=t+duration;assert.equal(s.starTrips.trip.end,end)
   s=E.restore(JSON.stringify(s),end-1)
   assert(!T.collectTrip(s,end-1,roll));assert(T.collectTrip(s,end,roll));n++
   s=E.restore(JSON.stringify(s),end)
   assert(!T.collectTrip(s,end,roll));assert.equal(s.gold,60+n*10);assert.equal(s.starTrips.stock[2],n)
   t=end+gap*1000
  }
  const j=s.starTrips
  assert(T.workshop(s,'craft',2));assert(!T.workshop(s,'craft',2))
  const back=E.restore(JSON.stringify(s),t)
  assert.equal(back.starTrips.stock[2],n-3);assert(back.starTrips.crafted[2])
  console.log([seconds,wind,gap,n,(t-start)/1000-gap,s.gold-60,n,j.crafted[2],back.starTrips.stock[2]].join(','))
 }
}
