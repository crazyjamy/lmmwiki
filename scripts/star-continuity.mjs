// Lv.3·4의 원화 경로에 같은 단계의 실제 크기와 초승달 얼굴 위치를 연결한다.
import {writeFileSync} from 'node:fs';
import {DUSTS} from '../../dustgame/web/dust-data.mjs';
import {starAppearance,starLevelScale,crescentFaceInset} from '../../dustgame/web/star-art.mjs';
const data={};
for(const id of ['crumb','mint','soot','pink','dew','night']){
  const {shape}=DUSTS.find(s=>s.id===id);
  data[id]=[3,4].map(l=>({path:starAppearance(shape,Math.floor(l/2),l).path,
    scale:starLevelScale(l),inset:crescentFaceInset(shape,l)}));
}
writeFileSync(new URL('../docs/design-examples/solar/buds.js',import.meta.url),
  '// scripts/star-continuity.mjs로 추출한 Lv.3·4 원화\nwindow.starBuds='+JSON.stringify(data,null,2)+';\n');
