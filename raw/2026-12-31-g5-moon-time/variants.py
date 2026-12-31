from pathlib import Path
import shutil
s=Path('run.mjs').read_text().replace("const modeWish=process.argv[3],mode=modeWish","const modeWish='guidedOne',mode=process.argv[3]").replace("if(tx('depart'","if(tx('depart'")
s=s.replace('let ret=j.trip.end;',"""let ret=j.trip.end;if(ret>t+170000)throw Error('late');""")
Path('weeks.mjs').write_text(s)
for sec in [60,70,75,90]:
 p=Path('test'+str(sec));p.mkdir(exist_ok=True)
 for f in Path('web').glob('*.mjs'):shutil.copy(f,p/f.name)
 f=p/'trip-duration.mjs';f.write_text(f.read_text().replace('20,45,90','20,45,'+str(sec)))
