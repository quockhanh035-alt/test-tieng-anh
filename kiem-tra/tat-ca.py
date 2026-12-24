"""Chạy mọi bài kiểm tra. python3 kiem-tra/tat-ca.py [nhanh]   (nhanh: 2 cỡ máy thay vì 11)"""
import os,subprocess,sys,time
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(G);nhanh='nhanh' in sys.argv;P=sys.executable;hong=[]
from pathlib import Path
import re;DANG=re.search(r'"kb_lay"\)\|\|"([abc])"',Path('nguon/ung-dung/04-nhan-vat.js').read_text()).group(1)
for ten,lenh in [('Dựng trang',[P,'xay.py']),('Câu hỏi',[P,'kiem-tra/cau-hoi.py']),('Đường đi',[P,'kiem-tra/luong.py']),('Màn mở trình duyệt',[P,'kiem-tra/ra-ngoai.py']),('Tiếng',[P,'kiem-tra/tieng.py']),('Nhẹ máy',[P,'kiem-tra/nhe-may.py']),('Bố cục',[P,'kiem-tra/bo-cuc.py',DANG]+(['iphone-max,may-rat-nho'] if nhanh else [])),('Chữ không đè mặt bảng',[P,'kiem-tra/mat-chu.py']+(['iphone-max,may-rat-nho'] if nhanh else [])),('Chạm một lần',[P,'kiem-tra/cham-mot-lan.py']),('Kéo thả',[P,'kiem-tra/keo-tha.py']),('Làm trọn bài',[P,'kiem-tra/lam-bai.py']),('Năm người dùng',[P,'kiem-tra/nguoi-dung.py'])]:
    t=time.time();r=subprocess.run(lenh,capture_output=True,text=True);ok=r.returncode==0;print(f"{'ĐẠT ' if ok else 'HỎNG'} {ten} ({time.time()-t:.0f}s)",flush=True)
    if not ok:hong.append(ten);print((r.stdout[-2500:]+r.stderr[-800:]).rstrip())
print('KẾT LUẬN:','đạt hết, được đưa lên mạng' if not hong else 'CHƯA ĐƯỢC đưa lên mạng, hỏng: '+', '.join(hong));raise SystemExit(1 if hong else 0)
