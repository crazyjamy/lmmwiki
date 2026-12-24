// node scripts/build-room-comparison.mjs <dustgame 작업 경로>
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {readFileSync,writeFileSync} from 'node:fs';
const file=f=>pathToFileURL(resolve(process.argv[2],'web',f+'.mjs'));
const {DUSTS}=await import(file('dust-data'));
const {dustArt}=await import(file('gift-motion-art'));
const {emotionMotion}=await import(file('gift-motion'));
const {roomGain}=await import(file('room-star-growth'));
const growth=process.argv.includes('--growth');
const ids=growth?DUSTS.map(d=>d.id):['crumb','mint','soot','pink','night','dew'];
const moods=['happy','angry','sad','surprise','love'];
const data=ids.map(id=>{
 const {name,shape,expression}=DUSTS.find(d=>d.id===id);
 const plans=Object.fromEntries(moods.map(k=>[k,emotionMotion(id,k)]));
 const ranks=growth?[1,2,3,4,5,6]:[5];
 const stages=ranks.map(rank=>{
  const stage=rank===1?0:rank<4?1:2;
  const art=dustArt(id,stage,'',rank);
  const young=rank<3?dustArt(id,stage,'room-young',rank):null;
  const gentle=roomGain(rank)<1?Object.fromEntries(moods.map(k=>[k,emotionMotion(id,k,false,roomGain(rank)).frames])):null;
  return {rank,art,young,gentle};
 });
 return {id,name,shape,expression,plans,stages};
});
const helpers=['gift-face-tween','room-star-growth','room-expression'].map(f=>readFileSync(file(f),'utf8').replace(/^import .*$/gm,'')).join('\n');
const title=growth?'50종 성장 비교 · 3-31':'여섯 별의 표정과 빛 · 3-30';
const html=`<!doctype html><html lang="ko"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<style>
*{box-sizing:border-box}body{max-width:854px;margin:3vh auto;background:#0d1320;color:#eaf1ff;padding:16px;font:15px/1.55 system-ui,sans-serif}
small,output{color:#ffdf99}h1{font-size:clamp(22px,4vw,30px);margin:4px 0}p{color:#bdcce1;word-break:keep-all}
nav,footer,header,.sizes{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
select,button{font:inherit;border:1px solid #405272;background:#1c2943;color:inherit;border-radius:12px;min-height:44px;flex:1;white-space:nowrap;padding:4px 9px;cursor:pointer}
button[aria-pressed=true],#play{background:#ffdf99;color:#251e18}button:disabled{opacity:.56;cursor:default}
main{display:grid;grid-template-columns:repeat(3,1fr);background:radial-gradient(ellipse at 10% 10%,#42335c77,transparent 55%),radial-gradient(ellipse at 95% 120%,#37609288,transparent 60%),#101b34;border:1px solid #35496a;border-radius:20px;margin:13px 0;overflow:hidden}
article{padding:16px 3px 12px;text-align:center;border:1px solid #b2c7ff0c;font-size:14px}
.dust-art{display:block;margin:8px auto 14px;width:var(--size,65%);max-width:144px}svg{display:block;width:100%;overflow:visible}
input{width:100%;accent-color:#ffdf99;height:32px;cursor:pointer}output{margin-left:auto;font-variant-numeric:tabular-nums}
header{margin:12px 0}header button[aria-pressed=true]{background:#bbdcff}a{color:#bbdcff}
@media(max-width:570px){body{font-size:13px;padding:12px}main{grid-template-columns:repeat(2,1fr)}button{padding:4px 6px}.dust-art{max-width:100px}article{padding:10px 0}.sizes{width:100%}}
</style>
<small>별이 머무는 곳　 /　 ${growth?'3-31　 ·　 Lv.1–6':'3-30　 ·　 Lv.5'}</small><h1>${title.split(' · ')[0]}</h1>
${growth?'<label>별 선택　<select>'+data.map(({name,id})=>'<option value="'+id+'">'+name+'</option>').join('')+'</select></label>':''}
<p>${growth?'어린 별은 눈과 중심광을, Lv.3부터는 감정에 따라 달라지는 움직임을 살펴보세요.':'감정을 누르면 여섯 별이 함께 움직여요.'} 시간 막대를 멈춘 뒤 기존과 개선안을 번갈아 보세요.</p>
<nav>${['기쁨','화남','슬픔','놀람','애정'].map((label,i)=>'<button data-key="'+moods[i]+'">'+label+'</button>').join('')}</nav>
<header><button id="old">기존</button><button id="fresh">개선안</button>
<div class="sizes"><button data-size="0">확대</button><button data-size="34">34px</button><button data-size="28.56">28.56px</button></div></header>
<main></main>
<footer><button id="play">재생</button><button id="peak">대표 순간</button><button id="light">발광 켜짐</button><output></output></footer>
<input aria-label="감정 재생 시점" type="range" min="0" max="1450" step="1">
<p>${growth?'Lv.3은 몸 안에서, Lv.4부터는 몸 바깥까지 빛나요. Lv.6은 밝기를 유지하며 조금 느긋하게 반응해요.':'게임에서는 선택한 별 한 마리에만 적용돼요. 이 화면은 같은 시점의 차이를 보려고 여섯 별을 함께 재생합니다.'}</p>
<a href="../../wiki/design/bond-history.html#star-${growth?'growth':'room'}-live">적용 범위와 검사 결과 →</a>
<script type="module">
${helpers}
const data=${JSON.stringify(data)};
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),bar=q('input'),play=q('#play'),light=q('#light');
let actors=[],mood='happy',size=0,custom=true,on=true,frame=0,time=0;
function draw(ms){
 time=Math.min(1450,Math.max(0,ms));bar.value=time;
 for(const a of actors){
  const s=custom?sampleRoomExpression(a.base,mood,time/1450,a.id,a.rank):sampleGiftFace(a.plan,a.base,time);
  a.face.draw(s);
  a.motion.currentTime=reduced.matches?0:time;
  a.glow?.draw(s);
 }
 q('output').textContent=Math.round(time)+' / 1450 ms';
}
function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=time&&time<1450?'이어서 재생':'재생'}
function rebuild(){
 stop();
 for(const a of actors)a.motion.cancel();
 q('main').replaceChildren();
 q('main').style.setProperty('--size',size?size+'px':'65%');
 const picker=q('select');
 actors=[];
 for(const star of data){
  if(picker&&picker.value!==star.id)continue;
  const {id,name}=star;
  for(const {rank,art,young,gentle} of star.stages){
   const card=document.createElement('article');
   card.innerHTML=(custom&&young?young:art)+(picker?'Lv.'+rank:name);
   if(!on)card.querySelector('circle[fill*="-bud"]')?.remove();
   q('main').append(card);
   if(rank<3)continue;
   const base=idleGiftFace(star,rank),plan=star.plans[mood];
   const gaze=card.querySelector('.pet-gaze'),face=mountGiftFace(gaze,base,rank);
   const glow=custom&&on&&!reduced.matches?mountRoomLight(gaze,mood,id):null;
   if(custom)styleRoomFace(gaze,id,size>0,!!glow);
   const frames=custom?roomFrames(mood,gentle?.[mood]||plan.frames,id,rank):plan.frames;
  const motion=card.querySelector('.dust-art').animate(frames.map(f=>({...f,easing:'cubic-bezier(.42,0,.58,1)'})),{duration:1450,fill:'both'});
  motion.pause();actors.push({id,rank,base,plan,face,glow,motion});
  }
 }
 for(const b of all('[data-key]'))b.setAttribute('aria-pressed',b.dataset.key===mood);
 for(const b of all('[data-size]'))b.setAttribute('aria-pressed',+b.dataset.size===size);
 q('#old').setAttribute('aria-pressed',!custom);q('#fresh').setAttribute('aria-pressed',custom);
 play.disabled=reduced.matches;light.disabled=!custom||reduced.matches;
 light.textContent=light.disabled?'기본 원화':on?'발광 켜짐':'발광 꺼짐';
 draw(time);
}
function peak(){draw(1450*({happy:.36,angry:.55,sad:.52,surprise:.23,love:.65}[mood]));stop()}
function run(){
 if(reduced.matches)return peak();
 const origin=performance.now()-(time===1450?0:time);
 play.textContent='일시정지';
 function tick(now){draw(now-origin);if(time===1450)stop();else frame=requestAnimationFrame(tick)}
 frame=requestAnimationFrame(tick);
}
for(const b of all('[data-key]'))b.onclick=()=>{mood=b.dataset.key;time=0;rebuild();run()};
for(const b of all('[data-size]'))b.onclick=()=>{size=+b.dataset.size;rebuild()};
q('#old').onclick=()=>{custom=false;rebuild()};q('#fresh').onclick=()=>{custom=true;rebuild()};
light.onclick=()=>{on=!on;rebuild()};q('#peak').onclick=peak;
bar.oninput=()=>{draw(+bar.value);stop()};play.onclick=()=>frame?stop():run();
document.onvisibilitychange=()=>{if(document.hidden)stop()};
q('select')?.addEventListener('change',rebuild);
reduced.onchange=()=>{rebuild();peak()};rebuild();peak();
</script></html>`;
writeFileSync(new URL('../docs/design-examples/solar/'+(growth?'growth331':'room330')+'.html',import.meta.url),html.replace(/[ \t]+$/gm,''));
