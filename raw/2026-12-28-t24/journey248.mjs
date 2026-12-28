import{chromium}from'playwright-core';
import assert from'node:assert/strict';
import fs from'node:fs';
const b=await chromium.launch({channel:'chrome'});
try{const rows=[];
for(const width of [320,390,430]){
const p=await b.newPage({viewport:{width,height:width===320?568:844},isMobile:true,hasTouch:true});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.clock.install({time:new Date('2026-12-28T03:00:00Z')});
await p.clock.pauseAt(new Date('2026-12-28T03:00:01Z'));
await p.goto(new URL('./t24-8.html',import.meta.url).href);
let t=0;
const go=async(n)=>{await p.clock.runFor((n-t)*1000);t=n};
const act=async(n,id)=>{await go(n);await p.evaluate(id=>{const e=document.querySelector(id);if(!e||!e.offsetWidth||e.disabled)throw Error('missing '+id);e.click()},id)};
const event=async label=>{
 const v=await p.evaluate(()=>[gold248.textContent.replaceAll(/[^0-9]/g,''),spark248.textContent.slice(2),level248.textContent.split(' ')[0],mix248.textContent,document.querySelector('#status245').innerText.split('\n')[0],layout.dataset.scene]);
 rows.push([width,t,label,...v]);return v
};
await event('시작');
await act(3,'#look');await go(6);await p.fill('#query245','루나');await act(8,'[data-pick="12"]');await event('찾기와 인사');
await act(11,'#take248');await event('직접 받기');await act(14,'#pet248');await event('쓰다듬기');
await act(18,'#moa248');await act(23,'#yes248');await act(27,'#moa248');await go(30);
assert.equal((await event('30초 모아 수령'))[0],'32588');
await act(34,'#level248');await act(40,'#yes248');await event('은하계 성장');
await act(44,'#mix248');await act(49,'#yes248');await go(51);assert.equal((await event('새 별 맞이'))[3],'50/50종');
await act(57,'#pet248');await event('새 별 쓰다듬기');
await act(62,'#look');await go(64);await p.fill('#query245','솔라');await act(67,'[data-pick="0"]');await act(71,'[data-map="50"]');await act(75,'#direct247');await event('직접 고리 타기');
let prev='play',count=0;
for(let sec=76;sec<300;sec++){
 await go(sec);const q=await p.getAttribute('#layout','data-scene');
 if(q&&q!==prev){assert(sec>=195);assert.equal((await event('자동 놀이'))[5],'light');count++}
 prev=q
}
assert.equal(count,1);await act(300,'#moa248');await event('5분 모아 재수령');
assert.deepEqual(errors,[]);await p.close()
}
console.log(rows.filter(r=>r[0]===390).map(r=>r.join(' ')).join('\n'));
fs.writeFileSync((process.env.CAPTURE_DIR||'/tmp')+'/daily248.csv','\ufeff너비,경과 초,행동,골드,반짝이,은하계,종류,상태,장면\n'+rows.map(r=>r.join(',')).join('\n')+'\n')
}finally{await b.close()}
