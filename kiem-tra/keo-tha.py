"""Kéo thật nhanh mọi câu sắp xếp, nghe sắp xếp, kéo từ. python3 kiem-tra/keo-tha.py [a|b|c]"""
import asyncio,sys
from playwright.async_api import async_playwright
from chung import *
BC=sys.argv[1] if len(sys.argv)>1 else DANG;LOI=0
async def main():
    global LOI
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        for w,h in [(1106,829),(390,700),(360,560)]:
            p=await mo(b,w,h,'?bc='+BC);await p.evaluate("S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[],ms:0,st:0};show('quiz')")
            bad=0;tot=0
            for i in await p.evaluate("BANK.map((q,i)=>/ord|dic|drag/.test(q[4])?i:-1).filter(i=>i>=0)"):
                await p.evaluate("i=>{const q=BANK[i];cur={i,plays:1,v:2,p:shuf(q[6][0].length+q[6][1].length)};render()}",i);k,n=await p.evaluate("[BANK[cur.i][4],BANK[cur.i][6][0].length]")
                for t in range(n):
                    a=await p.evaluate("([t,s])=>{const e=document.querySelector(`.bank [data-k=\"${t}\"]`);e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect(),B=document.querySelector('#qb .pap').getBoundingClientRect(),z=document.querySelector(`.slot[data-s=\"${s}\"]`),q=z&&z.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,q?q.left+q.width/2:B.right-14,q?q.top+q.height/2:B.bottom-14]}",[t,t if k=='drag' else -1])
                    await p.mouse.move(a[0],a[1]);await p.mouse.down();await p.mouse.move((a[0]+a[2])/2,(a[1]+a[3])/2);await p.mouse.move(a[2],a[3]);await p.mouse.up()
                tot+=1
                if not await p.evaluate("Q.right()"): bad+=1;LOI+=1;print('  SAI',i,k)
            print((w,h),'kéo nhanh',tot,'câu, sai',bad);await p.close()
        await b.close()
asyncio.run(main())
print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
