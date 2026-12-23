from stages8 import *
def activate():
 call('window',{'handle':call('window')});time.sleep(.5)
def show(name,root='#roomList'):
 activate()
 return verify(name,root)
def seeded(lv,lang):
 seed(lv,lang);activate()
seeded(9,'ko')
click('.navigation [data-page=shop]')
shop='.shop-galaxy-fold'
show('shop9',shop)
click('.shop-galaxy-line')
assert show('pay9',shop)['pay']==[False,True]
click('#main [data-upgrade-room=sparkles]')
assert js("const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return s.roomLevel===10&&s.gold===0&&s.sparkles===0")
show('result10',shop)
click('[data-growth-result] [data-room-story]')
show('read10','.modal-card')
click('[data-room-reward="10"]')
show('claim10','.modal-card')
call('refresh',{});time.sleep(1.5);activate()
assert js("const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return s.roomLevel===10&&s.roomGrowth.claimed.includes(10)&&s.sparkles===0")
print('PASS purchase + reward reload',flush=True)
seeded(100,'en')
click('#settings');click('#modal [data-open-rooms]')
d=show('map100');assert d['back']==1 and not d['pay']
click('[data-story-back]')
assert js("return !!document.querySelector('#gameLanguage')")
print('PASS settings',flush=True)
seeded(49,'en');nari()
show('nari49')
seeded(99,'ko');nari()
show('nari99')
js("document.querySelector('.galaxy-stories').scrollIntoView({block:'center',behavior:'instant'})")
time.sleep(.5)
click('.galaxy-archive>summary')
show('archive99')
