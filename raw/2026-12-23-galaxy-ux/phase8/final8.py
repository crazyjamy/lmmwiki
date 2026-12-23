from stages8 import *
for lv,lang in [(1,'ko'),(10,'ko'),(1,'en'),(10,'en')]:
 seed(lv,lang)
 assert info()[3]==os.environ['BUNDLE']
 call('window',{'handle':call('window')})
 nari();click('[data-galaxy-next-story]')
 time.sleep(.9)
 hook='[data-room-memory]' if lv==1 else '[data-room-reward="10"]'
 h=js("""const b=document.querySelector(arguments[0]);return [b.getBoundingClientRect().height,getComputedStyle(b).minHeight,b.dataset.cardPart]""",hook)
 print('measured',h,flush=True)
 assert h[0]>=44 and h[2]=='action'
 call('window',{'handle':call('window')})
 time.sleep(.5)
 verify('final'+str(lv)+lang,'.modal-card')
 click(hook);time.sleep(.6)
 if lv==10:
  assert js("return document.querySelector('[data-room-reward]').disabled")
  call('refresh',{});time.sleep(1.3)
  assert js("return JSON.parse(localStorage.getItem('tiny-dust-club-v1')).roomGrowth.claimed.includes(10)")
 else:assert js("return !document.querySelector('#modal [data-room-memory]')&&!!document.querySelector('#modal [data-story-back]')")
 print(lv,lang,'PASS',flush=True)
