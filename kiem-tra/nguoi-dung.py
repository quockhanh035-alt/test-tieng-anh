"""Năm kiểu người dùng làm trọn bài bằng ngón tay thật trên màn hình: giáo viên, học sinh cấp 1, cấp 2, cấp 3, đại học.
   Sức của mỗi người là GIẢ ĐỊNH (bậc 1=A1 ... 5=C1), đúng sai rút thăm theo mô hình chấm. Mỗi câu kiểm tra luật độ khó, mặt bảng, tay nắm giải thích, khóa chạm lúc combo.
   python3 kiem-tra/nguoi-dung.py [anh]   (anh: chụp thêm ảnh vào kiem-tra/anh/nd-*.png)"""
import asyncio,random,sys,time
from playwright.async_api import async_playwright
from chung import *
CHUP='anh' in sys.argv;LOI=0
NGUOI=[('giao-vien','Cô Hương',5.6,4,40,'ipad-doc'),('cap-1','Bo',.7,1,25,'may-rat-nho'),('cap-2','Minh',2.6,2,25,'android'),('cap-3','Bảo Trâm',3.6,3,40,'iphone-cu'),('dai-hoc','Quang',4.6,3,25,'iphone-max')]
def dung(ten,ok,them=''):
    global LOI
    if not ok:LOI+=1;print('  LỖI ',ten,them)
GIUA="s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}"
async def lam(b,vai,ten,suc,khai,so,may):
    w,h=MAY[may];er=[];p=await mo(b,w,h,loi=er);V=p.evaluate;rd=random.Random(ten+str(so));cham=lambda s:p.tap(s,timeout=4000)
    await cham('#nm');await p.keyboard.type(ten);await cham('#st');await cham(f'#pk .op:nth-child({khai})');await p.evaluate("$('#mucgo').click()");await cham(f'.len button:nth-child({2 if so==40 else 1})');await p.wait_for_timeout(3900)
    L=[await V("mucKho(S.ans,S.start,N())")];D=[];chuoi=sai=moc=mo_gt=0;kq='';LEN=.3 if so==40 else .5
    for n in range(so):
        await p.wait_for_timeout(300);q=await V("BANK[cur.i]");k=q[4];ok=rd.random()<await V("t=>pOK(t,diff(BANK[cur.i]),GUESS[BANK[cur.i][4]])",suc);D.append(q[1]+q[2])
        if k in('gap','pic','q'):await cham(f"#work .op[data-k=\"{await V(f'cur.p.indexOf({0 if ok else 1})')}\"]")
        elif k in('ord','dic'):
            T=list(range(len(q[6][0])))
            for t in (T if ok else T[::-1]):await cham(f'.bank [data-k="{t}"]')
        elif k=='drag':
            m=len(q[6][0])
            for t in range(m):await cham(f'.bank [data-k="{t if ok else m+t}"]')
        elif k=='err':await cham(f""".tok[data-k="{await V("go=>{const E=document.querySelectorAll('.tok').length,n=BANK[cur.i][5].split('[')[0].trim().split(' ').filter(Boolean).length;return go?n:(n+3)%E}",ok)}"]""")
        else:
            for a,c in ([] if ok else [(0,1),(1,2)])+[(x,x) for x in range(5)]:await cham(f'[data-k=L{a}]');await cham(f'[data-k=R{c}]')
            await p.wait_for_timeout(260)
        await p.wait_for_timeout(30)
        if await V("phase")!='done':await cham('#go')
        t0=time.time();x=await V("""()=>{const f=$('#qb .face').getBoundingClientRect(),m=$('#qb .face .lam'),r=m&&m.getBoundingClientRect(),k=$('.nkeo'),i=k&&!k.hidden&&k.querySelector('i').getBoundingClientRect(),F=$('.foot').getBoundingClientRect(),W=[...document.querySelectorAll('#work>*')].filter(e=>e.offsetHeight).pop();
          return{xong:phase,dung:LADUNG(S.ans.at(-1)[1]),st:S.st,L:mucKho(S.ans,S.start,N()),mieng:r&&f.width?[(r.left+r.right)/2-(f.left+f.right)/2,(r.top-f.top)/f.height]:null,keo:i?[(i.left+i.right)/2-innerWidth/2,i.top-F.top,$('.fb h2').getBoundingClientRect().top-k.querySelector('span').getBoundingClientRect().bottom]:null,cuon:scrollY+$('#stage').scrollTop,chan:$('#veil').classList.contains('chan'),ho:F.top-W.getBoundingClientRect().bottom}}""")
        cau=f'câu {n+1} ({k})';dung(cau+': chấm khớp',x['xong']=='done' and x['dung']==ok,x)
        chuoi=chuoi+1 if ok else 0;sai=0 if ok else sai+1;dung(cau+': combo đúng số',x['st']==chuoi,x)
        if not ok and sai>=2:dung(cau+': sai 2 câu liên tiếp thì xuống nửa bậc',abs(x['L']-max(-.2,L[-1]-.5))<.01,(L[-1],x['L']))
        elif not ok:dung(cau+': sai 1 câu thì giữ nguyên',abs(x['L']-L[-1])<.01,(L[-1],x['L']))
        elif chuoi>=10:dung(cau+': sau combo x10 mỗi câu đúng lên một nấc',abs(x['L']-min(5.9,L[-1]+LEN))<.01,(L[-1],x['L']))
        else:dung(cau+': chưa combo x10 thì lên không quá nửa bậc',-.01<x['L']-L[-1]<.51,(L[-1],x['L']))
        L.append(x['L'])
        if x['mieng']:dung(cau+': miệng ở giữa, dưới mắt',abs(x['mieng'][0])<2 and .45<x['mieng'][1]<.75,x['mieng'])
        if x['keo']:dung(cau+': tay nắm giữa màn hình, nằm trong tấm, không đè lời khen',abs(x['keo'][0])<1 and x['keo'][1]>0 and x['keo'][2]>-2,x['keo'])
        dung(cau+': không cuộn, không bị thanh dưới che',x['cuon']==0 and x['ho']>=-1,(x['cuon'],x['ho']))
        g=await V(GIUA,'#go')
        if ok and chuoi%5==0:
            moc+=1;dung(cau+': có lớp chặn chạm',x['chan'])
            if CHUP and moc==2:await p.wait_for_timeout(250);await p.screenshot(path=f'{ANH}/nd-{vai}-combo.png')
            while time.time()-t0<1.1:await p.touchscreen.tap(*g);await p.wait_for_timeout(90)
            dung(cau+': chạm liên tục vẫn chưa sang câu',await V("S.ans.length")==n+1 and await V("phase")=='done');await p.wait_for_timeout(max(0,int(1600-(time.time()-t0)*1000)))
        elif not ok and x['keo'] and not mo_gt:
            mo_gt=1;await p.wait_for_timeout(250);a=await V(GIUA,'.nkeo i');await p.mouse.move(*a);await p.mouse.down();await p.mouse.move(a[0],a[1]-50,steps=4);await p.mouse.up();await p.wait_for_timeout(350)
            y=await V("()=>{const g=$('.gt').getBoundingClientRect(),o=$('#go').getBoundingClientRect(),t=$('.foot').getBoundingClientRect();return[g.height,o.bottom<=innerHeight+1,t.top>=0,matchMedia('(min-width:700px)').matches||g.bottom<=o.top+1]}");dung(cau+': kéo lên thấy giải thích, nút vẫn đủ chỗ',y[0]>30 and all(y[1:]),y)
            if CHUP:await p.screenshot(path=f'{ANH}/nd-{vai}-sai.png')
        else:await p.wait_for_timeout(230)
        if n==so-1:await V("S.voi=0;S.ms=N()*14000")   # máy bấm nhanh hơn người, không để bị nhắc làm lại
        await cham('#go')
    await p.wait_for_selector('#r1 .chan:not(.cho)',timeout=25000);await p.wait_for_timeout(700)
    kq=await V("()=>{const o=$('#r1 .lvl').textContent,f=$('#r1 .bd').getBoundingClientRect(),m=$('#r1 .mieng .lam').getBoundingClientRect(),t=$('#r1 .cua').getBoundingClientRect();return{bac:o,so:[...document.querySelectorAll('#r1 .st b')].map(e=>e.textContent).join(' '),vua:document.documentElement.scrollHeight<=innerHeight+1,mieng:m.bottom<=t.top+3,nut:$('#t2').getBoundingClientRect().bottom<=innerHeight}}")
    dung('trang kết quả vừa một màn, miệng không đè chữ',kq['vua'] and kq['mieng'] and kq['nut'],kq);dung('không có lỗi mã',not er,er)
    if CHUP:await p.screenshot(path=f'{ANH}/nd-{vai}-kq.png')
    print(f"{vai:10} {may:12} sức giả định {suc}: kết quả {kq['bac']}, {kq['so']}, {moc} mốc combo\n   mức khó từng câu: {' '.join(f'{d:.1f}' for d in D)}");await p.context.close()
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch();await asyncio.gather(*[lam(b,*x) for x in NGUOI[:3]]);await asyncio.gather(*[lam(b,*x) for x in NGUOI[3:]]);await b.close()
asyncio.run(main());print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
