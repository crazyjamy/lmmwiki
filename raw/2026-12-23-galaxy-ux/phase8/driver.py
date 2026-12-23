import urllib.request as u,json,base64,time,sys,os
folder='/tmp/ux8/'
url='http://localhost:58748/session/'+open(folder+'phone.session').read().strip()
def call(path,data=None,method=None):
 req=u.Request(url+'/'+path,json.dumps(data).encode() if data!=None else None,{'Content-Type':'application/json'},method=method)
 try:return json.load(u.urlopen(req,timeout=40))['value']
 except u.HTTPError as e:raise RuntimeError(str(json.load(e)['value'])[:230])
def js(s,*args):return call('execute/sync',{'script':s,'args':args})
def shot(n):open(folder+n+'.png','wb').write(base64.b64decode(call('screenshot')))
def info():return js("""return [innerWidth,innerHeight,devicePixelRatio,document.querySelector('script[src*="game-"]')?.getAttribute('src'),!!localStorage.getItem('tiny-dust-club-v1'),document.querySelector('#beginPlaying')?.offsetHeight,document.querySelector('#modalTitle')?.textContent]""")
def tap(q):
 el=call('element',{'using':'css selector','value':q})
 call('element/'+next(iter(el.values()))+'/click',{})
 time.sleep(.55)
if __name__=='__main__':
 if 'start' in sys.argv:
  call('url',{'url':'https://dustgame-web-git-codex-vercel-preview-star-1fcf.vercel.app/'})
  time.sleep(1)
 print(info())
def touch(q):
 x,y=js("""const e=document.querySelector(arguments[0]);let r=e.getBoundingClientRect();if(r.bottom>innerHeight || r.top<65){e.scrollIntoView({block:'center',behavior:'instant'});r=e.getBoundingClientRect()}return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]""",q)
 time.sleep(.2)
 call('actions',{'actions':[{'type':'pointer','id':'finger','parameters':{'pointerType':'touch'},'actions':[{'type':'pointerMove','duration':0,'x':x,'y':y,'origin':'viewport'},{'type':'pointerDown','button':0},{'type':'pause','duration':100},{'type':'pointerUp','button':0}]}]})
 time.sleep(.6)
