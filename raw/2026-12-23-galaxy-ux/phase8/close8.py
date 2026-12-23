from driver import *
if js("return !!sessionStorage.ux8"):
 js("const old=JSON.parse(sessionStorage.ux8); for(const [k,v] of old){if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)} sessionStorage.removeItem('ux8')")
 print('restored',js("return JSON.parse(localStorage.getItem('tiny-dust-club-v1')).roomLevel"))
print(json.load(u.urlopen(u.Request(url,method='DELETE'))))
