"""Chụp và đo màn #xin: mọi cỡ máy x mọi app, lúc đầu và lúc app chặn"""
import asyncio,os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from chung import mo
from playwright.async_api import async_playwright
IP='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 ';IPAD=IP.replace('iPhone; CPU iPhone OS','iPad; CPU OS');AN='Mozilla/5.0 (Linux; Android 14; SM-A546E; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0 Mobile Safari/537.36 '
APP={'zalo-ip':(IP+'Zalo iOS/601','tren'),'mess-ip':(IP+'[FBAN/MessengerForiOS;FBAV/530.0]','duoi'),'fb-ip':(IP+'[FBAN/FBIOS;FBAV/530.0]','hai'),'insta-ip':(IP+'Instagram 400.0','tren'),'tiktok-ip':(IP+'musical_ly_40 BytedanceWebview','hai'),'zalo-ipad':(IPAD+'Zalo iOS/601','tren'),'zalo-an':(AN+'Zalo android/12','tren'),'mess-an':(AN+'[FB_IAB/Orca-Android;FBAV/530.0;]','tren'),'fb-an':(AN+'[FB_IAB/FB4A;FBAV/530.0;]','tren')}
IPM={'16-pro-max':(440,821),'15':(393,715),'13-mini':(375,674),'se':(375,603),'se1':(320,504),'ngang-max':(832,356),'ngang-15':(734,329),'ngang-se':(667,323)}
ANM={'s24-ultra':(412,780),'a54':(360,670),'cu-nho':(320,480),'gap-ngoai':(280,560),'gap-mo':(673,740),'tab':(800,1180),'ngang':(780,268)}
PAD={'doc':(834,1080),'ngang':(1194,720),'mini':(744,1020),'chia-doi':(507,1080)}
DO="""()=>{const r=e=>{const b=e.getBoundingClientRect();return[b.left,b.top,b.right,b.bottom].map(Math.round)},v=[...document.querySelectorAll('#duong p,#duong svg,#xinc,#xinn,#chepl,#olai,#mtd')].filter(e=>e.offsetParent||e.tagName==='svg'&&e.getBoundingClientRect().width).map(e=>[e.id||e.tagName,r(e)]),L=[];
for(const[n,b]of v)if(b[0]<0||b[1]<0||b[2]>innerWidth||b[3]>innerHeight)L.push('tràn '+n+b);
for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){const a=v[i][1],b=v[j][1];if(a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3])L.push('đè '+v[i][0]+' '+v[j][0])}
const x=document.querySelector('#xin');if(x.scrollHeight>x.clientHeight)L.push('cuộn '+(x.scrollHeight-x.clientHeight));
const T=[...x.querySelectorAll('.mt')].filter(e=>e.getBoundingClientRect().width).map(s=>{const p=s.firstElementChild,m=p.getScreenCTM(),q=new DOMPoint(40,7).matrixTransform(m);return[Math.round(innerWidth-q.x),Math.round(q.y),Math.round(innerHeight-q.y)]});
return{L,T,chu:x.innerText}}"""
async def main():
    loi=[];n=0;loai=sys.argv[1] if len(sys.argv)>1 else 'chromium';sem=asyncio.Semaphore(6);os.makedirs('/tmp/anh',exist_ok=True)
    async with async_playwright() as pw:
        b=await getattr(pw,loai).launch()
        async def mot(app,ua,goc,may,w,h,zoom):
          async with sem:
            cx=await b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,user_agent=ua,device_scale_factor=2);p=await mo(b,w,h,cx=cx);ten=f'{app}_{may}'+('_chu-to' if zoom>1 else '')
            if zoom>1:await p.evaluate("z=>{for(const e of document.querySelectorAll('#duong,#xinc,#xinn,#chepl,#olai'))e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*z+'px'}",zoom)
            d0=await p.evaluate(DO);await p.evaluate("document.querySelector('#mora').addEventListener('click',e=>e.preventDefault())")
            await p.tap('#xinn');await p.wait_for_selector('#duong',state='visible',timeout=9000);d=await p.evaluate(DO);L=d0['L']+d['L']
            if 'Safari' in d['chu']+d0['chu'] or 'Chrome' in d['chu']:L.append('còn chữ Safari/Chrome')
            if len(d['T'])!=(2 if goc=='hai' else 1):L.append('số mũi tên')
            for x,t,du in d['T']:
                if not 20<=x<=32 or min(t,du)>20:L.append(f'mũi tên lệch {x},{t},{du}')
            if goc!='hai' and (d['T'][0][1]<20)!=(goc=='tren'):L.append('sai góc')
            await p.screenshot(path=f'/tmp/anh/{loai}-{ten}.png');await cx.close()
            if L:loi.append(ten);print('LỖI',ten,(w,h),L)
        V=[mot(app,ua,goc,may,w,h,z) for app,(ua,goc) in APP.items() for may,(w,h) in (PAD if 'ipad' in app else IPM if app.endswith('ip') else ANM).items() for z in ((1,1.3) if app.endswith('an') else (1,))]
        await asyncio.gather(*V);await b.close()
    print(loai,len(V),'ca,',len(loi),'lỗi');sys.exit(bool(loi))
asyncio.run(main())
