"""Chạm một lần là chấm (chọn hình, đọc, nghe), nút Kiểm tra của câu điền từ, lượt xem lại của câu sắp xếp, nút không có tiếng, cú chạm đúp. python3 kiem-tra/cham-mot-lan.py"""
import asyncio
from playwright.async_api import async_playwright
from chung import *
LOI=0
def dung(t,ok,x=''):
    global LOI;LOI+=not ok;print('  đạt ' if ok else '  HỎNG',t,'' if ok else x)
DAT="""([k,st])=>{const i=typeof k==='number'?k:BANK.findIndex(q=>(q[4]==='q'?q[0]:q[4])===k);S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[[0,0]],ms:0,st};show('quiz');t0=Date.now();const q=BANK[i],n=q[6][0].length+(q[6][1]||[]).length;cur=S.cur={i,plays:3,v:3,p:CHOICE[q[4]]?[2,1,3,0]:[...Array(n).keys()].reverse()};render();NK.length=0}"""
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();er=[];p=await mo(b,360,640,loi=er);V=p.evaluate
        await p.tap('#start .bw');await p.wait_for_timeout(200);await V("()=>{window.NK=[];const k0=keu;keu=(l,n)=>{NK.push(l+(n||''));k0(l,n)}}")
        for k in ('pic','r','l'):
            await V(DAT,[k,3]);dung(k+': không có nút Kiểm tra, nút Tiếp tục còn khóa',await V("$('#go').disabled&&$('#go').textContent==='Tiếp tục'&&!/không chắc/i.test($('#quiz').innerText)"));await p.wait_for_timeout(300)
            await p.tap('.op[data-k="3"]');x=await V("[phase,S.st,S.ans.length,NK.join(),$('#go').disabled]");dung(k+': chạm đúng là chấm đúng, chỉ một tiếng',x==['done',4,2,'dung4',False],x)
            await V(DAT,[k,3]);await p.wait_for_timeout(300);await p.tap('.op[data-k="0"]');x=await V("[phase,S.st,S.ans[1][1],NK.join()]");dung(k+': chạm sai là chấm sai',x==['done',0,2,'sai'],x)
        # câu điền từ: chọn, đổi ý, rồi bấm Kiểm tra (thầy dặn 22/12)
        await V(DAT,['gap',3]);dung('gap: có nút Kiểm tra, còn khóa',await V("$('#go').disabled&&$('#go').textContent==='Kiểm tra'"));await p.wait_for_timeout(300)
        await p.tap('.op[data-k="0"]');x=await V("[phase,NK.length,$('#go').disabled,$('#qb .slot').innerText===BANK[cur.i][6][2]]");dung('gap: chạm thì từ vào chỗ trống, một tiếng, chưa chấm',x==['ask',1,False,True],x)
        await p.tap('.op[data-k="0"]');dung('gap: chạm lại từ đang chọn thì không kêu thêm',await V("phase==='ask'&&NK.length===1"))
        await p.tap('.op[data-k="3"]');x=await V("[phase,NK.length,[...document.querySelectorAll('#work .op')].map(e=>e.getAttribute('aria-checked')).join()]");dung('gap: đổi ý được',x==['ask',2,'false,false,false,true'],x)
        await V('NK.length=0');await p.tap('#go');x=await V("[phase,S.st,S.ans.length,NK.join(),$('#go').textContent]");dung('gap: bấm Kiểm tra mới chấm, chỉ một tiếng',x==['done',4,2,'dung4','Tiếp tục'],x)
        await V(DAT,['gap',3]);await p.wait_for_timeout(300);await p.tap('.op[data-k="1"]');await p.tap('#go');x=await V("[phase,S.st,S.ans[1][1]]");dung('gap: chọn sai rồi Kiểm tra thì tính sai',x==['done',0,1],x)
        await V(DAT,['gap',3]);await p.wait_for_timeout(300);r=await V("(()=>{const a=$('.op[data-k=\"3\"]').getBoundingClientRect(),b=$('#qb .pap').getBoundingClientRect();return [a.left+a.width/2,a.top+a.height/2,b.left+b.width/2,b.top+b.height/2]})()");await p.mouse.move(*r[:2]);await p.mouse.down();await p.mouse.move(*r[2:],steps=4);await p.mouse.up();x=await V("[phase,$('#go').disabled,Q.right()]");dung('gap: kéo từ lên bảng cũng phải bấm Kiểm tra',x==['ask',False,True],x)
        await V(DAT,['gap',0]);await p.wait_for_timeout(300);await p.keyboard.press('4');x=await V('phase');await p.keyboard.press('Enter');dung('bàn phím: bấm số để chọn, Enter để kiểm tra câu điền từ',x=='ask' and await V('phase')=='done',x)
        await V(DAT,['pic',0]);await p.wait_for_timeout(300);await p.keyboard.press('4');dung('bàn phím: bấm số là chấm câu chọn hình',await V('phase')=='done')
        await p.wait_for_timeout(260);await V('NK.length=0');await p.tap('#go');dung('nút Tiếp tục không có tiếng',await V('NK.length')==0,await V('NK'))
        await V(DAT,['pic',3]);await p.evaluate("()=>{$('#work .op').click()}");dung('chạm đúp rơi vào câu mới: bỏ qua',await V('phase')=='ask')
        # câu sắp xếp
        for k in ('ord','dic'):
            await V(DAT,[k,3]);await p.wait_for_timeout(300);await V("()=>{[1,0,2,3].concat([...Array(Math.max(0,BANK[cur.i][6][0].length-4)).keys()].map(x=>x+4)).forEach(t=>Q.tap(t));NK.length=0}")
            await p.tap('#go');x=await V("[phase,S.st,S.ans.length,$('#go').disabled,NK.join(),store.get('kb_cur').cur.lai]");dung(k+': lệch một từ thì được xem lại, giữ combo, khóa nút',x==['ask',3,1,True,'nham',1],x)
            if k=='ord':await p.wait_for_timeout(450);await p.screenshot(path=ANH+'/xem-lai.png')
            await V("()=>{Q.tap(1);Q.tap(0);Q.tap(2);Q.tap(3);BANK[cur.i][6][0].forEach((_,t)=>t>3&&Q.tap(t));const n=BANK[cur.i][6][0].length;for(let t=0;t<n;t++)Q.tap(t);}")
            x=await V("Q.right()")
            if not x:await V("()=>{const n=BANK[cur.i][6][0].length;document.querySelectorAll('.tray [data-k]').forEach(e=>Q.tap(e.dataset.k));for(let t=0;t<n;t++)Q.tap(t)}")
            await V('NK.length=0');await p.tap('#go');x=await V("[phase,S.st,S.ans[1][1],NK.join()]");dung(k+': sửa đúng thì combo tăng, ghi số 5',x==['done',4,5,'dung4'],x)
            await V(DAT,[k,3]);await p.wait_for_timeout(300);await V("()=>{const n=BANK[cur.i][6][0].length;[1,0].concat([...Array(n-2).keys()].map(x=>x+2)).forEach(t=>Q.tap(t))}");await p.tap('#go');await V("()=>{const n=BANK[cur.i][6][0].length;Q.tap(n-1);Q.tap(n-1)}");await p.tap('#go');x=await V("[phase,S.st,S.ans[1][1]]");dung(k+': lần hai vẫn lệch thì tính sai',x==['done',0,1],x)
        await V(DAT,['ord',3]);await V("()=>{[3,2,1,0].forEach(t=>Q.tap(t));check()}");dung('sai nhiều chỗ: tính sai luôn',await V('phase')=='done')
        x=await V("()=>{const r={name:'An',date:6e4*29000000,ms:1000,ans:[[0,0],[BANK.findIndex(q=>q[4]==='ord'),5]]},u=unpack(pack(r));return [u.ans[1][1],grade(Array(8).fill([0,0])).t>grade(Array(8).fill([0,5])).t]}");dung('mã kết quả giữ được số 5, điểm thấp hơn đúng ngay',x==[5,True],x)
        dung('không có lỗi mã',not er,er);await b.close()
asyncio.run(main());print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
