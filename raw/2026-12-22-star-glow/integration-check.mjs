// node raw/2026-12-22-star-glow/integration-check.mjs <공개판 web 경로> <테스트판 web 경로>
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const source=readFileSync(new URL('../../docs/design-examples/solar/profile-data.js',import.meta.url),'utf8');
const rows=JSON.parse(source.split('window.starProfileData=')[1].trim().slice(0,-1));
for(const dir of process.argv.slice(2)){
  const load=name=>import(pathToFileURL(resolve(dir,name+'.mjs')).href);
  const {DUSTS}=await load('dust-data'),{CHARACTERS}=await load('dust-character');
  const {personality}=await load('dust-life'),{emotionNames}=await load('gift-face-tween');
  const {PRIORITY,eligibleEmotion}=await load('star-emotion-policy');
  const {level,stage}=await load('dust-engine');
  const differences=[];
  for(const {id,name,color} of DUSTS){
    const row=rows.find(r=>r.id===id),{action,face,motion}=CHARACTERS[id];
    for(const [k,v] of Object.entries({name,color,action,face,motion,mood:personality(id).mood.name})){
      if(row?.[k]!==v)differences.push([id,k,row?.[k],v]);
    }
  }
  console.log(dir.split('/').slice(-2,-1)[0],DUSTS.length,'종 / 위키 고유 ID',new Set(rows.map(r=>r.id)).size,'차이',JSON.stringify(differences));
  console.log('감정',Object.keys(emotionNames).length,'우선순위',JSON.stringify(PRIORITY));
  console.log('레벨/원화 단계/생활 감정 대상', [0,2,4,6,8,10].map(xp=>[level(xp),stage(xp),eligibleEmotion({xp,stored:false})].join('/')).join(' '));
}
