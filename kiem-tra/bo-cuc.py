"""Mọi câu hỏi x mọi cỡ máy: không tràn, không che đáp án, không cần cuộn, bảng không đổi cỡ.
   python3 kiem-tra/bo-cuc.py [abc] [ten-may,ten-may]"""
import asyncio,sys
from playwright.async_api import async_playwright
from chung import *
BAD=0;LS=sys.argv[1] if len(sys.argv)>1 else DANG;MS=sys.argv[2].split(",") if len(sys.argv)>2 else list(MAY)
async def main():
    global BAD
    async with async_playwright() as pw:
        b=await trinh_duyet(pw)
        for ten in MS:
            w,h=MAY[ten];er=[];p=await mo(b,w,h,loi=er)
            for L in LS:
                R=await p.evaluate("""l=>{LAY=l;size();S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[[0,0]],ms:0,st:1};show('quiz');const bad=[],sz={},lv={};let n=0,small=1e9,tot=0;window.burst=()=>{};
                 const $=s=>document.querySelector(s),kill=()=>document.getAnimations().forEach(a=>a.cancel()),R=e=>e.getBoundingClientRect();
                 const chk=(i,tag)=>{kill();tot++;const q=BANK[i],f=R($('.foot')),w=$('#work'),c=[...w.children].filter(e=>e.offsetHeight),add=m=>bad.push([i,q[4],tag,m].join(' '));
                   const bd=R(l==='b'?$('#qb .pap'):$('#qb .bd'));sz[[bd.left,bd.top,bd.width,bd.height].map(Math.round).join()]=1;
                   if(c.length){const t=R(c[0]).top,e=R(c[c.length-1]).bottom;if(e>f.top)add('che duoi '+Math.round(e-f.top));if(t<bd.bottom+(l==='b'?4:10))add('cham bang '+Math.round(t-bd.bottom))}
                   if(f.bottom>innerHeight+1||f.top<bd.bottom)add('thanh duoi '+Math.round(f.top-bd.bottom));
                   const x=$('#qb .in');/* Safari tính chiều cao cuộn của câu kéo từ sai tới 200 điểm dù chữ nằm gọn (đã xem ảnh 23/12), nên ở đó đo mép dưới thật của chữ */const cao=/Chrome/.test(navigator.userAgent)?x.scrollHeight>x.clientHeight+1:[...x.querySelectorAll('*')].some(e=>R(e).bottom>R(x).bottom+2);if(cao||x.scrollWidth>x.clientWidth+1)add('tran bang '+(x.scrollHeight-x.clientHeight)+' '+(x.scrollWidth-x.clientWidth));const fs=parseFloat(x.style.fontSize);small=Math.min(small,fs);if(fs<12)add('chu '+fs);
                   document.querySelectorAll('#work .op,#work .pr,#work .tile,.foot .btn').forEach(e=>{if(e.offsetHeight&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2||R(e).right>innerWidth))add('chu tran o '+e.textContent)});
                   if(tag!=='hoi'&&CHOICE[q[4]]&&![...document.querySelectorAll('.op.good')].some(e=>e.offsetHeight))add('mat dap an dung');
                   if($('#stage').scrollHeight>$('#stage').clientHeight+40&&tag==='hoi')add('cuon');const t=$('#qt');if(t.scrollWidth>t.clientWidth+1||R(t).height>R(t.parentNode).height+6)add('tieu de');
                   const k=w.className.replace('in2','').trim();lv[tag+k]=(lv[tag+k]||0)+1};
                 const set=i=>{const q=BANK[i],k=q[4],N=q[6][0].length+(q[6][1]?q[6][1].length:0);phase='ask';S.ans=[[0,0]];S.st=6;cur={i,plays:1,v:2,p:CHOICE[k]?[1,2,3,0]:k==='mat'?[[0,1,2,3,4],[0,1,2,3,4]]:k==='err'?0:[...Array(N).keys()]};render()};
                 BANK.forEach((q,i)=>{const k=q[4],m=q[6][0].length;set(i);chk(i,'hoi');
                   if(CHOICE[k])Q.tap(3);else if(k==='err')Q.tap([...document.querySelectorAll('.tok')].findIndex((e,j)=>{Q.tap(j);return Q.right()}));else if(k==='mat')for(let x=0;x<5;x++){Q.tap('L'+x);Q.tap('R'+x)}else for(let j=0;j<m;j++)Q.tap(j);
                   check();chk(i,'dung');if(S.ans[1][1]!==0)bad.push(i+' cham sai');
                   set(i);if(CHOICE[k])Q.tap(0);else if(k==='err')Q.tap([...document.querySelectorAll('.tok')].findIndex((e,j)=>{Q.tap(j);return !Q.right()}));else if(k!=='mat')for(let j=m-1;j>=0;j--)Q.tap(j);check(k==='mat');chk(i,'sai');set(i);check(true);chk(i,'bo')});
                 return {tot,bad,sz:Object.keys(sz),small,lv}}""",L)
                BAD+=len(R['bad'])+(len(R['sz'])-1)+len(er);import collections;print(collections.Counter(' '.join(x.split()[1:2]+x.split()[3:5]) for x in R['bad']).most_common(6)) if R['bad'] else None;print(ten,(w,h),'bố cục',L,'| số lần đo',R['tot'],'| lỗi',len(R['bad']),'| khung bảng',R['sz'],'| chữ nhỏ nhất',R['small'],er[:2]);
                for x in R['bad'][:6]:print('    ',x)
            await p.close()
        await b.close()
asyncio.run(main());print('TỔNG LỖI',BAD);raise SystemExit(1 if BAD else 0)
