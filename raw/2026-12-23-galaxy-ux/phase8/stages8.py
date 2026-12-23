from layout8 import *
import subprocess
def seed(lv,lang):
 d=json.loads(subprocess.check_output(['node','seed8.mjs',str(lv),lang]))
 call('window',{'handle':call('window')})
 js("""if(!sessionStorage.ux8){const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));if(s.roomLevel!==1||s.gold!==60||s.sparkles!==6)throw Error('not fresh');sessionStorage.ux8=JSON.stringify(Object.keys(arguments[0]).map(k=>[k,localStorage.getItem(k)]))}
 for(const [k,v] of Object.entries(arguments[0]))localStorage.setItem(k,v)""",d)
 call('refresh',{})
 time.sleep(1.5)
 print(lv,lang,info(),flush=True)
 js("""window.ev=[];for(let t of ['pointerdown','pointerup','click','touchstart','touchend'])document.addEventListener(t,e=>ev.push([t,e.target.id,e.clientY,e.isTrusted]),true)""")
def nari():
 click('#roomQuestGuide');click('#nari-tab-progress')
if __name__=='__main__':
 seed(99,'ko');nari()
 verify('level99')
 js("""document.querySelector('.galaxy-stories').scrollIntoView({block:'center',behavior:'instant'})""")
 time.sleep(.6)
 tap('.galaxy-archive>summary')
 print(js("return [document.visibilityState,document.querySelector('.galaxy-archive').open,ev.slice(-6)]"),flush=True)
 if not js("return document.querySelector('.galaxy-archive').open"):click('.galaxy-archive>summary')
 verify('list99')
