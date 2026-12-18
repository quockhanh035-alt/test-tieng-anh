"""Xếp bậc cả ngân hàng theo quy tắc của thầy (18/12/2026): lấy bậc CEFR của thành phần quan trọng nhất.
   ngữ pháp: bậc bắt đầu được dạy | nghe: bảng mô tả nghe CEFR | đọc: từ vựng, cộng một bậc nếu phải suy ra ý | từ vựng: bậc của từ, cụm cần điền
   python3 cong-cu/xep-bac.py        in thay đổi, ghi hoc-thuat/xep-bac.csv
   python3 cong-cu/xep-bac.py ghi    ghi bậc và độ khó mới vào nguon/ngan-hang-cau-hoi.js
   Phần người quyết nằm trong hoc-thuat/xep-bac-nguon.json. Sửa ở đó rồi chạy lại."""
import contextlib,csv,io,json,math,os,re,statistics as st,subprocess,sys
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(G);GHI='ghi' in sys.argv;sys.argv=['x']
with contextlib.redirect_stdout(io.StringIO()):exec(compile(open('cong-cu/doi-chieu-cefr.py',encoding='utf-8').read(),'cong-cu/doi-chieu-cefr.py','exec'))
Q=json.load(open('hoc-thuat/xep-bac-nguon.json',encoding='utf-8'));AI={int(k):v for k,v in Q['giam_khao'].items()}
tron=lambda x:max(1,min(5,math.floor(x+.5)))                                  # nửa bậc thì lấy bậc trên
J3=lambda s:(lambda m:N[m[1]]+{'1':0,'2':.33 if m[1]=='A1' else .5,'3':.67}.get(m[2] or '1',0) if m else None)(re.match(r'([ABC][12])(?:\.(\d))?',s or ''))
def nguphap(cd,i):
    o=Q['ngu_phap'].get(str(i)) or Q['ngu_phap'].get(cd) or {}
    if 'bac' in o:return o['bac'],o['ly'],o.get('chac','vừa')
    v=[('Test-English' if k=='TE' else 'British Council' if k=='BC' else 'English Profile',x) for k,x in o.get('nguon',{}).items()]
    for d in o.get('dong',MAP.get(cd,'').split()):
        c=NPI[d][2];v+=[(t,x) for t,x in(('CEFR-J',J3(c[0])),('Core Inventory',J3(c[2])),('English Grammar Profile',J3(c[3])),('GSE',J3(c[4]))) if x]
    if not v:raise SystemExit(f'câu {i}: chủ điểm "{cd}" chưa có nguồn')
    m=st.median(x for _,x in v);t=lambda x:LV[int(x)]+('+' if x%1 else '')
    return tron(m),'; '.join(f'{a} {t(b)}' for a,b in v),'cao' if len(v)>=3 and max(b for _,b in v)-min(b for _,b in v)<=1.5 else 'vừa' if len(v)>1 else 'thấp'
RIENG=set(Q['ten_rieng'])
def phu(i,q):
    """bậc thấp nhất mà người học biết từ 95% số chữ trong bài, câu hỏi, đáp án; bài rất ngắn vẫn cho phép một từ lạ"""
    L=q[6];de=q[5]
    if q[4]=='drag':
        for w in L[0]:de=de.replace('___',w,1)
    s=(q[7]+' ' if len(q)>7 else '')+de+' '+(' '.join(L) if q[4]=='q' else '')
    b=[]
    for w in tu(s):
        k=w.lower().replace('’',"'")
        b.append(Q['tu_them'][k] if k in Q['tu_them'] else 1 if k in RIENG else (bac(w)[0] or 5))
    b.sort();return b[min(len(b)-2,math.ceil(.95*len(b))-1)],len(b),[w for w in dict.fromkeys(tu(s)) if bac(w)[0] is None and w.lower().replace('’',"'") not in Q['tu_them'] and w.lower() not in RIENG]
ra=[]
for i,q in enumerate(B):
    sk,lv,d,cd,k=q[:5];s=str(i)
    if sk=='g':b,ly,ch=nguphap(cd,i)
    elif sk=='l':o=Q['nghe'][s];b,ly,ch=o['bac'],o['ly'],o['chac']
    elif sk=='r':
        p,n,la=phu(i,q);o=Q['doc'][s];p=min(5,p)
        if la:print('chưa có bậc từ:',i,la)
        if k=='drag':b=max(p,o['tu']);ly=f'từ vựng {LV[p]} (95% của {n} chữ), từ nối {LV[o["tu"]]}'
        else:b=min(5,p+(1 if o['suy'] else 0));ly=f'từ vựng {LV[p]} (95% của {n} chữ)'+(', cộng một bậc: '+o['ly'] if o['suy'] else ', ý nói thẳng')
        ch='vừa'
        if abs(b-AI[i])>=1.25:b=tron((b+AI[i])/2);ch='thấp';ly+=f'; giám khảo chấm {AI[i]:.1f}, lấy ở giữa'
    else:
        o=Q['tu_vung'].get(s)
        if o:b,ly,ch=o['bac'],o['ly'],o.get('chac','vừa')
        else:
            w=[x[0] for x in q[6]] if k=='mat' else q[6][0] if k=='drag' else [q[6][0]]
            v=[(x,min(5,bac(x)[0] or 5)) for x in w];b0=st.median(x for _,x in v) if k=='mat' else max(x for _,x in v);ly=', '.join(f'{x} {LV[y]}' for x,y in v);b=tron(b0);ch='cao'
            if abs(b0-AI[i])>=.75:b=tron((b0+AI[i])/2);ch='thấp';ly+=f'; giám khảo chấm {AI[i]:.1f}, lấy ở giữa'
    if lv!=b and abs(AI[i]-b)>=1.25:ch='thấp'
    nd=round(max(-.4,min(.4,.5*(AI[i]-b))),1)+0.0                               # chỉnh nhẹ trong cùng bậc theo giám khảo
    ra.append((i,sk,k,cd,lv,d,b,nd,ch,ly,AI[i]))
KN={'g':'Ngữ pháp','v':'Từ vựng','r':'Đọc','l':'Nghe'}
with open('hoc-thuat/xep-bac.csv','w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f);w.writerow(['Câu','Kỹ năng','Dạng','Chủ điểm','Bậc','Chỉnh trong bậc','Chắc chắn','Vì sao']);w.writerows([(i,KN[s],k,c,LV[b],nd,ch,ly) for i,s,k,c,_,_,b,nd,ch,ly,_ in ra])
import collections
print('đổi bậc:',sum(r[4]!=r[6] for r in ra),'/',len(ra),'|',dict(collections.Counter(r[6]-r[4] for r in ra)))
for s in 'gvrl':print(KN[s],{LV[l]:f"{sum(r[1]==s and r[4]==l for r in ra)}->{sum(r[1]==s and r[6]==l for r in ra)}" for l in range(1,6)})
if GHI:
    t=open('nguon/ngan-hang-cau-hoi.js',encoding='utf-8').read().split('\n');n=-1
    for j,l in enumerate(t):
        m=re.match(r'\["([gvlr])",(\d),(-?[\d.]+),',l)
        if m:
            n+=1;r=ra[n];assert r[1]==m[1];x=('%g'%r[7]).replace('0.','.') if r[7] else '0'
            t[j]=f'["{m[1]}",{r[6]},{x},'+l[m.end():]
    assert n==len(ra)-1;open('nguon/ngan-hang-cau-hoi.js','w',encoding='utf-8').write('\n'.join(t));print('đã ghi ngân hàng')
