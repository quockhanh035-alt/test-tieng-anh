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
            await p.tap('#st');await p.tap('#pk .op:nth-child(2)');await p.tap('#sy');await p.wait_for_timeout(2100);dung('vào bài có câu hỏi',await V("phase")=='ask' and await V("$('#work').children.length>0||$('.tok')!==null"))
            await p.tap('#idk');await p.wait_for_timeout(400);await p.tap('#go');await p.wait_for_timeout(300)
            await p.tap('#quit');dung('bấm X hiện hộp hỏi',await V("$('#dq').open"));await p.tap('#qn');dung('làm tiếp thì ở lại bài',await p.is_visible('#quiz'))
            await p.tap('#quit');await p.tap('#qy');await p.wait_for_timeout(600);dung('dừng thì về trang đầu',await p.is_visible('#start') and not await p.is_visible('#quiz'))
            dung('có nút làm tiếp bài dở',await p.is_visible('#resume'));await p.tap('#resume');await p.wait_for_timeout(2100);dung('làm tiếp đúng câu 2',await p.inner_text('.num')=='2/25')
            await V("()=>{const i=BANK.findIndex(q=>q[0]==='l'&&q[4]==='q');cur=S.cur={i,p:[0,1,2,3],plays:1,v:2};render()}");await p.wait_for_timeout(400)
            await p.tap('#nol');dung('không nghe được thì hỏi lại',await V("$('#dn').open"));await p.tap('#ny');await p.wait_for_timeout(200);dung('bỏ nghe thì đổi câu khác',await V("!S.active.includes('l')&&BANK[cur.i][0]!=='l'"))
            dung('không có lỗi mã',not er,er);await p.context.close()
        er=[];p=await mo(b,430,775,'#giaovien',loi=er);print('TRANG GIÁO VIÊN')
        m=await p.evaluate("pack({name:'An Bình',date:Date.now(),ms:6e5,ans:BANK.map((q,i)=>i).filter(i=>i%14===0).map(i=>[i,i%3?0:1])})");await p.fill('#tc','em gửi thầy '+m);dung('đọc được mã kết quả','An Bình' in await p.inner_text('#to'),m)
        cu=await p.evaluate("m=>{const a=[...atob(m.slice(4).replace(/-/g,'+').replace(/_/g,'/'))].map(c=>c.charCodeAt(0)).slice(2);a[0]=2;const h=sum(a);return 'KB2-'+btoa(String.fromCharCode(h>>8,h&255,...a)).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'')}",m);dung('mã mới không có lời nhắc thang cũ','trước khi xếp lại' not in await p.inner_text('#to'));await p.fill('#tc',cu);x=await p.inner_text('#to');dung('mã làm từ bản cũ: đọc được và có lời nhắc','An Bình' in x and 'trước khi xếp lại' in x,x[:200])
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
        await p.reload();await p.wait_for_timeout(400);await p.tap('#resume');await p.wait_for_timeout(2100);dung('bài dở từ bản cũ: không hiện ô chữ "undefined"',await V("phase==='ask'&&S.ans.length===2&&!/undefined/.test($('#quiz').innerText)"),await p.inner_text('#work'))
        # lịch sử lưu từ bản cũ (chỉ có d, t, lv) dùng thang độ khó cũ, không được đem so thành cao hơn hay thấp hơn
        await V("""()=>{localStorage.clear();localStorage.setItem('kb_hist',JSON.stringify({an:[{d:Date.now()-864e6,t:4.5,lv:4}]}));const a=[];while(a.length<25)a.push([nextItem(a,2,SKILLS,new Set()),a.length%2]);S={name:'An',total:25,start:2,active:SKILLS.slice(),ans:a,ms:6e5,st:0};finish()}""")
        dung('điểm lần trước ở thang cũ: không báo "Lần này thấp hơn"',not await V("/Lần này (thấp|cao) hơn/.test($('#res').innerText)"));x=await V("""()=>{const o=[];for(const st of [1,2,3,4])for(let n=0;n<6;n++){const a=[];while(a.length<25)a.push([nextItem(a,st,SKILLS,new Set()),4]);const r={name:'An',date:Date.now(),ms:6e5,ans:a};result(r,grade(a));if([...document.querySelectorAll('#res .card')].some(e=>!e.innerText.trim())){o.push('bắt đầu ở mức '+st);break}}return o}""")
        dung('không đúng câu nào: trang kết quả không có ô trắng rỗng',not x,x);dung('không có lỗi mã',not er,er)
        await p.context.close();er=[];cx=await b.new_context(viewport={'width':430,'height':775},has_touch=True,is_mobile=True,permissions=['clipboard-read','clipboard-write']);p=await mo(b,430,775,loi=er,cx=cx);V=p.evaluate;print('GỬI QUA ZALO')
        KQ="""z=>{ZALO=z;const a=[];while(a.length<25)a.push([nextItem(a,2,SKILLS,new Set()),a.length%3?0:1]);S={name:'An <b>',total:25,start:2,active:SKILLS.slice(),ans:a,ms:6e5,st:0};finish()}"""
        await V(KQ,'');dung('máy không có bảng chia sẻ, chưa điền Zalo: chỉ còn Sao chép',await V("!$('#zl')&&!$('#zs')&&!!$('#cp')"))
        await V("()=>{window.CS=[];window.LOISE=null;navigator.share=d=>{CS.push({d,tay:navigator.userActivation?navigator.userActivation.isActive:true});return LOISE?Promise.reject(new DOMException('x',LOISE)):Promise.resolve()}}")
        await V(KQ,'');await p.tap('#zs');x=await V("CS");dung('Gửi qua Zalo: mở bảng chia sẻ một lần, ngay trong cú chạm',len(x)==1 and x[0]['tay'],x)
        dung('tin chia sẻ có tên và mã thầy đọc được',await V("()=>{const t=CS[0].d.text,u=unpack((t.match(/KB2-[\\w-]+/)||[''])[0]);return !!u&&u.name==='An <b>'&&u.ans.length===25}"))
        T="$('#toast').innerText";await V("$('#toast').innerText='';LOISE='AbortError'");await p.tap('#zs');await p.wait_for_timeout(200);dung('học sinh đóng bảng chia sẻ: không báo lỗi',await V(T)=='')
        await V("LOISE='NotAllowedError'");await p.tap('#zs');await p.wait_for_timeout(200);x=await V(T);dung('máy chặn bảng chia sẻ: báo đã chép để dán','Đã chép kết quả' in x,x)
        await V(KQ,'0900000000');dung('có cả hai thì nút mở thẳng Zalo là nút phụ',await V("$('#zl').classList.contains('sec')&&$('#zl').innerText.trim()==='Kết bạn với thầy'"));await V("()=>{delete navigator.share;sessionStorage.clear()}")
        await V(KQ,'https://zaloapp.com/qr/p/thu');dung('điền link thì dùng đúng link',await V("$('#zl').href")=='https://zaloapp.com/qr/p/thu')
        await V(KQ,'0900 000.000');dung('điền số thì ra link zalo.me',await V("$('#zl').href")=='https://zalo.me/0900000000')
        await cx.route('https://zalo.me/**',lambda r:r.fulfill(body='zalo',content_type='text/html'))
        async with cx.expect_page() as m:await p.tap('#zl')
        z=await m.value;await z.wait_for_load_state();dung('một chạm mở Zalo ở trang mới, kết quả vẫn còn',z.url=='https://zalo.me/0900000000' and await p.is_visible('#res'),z.url)
        await z.close();await p.bring_to_front();await V("()=>{const a=document.createElement('textarea');a.id='dan';a.style.cssText='position:fixed;top:0';document.body.append(a);a.focus()}");await p.keyboard.press('Control+V');t=await V("$('#dan').value");dung('kết quả đã nằm sẵn để dán, thầy đọc được mã',await V("t=>{const u=unpack((t.match(/KB2-[\\w-]+/)||[''])[0]);return !!u&&u.name==='An <b>'&&u.ans.length===25}",t),t)
        await p.reload();await p.wait_for_timeout(500);dung('trang bị tải lại sau khi sang Zalo: vẫn thấy kết quả',await p.is_visible('#res') and not await p.is_visible('#start'))
        await p.tap('#again');await p.wait_for_timeout(900);dung('Làm lại thì về trang đầu',await p.is_visible('#start') and not await p.is_visible('#res'));dung('không có lỗi mã',not er,er)
        await p.context.close();er=[];p=await mo(b,1440,800,loi=er);V=p.evaluate;await V("()=>{navigator.share=()=>Promise.resolve()}")
        await V(KQ,'https://zaloapp.com/qr/p/thu');dung('máy tính: không hiện nút Zalo dùng link QR, vẫn có Sao chép',await V("!$('#zl')&&!$('#zs')&&!$('#cp').classList.contains('sec')"))
        await V(KQ,'0900000000');dung('máy tính: link theo số thì vẫn hiện',await V("!!$('#zl')"));dung('máy tính: không có lỗi mã',not er,er)
        await p.context.close();er=[];cx=await b.new_context(viewport={'width':360,'height':640},has_touch=True,is_mobile=True,permissions=['clipboard-read','clipboard-write']);await cx.add_init_script("window.RU=[];navigator.vibrate=x=>{RU.push(x);return true}");p=await mo(b,360,640,loi=er,cx=cx);V=p.evaluate;print('GÓP Ý 18/12')
        x=await V("""()=>{const o=[];for(const T of [25,40])for(const n of [0,1,12,T-2,T-1]){S={name:'x',total:T,start:1,active:SKILLS.slice(),ans:Array.from({length:n},(_,i)=>[i,0]),ms:0,st:0};phase='ask';head();const g=()=>Math.abs(parseFloat($('.bar>i').style.width)-100*eval($('.num').textContent))>.01;if(g())o.push([T,n,'đang làm']);S.ans.push([n,0]);phase='done';head();if(g())o.push([T,n,'đã chấm'])}return o}""");dung('thanh tiến độ khớp với số câu, kể cả câu cuối',not x,x)
        await V("()=>{S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[[0,0]],ms:0,st:0};show('quiz');phase='ask';t0=Date.now();cur={i:BANK.findIndex(q=>q[4]==='gap'),plays:0,v:3,p:[2,1,3,0]};render();RU.length=0;Q.tap(1);check()}");dung('trả lời sai thì rung máy',await V("RU.some(x=>Array.isArray(x)&&x.length===3)"))
        for d in ('dq','dn','ds'):
            await V("d=>moHop($('#'+d))",d);await p.wait_for_timeout(60);dung(d+': không có viền chọn sẵn trên nút',await V("document.activeElement.tagName")=='H2')
            if d!='dq':await p.tap('#'+d+' .dx');dung(d+': dấu X đóng được',not await V("d=>$('#'+d).open",d))
            else:await V("$('#dq').close()")
        await V(KQ,'');await p.wait_for_timeout(1500);x=await V("[...document.querySelectorAll('.sk span')].filter(e=>e.offsetHeight>30||e.scrollWidth>e.clientWidth+1).length");dung('tên kỹ năng nằm trên một dòng',x==0,x)
        dung('trang kết quả không tràn ngang',await V("document.documentElement.scrollWidth<=innerWidth"));await p.tap('.moi');dung('Rủ bạn bè mở cửa sổ',await V("$('#ds').open"))
        await V("()=>{window.GL=[];navigator.share=d=>{GL.push(d.text);return Promise.resolve()}}");await p.tap('#si');x=await V("GL");dung('Gửi lời mời: một tin có đủ lời mời và link',len(x)==1 and x[0].count('https://')==1 and 'tiếng Anh' in x[0],x)
        await V("()=>{delete navigator.share;moHop($('#ds'))}");await p.tap('#si');await p.wait_for_timeout(200);x=await V("navigator.clipboard?navigator.clipboard.readText():$('#toast').innerText");dung('máy không có bảng chia sẻ: chép lời mời','https://' in x or 'Đã chép' in x,x);dung('không có lỗi mã',not er,er)
        await b.close()
asyncio.run(main());print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
