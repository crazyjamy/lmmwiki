// 원화에서 중복된 윤곽과 색만 모으고 이름과 표정 성격은 원본 프로필에서 가져온다.
import {writeFileSync} from 'node:fs';
import {DUSTS} from '../../dustgame/web/dust-data.mjs';
import {CHARACTERS} from '../../dustgame/web/dust-character.mjs';
import {dustArt} from '../../dustgame/web/gift-motion-art.mjs';
const paths=[];
const stars=DUSTS.map(({id,name})=>{
  const art=[1,2].map(l=>dustArt(id,l-1,'',l).split('<svg')[1]);
  const colors=svg=>svg.match(/rgb\([^)]+\)/g).slice(0,4);
  if(String(colors(art[0]))!==String(colors(art[1])))throw Error(id);
  const outline=art.map(svg=>{
    const path=svg.match(/class="dust-body"><path d="([^"]+)"/)[1];
    if(!paths.includes(path))paths.push(path);
    return paths.indexOf(path);
  });
  return {id,name,face:CHARACTERS[id].face,outline,colors:colors(art[0])};
});
writeFileSync(new URL('../docs/design-examples/solar/young-stars.js',import.meta.url),
  '// scripts/young-stars.mjs로 추출한 어린 별의 윤곽, 색, 표정 성격\nwindow.youngStars='+JSON.stringify({stars,paths},null,1)+';\n');
