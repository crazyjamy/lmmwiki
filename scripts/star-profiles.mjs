// 원본 성격과 행동을 디자인 제안에서 분리한다. Lv.5는 비교용 정지 원화다.
import {writeFileSync} from 'node:fs';
import {DUSTS} from '../../dustgame/web/dust-data.mjs';
import {CHARACTERS} from '../../dustgame/web/dust-character.mjs';
import {personality} from '../../dustgame/web/dust-life.mjs';
import {dustArt} from '../../dustgame/web/gift-motion-art.mjs';
const data=DUSTS.map(({id,name,color})=>{
  const {action,face,motion}=CHARACTERS[id];
  const svg=dustArt(id,2,'',5).split('<svg')[1].split('</svg>')[0];
  const art=('<svg'+svg+'</svg>').replace(/dust-(glow|reflection|pattern)-\d+/g,'catalog-'+id+'-$1');
  if(!action||!art.includes('dust-body')||!art.includes('pet-gaze'))throw Error(id);
  return {id,name,color,action,face,motion,mood:personality(id).mood.name,art};
});
if(data.length!==50||new Set(data.map(s=>s.id)).size!==50)throw Error('50종 원본 확인 필요');
writeFileSync(new URL('../docs/design-examples/solar/profile-data.js',import.meta.url),
  '// scripts/star-profiles.mjs로 추출한 게임 원본\nwindow.starProfileData='+JSON.stringify(data,null,1)+';\n');
