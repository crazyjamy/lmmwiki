import assert from 'node:assert/strict';
import {convertSky} from './web/one-sky.mjs';
import fs from 'node:fs';
import {createState,restore,mix,finishMix,getDust,inRoom,storeDust} from './web/dust-engine.mjs';
import {DUSTS} from './web/dust-data.mjs';
import {planWishes,smallWish,personality,finishWishPlay,claimWish,localDay,nearFavorite,lifeScene,FURNITURE_SPOTS} from './web/dust-life.mjs';
import {furnitureLimit,hasFurnitureSpace,placedCount} from './web/furniture-space.mjs';
import {toggleFurniture,FURNITURE} from './web/economy.mjs';
import {moveRoomItem,placeBeside} from './web/room-layout.mjs';
import {propPage} from './web/one-sky.mjs';
import {depart} from './web/star-trips.mjs';
const now=Date.now();
function fixture(n){
 let s=convertSky(createState(now));s.roomLevel=n===12?6:25;let t=now;
 for(let i=1;i<n;i++){assert(mix(s,{},t,()=> (i+.5)/DUSTS.length).ok);t+=1400;assert(finishMix(s,t));}
 return {s,t};
}
for(const n of [12,50]){
 let {s,t}=fixture(n);
 const a=inRoom(s)[0],b=inRoom(s).find(x=>personality(x.id).favorite.id!==personality(a.id).favorite.id);
 const ar=personality(a.id).favorite.id,br=personality(b.id).favorite.id;
 const fillers=FURNITURE.map(x=>x.id).filter(x=>![ar,br].includes(x)).slice(0,furnitureLimit(s.roomLevel)-1);
 s.ownedFurniture=[ar,br,...fillers];s.furnitureLevels=Object.fromEntries(s.ownedFurniture.map(id=>[id,1]));for(const id of fillers)assert(toggleFurniture(s,id,t).ok);
 assert(planWishes(s,t));assert.equal(smallWish(s,a,t).kind,0);assert.equal(smallWish(s,b,t).kind,0);
 assert(toggleFurniture(s,ar,t).ok);assert(!hasFurnitureSpace(s));const before=JSON.stringify(s);const blocked=toggleFurniture(s,br,t);assert(!blocked.ok&&blocked.reason==='full');assert.equal(JSON.stringify(s),before);
 assert.equal(smallWish(s,b,t).kind,0);
 assert(toggleFurniture(s,ar,t).ok&&!s.decorations.includes(ar));assert(toggleFurniture(s,br,t).ok);
 const spot=s.roomPositions.furniture[br]||FURNITURE_SPOTS[br];s.oneSky.dust[b.uid]=propPage(s,br);assert(moveRoomItem(s,'dust',b.uid,Math.max(8,Math.min(92,spot.x-8)),Math.min(90,spot.y+7)).ok);assert(nearFavorite(s,b));
 const day=localDay(t);assert(finishWishPlay(s,b,br,day,t));let c=claimWish(s,b.uid,t);assert(c.ok);assert(!claimWish(s,b.uid,t).ok);
 let r=restore(JSON.stringify(s),t);assert.equal(smallWish(r,r.dusts.find(x=>x.uid===b.uid),t).done,true);assert.equal(r.sparkles,s.sparkles);assert(!claimWish(r,b.uid,t).ok);
 const saved=JSON.stringify(r.roomPositions);assert(storeDust(r,r.dusts.find(x=>x.uid!==b.uid&&!x.stored).uid,t).ok);assert.equal(JSON.stringify(r.roomPositions),saved);
 const day2=(day+1)*86400000-9*3600000+1;assert(planWishes(r,day2));assert.equal(smallWish(r,r.dusts.find(x=>x.uid===b.uid),day2).done,false);assert(!finishWishPlay(r,r.dusts.find(x=>x.uid===b.uid),br,day,day2));console.log('SLOT',n,'slot limit',furnitureLimit(s.roomLevel),'two kind0',ar,br,'full safely blocked',blocked.reason,'reopened',true,'received',c.amount,'duplicate/reload/day confirmed');
 // friend: force all stars dispersed and place a selected pair, then move one apart. Repeated same-day plan remains same.
 ({s,t}=fixture(n));
 const d=inRoom(s)[0],e=inRoom(s)[1];
 for(const other of inRoom(s).slice(2)){s.oneSky.dust[other.uid]=1;moveRoomItem(s,'dust',other.uid,90,80);}
 s.oneSky.dust[d.uid]=0;s.oneSky.dust[e.uid]=0;moveRoomItem(s,'dust',d.uid,15,15);moveRoomItem(s,'dust',e.uid,70,70);
 assert(planWishes(s,t));const init=smallWish(s,d,t);assert.equal(init.kind,2);assert(!init.ready);
 assert(placeBeside(s,d,e));assert(smallWish(s,d,t).ready);moveRoomItem(s,'dust',e.uid,15,15);assert(!smallWish(s,d,t).ready);assert.equal(smallWish(s,d,t).kind,2);assert(!claimWish(s,d.uid,t).ok);
 assert(placeBeside(s,d,e));assert(smallWish(s,d,t).ready);const cc=claimWish(s,d.uid,t);assert(cc.ok);assert(!claimWish(s,d.uid,t).ok);console.log('FRIEND',n,'initial kind2; ready, friend moved not ready, same plan, claim blocked, repositioned/claimed',cc.amount);
}
for(const n of [12,50])for(const mode of ['stored','trip']){
 const {s,t}=fixture(n),[a,b,...others]=inRoom(s);
 for(const star of others){s.oneSky.dust[star.uid]=1;moveRoomItem(s,'dust',star.uid,90,80)}
 s.oneSky.dust[1]=0;s.oneSky.dust[2]=0;
 moveRoomItem(s,'dust',1,15,15);moveRoomItem(s,'dust',2,70,70);
 planWishes(s,t);assert(placeBeside(s,a,b));assert(smallWish(s,a,t).ready);
 if(mode==='stored')assert(storeDust(s,b.uid,t).ok);
 else assert(depart(s,b,1,'moon',()=>0,t));
 const saved=restore(JSON.stringify(s),t);
 assert.equal(smallWish(saved,saved.dusts[0],t).kind,2);
 assert(!smallWish(saved,saved.dusts[0],t).ready);
 assert(!claimWish(saved,1,t).ok);assert(!claimWish(saved,2,t).ok);
 assert.deepEqual(saved.roomPositions,s.roomPositions);
 console.log(n,mode,'friend absent, blocked both, positions preserved');
}
