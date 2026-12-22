"""Kết quả ẩn danh gửi về Google Sheet: đúng lúc, đúng nội dung, không có tên, và Apps Script của thầy nhận được."""
import asyncio,json,subprocess
from playwright.async_api import async_playwright
from chung import *
LOI=0;HS=H.replace('const ONEFILE=true;','const ONEFILE=false;');assert HS!=H
def dung(ten,ok,them=''):
    global LOI;LOI+=not ok;print('  đạt ' if ok else '  LỖI ',ten,'' if ok else them)
def script(tin):
    """Chạy chính file Apps Script với Google giả, trả về các dòng được ghi."""
    gia="""const D=[];const SpreadsheetApp={getActiveSpreadsheet:()=>({getSheets:()=>[{getLastRow:()=>D.length,appendRow:r=>D.push(r)}]})},CacheService={getScriptCache:()=>({get:()=>null,put(){}})},LockService={getScriptLock:()=>({waitLock(){},releaseLock(){}})},ContentService={createTextOutput:x=>x};"""
    ma=gia+open(G+'/../cong-cu/thu-ket-qua.gs',encoding='utf-8').read()+';'+json.dumps(tin)+'.forEach(t=>doPost({postData:{contents:t}}));console.log(JSON.stringify(D.slice(1)))'
    return json.loads(subprocess.run(['node','-e',ma],capture_output=True,text=True,check=True).stdout)
BAI="(n,tong)=>{const a=[];while(a.length<n)a.push([nextItem(a,2,SKILLS,new Set()),a.length%3?0:1]);S={name:'Nguyễn Khánh An',total:tong,start:2,active:SKILLS.slice(),ans:a,ms:6e5,st:0};store.set('kb_cur',S)}"
AN="h=>{Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>h?'hidden':'visible'});document.dispatchEvent(new Event('visibilitychange'))}"
async def main():
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        async def trang(than=HS,duoi='',hong=False):
            cx=await b.new_context(viewport={'width':390,'height':664},has_touch=True,is_mobile=True);await cx.add_init_script(BOCHAO);T=[];er=[]
            async def r(rt):
                u=rt.request.url
                if 'script.google.com' in u:
                    T.append(rt.request.post_data)
                    return await (rt.abort() if hong else rt.fulfill(body='ok',content_type='text/plain'))
                if u.startswith('https://hoc-sinh.test/') and 'audio' not in u:return await rt.fulfill(body=than,content_type='text/html; charset=utf-8')
                await rt.fulfill(status=404,body='')
            await cx.route('**/*',r);p=await cx.new_page();p.on('pageerror',lambda e:er.append(str(e)[:200]));await p.goto('https://hoc-sinh.test/'+duoi);await p.wait_for_timeout(400);return p,T,er
        p,T,er=await trang();V=p.evaluate
        dung('mở trang thì chưa gửi gì',not T,T)
        await V(f"({BAI})(7,25)");await V(AN,True);await p.wait_for_timeout(200);dung('rời trang ở câu 7: gửi một dòng',len(T)==1,T)
        await V(AN,False);await V(AN,True);await p.wait_for_timeout(200);dung('rời trang lần nữa mà chưa làm thêm: không gửi lại',len(T)==1,T);await V(AN,False)
        dung('mã bài được nhớ để làm tiếp vẫn là một bài',await V("store.get('kb_cur',{}).ma===S.ma&&!!S.ma"))
        await V("()=>{while(S.ans.length<25)S.ans.push([nextItem(S.ans,2,SKILLS,new Set()),0]);S.ms=99e5;finish()}");await p.wait_for_timeout(300)
        dung('làm xong: gửi thêm đúng một dòng',len(T)==2,len(T));D=[json.loads(x) for x in T]
        dung('hai dòng cùng một mã bài',D[0]['id']==D[-1]['id'],[d['id'] for d in D])
        dung('không có tên, không có thông tin máy',set(D[-1])=={'v','id','n','bd','ms','t','lv','lan','a'} and not any(x in ''.join(T) for x in ('Khánh','An"','Mozilla')),D[-1])
        dung('trang kết quả vẫn hiện',await p.is_visible('#r1'))
        await V(AN,True);await p.wait_for_timeout(200);dung('xem kết quả rồi rời trang: không gửi lại',len(T)==2,len(T))
        d=script(T);dung('Apps Script của thầy nhận đủ hai dòng, đủ số câu',len(d)==2 and [len(x[9].split(',')) for x in d]==[7,25],d)
        dung('không có lỗi mã',not er,er);await p.context.close()
        p,T,er=await trang(hong=True);await p.evaluate(f"({BAI})(25,25)");await p.evaluate("finish()");await p.wait_for_timeout(300);dung('mất mạng hoặc bị chặn: vẫn ra kết quả, không báo lỗi',await p.is_visible('#r1') and not er and not await p.evaluate("!!document.getElementById('oops')"),er);await p.context.close()
        for ten,than,duoi in(('bản thử',H,''),('link ?chon',HS,'?chon')):
            p,T,er=await trang(than,duoi);await p.evaluate(f"({BAI})(25,25)");await p.evaluate("finish()");await p.wait_for_timeout(300);dung(ten+': không gửi gì',not T,T);await p.context.close()
        await b.close()
asyncio.run(main());print('TỔNG LỖI',LOI);raise SystemExit(1 if LOI else 0)
