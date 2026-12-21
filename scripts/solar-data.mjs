// 인접한 dustgame 공개판 6630268에서 솔라 Lv.5 원화와 표정 좌표만 추출한다.
import {writeFileSync} from 'node:fs';
import {dustArt} from '../../dustgame/web/gift-motion-art.mjs';
import {emotionalFace, emotionGroups} from '../../dustgame/web/gift-face-tween.mjs';
import {personality} from '../../dustgame/web/dust-life.mjs';
const art=dustArt('crumb',2,'',5);
const body=art.slice(art.indexOf('<defs>'),art.indexOf('<g transform="translate(0 0)">')).trim()+'</g></g>';
if(!body.includes('star-pattern')||!body.includes('dust-glow-1')) throw Error('솔라 원화 구조 확인 필요');
const mood=personality('crumb').mood.name;
const groups=Object.entries(emotionGroups).map(([title,faces])=>[title,
  Object.entries(faces).map(([id,name])=>[id,name,emotionalFace(mood,id)])]);
writeFileSync(new URL('../docs/design-examples/solar/data.js',import.meta.url),
  '// scripts/solar-data.mjs로 생성한 솔라 원화와 감정 좌표\nwindow.solarSheet = '+JSON.stringify({body,groups},(key,v)=>typeof v==='number'?+v.toFixed(4):v,2)+';\n');

// Lv.1~4는 각 단계의 원화와 입을 보관한다. Lv.6은 Lv.5와 같은 기본 원화를 쓴다.
const young=[1,2,3,4].map(level=>{
  const svg=dustArt('crumb',Math.floor(level/2),'',level).split('<svg')[1].split('</svg>')[0];
  const model=svg.slice(svg.indexOf('<defs>')).replace(/dust-(glow|reflection)-\d+/g,'junior'+level+'-$1');
  if(model.includes('dust-mouth')!==(level>=2)) throw Error('어린 별 원화 확인 필요');
  return model;
});
writeFileSync(new URL('../docs/design-examples/solar/young.js',import.meta.url),
  '// scripts/solar-data.mjs로 추출한 Lv.1~4 원화\nwindow.solarYoung = '+JSON.stringify(young,null,2)+';\n');
