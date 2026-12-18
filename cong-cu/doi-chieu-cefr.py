"""Đối chiếu ngân hàng câu hỏi với từ vựng và ngữ pháp CEFR-J, không cần dữ liệu học sinh.
   python3 cong-cu/doi-chieu-cefr.py [340-352]          soát cả ngân hàng hoặc một khoảng
   python3 cong-cu/doi-chieu-cefr.py --tu afford "put up with"   tra bậc từ
   python3 cong-cu/doi-chieu-cefr.py --np "past perfect"         tra bậc ngữ pháp
   Nguồn và giấy phép: hoc-thuat/du-lieu/NGUON.md. Máy chỉ gợi chỗ đáng xem lại, không kết luận thay người."""
import csv,json,os,re,statistics as st,subprocess,sys
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(G);D='hoc-thuat/du-lieu/'
LV=['A0','A1','A2','B1','B2','C1','C2'];N={k:i for i,k in enumerate(LV)}
doc=lambda f:csv.DictReader(open(D+f,encoding='utf-8-sig'))
T={}
for f in('cefrj-vocabulary-profile-1.5.csv','octanove-vocabulary-profile-c1c2-1.0.csv'):
    for r in doc(f):
        for w in r['headword'].lower().split('/'):T.setdefault(w.strip(),{}).setdefault(r['pos'],N[r['CEFR']])
BQT=dict(x.split(':') for x in '''am:be is:be are:be was:be were:be been:be being:be has:have had:have having:have does:do did:do done:do doing:do went:go gone:go goes:go made:make took:take taken:take came:come gave:give given:give got:get gotten:get saw:see seen:see said:say told:tell thought:think bought:buy brought:bring left:leave lost:lose met:meet kept:keep slept:sleep spent:spend sent:send built:build found:find felt:feel held:hold heard:hear paid:pay ran:run sat:sit stood:stand taught:teach understood:understand won:win wrote:write written:write knew:know known:know grew:grow grown:grow drove:drive driven:drive ate:eat eaten:eat drank:drink broke:break broken:break chose:choose chosen:choose spoke:speak spoken:speak fell:fall fallen:fall flew:fly flown:fly forgot:forget forgotten:forget began:begin begun:begin became:become wore:wear worn:wear rose:rise risen:rise lay:lie lain:lie laid:lay led:lead shown:show sold:sell stolen:steal stole:steal swam:swim threw:throw thrown:throw woke:wake hidden:hide hid:hide caught:catch fought:fight meant:mean dealt:deal children:child men:man women:woman people:person feet:foot teeth:tooth mice:mouse lives:life wives:wife knives:knife better:good best:good worse:bad worst:bad further:far farther:far me:I him:he them:they us:we his:he her:she hers:she its:it their:they our:we my:I your:you mine:I yours:you an:a these:this those:that could:can would:will n't:not scrutinise:scrutinize'''.split())
RUT={"doesn't":'do',"don't":'do',"didn't":'do',"isn't":'be',"aren't":'be',"wasn't":'be',"weren't":'be',"can't":'can',"couldn't":'can',"won't":'will',"wouldn't":'will',"haven't":'have',"hasn't":'have',"hadn't":'have',"mustn't":'must',"shouldn't":'should',"let's":'let'}
def goc(w):
    w=w.lower().replace('’',"'").strip("'");yield w
    if w in RUT:yield RUT[w]
    if "'" in w:yield w.split("'")[0]
    w=w.split("'")[0]
    if w in BQT:yield BQT[w].lower()
    for a,bs in(('ies',['y']),('ves',['f','fe']),('es',['','e']),('s',['']),('ied',['y']),('ed',['','e']),('ing',['','e']),('ier',['y']),('iest',['y']),('er',['','e']),('est',['','e']),('ily',['y']),('ly',['','le'])):
        if w.endswith(a) and len(w)>len(a)+1:
            x=w[:-len(a)]
            for b in bs:yield x+b
            if len(x)>2 and x[-1]==x[-2]:yield x[:-1]
    if 'is' in w:yield w.replace('is','iz')
    if 'our' in w:yield w.replace('our','or')
def bac(w):
    """bậc thấp nhất trong các loại từ; None nếu không có trong từ điển"""
    for g in goc(w):
        if g in T:return min(T[g].values()),g
    return None,w
def cum(s):
    s=s.lower().strip()
    if s in T:return min(T[s].values())
NP=[]
for r in doc('cefrj-grammar-profile-20180315.csv'):
    c=[r[k] or '' for k in('CEFR-J Level','FREQ*DISP','Core Inventory','EGP','GSELO')]
    if r['ID'] in('132','135','136'):c=['']+c[:4]                     # ba dòng này trong file gốc bị lệch một cột
    dau=[N[m.group()] for x in c for m in [re.search('[ABC][12]',x)] if m]
    NP.append((r['ID'],r['Grammatical Item'],c,dau))
NPI={r[0]:r for r in NP}
# chủ điểm trong ngân hàng -> số dòng trong CEFR-J Grammar Profile (gắn tay, sai thì sửa ở đây)
MAP={'Động từ to be':'3 58','Câu đơn giản':'59','Câu hỏi với to be':'3-2','Hiện tại đơn':'59 60','There is / there are':'146','Câu phủ định hiện tại đơn':'59','Tính từ sở hữu (my, his, her...)':'6','Từ để hỏi (what, where, when...)':'245 239','Mạo từ a, an':'13','Giới từ chỉ thời gian (in, on, at)':'21','Can và can\'t':'123','This, that, these, those':'8 9 11 12','Đại từ làm tân ngữ (me, him, her...)':'7','Quá khứ đơn':'65','Câu hỏi quá khứ đơn':'65','Phủ định quá khứ đơn':'65','Hiện tại tiếp diễn':'61','So sánh hơn':'38 39','So sánh nhất':'40 41','Some, any, many':'15 18','Tương lai với be going to':'122','Must, can, might':'135','Have to, don\'t have to':'127','Động từ + V-ing':'112','Hiện tại hoàn thành':'62','Câu điều kiện loại 1':'156','Câu điều kiện loại 2':'215','Câu điều kiện loại 3':'216','Câu bị động':'73','Bị động quá khứ':'76','Quá khứ tiếp diễn':'66','Mệnh đề quan hệ (who, which, whose)':'172 180','Mệnh đề quan hệ với where':'185','Mệnh đề quan hệ không xác định':'181','Used to':'140','Too và enough':'43 44','Câu hỏi đuôi':'193','Quá khứ hoàn thành':'67','Câu tường thuật':'154 203','Suy đoán về quá khứ (must have...)':'145','Should have + phân từ':'145','Nhờ, thuê ai làm gì (have something done)':'207','Câu ước với wish':'218 219','Tương lai hoàn thành':'71','Đảo ngữ':'234','Đảo ngữ với hardly':'234','Đảo ngữ trong câu điều kiện':'226 227','Mệnh đề phân từ':'213 214','Rút gọn mệnh đề quan hệ':'171','So sánh càng... càng...':'50','Danh động từ hoàn thành':'107','Would rather + chủ ngữ khác':'143'}
def np(cd):
    r=[(i,NPI[i]) for i in MAP.get(cd,'').split()];d=[st.median(x[3]) for i,x in r if x[3]]
    return (max(d),' / '.join(x[1][:40] for _,x in r)) if d else (None,'')
a=sys.argv[1:]
if a and a[0]=='--tu':
    for w in a[1:]:
        c=cum(w)
        if c is not None:print(f"{w}: {LV[c]}  {({k:LV[v] for k,v in T[w.lower()].items()})}")
        elif ' ' in w:print(f'{w}: cụm từ không có trong từ điển; từng từ:',', '.join(f'{x} {LV[b] if b is not None else "?"}' for x in w.split() for b in [bac(x)[0]]),'(bậc của cụm thường cao hơn)')
        else:
            b,g=bac(w);print(f'{w}: {LV[b]+" ("+g+")  "+str({k:LV[v] for k,v in T[g].items()}) if b is not None else "không có trong từ điển"}')
    sys.exit()
if a and a[0]=='--np':
    for q in a[1:]:
        k=[r for r in NP if all(x in r[1].lower() for x in q.lower().split())]
        print(q+':' if k else q+': không thấy, thử từ khác (tiếng Anh)')
        for r in k[:12]:print(f'  {r[0]} {r[1]}: CEFR-J {r[2][0] or "-"}, tần suất sách {r[2][1] or "-"}, Core Inventory {r[2][2] or "-"}, English Grammar Profile {r[2][3] or "-"}, GSE {r[2][4] or "-"}')
    sys.exit()
js=open('nguon/ngan-hang-cau-hoi.js',encoding='utf-8').read()
B=json.loads(subprocess.run(['node','-e',js.replace('const BANK','var BANK')+';console.log(JSON.stringify(BANK))'],capture_output=True,text=True,check=True).stdout)
ds=[i for x in a if re.match(r'\d',x) for p in [x.split('-')] for i in range(int(p[0]),int(p[-1])+1) if i<len(B)] or range(len(B))
TEN=set('Nam Minh Hoa Lan Hanoi Vietnam Anna Tom Lee Mr Mrs Ms Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.lower().split())
tu=lambda s:[w for w in re.findall(r"[A-Za-z][A-Za-z'’]*",s) if w.lower() not in TEN]
kho,np_,keyv,la=[],[],[],{}
for i in ds:
    sk,lv,d,cd,k,de,L=B[i][:7];bai=B[i][7] if len(B[i])>7 and k!='err' else ''
    viet=re.search('[ăâđêôơưàáạảãèéẹẻẽìíịỉĩòóọỏõùúụủũỳýỵỷỹ]',de.lower())
    de_=('' if viet else de)+' '+re.sub(r'(?m)^[WM]: ','',bai)
    if k in('ord','dic'):de_=' '.join(L[0])
    if k=='q':de_+=' '+' '.join(L)
    khoa=[] if sk!='v' or k in('pic',) else [x[0] for x in L] if k=='mat' else L[0] if k=='drag' else [L[0]]
    bo={w.lower() for x in khoa for w in tu(str(x))}
    cao=[]
    for w in dict.fromkeys(x for x in tu(de_) if x.lower() not in bo):
        b,g=bac(w)
        if b is None:
            if not w[0].isupper():la.setdefault(w.lower(),[]).append(i)
        elif b>lv+(1 if sk in'rl' else 0):cao.append(f'{w} {LV[b]}')
    if cao:kho.append((i,lv,sk,k,', '.join(cao),(de or bai)[:70]))
    if khoa:
        for x in khoa:
            b=cum(str(x)) if ' ' in str(x) else bac(str(x))[0]
            if b is not None and abs(b-lv)>=2:keyv.append((i,lv,k,f'{x} {LV[b]}',de[:70]))
    if sk=='g':
        b,t=np(cd)
        if b is not None and abs(b-lv)>=1.5:np_.append((i,lv,cd,LV[int(b)]+('' if b==int(b) else '+'),t))
print(f'Đã soát {len(list(ds))} câu. Máy chỉ gợi chỗ đáng xem lại.')
print(f'\nTỪ TRONG ĐỀ KHÓ HƠN BẬC ĐANG ĐO: {len(kho)}')
for x in kho:print(f'  câu {x[0]} {LV[x[1]]} {x[2]} {x[3]}: {x[4]}   | {x[5]}')
print(f'\nTỪ CẦN ĐO LỆCH TỪ HAI BẬC (có thể do nghĩa khác, kết hợp từ): {len(keyv)}')
for x in keyv:print(f'  câu {x[0]} {LV[x[1]]} {x[2]}: {x[3]}   | {x[4]}')
print(f'\nNGỮ PHÁP LỆCH TỪ 1,5 BẬC SO VỚI TRUNG VỊ CÁC NGUỒN: {len(np_)}')
for x in np_:print(f'  câu {x[0]} đang ghi {LV[x[1]]}, nguồn {x[3]}: {x[2]}   ({x[4]})')
kc=sorted({q[3] for q in B if q[0]=='g' and q[3] not in MAP});print(f'\nChủ điểm chưa gắn được với CEFR-J ({len(kc)}): '+'; '.join(kc))
print(f'Từ không có trong từ điển ({len(la)}): '+', '.join(f'{w} ({v[0]})' for w,v in la.items()))
