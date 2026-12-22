"""Chạy bộ kiểm tra, hai bài một lúc. Không đổi bài kiểm tra nào, chỉ chọn và chia ra chạy cùng lúc.
   python3 kiem-tra/chay-nhanh.py              bộ đủ 11 cỡ máy
   python3 kiem-tra/chay-nhanh.py lien-quan    chỉ các bài liên quan tới file đã đổi so với nhánh main
   python3 kiem-tra/chay-nhanh.py luong tieng  chọn bài theo tên
   Máy AI có 2 nhân: 2 bài một lúc thì ổn, 5 bài thì quá tải và báo hỏng oan (đo 23/12/2026). Máy mạnh hơn thì đặt SO=4."""
import ast,os,re,subprocess,sys,time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
G=Path(__file__).resolve().parent.parent;os.chdir(G);P=sys.executable;K='kiem-tra/';SO=int(os.environ.get('SO','2'))
# file đổi -> bài phải chạy
LIENQUAN=[(r'ung-dung/03-|am-thanh/','tieng'),(r'ung-dung/0[67]-','luong cham-mot-lan keo-tha lam-bai'),(r'ung-dung/0[45]-','luong nhe-may mat-chu'),(r'ung-dung/08(-|b-)','luong nhe-may'),(r'ung-dung/08c-|thu-ket-qua','gui-an-danh'),
 (r'ung-dung/(0[129]|1\d)-|trang\.html|cau-hinh|xay\.py','luong'),(r'giao-dien\.css','luong bo-cuc-nhanh mat-chu nhe-may'),(r'ngan-hang|nghia-va-meo','luong bo-cuc'),(r'cham-diem','luong nguoi-dung'),(r'kiem-tra/chung\.py','luong tieng cham-mot-lan')]
def chia_luong(n):
    """Cắt luong.py (bài dài nhất) thành n phần theo các mục có in tiêu đề, mỗi phần tự mở trang riêng. Mục mới chỉ cần bắt đầu bằng print('TIÊU ĐỀ')."""
    m=ast.parse(Path(K+'luong.py').read_text(encoding='utf-8'));w=next(x for x in m.body if isinstance(x,ast.AsyncFunctionDef) and x.name=='main').body[0];B=w.body
    tieude=lambda s:isinstance(s,ast.Expr) and isinstance(s.value,ast.Call) and getattr(s.value.func,'id','')=='print' and s.value.args and isinstance(s.value.args[0],ast.Constant)
    muc=[];cur=[]
    for s in B[1:-1]:
        if tieude(s):
            k=len(cur)                                   # lệnh mở trang nằm cùng dòng với tiêu đề thì thuộc mục mới
            while k and cur[k-1].lineno==s.lineno:k-=1
            if k:muc.append(cur[:k])
            cur=cur[k:]
        cur.append(s)
    muc.append(cur);wk=os.environ.get('TRINHDUYET')=='webkit'
    if wk:muc=[q for q in muc if 'new_cdp_session' not in ast.unparse(ast.Module(q,[]))]   # cách đo này chỉ Chromium có
    chung={}                                             # đoạn mã dùng chung giữa các mục (KQ, XEP...): phần nào cũng có
    for s in B:
        if isinstance(s,ast.Assign) and isinstance(s.targets[0],ast.Name) and not any(isinstance(x,(ast.Await,ast.Call)) for x in ast.walk(s.value)) and any(isinstance(x,ast.Constant) and isinstance(x.value,str) and len(x.value)>20 for x in ast.walk(s.value)):chung.setdefault(s.targets[0].id,s)
    nang=[sum(int(x) for x in re.findall(r'wait_for_timeout\((\d+)\)',ast.unparse(ast.Module(q,[]))))+1500*len(q)**.5 for q in muc]
    nhom=[[] for _ in range(n)];tong=[0]*n
    for j in sorted(range(len(muc)),key=lambda j:-nang[j]):t=tong.index(min(tong));nhom[t].append(j);tong[t]+=nang[j]
    dem=ast.parse("class _K:\n    async def close(self):pass\nclass _P:\n    context=_K()\n").body;goc=B[:];ra=[]
    for t,ds in enumerate(nhom):
        w.body=[goc[0],*chung.values(),*ast.parse("p=_P();er=[]").body,*[s for j in sorted(ds) for s in muc[j]],goc[-1]]
        (G/K/f'_luong{t+1}.py').write_text((lambda x:x.replace(", permissions=['clipboard-read', 'clipboard-write']",'') if wk else x)(ast.unparse(ast.Module([*m.body[:1],*dem,*m.body[1:]],[]))),encoding='utf-8');ra.append(f'_luong{t+1}.py')
    return ra
def lien_quan():
    r=lambda *a:subprocess.run(['git',*a],capture_output=True,text=True).stdout
    goc=r('merge-base','HEAD','origin/main').strip() or 'HEAD~1';F=set((r('diff','--name-only',goc)+r('ls-files','--others','--exclude-standard')).split('\n'))-{''};chon={'cau-hoi'}
    for f in F:
        for mau,bai in LIENQUAN:
            if re.search(mau,f):chon|=set(bai.split())
        if m:=re.fullmatch(r'kiem-tra/([a-z-]+)\.py',f):chon.add(m[1])
    return chon,F
def chay(v):
    ten,lenh=v;t=time.time();r=subprocess.run([P]+lenh,capture_output=True,text=True);return ten,r.returncode==0,time.time()-t,r.stdout+r.stderr[-1500:],lenh
if __name__=='__main__':
    t0=time.time();r=subprocess.run([P,'xay.py'],capture_output=True,text=True)
    if r.returncode:sys.exit('KHÔNG DỰNG ĐƯỢC TRANG\n'+r.stdout[-800:]+r.stderr[-800:])
    BC=re.search(r'"kb_lay"\)\|\|"([abc])"',Path('nguon/ung-dung/04-nhan-vat.js').read_text(encoding='utf-8')).group(1);chon=sys.argv[1:]
    if chon==['lien-quan']:chon,F=lien_quan();print('File đổi:',len(F),'| bài chạy:',' '.join(sorted(chon)),flush=True)
    MAY='iphone-max,iphone,iphone-cu,android,iphone-se,may-nho,may-rat-nho,ipad-doc,ipad-ngang,ipad-mini,may-tinh'.split(',')
    L=[(f'luong-{i+1}',[K+f]) for i,f in enumerate(chia_luong(4))]+[(t,[K+t+'.py']) for t in('lam-bai','tieng','nguoi-dung','mat-chu')]+[(f'bo-cuc-{i+1}',[K+'bo-cuc.py',BC,','.join(MAY[i::3])]) for i in range(3)]
    L+=[(t,[K+t+'.py']) for t in('keo-tha','gui-an-danh','cham-mot-lan','cau-hoi')]
    if 'bo-cuc-nhanh' in chon and 'bo-cuc' not in chon:L.append(('bo-cuc-nhanh',[K+'bo-cuc.py',BC,'iphone-max,may-rat-nho']))
    RIENG=[('nhe-may',[K+'nhe-may.py'])]                 # đo độ mượt: phải chạy một mình
    if chon:
        co=lambda t:any(t==c or re.fullmatch(re.escape(c)+r'-\d',t) for c in chon);L=[x for x in L if co(x[0])];RIENG=[x for x in RIENG if co(x[0])]
        if not L+RIENG:sys.exit('Không có bài nào tên: '+' '.join(chon))
    hong=[];that=[]
    def bao(r):
        print(f"{'ĐẠT ' if r[1] else 'HỎNG'} {r[0]} ({r[2]:.0f}s)",flush=True)
        if not r[1]:hong.append(r)
    with ThreadPoolExecutor(SO) as ex:
        for r in ex.map(chay,L):bao(r)
    for v in RIENG:bao(chay(v))
    for ten,_,_,ra,lenh in hong:                         # bài đo thời gian hay báo oan lúc máy bận: chạy lại MỘT mình, vẫn hỏng mới tính
        r=chay((ten,lenh));print(f"  Chạy lại một mình {ten}: {'ĐẠT' if r[1] else 'VẪN HỎNG'} ({r[2]:.0f}s). Lần đầu hỏng ở:",*[x.strip()[:230] for x in ra.splitlines() if 'LỖI' in x or 'Error' in x][:4],sep='\n     ',flush=True)
        if not r[1]:that.append(ten);print(r[3][-2000:])
    for f in (G/K).glob('_luong*.py'):f.unlink()
    print(f"KẾT LUẬN: {'đạt hết' if not that else 'CHƯA ĐƯỢC đưa lên mạng, hỏng: '+', '.join(that)} | {len(L+RIENG)} bài, {time.time()-t0:.0f}s");raise SystemExit(bool(that))
