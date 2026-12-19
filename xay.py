"""Ghép mã trong nguon/ thành trang chạy được.
   python3 xay.py   ->  index.html, audio-1..5.json (bản đưa lên mạng), kiem-tra/test.html (bản để thử)"""
import base64,glob,io,json,os,re,subprocess,sys
G=os.path.dirname(os.path.abspath(__file__));os.chdir(G)
R=lambda f:open('nguon/'+f,encoding='utf-8').read();b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
def W(f,t):
    open(f,'w',encoding='utf-8').write(t);print(f'{f}: {len(t.encode())//1024} KB')
s=R('trang.html').rstrip('\n')
bank=R('ngan-hang-cau-hoi.js')
r=subprocess.run(['node','-e',bank.replace('const BANK','var BANK')+';console.log(JSON.stringify(BANK))'],capture_output=True,text=True)
if r.returncode:sys.exit('Ngân hàng câu hỏi bị sai cú pháp:\n'+r.stderr[:600])
BANK=json.loads(r.stdout)
UR={'vietnamese':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB','latin':'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191-2193,U+2212,U+2215'}
ff=''.join(f'@font-face{{font-family:"Be Vietnam Pro";font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b(f"nguon/phong-chu/be-vietnam-pro-{k}-{w}-normal.woff2")}) format("woff2");unicode-range:{u}}}\n' for w in(400,600,800) for k,u in UR.items())
ff+=f'@font-face{{font-family:"But";src:url(data:font/woff2;base64,{b("nguon/phong-chu/but-viet-so.woff2")}) format("woff2")}}\n'   # chữ số viết tay, ghi ngày giờ dưới ảnh
A={os.path.basename(f)[:-4]:b(f) for f in glob.glob('nguon/am-thanh/*.mp3')}
thieu=[i for i,q in enumerate(BANK) if q[0]=='l' and str(i) not in A]
if thieu:sys.exit(f'Thiếu file âm thanh cho câu nghe số {thieu}. Chạy: python3 cong-cu/tao-am-thanh.py '+' '.join(map(str,thieu)))
P={v:json.dumps({k:x for k,x in sorted(A.items()) if k!='check' and BANK[int(k)][1]==v}) for v in range(1,6)}
app='\n'.join(open(f,encoding='utf-8').read().rstrip('\n') for f in sorted(glob.glob('nguon/ung-dung/*.js')) if '01-' not in f)
url=R('dia-chi.txt').strip();q=''
if url:
    import segno
    f=io.BytesIO();segno.make(url,error='h').save(f,kind='svg',dark='#0B3338',light='#fff',border=2,xmldecl=False,svgns=False,omitsize=True);q=f.getvalue().decode();n=float(re.search(r'viewBox="0 0 (\d+)',q).group(1));w=n*.27
    # mặt nhân vật ở giữa mã: mã dùng mức sửa lỗi cao nhất nên che chỗ này vẫn quét được
    q=q.replace('</svg>',f'<g transform="translate({n/2-w/2:.2f} {n/2-w*.43:.2f}) scale({w/42:.4f})"><rect x="-3" y="-3" width="48" height="42" rx="11" fill="#fff"/><rect x="3" y="3" width="36" height="30" rx="7" fill="#17474C" stroke="#F4BE66" stroke-width="4"/><path d="M12 15q3-5 6 0M24 15q3-5 6 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M16.5 20h9q-1 5-4.5 5T16.5 20z" fill="#fff"/></g></svg>')
for k,v in(('/*CSS*/',R('giao-dien.css').rstrip('\n')),('/*CAUHINH*/',R('cau-hinh.js').rstrip('\n')),('/*CHU*/',R('ung-dung/01-chu-hien-thi.js').rstrip('\n')),('/*UNGDUNG*/',app),('/*HELP*/',R('nghia-va-meo.js')),('/*FONTS*/',ff),('/*BANK*/',bank),('/*ENGINE*/',R('cham-diem.js')),('/*AUDIO*/{}',json.dumps({'check':A['check']}))):
    assert s.count(k)==1,k;s=s.replace(k,v)
s=s.replace('/*URL*/',url).replace('<!--QR-->',q)
assert s.count('/*LOGOZALO*/')==1;s=s.replace('/*LOGOZALO*/',b('nguon/hinh/zalo.png'))   # logo Zalo trên nút gửi kết quả
inl='\n'.join(f'<script type="application/json" id="au-{v}" data-ok>{P[v]}</script>' for v in P)+'\n<i hidden></i>'
def make(one,packs,wrap):
    t=s.replace('/*ONE*/',one).replace('<!--PACKS-->',packs)
    if one=='false':                                     # bản học sinh: bỏ hẳn nút "Bỏ qua tới kết quả B2" (luật của thầy Khánh)
        bq=R('ung-dung/12-bo-qua.js').rstrip('\n');assert t.count(bq)==1;t=t.replace(bq,'')
        t='\n'.join(d for d in t.split('\n') if '#boqua' not in d);assert 'boqua' not in t and 'Bỏ qua tới kết quả' not in t
    if wrap:
        a,m=t.split('/* ================= PHẦN BẠN CÓ THỂ SỬA',1);m,z=m.split('window.__ok=1;\n</script>',1);t=a+'(()=>{\n/* ================= PHẦN BẠN CÓ THỂ SỬA'+m+'window.__ok=1;\n})();\n</script>'+z
    return t
t=make('true',inl,False);js=re.search(r'PHẦN BẠN CÓ THỂ SỬA.*?window\.__ok=1;',t,re.S).group(0)
r=subprocess.run(['node','--check','-'],input='/* '+js,capture_output=True,text=True)
if r.returncode:sys.exit('Mã bị sai cú pháp:\n'+r.stderr[:800])
W('kiem-tra/test.html',t);W('index.html',make('false','',True))
for v in P:W(f'audio-{v}.json',P[v])
