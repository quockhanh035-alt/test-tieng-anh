"""Máy có nhẹ không: ở mỗi màn, mọi hiệu ứng chạy mãi chỉ được dịch, xoay, phóng to hoặc đổi độ trong, trên một miếng riêng.
   Phạm luật là iPhone phải vẽ lại màn hình 60 lần mỗi giây, máy nóng và giật. Đếm cả số lần vẽ lại thật trong 2 giây.
   python3 kiem-tra/nhe-may.py"""
import asyncio
from playwright.async_api import async_playwright
from chung import *
LOI=0
SOI="""()=>{const DUOC=new Set(['transform','opacity','rotate','scale','translate','offset','computedOffset','easing','composite']),o=[];let n=0;
 for(const a of document.getAnimations()){const f=a.effect,e=f&&f.target;if(!e||f.getTiming().iterations!==Infinity||a.playState!=='running')continue;n++;
  const c=getComputedStyle(e,f.pseudoElement||null),ten=(e.className.baseVal??e.className)+(f.pseudoElement||'')+' '+a.animationName,w=[];
  if(e.ownerSVGElement)w.push('nằm trong SVG');const P=new Set(f.getKeyframes().flatMap(k=>Object.keys(k)));for(const p of P)if(!DUOC.has(p))w.push('đổi '+p);
  if(c.filter!=='none')w.push('có filter');if((c.maskImage||c.webkitMaskImage||'none')!=='none')w.push('có mask');
  const r=f.pseudoElement?parseFloat(c.width)*parseFloat(c.height):e.getBoundingClientRect().width*e.getBoundingClientRect().height;if(r>innerWidth*innerHeight*2)w.push('miếng quá to');
  if(w.length)o.push(ten+': '+w.join(', '))}
 return [n,[...new Set(o)]]}"""
async def main():
    global LOI
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[];p=await mo(b,430,819,loi=er,cho=5000);V=p.evaluate;c=await p.context.new_cdp_session(p)
        async def xem(ten,it):
            global LOI
            n,o=await V(SOI);ev=[];xong=asyncio.Event();h=lambda e:ev.extend(e['value']);k=lambda e:xong.set();c.on('Tracing.dataCollected',h);c.on('Tracing.tracingComplete',k)
            await c.send('Tracing.start',{'categories':'devtools.timeline','transferMode':'ReportEvents'});await p.wait_for_timeout(2000);await c.send('Tracing.end');await xong.wait();c.remove_listener('Tracing.dataCollected',h);c.remove_listener('Tracing.tracingComplete',k)
            ve=sum(e['name']=='Paint' for e in ev)/2;ok=not o and ve<=12 and n>=it;LOI+=not ok;print(('  đạt  ' if ok else '  HỎNG ')+f'{ten}: {n} hiệu ứng chạy mãi, vẽ lại {ve:.0f} lần mỗi giây',*o,sep='\n         ' if o else ' ')
        await xem('màn hỏi tên',1)
        for st in (4,9,14):
            await V("""st=>{S={name:'x',total:25,start:3,active:SKILLS.slice(),ans:Array.from({length:12},(_,i)=>[i,0]),ms:0,st};show('quiz');const i=BANK.findIndex(q=>q[4]==='gap'&&q[1]===3),q=BANK[i];phase='ask';t0=Date.now();cur={i,plays:1,v:3,p:[2,1,3,0]};render();Q.tap(3);check()}""",st);await p.wait_for_timeout(2500);await xem(f'combo x{st+1}',8)   # sao trên thanh combo giờ là 3 đến 5 dải, trước đây 6 đến 12 ngôi sao rời
        # thanh năng lượng: sao phải nguyên ngôi, vệt sáng bắt đầu và hết vòng đều ngoài thanh, từ x15 màu đỏ tím
        SAO="""()=>{const W=$('.bar>i').getBoundingClientRect().width,o=[];document.querySelectorAll('.saot i').forEach((e,k)=>{const l=parseFloat(e.style.left),w=parseFloat(e.style.width),x=parseFloat(e.style.backgroundPositionX);if(l<-1.1||l+w>W+1.1)o.push('dải '+k+' lòi ra ngoài');let n=0;for(let m=-3;m<9;m++)for(const [a,,r] of SAO3){const c=a+x+m*96;if(c+r<=0||c-r>=w)continue;n++;if(c-r<0||c+r>w)o.push('dải '+k+' cắt sao')}if(!n)o.push('dải '+k+' không có sao')});return o}"""
        VET="""()=>{const i=$('.bar>i'),a=document.getAnimations().find(a=>a.animationName==='shine'&&a.effect.target===i);if(!a)return 'không có vệt sáng chạy mãi';if(a.effect.getTiming().iterations!==Infinity)return 'vệt sáng chỉ chạy một lần';const c=getComputedStyle(i,'::after'),l=parseFloat(c.left),w=parseFloat(c.width),b=parseFloat(c.backgroundSize);return l+b<=.5&&l+w>=i.clientWidth-.5?'':'vệt sáng còn trong thanh khi hết vòng: '+[l,w,b,i.clientWidth]}"""
        for w in (320,430,834):
            await p.set_viewport_size({'width':w,'height':819});o=[]
            for tong,da,st in ((40,4,4),(40,7,7),(25,5,4),(25,12,9),(40,20,14),(25,24,24)):
                await V("""([t,d,st])=>{S={name:'x',total:t,start:3,active:SKILLS.slice(),ans:Array.from({length:d},(_,i)=>[i,0]),ms:0,st};const i=BANK.findIndex(q=>q[4]==='gap'&&q[1]===3);phase='ask';t0=Date.now();cur={i,plays:1,v:3,p:[2,1,3,0]};render();Q.tap(3);check()}""",[tong,da,st]);await p.wait_for_timeout(700)
                o+=[f'{tong} câu, x{st+1}: {x}' for x in await V(SAO)+[y for y in [await V(VET)] if y]]
                if st==14 and await V("$('.bar').dataset.t+$('.cb').dataset.t")!='33':o.append('x15 chưa đổi màu')
            LOI+=len(o);print('  HỎNG ' if o else '  đạt  ',f'thanh năng lượng, máy rộng {w}:',o or 'sao nguyên ngôi, vệt sáng liền mạch')
        await p.set_viewport_size({'width':430,'height':819})
        await V("""()=>{navigator.share=()=>Promise.resolve();const a=[];while(a.length<25){const i=nextItem(a,3,SKILLS,new Set());a.push([i,diff(BANK[i])<=3.5?0:1])}S={name:'Khánh',total:25,start:3,active:SKILLS.slice(),ans:a,ms:612000,st:0};finish()}""")
        await p.wait_for_selector('#r1 .chan:not(.cho)',timeout=20000);await p.wait_for_timeout(1500);await xem('trình độ, bảng nhảy',7);await V("$('#t2').click()")
        for k,it in (('CEFR',5),('IELTS',7),('TOEIC',3),('APTIS',2),('VSTEP',3)):
            await V("k=>$('#r2 [data-k='+k+']').click()",k);await p.wait_for_timeout(4200);await xem('thang '+k,it)
        await V("$('#r2 [data-k=IELTS]').click()");await p.wait_for_timeout(3600);await V("$('#t3').click()");await p.wait_for_selector('#t4.moi0',timeout=60000);await p.wait_for_timeout(4200);await xem('lộ trình, cúp',15)  # đợi bàn tay chạm mẫu (khoảng 3,5 giây) đi khỏi
        await V("$('#t4').click()");await p.wait_for_timeout(4000);await xem('màn cuối',4);await V("$('#zs').click()");await p.wait_for_timeout(2000);await xem('hộp quà mở khóa',5);await V("$('#qua').click()");await p.wait_for_timeout(3000);await xem('thách đấu',6)
        LOI+=len(er);print(er or '');await b.close()
asyncio.run(main());print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
