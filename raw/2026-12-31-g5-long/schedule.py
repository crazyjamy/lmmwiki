from pathlib import Path
s=Path('repeat.mjs').read_text()
a=s.index('   const deadline=')
b=s.index(' function record',a)
s=s[:a]+'''   const {d,i}=choices[0],roll=rng(seed+visit*7919);
   if(mode==='need'&&j.blueprints[i]&&j.stock[i]>=3)return;
   const night=schedules[sch].at(-1)===hourOfVisit;
   const m=!s.adventureCount||mode==='short'?0:mode==='half'?30:mode==='two'?120:night?480:120;
   if(!tx('depart',()=>T.depart(s,d,E.level(d.xp),defs[d.id].essence,roll,t,i,m)))throw Error('start');
 }
 function claim(t){
   const trip=s.starTrips?.trip;
   if(!trip)return;
   if(trip.end>t||!tx('trip',()=>T.collectTrip(s,t,rng(seed+visit*3571)))||T.collectTrip(s,t))throw Error('claim');
   tripCount++;
 }
 let hourOfVisit;
'''+s[b:]
s=s.replace('end=t+600000;birth(t);','end=t+600000;hourOfVisit=h;claim(t);birth(t);').replace('expedition(t+430000);birth(end);','birth(end);').replace('  peak=Math.max(peak,active().length);','  expedition(end);peak=Math.max(peak,active().length);')
assert 'expedition(end)' in s
Path('schedule.mjs').write_text(s)
