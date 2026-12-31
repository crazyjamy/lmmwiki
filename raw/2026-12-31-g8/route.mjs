import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const b=await chromium.launch({channel:'chrome'}),url='https://crazyjamy.github.io/playground/dustgame/?tempo=E',key='playground:tiny-dust-club-v1:E';
async function main(width){
const p=await b.newPage({viewport:{width,height:820}});p.on('pageerror',e=>console.log(width,'error',e.message));p.setDefaultTimeout(24000)
const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),wait=n=>p.waitForTimeout(n)
await p.goto(url,{timeout:60000});const started=Date.now()
const go=async(...args)=>{for(const q of args){if(typeof q==='number')await wait(q);else await p.locator(q).first().click()}}
await go('#beginPlaying',950)
if(width!==390){await go('#settings');await p.selectOption('#gameLanguage','en');await go('#modal .close',500)}
console.log(width,await p.locator('#glowTrigger').innerText())
await p.screenshot({path:'start'+width+'.png'})
const tap=async q=>{await p.locator(q).first().press('Enter');await wait(600)}
await tap('[data-dust="1"]');await go('[data-detail]')
const box=await p.locator('.pet-portrait').boundingBox(),x=box.x+box.width/2,y=box.y+box.height/2
await p.mouse.move(x-20,y);await p.mouse.down();for(let i=0;i<6;i++)await p.mouse.move(x+(i%2?-20:20),y,{steps:5});await p.mouse.up();await go(700,'#modal .close',550)
assert((await read()).sparkles>6)
await tap('#glowTrigger');console.log(width,'pending',(await read()).pending);await wait(6500);console.log(width,await p.locator('body').innerText().then(t=>t.slice(-140)));await p.screenshot({path:'visit'+width+'.png'});if(await p.locator('#visitNext').count())await go('#visitNext',400);else{await tap('#roomQuestGuide');await go('[data-next-goal]',400)}
const second=(await read()).dusts[1]
if(second.id!=='crumb'){
 await go('[data-story-seat="2"]',650);await tap('#glowTrigger')
 const s=await read();assert.equal(s.pending.end-s.pending.start,10000);assert(s.dusts[1].stored)
 await p.screenshot({path:'pair'+width+'.png'});await go('#visitNext')
}
await go('[data-commit-merge]',450,'[data-chapter]',550,'#modal [data-quest-guide]','[data-claim-furniture=rug]',3200,'#modal .close',900)
await tap('#roomQuestGuide');console.log(width,'goal',await p.locator('body').innerText().then(x=>x.slice(-190)));if(await p.locator('[data-open-adventure]').count())await go('[data-open-adventure]');else{if(await p.locator('#modal .close:visible').count())await go('#modal .close',800);await tap('#adventureDoor')}await go('[data-trip-start]',20900,'#modal [data-trip-tab=discover].action-accent','[data-trip-collect]',900)
let a=await read()
assert(a.decorations.includes('rug'));assert.deepEqual(a.dusts[0].readStories,[0]);assert.equal(a.dusts[0].xp,2);assert.equal(a.starTrips.stock[0],1)
await p.screenshot({path:'reward'+width+'.png'});await p.reload();await wait(1800)
assert.equal((await read()).gold,a.gold);assert.equal((await read()).starTrips.trip,null)
console.log(width,second.id,a.gold,a.sparkles,a.starTrips.stock,Date.now()-started)
}
try{await Promise.allSettled([360,390,1280].map(main)).then(console.log)}finally{await b.close()}
