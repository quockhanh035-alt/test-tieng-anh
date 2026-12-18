"""Tạo file nghe cho câu nghe, rồi nghe lại bằng máy để kiểm tra lời đọc.
   python3 cong-cu/tao-am-thanh.py 340 341      (chỉ các câu này)
   python3 cong-cu/tao-am-thanh.py thieu        (mọi câu nghe chưa có file)
   Lần đầu tự tải giọng đọc (khoảng 330 MB) vào .bo-nho/, không đưa lên GitHub."""
import json,os,re,subprocess,sys,urllib.request
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(G);K='.bo-nho';os.makedirs(K,exist_ok=True);RA='nguon/am-thanh'
KO='https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/';AS='sherpa-onnx-whisper-base.en'
def tai(u,f):
    if not os.path.exists(f):
        print('tải',u.split('/')[-1],flush=True);urllib.request.urlretrieve(u,f+'.tam');os.replace(f+'.tam',f)
    return f
bank=json.loads(subprocess.check_output(['node','-e',open('nguon/ngan-hang-cau-hoi.js',encoding='utf-8').read().replace('const BANK','var BANK')+';console.log(JSON.stringify(BANK))']))
nghe=[i for i,q in enumerate(bank) if q[0]=='l'];a=sys.argv[1:]
if not a:sys.exit(__doc__)
ds=[i for i in nghe if not os.path.exists(f'{RA}/{i}.mp3')] if a==['thieu'] else [int(x) for x in a]
sai=[i for i in ds if i not in nghe]
if sai:sys.exit(f'Không phải câu nghe: {sai}')
if not ds:sys.exit('Không có câu nghe nào thiếu file.')
import numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro(tai(KO+'kokoro-v1.0.int8.onnx',K+'/kokoro.onnx'),tai(KO+'voices-v1.0.bin',K+'/voices.bin'))
GIONG=[{'W':'bf_emma','M':'bm_george','lang':'en-gb'},{'W':'af_heart','M':'am_michael','lang':'en-us'}]
TOC={1:.8,2:.88,3:.95,4:1.0,5:1.0}                      # A1 đọc chậm, B2 trở lên đọc tốc độ thường
for i in ds:
    lv,txt=bank[i][1],bank[i][7];v=GIONG[1] if 'dollar' in txt else GIONG[0] if 'Mum' in txt else GIONG[i%2]
    P=[np.zeros(6000,np.float32)]
    for dong in txt.split('\n'):
        w,t=dong.split(': ',1);x,sr=k.create(t,voice=v[w],speed=TOC[lv],lang=v['lang'])   # mỗi dòng bắt đầu bằng "W: " (nữ) hoặc "M: " (nam)
        x=x/max(1e-6,np.sqrt(np.mean(x**2)))*.09;P+=[np.clip(x,-.98,.98).astype(np.float32),np.zeros(10800,np.float32)]
    sf.write(f'{K}/{i}.wav',np.concatenate(P),24000)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{K}/{i}.wav','-ac','1','-b:a','40k',f'{RA}/{i}.mp3'],check=True)
import sherpa_onnx
if not os.path.isdir(f'{K}/{AS}'):subprocess.run(['tar','xjf',tai(f'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{AS}.tar.bz2',K+'/asr.tar.bz2'),'-C',K],check=True)
d=f'{K}/{AS}/base.en-';r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',num_threads=2)
chu=lambda t:re.findall(r"[a-z0-9']+",re.sub(r'(^|\n)[WM]: ',' ',t).lower().replace('’',"'"))
import difflib
for i in ds:
    x,sr=sf.read(f'{K}/{i}.wav',dtype='float32');s=r.create_stream();s.accept_waveform(sr,x);r.decode_stream(s);g=difflib.SequenceMatcher(None,chu(bank[i][7]),chu(s.result.text)).ratio()
    print(f"câu {i}: {len(x)/sr:.1f} giây, khớp {g*100:.0f}%"+('' if g>.9 else '  <- NGHE LẠI, đối chiếu từng chữ')+f'\n   viết: {bank[i][7]!r}\n   nghe: {s.result.text.strip()!r}')
