"""Chụp mọi dạng bài để xem tận mắt. python3 cong-cu/chup-man-hinh.py [may] [a|b|c]   -> kiem-tra/anh/<may>-<bố cục>.png
   may: một tên trong bảng MAY của kiem-tra/chung.py, ví dụ iphone-max, may-rat-nho, ipad-ngang"""
import asyncio,io,os,sys
sys.path.insert(0,os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'kiem-tra'))
from playwright.async_api import async_playwright
from PIL import Image
from chung import *
may=sys.argv[1] if len(sys.argv)>1 else 'iphone-max';L=sys.argv[2] if len(sys.argv)>2 else DANG;w,h=MAY[may]
CAU=[('r','q',0),('r','q',1),('g','gap',2),('l','q',0),('l','q',1),('l','dic',0),('g','ord',2),('v','drag',0),('v','drag',1),('v','mat',0),('g','err',2),('v','pic',0)]   # 0 chưa làm, 1 sai, 2 đúng
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();p=await mo(b,w,h,'?bc='+L,cho=2500);A=[await p.screenshot()]
        await p.evaluate("S={name:'x',total:25,start:3,active:SKILLS.slice(),ans:[[0,0],[1,0],[2,0],[3,0]],ms:0,st:4};show('quiz')")
        for s,k,c in CAU:
            await p.evaluate("""([s,k,c])=>{const L=BANK.map((q,i)=>[(q[7]||q[5]||'').length,i]).filter(x=>BANK[x[1]][0]===s&&BANK[x[1]][4]===k).sort((a,b)=>b[0]-a[0]),i=L[Math.floor(L.length/4)][1],q=BANK[i];phase='ask';cur={i,plays:1,v:2,p:CHOICE[k]?[2,1,3,0]:k==='mat'?[[0,1,2,3,4],[2,0,4,1,3]]:k==='err'?0:[...Array(q[6][0].length+(q[6][1]||[]).length).keys()].reverse()};render();
              if(c){if(CHOICE[k])Q.tap(c===2?0:1);else if(k==='err')[...document.querySelectorAll('.tok')].some((e,j)=>{Q.tap(j);return Q.right()});else if(k!=='mat'){const n=q[6][0].length;for(let j=0;j<n;j++)Q.tap(c===2?j:n-1-j)}check()}}""",[s,k,c]);await p.wait_for_timeout(900);A.append(await p.screenshot())
        await b.close()
    I=[Image.open(io.BytesIO(x)).convert('RGB') for x in A];n=5 if w<700 else 3;W=360 if w<700 else 620;H=round(W*h/w);T=Image.new('RGB',((W+16)*n+16,(H+16)*-(-len(I)//n)+16),'#EEF4F4')
    for j,x in enumerate(I):T.paste(x.resize((W,H),Image.LANCZOS),(16+(W+16)*(j%n),16+(H+16)*(j//n)))
    f=f'{ANH}/{may}-{L}.png';T.save(f);print(f)
asyncio.run(main())
