import {DUSTS} from './web/dust-data.mjs';
import {createState,pet,mix,finishMix} from './web/dust-engine.mjs';
import {ROOMS,startClock,buyFairy,collectGold,collectAllGold,goldProduction,upgradeRoom,FAIRY_PRICE} from './web/economy.mjs';
import {fairyArt} from './web/icons.mjs';
export function setup(props){
 const now=Date.now(),s=createState(now-1800000),target=DUSTS[49];
 Object.assign(s,{gold:18000,sparkles:79,roomLevel:25,fairyOwned:false,decorations:props,ownedFurniture:props.slice(),furnitureLevels:Object.fromEntries(props.map(id=>[id,1]))});
 s.dusts=DUSTS.slice(0,49).map(({id},i)=>{const d={uid:i+1,id,xp:4,nickname:'',stored:false,readStories:[]};startClock(s,d,now-1800000);return d});
 s.nextUid=50;s.selectedUid=1;
 for(const key of ['group','rarity','essence'])s.materials[key][target[key]]=key==='essence'?10:1;
 return {s,art:fairyArt('fairy'),price:FAIRY_PRICE,goal:()=>ROOMS[s.roomLevel]?.goldCost,ready:i=>goldProduction(s,s.dusts[i]).amount,
 get:i=>collectGold(s,i+1),all:()=>collectAllGold(s),pet:i=>pet(s,Date.now(),i+1),hire:()=>buyFairy(s),upgrade:()=>upgradeRoom(s,'gold'),mix:()=>mix(s,target),finish:()=>finishMix(s),target}
}
