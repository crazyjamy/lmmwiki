// 공개 64의 실제 Lv.5 원화와 기본 표정 정보만 내보낸다.
import {writeFileSync} from 'node:fs';
import {dustArt} from '../../dustgame/web/gift-motion-art.mjs';
import {DUSTS} from '../../dustgame/web/dust-data.mjs';
import {crescentFaceInset} from '../../dustgame/web/star-art.mjs';
const stars=['soot','pink','mint','night','dew'].map(id=>{
  const {name,shape,expression}=DUSTS.find(d=>d.id===id);
  const art=dustArt(id,2,'',5);
  const start=art.indexOf('<defs>'),end=art.indexOf('<g transform="translate(',art.indexOf('star-pattern'));
  if(start<0||end<0||!art.slice(end).includes('pet-gaze'))throw Error('원화 구조를 확인하세요. '+id);
  const body=art.slice(start,end).trim().replace(/dust-(glow|reflection|pattern)-\d+/g,'dust-$1-1')+'</g></g>';
  return {id,name,shape,expression,inset:crescentFaceInset(shape,5),body};
});
writeFileSync(new URL('../docs/design-examples/solar/shapes.js',import.meta.url),
  '// scripts/star-shapes.mjs로 추출한 Lv.5 원화\nwindow.starShapes = '+JSON.stringify(stars,null,2)+';\n');
