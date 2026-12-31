import fs from 'node:fs';
const mode='actual',root=process.argv[2]+'/', mod=n=>import(root+n+'.mjs?v=galaxy-stories-100-20261213');
const [E,C,R,{DUSTS},S,Daily,F,T,G,Life,L,Mem,V,Look,Furn,Design]=await Promise.all(['dust-engine','economy','rooms','dust-data','one-sky','daily-sparkles','furniture-quests','star-trips','star-gifts','dust-life','room-layout','room-memory','ornament-variants','galaxy-looks','furniture','furniture-designs'].map(mod));
const defs=Object.fromEntries(DUSTS.map(r=>[r.id,r]));
const t0=Date.parse('2027-01-04T00:00:00+09:00'),day=86400000,hour=3600000;
const schedules={'1':[20],'3':[8,14,20],'5':[7,10,13,16,20],weekend:[8,14,20]};
const rng=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const furnIds=['lamp','cushion','hourglass','plant','rug','basket','windchime','musicbox','wishboard','starlamp','prism','starmobile','workbench','candle','blanket','terrarium','bookshelf','teacup','glassjar','postbox'];
const lookOrder=[...Look.looks].sort((a,b)=>a.cost-b.cost);
const play=(target,sch,seed,style='balanced')=>{
 let rnd=rng(seed),s=S.convertSky(E.createTempoState(t0)),l={},obs=0,starts=0,firstGrowth=null,firstExpand=null,firstMoa=null,firstGift=null,firstCraft=null,first3=null,firstDesign=null,firstLook=null,first100=null,firstFurn10=null,firstPairStarted=false,intro=false,giftTry=0,giftOK=0,giftStock=0,giftReserve=0,giftNoEligible=0,craftNoStock=0,craftNoBlueprint=0,designNoStock=0,buyFails=0,wishTry=0,wishOK=0,roomFail=0,upgradeFail=0,slotBlocked=0,pendingBlocked=0,daysNoBirth=0,tripCount=0,wait=0,obsDay=0,peak=0,visit=0,snap=[];
 const active=()=>s.dusts.filter(x=>!x.stored), ds=t=>(t-t0)/day;
 const keys=Object.entries(s.materials).flatMap(([k,sub])=>Object.keys(sub).map(id=>[k,id]));
 const stock=()=>keys.map(([k,id])=>s.materials[k][id]),initial=stock(),parts={};
 if(keys.length!==12)throw Error(keys.length);
 const tx=(name,fn)=>{let prior=stock(),g=s.gold,b=s.sparkles,before=[...(s.starTrips?.stock||[0,0,0])],r=fn(),a=l[name]??={gi:0,go:0,si:0,so:0,mi:[0,0,0],mo:[0,0,0]};const items=parts[name]??=keys.map(()=>[0,0]);stock().forEach((v,i)=>{let diff=v-prior[i];items[i][Number(diff<0)]+=Math.abs(diff)});
 let dg=s.gold-g,db=s.sparkles-b;a.gi+=Math.max(0,dg);a.go+=Math.max(0,-dg);a.si+=Math.max(0,db);a.so+=Math.max(0,-db);for(let i=0;i<3;i++){let dm=(s.starTrips?.stock?.[i]||0)-before[i];a.mi[i]+=Math.max(0,dm);a.mo[i]+=Math.max(0,-dm)}return r};
 const sum=(n,k)=>l[n]?.[k]||0;
 const total=k=>Object.values(l).reduce((a,v)=>a+v[k],0);
 const collect=t=>{if(s.fairyOwned)tx('production',()=>C.collectAllGold(s,t));else for(let d of active())tx('production',()=>C.collectGold(s,d.uid,t))};
 function expand(t){if(s.roomLevel>=100)return;let ok=tx('expand',()=>C.upgradeRoom(s,'gold',s.roomLevel+1,t)).ok;if(!ok&&style==='mixedSpark'&&s.fairyOwned&&s.sparkles>=R.ROOMS[s.roomLevel].cost+150)ok=tx('expandSpark',()=>C.upgradeRoom(s,'sparkles',s.roomLevel+1,t)).ok;if(!ok)roomFail++;else{firstExpand??=ds(t);if(s.roomLevel===100)first100??=ds(t)}}
 function quest(t){for(let id of furnIds){if(F.furnitureQuest(s,id)?.ready)tx('quest',()=>F.claimFurnitureQuest(s,id,t));else if(s.ownedFurniture.includes(id)&&!s.decorations.includes(id))tx('place',()=>C.toggleFurniture(s,id,t))}for(let i=0;i<3;i++)if(s.starTrips?.crafted[i]&&!s.starTrips.placed[i])tx('place',()=>T.workshop(s,'place',i));}
 function upgrade(t){let candidates=[...s.ownedFurniture].filter(id=>Furn.canUpgrade(s,Furn.furnitureLevel(s,id))).sort((a,b)=>{
   let p=id=>['lamp','cushion','hourglass'].includes(id)?0:1;return (style==='growth'?p(a)-p(b):0)||Furn.furnitureLevel(s,a)-Furn.furnitureLevel(s,b)||furnIds.indexOf(a)-furnIds.indexOf(b)
 });if(candidates.length){let id=candidates[0],r=tx('upgrade',()=>C.upgradeFurniture(s,id,t));if(!r.ok)upgradeFail++;else if(r.level===10)firstFurn10??=ds(t)}
   let j=T.journal(s),idx=[0,1,2].filter(i=>j.crafted[i]&&Furn.canUpgrade(s,j.levels[i])).sort((a,b)=>j.levels[a]-j.levels[b])[0];if(idx!==undefined)tx('tripUpgrade',()=>T.workshop(s,'upgrade',idx))}
 function merge(t){for(let a of [...active()]){let cand;while(s.dusts.includes(a)&&(cand=E.mergeCandidates(s,a.uid)[0])){let r=tx('merge',()=>E.mergeDust(s,a.uid,cand.uid,t));if(!r.ok)break;firstGrowth??=ds(t);for(let j=0;j<E.unlockedStories(a);j++)tx('story',()=>E.readStory(s,a.uid,j))}}}
 function birth(t){if(!s.pending||s.pending.end>t)return false;let r=tx('birth',()=>E.finishMix(s,t));if(!r)return false;obs++;obsDay++;merge(t);if(active().length>target){let d=s.dusts.find(x=>x.uid===r.dust.uid&&!x.stored);if(d&&!tx('store',()=>E.storeDust(s,d.uid,t)).ok)throw Error('store failed')}if(active().length>target)throw Error('target exceeded');return true}
 function selectRecipe(force=false){let d=force?defs.crumb:defs[active().find(a=>a.xp<10)?.id];if(!d)return {};let v={group:d.group,rarity:d.rarity,essence:d.essence},needs=E.mixNeeds(s,v),cost=needs.reduce((z,n)=>z+n.missing*C.materialPrice(n.key,n.id,s),0);
 if(s.sparkles-cost<(s.fairyOwned||force?0:80))return {};
 for(let n of needs)if(n.missing)tx('recipeBuy',()=>C.buyMaterial(s,n.key,n.id,n.missing));return v}
 function start(t,k){if(s.pending){pendingBlocked++;return false}
 if(active().length>=target&&s.dusts.filter(x=>x.stored).length>=R.storageCapacity(s)){slotBlocked++;return false}
 let v={};if(!firstPairStarted&&s.dusts.some(x=>x.id==='crumb'&&x.xp===0)&&starts>=1){v=selectRecipe(true);if(v.group)firstPairStarted=true}else if(k%2===1&&starts%2===0)v=selectRecipe()
 const r=tx('mix',()=>E.mix(s,v,t,rnd));if(!r.ok){slotBlocked++;return false}starts++;wait+=s.pending.end-t;return true}
 function buy(i,n=1){let ok=true;for(let k=0;k<n;k++){if(i!==0&&!s.fairyOwned&&s.sparkles<T.destinations[i].price+80){buyFails++;return false}if(!tx('materialBuy',()=>T.workshop(s,'buy',i))){buyFails++;ok=false;break}}return ok}
 function craft(t){let j=T.journal(s);
   for(let i=0;i<3;i++){if(j.crafted[i])continue;if(!j.blueprints[i]){craftNoBlueprint++;continue}let missing=Math.max(0,3-j.stock[i]);if(missing){craftNoStock++;if(style==='craftFirst'||style==='balanced'||style==='giftFirst'||style==='mixed'||style==='mixedSpark')buy(i,missing)}
     if(tx('craft',()=>T.workshop(s,'craft',i))){firstCraft??=ds(t);if(j.crafted.every(Boolean))first3??=ds(t);break}}
 }
 function gift(t){let j=T.journal(s), eligible=active().filter(d=>{let g=G.giftStatus(s,d.uid,t);return g.eligible&&!g.done});if(!eligible.length){giftNoEligible++;return}
   let d=eligible[(visit-1)%eligible.length],i=G.preferredMaterial(d.id);if(!Number.isInteger(i))return;giftTry++;
   if(j.stock[i]<1){giftStock++;if(style!=='noBuy')buy(i)}
   if(G.reserveWarning(s,i,1))giftReserve++;
   // craft-first preserves final three only when already on hand; gift-first/balanced honor confirmation
   if(style==='craftFirst'&&!j.crafted[i]&&j.stock[i]<=3)return;
   if(tx('gift',()=>G.giveStarGift(s,d.uid,i,t)).ok){giftOK++;firstGift??=ds(t)}
 }
 function design(t){let j=T.journal(s);for(let id of Object.keys(V.variants)){if(T.designLevel(s,id)<2)continue;for(let choice of ['old','new']){let field=choice==='new'?'newOrnaments':'ornaments';if(j[field]?.[id])continue;let mat=V.variants[id].material,cost=choice==='new'?3:Design.designCost(Design.designs[id]);if(j.stock[mat]<cost){designNoStock++;if(style!=='noBuy')buy(mat,cost-j.stock[mat]);}
    if(tx('design',()=>V.applyVariant(s,id,choice))){firstDesign??=ds(t);return}
   }}
 }
 function look(t){if(s.roomLevel<10)return;let v=lookOrder.find(x=>!Look.wardrobe(s).owned.includes(x.id));if(v&&tx('look',()=>Look.changeLook(s,v.group,v.id,true)))firstLook??=ds(t)}
 function stories(t){let m=Mem.memoryProgress(s);while(m.canRead&&!m.complete){if(!tx('shelter',()=>Mem.readRoomMemory(s,m.next)).ok)break;m=Mem.memoryProgress(s)}for(let k=10;k<=s.roomLevel;k+=10)if(!s.roomGrowth.claimed.includes(k)){R.readRoomChapter(s,k);tx('galaxyStory',()=>R.claimRoomChapter(s,k))}tx('guest',()=>R.claimRoomGuest(s,t))}
 function wishes(t){Life.planWishes(s,t);let a=active().find(d=>!Life.smallWish(s,d,t).done);if(!a)return;let w=Life.smallWish(s,a,t);wishTry++;
   if(!w.ready){
    if(w.kind===1)L.moveRoomItem(s,'dust',a.uid,68,22);
    if(w.kind===2){let other=active().find(d=>d.uid!==a.uid);if(other)L.placeBeside(s,a,other)}
    if(w.kind===0){let id=Life.personality(a.id).favorite.id,p=s.roomPositions.furniture[id]||Life.FURNITURE_SPOTS[id];if(p&&s.decorations.includes(id)){L.moveRoomItem(s,'dust',a.uid,p.x,p.y);Life.finishWishPlay(s,a,id,w.day,t)}}
   }
   if(tx('wish',()=>Life.claimWish(s,a.uid,t)).ok)wishOK++;
 }
 function expedition(t){let j=T.journal(s);
   // Rotate an eligible stored traveler only for a missing blueprint; when none is mature, choose the highest-level matching stored star to grow during normal play.
   for(let i of [1,2]){
     if(j.blueprints[i]||active().some(d=>T.canVisit(T.destinations[i],E.level(d.xp),defs[d.id].essence)))continue;
     let d=s.dusts.filter(d=>d.stored&&defs[d.id].essence===T.destinations[i].essence).sort((a,b)=>b.xp-a.xp)[0];
     if(!d)continue;
     let a=active().filter(x=>x.id!==d.id&&defs[x.id].essence!==T.destinations[1].essence&&defs[x.id].essence!==T.destinations[2].essence).sort((a,b)=>a.xp-b.xp)[0];
     if(!a)continue;
     if(active().length<target)tx('rotate',()=>E.takeOutDust(s,d.uid,t));
     else if(s.dusts.filter(x=>x.stored).length<R.storageCapacity(s)){if(tx('rotate',()=>E.storeDust(s,a.uid,t)).ok)tx('rotate',()=>E.takeOutDust(s,d.uid,t));}
   }
   let choices=[];for(let i=0;i<3;i++){let d=active().find(d=>T.canVisit(T.destinations[i],E.level(d.xp),defs[d.id].essence));if(d)choices.push({i,d})}if(!choices.length)return;
   // Alternate eligible destination, prioritize first missing blueprint, then lowest material stock
   choices.sort((a,b)=>(Number(j.blueprints[a.i])-Number(j.blueprints[b.i]))||j.stock[a.i]-j.stock[b.i]||a.i-b.i);
   let {d,i}=choices[0];if(tx('depart',()=>T.depart(s,d,E.level(d.xp),defs[d.id].essence,rnd,t,visit%4===0?null:i))){
     let ret=j.trip.end;if(tx('trip',()=>T.collectTrip(s,ret,rnd)))tripCount++
   }
 }
 function record(k){let j=T.journal(s),g=s.gold,b=s.sparkles;let dg=g-(60+total('gi')-total('go')),db=b-(6+total('si')-total('so'));let mat=[0,1,2].map(i=>j.stock[i]-Object.values(l).reduce((z,x)=>z+x.mi[i]-x.mo[i],0));if(dg||db||mat.some(Boolean)||peak>target)throw Error('ledger '+JSON.stringify({dg,db,mat,peak,target}));
  const balance=stock().map((v,i)=>v-initial[i]-Object.values(parts).reduce((n,a)=>n+a[i][0]-a[i][1],0));
 if(balance.some(Boolean))throw Error('parts');
 E.restore(JSON.stringify(s),t0+(k+1)*day);
 snap.push({mode,keys,initial,balance,parts:structuredClone(parts),n:target,sch,seed,style,date:k+1,lv:s.roomLevel,active:active().length,stored:s.dusts.filter(d=>d.stored).length,peak,obs,starts,discovered:s.collectionBook.discovered.length,lv6:s.dusts.filter(d=>d.xp===10).length,waitHours:wait/hour,daysNoBirth,pendingBlocked,slotBlocked,
  gold:g,sparkles:b,gin:total('gi'),gout:total('go'),sin:total('si'),sout:total('so'),production:sum('production','gi')+sum('merge','gi'),tripGold:sum('trip','gi'),expGold:sum('expand','go'),expSparkles:sum('expandSpark','so'),upGold:sum('upgrade','go'),tripUpGold:sum('tripUpgrade','go'),designGold:sum('design','go'),lookGold:sum('look','go'),matGold:sum('materialBuy','go'),matSparkles:sum('materialBuy','so'),recipeSparkles:sum('recipeBuy','so'),moaSparkles:sum('moa','so'),wishSparkles:sum('wish','si'),
  giftTry,giftOK,giftStock,giftReserve,giftNoEligible,craftNoStock,craftNoBlueprint,designNoStock,buyFails,wishTry,wishOK,roomFail,upgradeFail,tripCount,craft:j.crafted.filter(Boolean).length,blueprints:j.blueprints.filter(Boolean).length,owned:s.ownedFurniture.length,maxFurn:s.ownedFurniture.filter(id=>Furn.furnitureLevel(s,id)===10).length,upLevels:s.ownedFurniture.reduce((z,id)=>z+Furn.furnitureLevel(s,id)-1,0),tripMax:j.levels.filter(l=>l===10).length,ornaments:Object.keys(j.ornaments||{}).length+Object.keys(j.newOrnaments||{}).length,looks:Look.wardrobe(s).owned.length,stock0:j.stock[0],stock1:j.stock[1],stock2:j.stock[2],giftMat0:l.gift?.mo[0]||0,giftMat1:l.gift?.mo[1]||0,giftMat2:l.gift?.mo[2]||0,craftMat0:l.craft?.mo[0]||0,craftMat1:l.craft?.mo[1]||0,craftMat2:l.craft?.mo[2]||0,designMat0:l.design?.mo[0]||0,designMat1:l.design?.mo[1]||0,designMat2:l.design?.mo[2]||0,tripMat0:l.trip?.mi[0]||0,tripMat1:l.trip?.mi[1]||0,tripMat2:l.trip?.mi[2]||0,boughtMat0:l.materialBuy?.mi[0]||0,boughtMat1:l.materialBuy?.mi[1]||0,boughtMat2:l.materialBuy?.mi[2]||0,firstGrowth,firstExpand,firstMoa,firstGift,firstCraft,first3,firstDesign,firstLook,first100,firstFurn10,dg,db,dm:mat.join('/'),ledger:structuredClone(l)})
 }
 for(let k=0;k<180;k++){obsDay=0;if(sch==='weekend'&&k%7<5){daysNoBirth++;if([29,89,179].includes(k))record(k);continue}
 for(let h of schedules[sch]){visit++;let t=t0+k*day+h*hour,end=t+600000;birth(t);collect(t);if(style==='growth')expand(t);quest(t);stories(t);
  tx('drop',()=>Daily.dropDailySparkles(s,t));for(let q of [...s.dailySparkles.drops])tx('dropCollect',()=>Daily.collectDailySparkle(s,q.uid,t));
  for(let j=0;j<3;j++){let a=active()[j%Math.max(active().length,1)];if(a)tx('pet',()=>E.pet(s,t+j*1200,a.uid))}
  if(!s.fairyOwned&&tx('moa',()=>C.buyFairy(s)).ok)firstMoa=ds(t);
  wishes(t+4000);
  let at=t+5000;for(let j=0;j<2;j++){if(!start(at,k))break;if(s.pending.end>t+420000)break;at=s.pending.end;birth(at);at+=1000}
  expedition(t+430000);birth(end);collect(end);quest(end);stories(end);
  // one of each per visit; wallet competition actively modeled
  if(style==='giftFirst'){gift(end);craft(end);design(end);upgrade(end);expand(end);look(end)}
  else if(style==='craftFirst'){craft(end);design(end);upgrade(end);gift(end);expand(end);look(end)}
  else if(style==='growth'){expand(end);upgrade(end);craft(end);gift(end);design(end);look(end)}
  else {gift(end);craft(end);upgrade(end);expand(end);design(end);look(end)}
  peak=Math.max(peak,active().length);
 }
 if(!obsDay)daysNoBirth++;if([29,89,179].includes(k))record(k);
 }
 return snap
};
const result=[];
for(let style of ['mixed','mixedSpark'])for(let n of [3,6,12,50])for(let s of ['3','weekend'])for(let seed of [23,71,139])result.push(...play(n,s,seed,style));
fs.writeFileSync(new URL('./full-mixed-'+mode+'.json',import.meta.url),JSON.stringify(result));console.log(mode,result.length,'rows',result.filter(x=>x.dg||x.db||x.dm!=='0/0/0').length,'mismatch')
