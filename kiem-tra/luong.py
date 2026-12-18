"""Các đường đi của học sinh: trang đầu, tên, vào bài, dừng, làm tiếp, bỏ nghe, link ?chon, trang giáo viên.
   Mỗi lỗi từng gặp được giữ lại thành một dòng kiểm tra ở đây để không quay lại."""
import asyncio
from playwright.async_api import async_playwright
from chung import *
LOI=0
def dung(ten,ok,them=''):
    global LOI;LOI+=not ok;print('  đạt ' if ok else '  LỖI ',ten,'' if ok else them)
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        for duoi in ('','?chon'):
            er=[];p=await mo(b,430,775,duoi,loi=er);V=p.evaluate;print('LINK',duoi or '(thường)')
            dung('mở ra trang đầu',await p.is_visible('#start') and not await p.is_visible('#quiz'))
            dung('chưa có tên thì nút Bắt đầu khóa',await V("$('#st').disabled"))
            await p.tap('#nm');await p.keyboard.type('   ');dung('tên toàn dấu cách vẫn khóa',await V("$('#st').disabled"))
            await p.keyboard.type('An');dung('có tên thì mở khóa',not await V("$('#st').disabled"))
            if duoi:
                c=await V("(()=>{const r=$('#st').getBoundingClientRect(),s=$('#sw').getBoundingClientRect();return r.bottom<=s.top||document.documentElement.scrollHeight-innerHeight>=r.bottom-s.top})()");dung('thanh A B C không che mất nút Bắt đầu',c)
                await p.tap('#sw .nx');await p.wait_for_timeout(300);dung('Câu mẫu mở được câu hỏi',await p.is_visible('#quiz'))
                for l in 'bca':
                    await p.tap(f'#sw [data-l={l}]');dung('đổi bố cục '+l,await V("document.documentElement.classList.contains('l'+LAY)&&LAY")==l)
                for _ in range(9):await p.tap('#sw .nx');await p.wait_for_timeout(60)
                await p.tap('#quit');await p.tap('#qy');await p.wait_for_timeout(600);dung('dừng câu mẫu thì về trang đầu',await p.is_visible('#start'))
                dung('câu mẫu không bị lưu thành bài dở',not await p.is_visible('#resume'));await p.fill('#nm','An')
            await p.tap('#st');await p.tap('#pk .op:nth-child(2)');await p.tap('.len button');await p.wait_for_timeout(3900);dung('vào bài có câu hỏi',await V("phase")=='ask' and await V("$('#work').children.length>0||$('.tok')!==null"))
            await V("check(true)");await p.wait_for_timeout(400);await p.tap('#go');await p.wait_for_timeout(300)
            await p.tap('#quit');dung('bấm X hiện hộp hỏi',await V("$('#dq').open"));await p.tap('#qn');dung('làm tiếp thì ở lại bài',await p.is_visible('#quiz'))
            await p.tap('#quit');await p.tap('#qy');await p.wait_for_timeout(600);dung('dừng thì về trang đầu',await p.is_visible('#start') and not await p.is_visible('#quiz'))
            dung('có nút làm tiếp bài dở',await p.is_visible('#resume'));await p.tap('#resume');await p.wait_for_timeout(3900);dung('làm tiếp đúng câu 2',await p.inner_text('.num')=='2/25')
            await V("()=>{const i=BANK.findIndex(q=>q[0]==='l'&&q[4]==='q');cur=S.cur={i,p:[0,1,2,3],plays:1,v:2};render()}");await p.wait_for_timeout(400)
            await p.tap('#nol');dung('không nghe được thì hỏi lại',await V("$('#dn').open"));await p.tap('#ny');await p.wait_for_timeout(200);dung('bỏ nghe thì đổi câu khác',await V("!S.active.includes('l')&&BANK[cur.i][0]!=='l'"))
            dung('không có lỗi mã',not er,er);await p.context.close()
        er=[];p=await mo(b,430,775,'#giaovien',loi=er);print('TRANG GIÁO VIÊN')
        m=await p.evaluate("pack({name:'An Bình',date:Date.now(),ms:6e5,ans:BANK.map((q,i)=>i).filter(i=>i%14===0).map(i=>[i,i%3?0:1])})");await p.fill('#tc','em gửi thầy '+m);dung('đọc được mã kết quả','An Bình' in await p.inner_text('#to'),m)
        cu=await p.evaluate("m=>{const a=[...atob(m.slice(4).replace(/-/g,'+').replace(/_/g,'/'))].map(c=>c.charCodeAt(0)).slice(2);a[0]=3;const h=sum(a);return 'KB2-'+btoa(String.fromCharCode(h>>8,h&255,...a)).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'')}",m);dung('mã mới không có lời nhắc thang cũ','trước khi xếp lại' not in await p.inner_text('#to'));await p.fill('#tc',cu);x=await p.inner_text('#to');dung('mã làm từ bản cũ: đọc được và có lời nhắc','An Bình' in x and 'trước khi xếp lại' in x,x[:200])
        dung('mã bị sửa thì báo',await p.evaluate("unpack(arguments[0])||1" if 0 else "m=>unpack(m.slice(0,-3)+'AAA')===null",m));dung('không có lỗi mã',not er,er)
        await p.context.close();er=[];p=await mo(b,430,775,loi=er);V=p.evaluate;print('CÂU HỎI VÀ BẢN CŨ')
        x=await V("""async()=>{wake();const o=[];for(let i=0;i<BANK.length;i++)if(BANK[i][0]==='l')try{const d=(await decode(i)).duration;if(d<.8)o.push(i+' ngắn '+d)}catch(e){o.push(i+' '+e)}return o}""");dung('mọi câu nghe giải mã được tiếng',not x,x)
        # xếp từng câu viết ở ô "cũng đúng" bằng chính các ô chữ trên màn hình, kể cả từ đặt sẵn
        x=await V("""()=>{S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[],ms:0,st:0};show('quiz');const o=[];BANK.forEach((q,i)=>{if(q[4]!=='ord'&&q[4]!=='dic')return;const all=[...q[6][0],...q[6][1]].map(t=>t.toLowerCase()),pre=preOf(q).toLowerCase();
          const tim=(r,u)=>{if(!r)return u;for(let t=0;t<all.length;t++)if(!u.includes(t)&&(r===all[t]||r.startsWith(all[t]+' '))){const z=tim(r.slice(all[t].length+1),[...u,t]);if(z)return z}return null};
          (q[6][2]||[]).forEach(c=>{let r=c.toLowerCase();if(pre){if(!r.startsWith(pre+' ')){o.push(i+' thiếu từ đặt sẵn: '+c);return}r=r.slice(pre.length+1)}const u=tim(r,[]);if(!u){o.push(i+' không xếp được từ các ô: '+c);return}
            cur={i,p:shuf(all.length),plays:1,v:2};render();u.forEach(t=>Q.tap(t));if(!Q.right())o.push(i+' chấm oan: '+c)})});return o}""");dung('mọi cách xếp "cũng đúng" đều xếp được và được chấm đúng',not x,x)
        # học sinh đang dở câu sắp xếp ở bản cũ, bản mới gộp hai ô làm một: ô thừa từng hiện chữ "undefined"
        await V("""()=>{S=null;const i=BANK.findIndex(q=>q[4]==='ord'),n=BANK[i][6][0].length+BANK[i][6][1].length;localStorage.setItem('kb_cur',JSON.stringify({name:'An',total:25,start:2,active:SKILLS,ans:[[0,0],[1,1]],ms:9e3,st:0,at:Date.now(),cur:{i,p:[...Array(n+1).keys()].reverse(),plays:0,v:2}}))}""")
        await p.reload();await p.wait_for_timeout(400);await p.tap('#resume');await p.wait_for_timeout(3900);dung('bài dở từ bản cũ: không hiện ô chữ "undefined"',await V("phase==='ask'&&S.ans.length===2&&!/undefined/.test($('#quiz').innerText)"),await p.inner_text('#work'))
        x=await V("""()=>{const o=[];for(const st of [1,2,3,4])for(let n=0;n<6;n++){const a=[];while(a.length<25)a.push([nextItem(a,st,SKILLS,new Set()),4]);const r={name:'An',date:Date.now(),ms:6e5,ans:a};result(r,grade(a));if([...document.querySelectorAll('#res .card')].some(e=>!e.innerText.trim())){o.push('bắt đầu ở mức '+st);break}}return o}""")
        dung('không đúng câu nào: trang kết quả không có ô trắng rỗng',not x,x);dung('không có lỗi mã',not er,er)
        await p.context.close();er=[];cx=await b.new_context(viewport={'width':430,'height':775},has_touch=True,is_mobile=True,permissions=['clipboard-read','clipboard-write']);p=await mo(b,430,775,loi=er,cx=cx);V=p.evaluate;print('GỬI QUA ZALO')
        KQ="""z=>{ZALO=z;const a=[];while(a.length<25)a.push([nextItem(a,2,SKILLS,new Set()),a.length%3?0:1]);S={name:'An <b>',total:25,start:2,active:SKILLS.slice(),ans:a,ms:6e5,st:0};finish();$('#t2').click();$('#t3').click();$('#t4').click()}"""
        await V(KQ,'');dung('không còn nút Sao chép; máy không có bảng chia sẻ vẫn có nút Gửi qua Zalo',await V("!$('#zl')&&!!$('#zs')&&!$('#cp')&&!/sao chép/i.test($('#r4').innerText)"));await p.tap('#zs');await p.wait_for_timeout(200);dung('nút đó chép kết quả để dán','Đã chép' in await V("$('#toast').innerText"))
        await V("()=>{window.CS=[];window.LOISE=null;navigator.share=d=>{CS.push({d,tay:navigator.userActivation?navigator.userActivation.isActive:true});return LOISE?Promise.reject(new DOMException('x',LOISE)):Promise.resolve()}}")
        await V(KQ,'');await p.tap('#zs');x=await V("CS");dung('Gửi qua Zalo: mở bảng chia sẻ một lần, ngay trong cú chạm',len(x)==1 and x[0]['tay'],x)
        dung('tin chia sẻ có tên và mã thầy đọc được',await V("()=>{const t=CS[0].d.text,u=unpack((t.match(/KB2-[\\w-]+/)||[''])[0]);return !!u&&u.name==='An <b>'&&u.ans.length===25}"))
        T="$('#toast').innerText";await V("$('#toast').innerText='';LOISE='AbortError'");await p.tap('#zs');await p.wait_for_timeout(200);dung('học sinh đóng bảng chia sẻ: không báo lỗi',await V(T)=='')
        await V("LOISE='NotAllowedError'");await p.tap('#zs');await p.wait_for_timeout(200);x=await V(T);dung('máy chặn bảng chia sẻ: báo đã chép để dán','Đã chép sẵn tin' in x,x)
        await V(KQ,'0900000000');dung('có cả hai thì nút mở thẳng Zalo là nút phụ',await V("$('#zl').classList.contains('sec')&&/Kết bạn với thầy/.test($('#zl').innerText)"));await V("()=>{delete navigator.share;sessionStorage.clear()}")
        await V(KQ,'https://zaloapp.com/qr/p/thu');dung('điền link thì dùng đúng link',await V("$('#zl').href")=='https://zaloapp.com/qr/p/thu')
        await V(KQ,'0900 000.000');dung('điền số thì ra link zalo.me',await V("$('#zl').href")=='https://zalo.me/0900000000')
        await cx.route('https://zalo.me/**',lambda r:r.fulfill(body='zalo',content_type='text/html'))
        async with cx.expect_page() as m:await p.tap('#zl')
        z=await m.value;await z.wait_for_load_state();dung('một chạm mở Zalo ở trang mới, kết quả vẫn còn',z.url=='https://zalo.me/0900000000' and await p.is_visible('#res'),z.url)
        await z.close();await p.bring_to_front();await V("()=>{const a=document.createElement('textarea');a.id='dan';a.style.cssText='position:fixed;top:0';document.body.append(a);a.focus()}");await p.keyboard.press('Control+V');t=await V("$('#dan').value");dung('kết quả đã nằm sẵn để dán, thầy đọc được mã',await V("t=>{const u=unpack((t.match(/KB2-[\\w-]+/)||[''])[0]);return !!u&&u.name==='An <b>'&&u.ans.length===25}",t),t)
        await p.reload();await p.wait_for_timeout(500);dung('trang bị tải lại sau khi sang Zalo: vẫn thấy kết quả, đúng màn có nút gửi',await p.is_visible('#r4 #im') and not await p.is_visible('#start'))
        await p.tap('#again');await p.wait_for_timeout(900);dung('Làm lại thì về trang đầu',await p.is_visible('#start') and not await p.is_visible('#res'));dung('không có lỗi mã',not er,er)
        await p.context.close();er=[];p=await mo(b,1440,800,loi=er);V=p.evaluate;await V("()=>{navigator.share=()=>Promise.resolve()}")
        await V(KQ,'https://zaloapp.com/qr/p/thu');dung('máy tính: không mở link QR, nút Zalo thành chép để dán',await V("!$('#zl')&&!!$('#zs')"))
        await V(KQ,'0900000000');dung('máy tính: link theo số thì vẫn hiện',await V("!!$('#zl')"));dung('máy tính: không có lỗi mã',not er,er)
        await p.context.close();er=[];cx=await b.new_context(viewport={'width':360,'height':640},has_touch=True,is_mobile=True,permissions=['clipboard-read','clipboard-write']);await cx.add_init_script("window.RU=[];navigator.vibrate=x=>{RU.push(x);return true}");p=await mo(b,360,640,loi=er,cx=cx);V=p.evaluate;print('GÓP Ý 18/12')
        x=await V("""()=>{const o=[];for(const T of [25,40])for(const n of [0,1,12,T-2,T-1]){S={name:'x',total:T,start:1,active:SKILLS.slice(),ans:Array.from({length:n},(_,i)=>[i,0]),ms:0,st:0};phase='ask';head();const g=()=>Math.abs(parseFloat($('.bar>i').style.width)-100*eval($('.num').textContent))>.01;if(g())o.push([T,n,'đang làm']);S.ans.push([n,0]);phase='done';head();if(g())o.push([T,n,'đã chấm'])}return o}""");dung('thanh tiến độ khớp với số câu, kể cả câu cuối',not x,x)
        await V("()=>{S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[[0,0]],ms:0,st:0};show('quiz');phase='ask';t0=Date.now();cur={i:BANK.findIndex(q=>q[4]==='gap'),plays:0,v:3,p:[2,1,3,0]};render();RU.length=0;Q.tap(1);check()}");dung('trả lời sai thì rung máy',await V("RU.some(x=>Array.isArray(x)&&x.length===3)"))
        for d in ('dq','dn','ds'):
            await V("d=>moHop($('#'+d))",d);await p.wait_for_timeout(60);dung(d+': không có viền quanh tiêu đề hay nút',await V("document.activeElement.tagName==='H2'&&getComputedStyle(document.activeElement).outlineStyle==='none'"))
            if d!='dq':await p.tap('#'+d+' .dx');dung(d+': dấu X đóng được',not await V("d=>$('#'+d).open",d))
            else:await V("$('#dq').close()")
        await V(KQ,'');await V("$('#r4 .ve').click()");await V("$('#r3 .ve').click()");await V("$('#r2 .ve').click()");await p.wait_for_timeout(300);dung('nút quay lại về được màn trình độ',await p.is_visible('#r1 .sk'));x=await V("[...document.querySelectorAll('.sk span')].filter(e=>e.offsetHeight>30||e.scrollWidth>e.clientWidth+1).length");dung('tên kỹ năng nằm trên một dòng',x==0,x)
        for t in (2,3,4):await V("t=>$('#t'+t).click()",t)
        await p.wait_for_timeout(2500);x=await V("$('#qua b').textContent");await p.tap('#qua');await p.wait_for_timeout(500);dung('quà còn khóa: chạm lần đầu thì bảng nhắc gửi thầy','trước' in await p.inner_text('#r4 .bw') and await V("$('#r4 .moi').hidden"),x)
        await p.tap('#zs');await p.wait_for_timeout(500);dung('gửi thầy xong: quà mở khóa',not await V("$('#qua').classList.contains('khoa')"));await p.tap('#qua');await p.wait_for_timeout(1600)
        await V("()=>{window.GL=[];navigator.share=d=>{GL.push(d.text);return Promise.resolve()}}");await p.tap('#r4 .moi');x=await V("GL");dung('Rủ bạn bè: hiện mã QR và mở luôn bảng chia sẻ trong cùng cú chạm',await V("$('#ds').open") and len(x)==1 and 'câu' in x[0],x)
        await V("()=>{window.GL=[];navigator.share=d=>{GL.push(d.text);return Promise.resolve()}}");await p.tap('#si');x=await V("GL");dung('Chia sẻ ngay: một tin có đủ lời mời và link',len(x)==1 and x[0].count('https://')==1 and 'tiếng Anh' in x[0],x)
        await V("()=>{delete navigator.share;moHop($('#ds'))}");await p.tap('#si');await p.wait_for_timeout(200);x=await V("navigator.clipboard?navigator.clipboard.readText():$('#toast').innerText");dung('máy không có bảng chia sẻ: chép lời mời','https://' in x or 'Đã chép' in x,x);dung('không có lỗi mã',not er,er)
        await p.context.close();print('BA MÀN KẾT QUẢ, MỌI CỠ MÁY')
        for ten,(w,h) in MAY.items():
            er=[];p=await mo(b,w,h,loi=er);V=p.evaluate;x=[]
            for L in (0,3,5):
                await V("L=>{ZALO='0900000000';const D=BANK.map((q,i)=>i).filter(i=>BANK[i][1]===Math.max(1,L)).slice(0,60),a=[];for(let i=0;i<25;i++)a.push([D[(i*7)%D.length],L?0:4]);S={name:'Nguyễn Hoàng Phương Uyên',total:25,start:3,active:SKILLS.slice(),ans:[...new Map(a)],ms:6e5,st:0};finish();const t=document.querySelector('#r1 .brand');t.click()}",L)
                for m in (1,2,3,4):
                    if m>1:await V("m=>$('#t'+m).click()",m)
                    await V("document.querySelectorAll('#res .cho').forEach(e=>e.classList.remove('cho'))");await p.wait_for_timeout(450 if m==1 else 60)
                    x+=[[L,m,y] for y in await V("m=>{const o=[],R=e=>e.getBoundingClientRect(),g=$('#r'+m);if(document.documentElement.scrollWidth>innerWidth)o.push('tràn ngang');g.querySelectorAll('.btn,.card h2,.lo li,.ds li,.note,.ai').forEach(e=>{if(e.offsetHeight&&(R(e).right>innerWidth||e.scrollWidth>e.clientWidth+1))o.push('chữ tràn: '+e.textContent.slice(0,30))});const w=g.querySelector('.bw .in');if(w&&(w.scrollHeight>w.clientHeight+3||w.scrollWidth>w.clientWidth+1))o.push('tràn bảng');if(m===3&&innerWidth>=360)g.querySelectorAll('.tA li b').forEach(e=>{if(e.offsetHeight>30)o.push('xuống dòng: '+e.textContent)});if(/tham khảo|lệch một bậc|Sát ranh giới|Lần trước/.test(g.innerText))o.push('còn chữ thừa');if(m===1&&R($('#t2')).bottom>innerHeight)o.push('nút Xem báo cáo nằm ngoài màn hình');if((m===2||m===4)&&innerHeight>=532&&document.documentElement.scrollHeight>innerHeight+1)o.push('phải cuộn '+(document.documentElement.scrollHeight-innerHeight));g.querySelectorAll('.thang text,.doi .btn,.loc button').forEach(e=>{const r=R(e);if(r.width&&(r.left<0||r.right>innerWidth))o.push('chữ ra ngoài: '+e.textContent)});return o}",m)]
            dung(ten,not x and not er,(x[:5],er));await p.context.close()
        print('MÀN CHÀO');er=[];p=await mo(b,430,775,loi=er,chao=True,cho=200);V=p.evaluate;LOP="$('#start').className.match(/ky|ngu|day/)+''"
        dung('mở ra là chữ ký, chưa có gì khác',await V(LOP)=='ky' and not await p.is_visible('#nm') and not await p.is_visible('#start .hu'))
        await p.wait_for_selector('#start.tap',timeout=7000);x=await V('performance.now()');dung('chữ ký đứng lại rồi mờ đi, sau đó bàn tay TAP, không tự chạy tiếp',3500<x<6500 and 'TAP' in await p.inner_text('.tp'),x);await p.wait_for_timeout(1500);dung('vẫn đợi chạm',await p.is_visible('.tp'));await V("()=>{window.NK=[];const k0=keu;keu=(l,n)=>{NK.push(l);k0(l,n)}}");await p.touchscreen.tap(200,600);await p.wait_for_function(LOP+"==='ngu'",timeout=2000);t=await V('performance.now()')
        await p.wait_for_function(LOP+"==='day'",timeout=5000);await p.wait_for_function(LOP+"==='null'",timeout=3000);x=await V('performance.now()')-t;dung('chạm xong tỉnh dậy, nháy mắt có tiếng, rồi hỏi tên, dưới 4 giây',x<4000 and await V("NK.join()")=='cham,nhay' and await V('ac.state')=='running',(x,await V('NK')));await p.wait_for_timeout(600)
        dung('màn hỏi tên chỉ có một ô và một nút',await V("[...document.querySelectorAll('#fs input,#fs button')].filter(e=>e.offsetHeight).map(e=>e.id).join()")=='nm,st')
        await p.reload();await p.wait_for_timeout(300);dung('vào lại trong cùng phiên: hỏi tên luôn',await p.is_visible('#nm'));dung('không có lỗi mã',not er,er);await p.context.close()
        er=[];p=await mo(b,430,775,loi=er,chao=True,cho=250);V=p.evaluate;await V("()=>{window.NK=[];const k0=keu;keu=(l,n)=>{NK.push(l);k0(l,n)}}");await p.tap('#start',position={'x':200,'y':600});await p.wait_for_timeout(3200);dung('sốt ruột chạm vào: bỏ qua chữ ký, nháy mắt có tiếng ngay',await p.is_visible('#nm') and await V("NK.join()")=='cham,nhay',await V('NK'));await p.context.close()
        cx=await b.new_context(viewport={'width':430,'height':775},has_touch=True,is_mobile=True);await cx.add_init_script("window.__cham=1;const P0=JSON.parse;Object.defineProperty(document,'fonts',{value:{ready:new Promise(()=>{})}})");p=await mo(b,430,775,loi=er,chao=True,cx=cx);t=0
        await p.touchscreen.tap(200,600);await p.wait_for_function("$('#start').className.match(/ngu/)",timeout=5000);t=await p.evaluate('performance.now()');await p.wait_for_function("!$('#start').className.match(/ky|ngu|day/)",timeout=9000);x=await p.evaluate('performance.now()')-t;dung('tải mãi không xong: chờ tối đa khoảng 4 giây rồi vẫn vào',3800<x<6200 and await p.is_visible('#nm'),x);dung('không có lỗi mã',not er,er)
        await p.context.close();er=[];p=await mo(b,430,775,loi=er);V=p.evaluate;print('GÓP Ý TỐI 18/12')
        x=await V("()=>{let o=0;for(let n=0;n<3000;n++){const [l,r]=ghep();if(l.some((x,i)=>x===r[i]))o++}return o}");dung('ghép cặp: 3000 lần xáo, không lần nào có cặp nằm thẳng hàng',x==0,x)
        x=await V("()=>{const o=[];S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[[0,0]],ms:0,st:0};show('quiz');t0=Date.now();BANK.forEach((q,i)=>{if(q[0]!=='r'||q[4]!=='q')return;for(const c of [0,1]){S.ans=[[0,0]];phase='ask';cur={i,plays:0,v:3,p:[c,1-c,2,3]};render();Q.tap(0);check();const f=$('#qb .face');if(getComputedStyle(f).display==='none'||!$('#qb .nice')||$('#qb .in').innerText.length>14)o.push(i)}});return o}");dung('mọi bài đọc: chấm xong thì cất chữ, hiện mặt và lời khen',not x,x)
        x=await V("()=>{PT.length=0;const a=[];for(let n=0;n<200;n++)emit(200,32,20,{a0:0,a1:6.283,v:230,T:500,c:['#fff']});PT.forEach(o=>{let m=1e9;for(let p=0;p<=1;p+=.05)m=Math.min(m,o.y+Math.sin(o.a)*o.v*(1-(1-p)**3)+o.g*p*p);if(m<8)a.push(m)});const n=PT.length;PT.length=0;return [n>3000,a.length]}");dung('sao không bay qua mép trên',x==[True,0],x)
        await V(KQ,'0900000000');await V("$('#r4 .ve').click()");await V("$('#r3 .ve').click()")
        for k in ('IELTS','TOEIC','APTIS','VSTEP','CEFR'):
            await p.tap(f'#r2 [data-k={k}]');await p.wait_for_timeout(2900);x=await V("[$('.thang').classList.contains('cuoi'),$('#t3').textContent,$('.thang').textContent]");dung('thang '+k+': chạy tới đích, nút đổi theo',x[0] and (k in x[1] or k=='CEFR') and k in x[2],x)
        await p.tap('#r2 [data-k=VSTEP]');await p.tap('#t3');await p.wait_for_timeout(1200);y0=await V('scrollY');x=await V("document.querySelectorAll('#r3 .cho').length");dung('màn lộ trình hiện từng ý một, chưa hiện hết',x>3,x);await p.wait_for_selector('#t4.moi0',timeout=40000);x=await V("[scrollY,document.querySelectorAll('#r3 .cho').length,$('#tlo').textContent,$('#r3 .lo').textContent]");dung('tự kéo tới lộ trình VSTEP, hiện hết',x[0]>y0 and x[1]==0 and 'VSTEP' in x[2] and 'VSTEP' in x[3],x)
        await V("$('#t4').scrollIntoView({block:'center'})");r=await V("(()=>{const r=$('#t4').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
        await p.mouse.move(*r);await p.mouse.down();await p.wait_for_timeout(500);await p.mouse.up();await p.wait_for_timeout(900);dung('thả sớm: ở lại màn lộ trình',await p.is_visible('#t4'));await p.mouse.down();await p.wait_for_timeout(1500);await p.mouse.up();dung('giữ đủ 1,2 giây: sang màn cuối',await p.is_visible('#r4 #im'))
        await V("()=>{window.GL=[];navigator.share=d=>{GL.push(d.text);return Promise.resolve()}}");x=await V("()=>{const t=$('#zl')||$('#zs');return t.textContent}");dung('tin gửi thầy ghi chứng chỉ học sinh chọn',await V("()=>{let t='';const c=document.execCommand;document.execCommand=()=>{t=document.activeElement.value;return true};const e=$('#zl')||$('#zs');e.addEventListener('click',x=>x.preventDefault());e.click();document.execCommand=c;return /Em muốn theo: VSTEP/.test(t)&&/KB2-/.test(t)}"),x)
        await p.tap('#im');await p.wait_for_timeout(900);x=await V("[$('#di').open,$('#shot').naturalWidth,$('#shot').naturalHeight]");dung('lưu ảnh: mở khung phim đúng tỉ lệ',x==[True,1080,1720],x);dung('không có lỗi mã',not er,er)
        await p.context.close();p=await mo(b,430,775);V=p.evaluate;print('NÚT LOA')
        for k in ('q','dic'):
            x=await V("k=>{const i=BANK.findIndex(q=>q[0]==='l'&&q[4]===k),q=BANK[i],o=[];S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[[0,0]],ms:0,st:0};show('quiz');phase='ask';t0=Date.now();for(const n of [1,3]){cur={i,plays:n,v:3,p:k==='q'?[0,1,2,3]:[...Array(q[6][0].length+q[6][1].length).keys()]};render();const e=$('#qb .spk'),c=getComputedStyle(e),m=getComputedStyle(e,':before');o.push([e.offsetWidth===e.offsetHeight,Math.abs(parseFloat(m.width)-parseFloat(m.height))<.1,c.boxShadow,c.backgroundColor,m.backgroundColor])}return o}",k)
            dung(k+': đế và mặt nút đều tròn, hết lượt thì đổi màu cả hai lớp',all(y[0] and y[1] and y[2]=='none' for y in x) and x[0][3]!=x[1][3] and x[0][4]!=x[1][4],x)
        await b.close()
asyncio.run(main());print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
