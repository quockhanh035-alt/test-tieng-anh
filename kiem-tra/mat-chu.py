"""Chữ không đè lên mặt bảng, ở mọi câu, mọi cỡ máy, trước và sau khi chấm.
   Bài đọc vừa bảng thì giữ chữ sau khi chấm; bài đọc dài (bảng ẩn mặt) thì chấm xong mới cất chữ và hiện mặt.
   python3 kiem-tra/mat-chu.py [ten-may,ten-may] [in]   (in: in danh sách câu đọc phải ẩn mặt)"""
import asyncio,sys
from playwright.async_api import async_playwright
from chung import *
MS=sys.argv[1].split(",") if len(sys.argv)>1 and sys.argv[1]!='in' else list(MAY);IN='in' in sys.argv;BAD=0
async def main():
    global BAD
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        for ten in MS:
            w,h=MAY[ten];er=[];p=await mo(b,w,h,loi=er)
            R=await p.evaluate("""()=>{LAY='a';size();S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[[0,0]],ms:0,st:1};show('quiz');window.burst=()=>{};
              const $=s=>document.querySelector(s),kill=()=>document.getAnimations().forEach(a=>a.cancel()),bad=[],an=[];
              const chk=(i,tag)=>{kill();const f=$('#qb .face');if(!f||getComputedStyle(f).display==='none')return;
                const fr=[...f.querySelectorAll('path,circle')].map(e=>e.getBoundingClientRect()).filter(r=>r.width||r.height);if(!fr.length)return;
                const F={t:Math.min(...fr.map(r=>r.top))-2,b:Math.max(...fr.map(r=>r.bottom))+2,l:Math.min(...fr.map(r=>r.left)),r:Math.max(...fr.map(r=>r.right))};
                const T=[...document.querySelectorAll('#qb .in .ln,#qb .in .nice,#qb .in .tok,#qb .in .slot,#qb .in .hear,#qb .in .tray > *')].filter(e=>e.offsetHeight);
                for(const e of T){const rg=document.createRange();rg.selectNodeContents(e);const rs=[...rg.getClientRects(),e.getBoundingClientRect()].filter(r=>r.width&&r.height);
                  for(const r of rs){if(r.top<F.b&&r.bottom>F.t&&r.left<F.r&&r.right>F.l){bad.push(i+' '+BANK[i][4]+' '+tag+' de mat '+Math.round(F.b-r.top));return}}}};
              const set=i=>{const q=BANK[i],k=q[4],N=q[6][0].length+(q[6][1]?q[6][1].length:0);phase='ask';S.ans=[[0,0]];S.st=6;cur={i,plays:1,v:2,p:CHOICE[k]?[1,2,3,0]:k==='mat'?[[0,1,2,3,4],[0,1,2,3,4]]:k==='err'?0:[...Array(N).keys()]};render()};
              BANK.forEach((q,i)=>{const k=q[4];set(i);kill();chk(i,'hoi');const nf=!!$('#qb .bd.nf');if(q[0]==='r'&&nf)an.push(i);
                if(CHOICE[k]){Q.tap(3);check();kill();chk(i,'dung');
                  const tx=$('#qb .in .ln');if(q[0]==='r'&&!nf&&!tx)bad.push(i+' r mat chu sau khi cham');if(q[0]==='r'&&nf&&!$('#qb .nice'))bad.push(i+' r dai khong hien mat');
                  set(i);Q.tap(0);check();kill();chk(i,'sai')}});
              return {bad,an,nr:BANK.filter(q=>q[0]==='r').length}}""")
            BAD+=len(R['bad'])+len(er);print(ten,(w,h),'| lỗi',len(R['bad']),'| câu đọc ẩn mặt',len(R['an']),'/',R['nr'],er[:2])
            for x in R['bad'][:8]:print('    ',x)
            if IN:print('    ẩn mặt:',R['an'])
            await p.close()
        await b.close()
asyncio.run(main());print('TỔNG LỖI',BAD);raise SystemExit(1 if BAD else 0)
