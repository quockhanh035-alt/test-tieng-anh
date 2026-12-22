"""Phần dùng chung: mở bản thử kiem-tra/test.html trong Chromium giả lập điện thoại, iPad, máy tính."""
import os,re
G=os.path.dirname(os.path.abspath(__file__));H=open(G+'/test.html',encoding='utf-8').read();ANH=G+'/anh';os.makedirs(ANH,exist_ok=True)
DANG=re.search(r'\?QS\.get\("bc"\):DEMO&&store\.get\("kb_lay"\)\|\|"([abc])"',H).group(1)   # bố cục học sinh đang dùng
MAY={'iphone-max':(430,775),'iphone':(393,700),'iphone-cu':(390,664),'android':(412,732),'iphone-se':(375,547),'may-nho':(360,640),'may-rat-nho':(360,560),'ipad-doc':(834,1112),'ipad-ngang':(1106,829),'ipad-mini':(744,1026),'may-tinh':(1440,800)}
BOCHAO="try{sessionStorage.setItem('kb_vao','1')}catch(e){}"
DIACHI='http://test.local/'
async def mo(b,w,h,duoi='',cho=400,loi=None,cx=None,chao=False):   # chao: có xem màn chào hay vào thẳng ô tên
    cx=cx or await b.new_context(viewport={'width':w,'height':h},has_touch=w<1400,is_mobile=w<1400)
    if not chao:await cx.add_init_script(BOCHAO)
    async def r(rt): await rt.fulfill(body=H,content_type='text/html; charset=utf-8')
    await cx.route(DIACHI+'**',r);p=await cx.new_page()
    if loi is not None:p.on('pageerror',lambda e:loi.append(str(e)[:200]))
    await p.goto(DIACHI+duoi);await p.wait_for_timeout(cho);return p
async def trinh_duyet(pw):   # TRINHDUYET=webkit: loại của Safari, chỉ cài được trên máy GitHub. Không nắn nét chữ theo điểm ảnh, vì điện thoại không làm vậy (nắn thì chữ rộng thêm vài điểm, báo tràn oan)
    return await (pw.webkit.launch() if os.environ.get('TRINHDUYET')=='webkit' else pw.chromium.launch(args=['--font-render-hinting=none']))
