"""Kiểm tra ngân hàng câu hỏi: cấu trúc, trùng lặp, và không được đổi câu cũ (mã kết quả cũ phụ thuộc thứ tự).
   python3 kiem-tra/cau-hoi.py [mốc git để so, mặc định origin/main hoặc HEAD]"""
import base64,collections,json,os,re,subprocess,sys
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(G);F='nguon/ngan-hang-cau-hoi.js'
doc=lambda js,ten:json.loads(subprocess.run(['node','-e',re.sub(r'\bconst (BANK|VI|TIP)\b',r'var \1',js)+f';console.log(JSON.stringify({ten}))'],capture_output=True,text=True,check=True).stdout)
B=doc(open(F,encoding='utf-8').read(),'BANK');X=open('nguon/nghia-va-meo.js',encoding='utf-8').read();VI=doc(X,'VI');TIP=doc(X,'TIP')
loi=[];nhac=[];LV=['','A1','A2','B1','B2','C1']
for i,q in enumerate(B):
    t=f'câu {i} ({q[0]} {LV[q[1]]} {q[4]})';k=q[4];L=q[6]
    if q[0] not in 'gvlr' or not 1<=q[1]<=5 or abs(q[2])>1:loi.append(t+': sai kỹ năng, bậc hoặc độ khó')
    if k in('gap','pic','q'):
        if len(L)!=4 or len(set(L))!=4:loi.append(t+': cần đúng 4 đáp án khác nhau')
        if k=='gap' and q[5].count('___')!=1:loi.append(t+': cần đúng một chỗ trống ___')
        n=len(L[0]);tb=sum(map(len,L[1:]))/3
        if k=='q' and n>=1.4*tb and n-tb>=8:nhac.append(t+': đáp án đúng dài hơn hẳn, dễ đoán')
        if k=='q' and max(map(len,L))>44:loi.append(t+': đáp án quá dài, tối đa 44 ký tự')
    elif k in('ord','dic','drag') and (len(L) not in(2,3) or not L[0]):loi.append(t+': cần [từ đúng, từ thừa]')
    elif k=='drag' and q[5].count('___')!=len(L[0]):loi.append(t+': số chỗ trống khác số từ đúng')
    elif k=='mat' and (len(L)!=5):loi.append(t+': cần 5 cặp')
    elif k=='err' and not re.search(r'\[.+?\]',q[5]):loi.append(t+': cần [từ sai] trong ngoặc vuông')
    if k in('q',) and len(q)<8 and q[0] in 'rl':loi.append(t+': thiếu bài đọc hoặc lời thoại')
    if q[0]=='r' and k=='q' and len(q)>7 and len(q[7])>230:loi.append(t+f': bài đọc {len(q[7])} ký tự, tối đa 230 để không phải cuộn')
    if q[0]=='l' and not os.path.exists(f'nguon/am-thanh/{i}.mp3'):loi.append(t+': thiếu file âm thanh')
    if k=='gap' and q[0] in 'gv' and str(i) not in VI:nhac.append(t+': chưa có nghĩa tiếng Việt')
    if q[0]=='g' and q[3] not in TIP:nhac.append(t+f': chủ điểm "{q[3]}" chưa có mẹo')
# trang tải tiếng theo bậc của câu: đổi bậc mà quên ghép lại trang thì học sinh mất tiếng
GOI={v:json.load(open(f'audio-{v}.json')) for v in range(1,6)}
for i,q in enumerate(B):
    f=f'nguon/am-thanh/{i}.mp3'
    if q[0]=='l' and os.path.exists(f) and GOI[q[1]].get(str(i))!=base64.b64encode(open(f,'rb').read()).decode():loi.append(f'câu {i}: tiếng thiếu hoặc khác trong audio-{q[1]}.json, chạy lại python3 xay.py')
c=collections.Counter((q[0],q[4],str(q[5]).lower(),str(q[6]).lower(),str(q[7:]).lower()) for q in B);loi+=[f'trùng câu: {k[2][:60]}' for k,n in c.items() if n>1]
if len(B)>8191:loi.append('quá 8191 câu, mã kết quả không chứa nổi')
moc=sys.argv[1] if len(sys.argv)>1 else next((m for m in('origin/main','HEAD') if subprocess.run(['git','cat-file','-e',m+':'+F],capture_output=True).returncode==0),None)
if moc:
    C=doc(subprocess.run(['git','show',moc+':'+F],capture_output=True,text=True).stdout,'BANK')
    if len(B)<len(C):loi.append('có câu cũ bị xóa')
    for i,(x,y) in enumerate(zip(C,B)):
        if (x[0],x[4])!=(y[0],y[4]):loi.append(f'câu {i} đổi kỹ năng hoặc dạng: mã kết quả cũ sẽ đọc sai')
        elif x[6]!=y[6] or x[5]!=y[5]:nhac.append(f'câu {i} đã sửa nội dung, chỉ được sửa lỗi, không thay bằng câu khác')
d=collections.Counter((q[0],LV[q[1]]) for q in B);print(len(B),'câu |',' '.join(f'{n}: '+'/'.join(str(d[k,l]) for l in LV[1:]) for k,n in(('g','ngữ pháp'),('v','từ vựng'),('r','đọc'),('l','nghe'))),'(A1/A2/B1/B2/C1)')
for x in loi:print('  LỖI',x)
for x in nhac[:15]:print('  nhắc',x)
print('TỔNG LỖI',len(loi),'| nhắc',len(nhac));raise SystemExit(1 if loi else 0)
