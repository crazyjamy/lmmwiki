import {createTempoState} from './web/dust-engine.mjs'
import {DUSTS} from './web/dust-data.mjs'
import {goldInterval,goldAmount} from './web/economy.mjs'
import {destinations,canVisit} from './web/star-trips.mjs'
import {distantSeconds} from './web/economy-support.mjs'
console.log('level,site,sec,distant,eligible,negative,zero,medianNet,lowestNet,maxTenMin,craftSeconds')
for(const level of [1,10,30,100])for(const [i,seconds] of [[0,[20,25,30]],[1,[40,45]],[2,[60,70,75,80,90]]])for(const sec of seconds){
 const s=createTempoState(0);s.roomLevel=level
 const dest=destinations[i]
 const a=DUSTS.filter(d=>canVisit(dest,5,d.essence)).map(d=>{d={...d,xp:8};return dest.gold-goldAmount(s,d)*sec*1000/goldInterval(s,d)}).sort((a,b)=>a-b)
 console.log([level,i,sec,distantSeconds(sec),a.length,a.filter(v=>v<0).length,a.filter(v=>v===0).length,((a[a.length/2-1]+a[a.length/2])/2).toFixed(2),a[0].toFixed(2),Math.floor(600/sec),3*sec].join(','))
}
