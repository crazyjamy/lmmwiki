from driver import *
def click(q):
 js("""const e=document.querySelector(arguments[0]);if(!e)throw Error(arguments[0]);const r=e.getBoundingClientRect();if(r.bottom>innerHeight||r.top<66)e.scrollIntoView({block:'center',behavior:'instant'});e.click()""",q)
 time.sleep(.8)
def verify(name,root='#roomList'):
 d=js("""let el=document.querySelector(arguments[0]);if(!el)throw Error(arguments[0]);let targets=[...el.querySelectorAll('button,summary')].filter(x=>x.offsetHeight);return {width:innerWidth,height:innerHeight,visible:document.visibilityState,overflow:[el,...targets].filter(x=>x.scrollWidth>x.clientWidth+1).map(x=>x.className),min:Math.min(...targets.map(x=>x.offsetHeight)),back:document.querySelectorAll('#modal [data-story-back]').length,pay:[...el.querySelectorAll('[data-upgrade-room]')].map(b=>!b.disabled)}""",root)
 print(name,d,flush=True);shot(name)
 assert not d['overflow']
 return d
if __name__=='__main__':
 call('window',{'handle':call('window')})
 print(info(),js("return document.visibilityState"),flush=True)
 if info()[5]:click('#beginPlaying')
 if not js("return !!document.querySelector('#nari-tab-progress')"):click('#roomQuestGuide')
 click('#nari-tab-progress')
 verify('nari1')
 click('.galaxy-archive>summary')
 verify('archive1')
