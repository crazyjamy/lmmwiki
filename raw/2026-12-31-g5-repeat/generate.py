from pathlib import Path
s=Path('run.mjs').read_text().replace("const modeWish=process.argv[3],mode=modeWish","const modeWish='guidedOne',mode=process.argv[3],policy=mode.split('-')[1],gap=Number(mode.split('-')[2])*1000")
s=s.replace('const defs=',"const {tripDuration}=await mod('trip-duration');\nconst defs=")
a=s.index('   let {d,i}=choices[0]')
b=s.index(' function record',a)
s=s[:a]+'''   const deadline=t+170000, roll=rng(seed+visit*7919);
   for(let pass=0;pass<10;pass++){
     const {d,i}=(policy==='moon'?choices.find(x=>x.i===2):null)||choices[0];
     if(policy==='need'&&j.blueprints[i]&&j.stock[i]>=3)return;
     if(t+Math.round(tripDuration(s,i)*1000)>deadline)return;
     if(!tx('depart',()=>T.depart(s,d,E.level(d.xp),defs[d.id].essence,roll,t,i)))throw Error('start');
     const ret=j.trip.end;
     if(ret>deadline||T.collectTrip(s,ret-1,roll)||!tx('trip',()=>T.collectTrip(s,ret,roll))||T.collectTrip(s,ret,roll))throw Error('return');
     tripCount++;
     if(policy==='once')return;
     t=ret+gap;
     choices.sort((a,b)=>(Number(j.blueprints[a.i])-Number(j.blueprints[b.i]))||j.stock[a.i]-j.stock[b.i]||a.i-b.i);
   }
 }
'''+s[b:]
s=s.replace(' E.restore(JSON.stringify(s),t0+(k+1)*day);',""" const back=E.restore(JSON.stringify(s),t0+(k+1)*day);
 if(back.gold!==g||back.sparkles!==b||String(T.journal(back).stock)!==String(j.stock)||back.roomLevel!==s.roomLevel)throw Error('reload');""")
s=s.replace("firstMoa slotBlocked dg","firstMoa slotBlocked tripCount tripGold production stock0 stock1 stock2 tripMat2 boughtMat2 giftMat2 craftMat2 designMat2 ornaments first100 dg")
Path('repeat.mjs').write_text(s)
s=s.replace("policy==='moon'","policy.startsWith('moon')").replace('else {gift(end);craft(end);','''else {gift(end);craft(end);
    if(policy==='moonGift')for(const d of active()){
     const j=T.journal(s),g=G.giftStatus(s,d.uid,end);
     if(!g.eligible||g.done||j.stock[2]<=0||G.reserveWarning(s,2,1))continue;
     if(!tx('gift',()=>G.giveStarGift(s,d.uid,2,end)).ok||G.giveStarGift(s,d.uid,2,end).ok)throw Error('gift');
     giftOK++;
    }
    ''')
Path('repeat.mjs').write_text(s)
