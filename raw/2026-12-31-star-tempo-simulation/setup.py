from pathlib import Path
import shutil,json
base=Path('g2-run/public'); root=Path('tempo-sim'); rows=json.loads((root/'rows.json').read_text())
for mode in ['base','A','B','D']:
 p=root/mode;p.mkdir(exist_ok=True)
 for f in base.glob('*.mjs'): shutil.copyfile(f,p/f.name)
 if mode=='base': continue
 rates={r['id']:[r['cycle'],r['amount'] if mode!='D' else min(r['amount'],round(r['oldAmt']*1800000/r['oldCycle'])),r['oldAmt']] for r in rows}
 (p/'tempo-model.mjs').write_text('export const tempo='+json.dumps(rates)+';\n')
 f=p/'gold-rates.mjs';s=f.read_text();s="import {tempo} from './tempo-model.mjs';\n"+s;s=s.replace('return ({common:20,rare:30,legend:40}[DUSTS[i].rarity]+i%3*3)*1000;','return tempo[d.id][0];');f.write_text(s)
 f=p/'economy.mjs';s=f.read_text();s="import {tempo} from './tempo-model.mjs';\n"+s;s=s.replace("return normal*(100+Math.round(100*cushionBonus(s))+clockBonus(activeLevel(s,'hourglass')));","return Math.round(normal*tempo[d.id][1]/tempo[d.id][2]*(100+Math.round(100*cushionBonus(s))+clockBonus(activeLevel(s,'hourglass'))));");f.write_text(s)
 if mode=='B':
  f=p/'gold-clock.mjs';f.write_text(f.read_text().replace('GOLD_CAP_MS=30*60*1000','GOLD_CAP_MS=180*60*1000'))
