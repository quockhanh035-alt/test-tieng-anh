"""Tiếng: giả các kiểu hỏng của iPhone rồi xem trang có tự cứu được không. python3 kiem-tra/tieng.py"""
import asyncio,re
from playwright.async_api import async_playwright
from chung import *
LOI=0
IP='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'
# DUNG: đồng hồ Web Audio đứng im dù báo running. CHAN: thẻ audio bị chặn. AC: mọi bộ phát đã tạo.
GIA="""()=>{window.AC=[];window.DUNG=window.CHAN=false;const A=window.AudioContext;window.AudioContext=class extends A{constructor(){super();AC.push(this)}get currentTime(){return window.DUNG?0:super.currentTime}};
 const P=HTMLMediaElement.prototype.play;window.THE=0;HTMLMediaElement.prototype.play=function(){if(window.CHAN)return Promise.reject(new DOMException('chặn','NotAllowedError'));THE++;return P.call(this)}}"""
def dung(t,ok,x=''):
    global LOI;LOI+=not ok;print('  đạt ' if ok else '  HỎNG',t,'' if ok else x)
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch(args=['--autoplay-policy=document-user-activation-required'])
        for ten,ua in (('IPHONE GIẢ',IP),('ANDROID',None)):
            print(ten);er=[];kw={'user_agent':ua} if ua else {}
            cx=await b.new_context(viewport={'width':393,'height':700},has_touch=True,is_mobile=True,**kw);await cx.add_init_script('('+GIA+')()');p=await mo(b,393,700,loi=er,cx=cx);V=p.evaluate
            NGHE="""n=>{const L=BANK.map((q,i)=>i).filter(i=>BANK[i][0]==='l'&&BANK[i][4]==='q');S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[[0,0]],ms:0,st:0};show('quiz');phase='ask';t0=Date.now();cur={i:L[n],plays:3,v:3,p:[2,1,3,0]};render();cur.plays=1}"""
            P="()=>play(cur.i,$('#qb .spk')).then(x=>x,e=>'lỗi '+e.message)"
            chinh='the' if ua else 'web';dung('đường chính là '+chinh,await V('duong')==chinh)
            await p.tap('#start .bw');await p.wait_for_timeout(300);dung('chạm lần đầu: đã mở khóa thẻ audio, có một bộ phát',await V('free&&AC.length===1'))
            if ua:dung('chạm lần đầu: 5 thẻ hiệu ứng đã mở khóa',await V('KENH.length===5&&KENH.every(e=>e.mo)'))
            await V(NGHE,0);dung('phát câu nghe bình thường',await V(P)==True)
            dung('đúng đường: '+chinh,await V("duong==='the'?!node&&!tag.paused:!!node"))
            await V('stopAudio();DUNG=true');x=await V(P);dung('Web Audio báo running mà đứng im: vẫn có tiếng',x==True and await V('!tag.paused&&tag.currentTime>0'),x);await V('stopAudio();DUNG=false')
            await V('CHAN=true');x=await V(P);dung('thẻ audio bị chặn: chuyển sang Web Audio',x==True and await V('!!node'),x)
            await V('stopAudio();DUNG=true');x=await V(P);dung('cả hai đường hỏng: báo lỗi, không giả vờ đã phát',str(x).startswith('lỗi') and not await V("!!$('.spk.play')"),x);await V('DUNG=CHAN=false')
            n=await V('AC.length');await V("()=>{stopAudio();document.dispatchEvent(new Event('visibilitychange'))}");await p.tap('.num');await p.wait_for_timeout(250)
            x=await V("[AC.length,AC.filter(a=>a.state!=='closed').length,ac.state]");dung('rời trang rồi quay lại: chạm là có bộ phát mới, bộ cũ đã đóng',x==[n+1,1,'running'],x)
            await V("()=>{stale=false;Object.defineProperty(ac,'state',{value:'interrupted',configurable:true});ac.onstatechange()}");await p.tap('.num');await p.wait_for_timeout(250);dung('bị cuộc gọi ngắt: chạm là chạy lại',await V("ac.state")=='running')
            await V('born=Date.now()-13e4');m=await V('AC.length');await p.tap('.num');dung('dùng quá 2 phút: tự thay bộ phát',await V('AC.length')==m+1);dung('nghe lại vẫn được',await V(P)==True)
            await V("()=>{stopAudio();cur.plays=2}");await p.tap('#nol');await p.tap('#nf');await p.wait_for_timeout(900);x=await V("[duong,cur.plays,cur.sua,$('#dn').open]");dung('Sửa tiếng: đổi đường, không mất lượt nghe',x==['web' if ua else 'the',2,1,False],x)
            dung('Sửa tiếng: đang phát thật',await V("duong==='the'?!tag.paused&&tag.currentTime>0:!!node"))
            await p.tap('#nol');await p.tap('#nf');await p.wait_for_timeout(300);x=await V('duong');await p.tap('#nol');await p.tap('#nf');await p.wait_for_timeout(300)
            dung('Sửa tiếng không thành cách nghe vô hạn, hết lượt sửa thì giữ nguyên đường',await V('cur.sua')==2 and await V('duong')==x)
            await V("()=>{duong='the';cur.plays=1}");await V(P);await V('tag.pause()');await p.wait_for_timeout(150);dung('cuộc gọi dừng thẻ audio giữa chừng: nút loa không kẹt',not await V("!!$('.spk.play')"))
            await V("duong='web'");await V(P);await V("()=>{Object.defineProperty(ac,'state',{value:'interrupted',configurable:true});ac.onstatechange()}");dung('cuộc gọi ngắt Web Audio giữa chừng: nút loa không kẹt',not await V("!!$('.spk.play')"));await p.tap('.num');await p.wait_for_timeout(250)
            x=await V(P);dung('sau khi bị ngắt, bấm loa nghe lại được',x==True,x);await V("()=>{stopAudio();cur.plays=0;cur.sua=0;render()}");await p.tap('#nol');await p.wait_for_timeout(700);dung('hộp Không nghe thấy đang mở: câu nghe không tự phát',await V("cur.plays")==0 and not await V("!!$('.spk.play')"));await p.tap('#dn .dx')
            await V("()=>{phase='ask';stopAudio();window.R=[];for(let k=0;k<6;k++)play(cur.i,$('#qb .spk')).then(x=>R.push(x))}");await p.wait_for_timeout(2500);x=await V('R.filter(x=>x).length');dung('bấm dồn 6 lần: chỉ một giọng đọc',x==1 and not await V('!!node&&!tag.paused'),x)
            # hiệu ứng: OS đếm số nốt đã phát
            await V("d=>{stopAudio();duong=d;window.OS=0;if(duong==='the'){const P=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(this!==tag)OS++;return P.call(this)};return}const s=OscillatorNode.prototype.start;OscillatorNode.prototype.start=function(t){OS++;return s.call(this,t)};const z=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){OS++;return z.apply(this,a)}}",chinh)
            if ua:await V("(async()=>{for(const l of GIOT.LUC)for(let n=1;n<=40;n++)if(n===1||l==='dung'&&n%5||l==='moc'&&n%5===0)await taoHu(l,n)})()")
            x=await V("GIOT.LUC.map(l=>{OS=0;keu(l,l==='moc'?5:1);return OS>0})");dung('mọi hiệu ứng đều kêu',all(x),x)
            x=await V("()=>{let o=[];for(let n=1;n<=40;n++){OS=0;keu(n%5?'dung':'moc',n);o.push(OS)}return o}");dung('combo 1 đến 40 đều kêu',min(x)>0,x)
            await V("()=>{duong='web';keu('moc',5);window.HR=huRa}");await V(NGHE,1);await V(P);x=await V("()=>{OS=0;keu('dung',3);return [huRa===null,OS]}");dung('đang đọc câu nghe: hiệu ứng im, đuôi vang cũ đã cắt',x==[True,0],x);await p.wait_for_timeout(450);x=await V('HR.gain.value');dung('đuôi vang cũ đã về 0',x<.02,x)
            await V("d=>{stopAudio();duong=d}",chinh)
            if ua:
                await V("keu('moc',5)");await p.wait_for_timeout(200);x=await V("KENH.filter(e=>!ranh(e)).length");await V(P);y=await V("KENH.filter(e=>!ranh(e)).length");dung('iPhone: đang kêu hiệu ứng mà đọc câu nghe thì hiệu ứng dừng',x>0 and y==0,(x,y));await V('stopAudio()')
                # Web Audio câm hoàn toàn: hiệu ứng vẫn phải phát thật, đoạn tiếng phải có tiếng và không rè
                await V("()=>{window.KW=keuWeb;window.DW=0;keuWeb=()=>{DW++}}")
                for l,n in (('cham',0),('dung',3),('moc',10),('sai',0),('ketqua',0)):
                    t=await V("([l,n])=>new Promise(ok=>{KENH.forEach(e=>e.a.pause());const t=performance.now();keu(l,n);(function g(){const e=KENH.find(e=>e.k===tenHu(l,n)&&!e.a.paused&&e.a.currentTime>0);if(e)ok(performance.now()-t);else if(performance.now()-t>900)ok(-1);else setTimeout(g,5)})()})",[l,n])
                    e=await V("async([l,n])=>{const b=await (await fetch(sanHu[tenHu(l,n)])).arrayBuffer(),z=new Int16Array(b,44);let m=0,q=0;for(const x of z){const y=Math.abs(x)/32767;m=Math.max(m,y);q+=y*y}return [m,Math.sqrt(q/z.length),z.length/88200]}",[l,n])
                    dung(f'iPhone, Web Audio câm: tiếng {l} vẫn phát sau {t:.0f} ms, đỉnh {e[0]:.2f}, dài {e[2]:.1f} giây',0<=t<250 and .03<e[0]<=1 and e[1]>.003,(t,e))
                dung('iPhone: không gọi Web Audio khi thẻ audio chạy được',await V('DW')==0)
                await V("()=>{KENH.forEach(e=>e.a.pause());CHAN=true;keu('dung',3)}");await p.wait_for_timeout(150);dung('iPhone: thẻ audio bị chặn thì hiệu ứng tự chuyển sang Web Audio',await V('DW')==1,await V('DW'));await V("()=>{CHAN=false;DW=0;KENH.forEach(e=>{e.mo=true;e.a.pause()});window.PL=HTMLMediaElement.prototype.play;window.PA=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'paused');HTMLMediaElement.prototype.play=function(){this._t=1;return new Promise(()=>{})};Object.defineProperty(HTMLMediaElement.prototype,'paused',{configurable:true,get(){return !this._t}});KENH.forEach(e=>{e.k='';e.a.removeAttribute('src');e.a.load()})}")
                for _ in range(3):await V("keu('dung',3)");await p.wait_for_timeout(1000)
                dung('iPhone: thẻ audio nhận lệnh mà không chạy 2 lần liền thì chuyển hẳn sang Web Audio',await V('DW')==1 and await V('treo')>=2,await V('[DW,treo]'))
                await V("()=>{HTMLMediaElement.prototype.play=PL;Object.defineProperty(HTMLMediaElement.prototype,'paused',PA);treo=0;KENH.forEach(e=>{e.k='';e.mo=false});keuWeb=KW}");await p.tap('.num');await p.wait_for_timeout(200);dung('iPhone: chạm lần sau mở khóa lại',await V('KENH.every(e=>e.mo)'))
                await V("()=>{KENH.forEach(e=>e.a.pause());S.st=2;S.ans=[];render();stopAudio()}");await p.wait_for_timeout(400);dung('iPhone: vào câu mới thì tiếng đúng và sai đã nạp sẵn',await V("['dung-3','sai'].every(k=>KENH.some(e=>e.k===k&&e.a.readyState>1))"),await V("KENH.map(e=>[e.k,e.a.readyState])"))
                await V(NGHE,1);await V('stopAudio()')
            x=await V("()=>{OS=0;keu('dung',3);return OS}");dung('đọc xong: hiệu ứng kêu lại',x>0,x)
            await p.tap('#quiz .hu');x=await V("()=>{OS=0;GIOT.LUC.forEach(l=>keu(l,5));return [OS,store.get('kb_hu2'),[...document.querySelectorAll('.hu')].every(b=>b.getAttribute('aria-pressed')==='false')]}");dung('tắt hiệu ứng: im hết và được nhớ',x==[0,False,True],x)
            x=await V(P);dung('tắt hiệu ứng: câu nghe vẫn đọc',x==True,x);await V('stopAudio()');await p.tap('#quiz .hu');dung('bật lại được',await V('huBat'))
            # trang kết quả: từng tiếng một, không chồng
            await V("""()=>{stopAudio();window.NK=[];const k0=keu;keu=(l,n)=>{NK.push([l,performance.now()]);k0(l,n)};S={name:'An',total:25,start:2,active:SKILLS.slice(),ans:[],ms:512000,st:0,at:Date.now()};const by=SKILLS.map(k=>BANK.map((q,i)=>i).filter(i=>BANK[i][0]===k&&BANK[i][1]<=4));for(let i=0;i<25;i++)S.ans.push([by[i%4][(i*7)%by[i%4].length],i%4===3&&i>8?1:0]);finish()}""")
            await p.wait_for_function("!$('#t2').closest('.cho')",timeout=20000);await p.wait_for_timeout(500);await p.evaluate("$('#t2').click()");await p.wait_for_timeout(3600);await p.tap('#r2 [data-k=IELTS]');await p.wait_for_timeout(3600);await p.evaluate("$('#t3').click()");await p.wait_for_selector('#t4.moi0',timeout=40000);await p.wait_for_timeout(1200);await V("document.querySelectorAll('#r3 .lo [data-ct]').forEach(e=>e.classList.add('da'))");r=await V("(()=>{const r=$('#t4').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()");await p.mouse.move(*r);await p.mouse.down();await p.wait_for_timeout(1500);await p.mouse.up();await p.wait_for_timeout(2200)
            x=await V("NK.map(a=>a[0]).join(' ')");dung('trang kết quả: đủ tiếng, đúng thứ tự',re.fullmatch(r'(bac )+ketqua( cap){7} vao canh( bac)+ muc( bac)+ canh dung( muc| bac)+ moc vao( giu){8} vao nhay vao',x),x)
            x=await V("Math.min(...NK.slice(0,NK.findIndex(a=>a[0]==='giu')).slice(1).map((a,i)=>a[1]-NK[i][1]))");dung('trang kết quả: hai tiếng cách nhau ít nhất 0,2 giây',x>195,x);dung('trang kết quả: mọi thanh đã chạy xong',await V("!$('#res .cho')&&[...document.querySelectorAll('#res .sk i')].every(e=>parseFloat(e.style.width)>0)"))
            dung('không có lỗi mã',not er,er);await cx.close()
        er=[];p=await mo(b,393,700,'#tieng',loi=er);await p.tap('[data-d=the]');await p.wait_for_timeout(900);await p.tap('[data-d=web]');await p.wait_for_timeout(900);x=await p.inner_text('#kt .note');dung('trang khám tiếng: cả hai cách đều báo đang phát',x.count('đang phát')==2 and not er,(x,er));await p.screenshot(path=ANH+'/kham-tieng.png')
        await b.close()
asyncio.run(main());print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
