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
        dung('mã bị sửa thì báo',await p.evaluate("unpack(arguments[0])||1" if 0 else "m=>unpack(m.slice(0,-3)+'AAA')===null",m));dung('không có lỗi mã',not er,er)
        await b.close()
asyncio.run(main());print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
