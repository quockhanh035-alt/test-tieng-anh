"""Làm trọn bài như học sinh (chạm, kéo, đúng, sai) trên 5 loại máy.
   python3 kiem-tra/lam-bai.py [a|b|c]"""
import asyncio,collections,sys
from playwright.async_api import async_playwright
from chung import *
BC=sys.argv[1] if len(sys.argv)>1 else DANG;LOI=0
CSP="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data: blob:"
async def main():
    global LOI
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        for sb in ['allow-scripts allow-same-origin']:
          for name,w,h,m,wrong in [('ipad',1106,829,True,.15),('ipadp',834,1112,True,.5),('phone',390,700,True,.4),('small',360,560,True,.3),('pc',1440,800,False,.2)]:
            cx=await b.new_context(viewport={'width':w,'height':h},has_touch=m,is_mobile=m);await cx.add_init_script(BOCHAO);p=await cx.new_page();er=[];p.on('pageerror',lambda e:er.append(str(e)[:200]))
            async def r(rt): await rt.fulfill(body=H if '/in' in rt.request.url else f'<meta name=viewport content="width=device-width"><body style="margin:0"><iframe sandbox="{sb}" src="/in?bc={BC}" style="border:0;display:block;width:100vw;height:100vh">',content_type='text/html; charset=utf-8',headers={'content-security-policy':CSP} if '/in' in rt.request.url else {})
            await p.route('http://t.test/*',r);await p.goto('http://t.test/');await p.wait_for_timeout(300);f=p.frames[1]
            tap=(lambda s:f.tap(s,timeout=3000)) if m else (lambda s:f.click(s,timeout=3000))
            await tap('#nm');await p.keyboard.type('An');
            await tap('#st');await tap('#pk .op:nth-child(3)');await f.evaluate("$('#mucgo').click()");await tap('.len button:nth-child(%d)'%(2 if w==834 else 1));await p.wait_for_timeout(3900);T=collections.Counter();bad=0;drags=0;N=await f.evaluate('N()')
            async def drag(a,bx,by):
                r=await f.evaluate("s=>{const e=document.querySelector(s);e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}",a)
                await p.mouse.move(*r);await p.mouse.down();await p.mouse.move((r[0]+bx)/2,(r[1]+by)/2,steps=3);await p.mouse.move(bx,by,steps=3);await p.mouse.up()
            import random
            for n in range(N):
                await p.wait_for_timeout(330);i=await f.evaluate('cur.i');q=await f.evaluate('BANK[cur.i]');k=q[4];T[k]+=1;go=random.random()>wrong;usedrag=random.random()<.5
                if k in('gap','pic','q'):
                    j=await f.evaluate(f'cur.p.indexOf({0 if go else 1})')
                    if k=='gap' and usedrag:
                        c=await f.evaluate("(()=>{const r=document.querySelector('#qb .pap').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.6]})()");await drag(f'.op[data-k="{j}"]',*c);drags+=1
                    else: await tap(f'.op[data-k="{j}"]')
                    if k=='gap':await tap('#go')   # câu điền từ có nút Kiểm tra
                elif k in('ord','dic'):
                    L=list(range(len(q[6][0])));L=L if go else L[::-1]
                    for t in L:
                        if usedrag:
                            c=await f.evaluate("(()=>{const r=document.querySelector('#qb .pap').getBoundingClientRect();return [r.right-14,r.bottom-14]})()");await drag(f'.bank [data-k="{t}"]',*c);drags+=1
                        else: await tap(f'.bank [data-k="{t}"]')
                elif k=='drag':
                    L=list(range(len(q[6][0])))
                    for s in L:
                        t=s if go else len(L)+s
                        if usedrag:
                            c=await f.evaluate(f"(()=>{{const r=document.querySelector('.slot[data-s=\"{s}\"]').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}})()");await drag(f'.bank [data-k="{t}"]',*c);drags+=1
                        else: await tap(f'.bank [data-k="{t}"]')
                elif k=='err':
                    ix=await f.evaluate("go=>{const E=[...document.querySelectorAll('.tok')];const s=BANK[cur.i][5],b=s.match(/\\[(.*?)\\]/)[1].split(' ')[0];const pre=s.split('[')[0].trim().split(' ').filter(Boolean).length;return go?pre:(pre+3)%E.length}",go);await tap(f'.tok[data-k="{ix}"]')
                elif k=='mat':
                    if not go:
                        for a_,b_ in (('L0','R1'),('L1','R2')): await tap(f'[data-k={a_}]');await tap(f'[data-k={b_}]')
                    for x in range(5):
                        await tap(f'[data-k=L{x}]');await tap(f'[data-k=R{x}]')
                    await p.wait_for_timeout(260)
                if k in('gap','pic','q'):
                    sc=await f.evaluate('[document.querySelector("#stage").scrollTop,scrollY]')
                    if sc!=[0,0]:LOI+=1;print('  CUỘN',i,sc)
                elif k!='mat':
                    sc=await f.evaluate('[document.querySelector("#stage").scrollTop,scrollY]')
                    if sc!=[0,0]:LOI+=1;print('  CUỘN',i,sc)
                    if not await f.evaluate("!document.querySelector('#go').disabled"):
                        LOI+=1;print('  KẸT',i,k,'go',go,'keo',usedrag,await f.evaluate("[document.querySelector('#qb .in').innerText,document.querySelector('#work').innerText,phase,document.querySelector('#stage').scrollTop]"));await p.screenshot(path=ANH+'/ket.png');await f.evaluate("check(true)")
                        await p.wait_for_timeout(260);await tap('#go');continue
                    if await f.evaluate('phase')!='done':await tap('#go')   # câu sắp xếp đúng thì tự chấm
                st=await f.evaluate("[phase,S.ans.at(-1)[1],document.querySelector('.fb').innerText]")
                if st[0]!='done' or (st[1]==0)!=go: bad+=1;LOI+=1;print('  CHẤM LỆCH',i,k,go,usedrag,st)
                if sb=='allow-scripts' and T[k]==1:
                    await p.wait_for_timeout(110);await p.screenshot(path=f'{ANH}/{name}-fb-{k}-{"ok" if go else "no"}.png')
                await p.wait_for_timeout(230);await tap('#go')
            await p.wait_for_timeout(300)
            if await f.is_visible('#van0'):await tap('#van0');await p.wait_for_timeout(300)   # robot làm nhanh hơn người nên có lúc bị nhắc làm lại
            ok=await f.is_visible('#res');lv=await f.inner_text('.lvl') if ok else '-'
            LOI+=len(er)+(not ok);print(name,dict(T),'| kéo',drags,'| lệch',bad,'| kết quả',lv,await f.evaluate("[...document.querySelectorAll('.st b')].map(e=>e.innerText).join(' ')"),er)
            if sb=='allow-scripts':
                await p.wait_for_timeout(1700);await f.evaluate("scrollTo(0,0)");await p.screenshot(path=f'{ANH}/{name}-res.png')
            await cx.close()
        await b.close()
asyncio.run(main())
print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
