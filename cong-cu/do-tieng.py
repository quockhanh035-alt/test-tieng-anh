"""Đo độ to theo tai người của từng hiệu ứng (bỏ phần dưới 350 Hz vì loa điện thoại không ra). python3 cong-cu/do-tieng.py [ghi]   (ghi: cân lại độ to vào 03-bo-tieng.js). Cần numpy, ffmpeg."""
import asyncio,json,re,sys,glob,subprocess,numpy as np
from playwright.async_api import async_playwright
SR=44100
def loc(x):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR)+1e-9;f2=f*f
    A=12194**2*f2**2/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2))*1.259
    return np.fft.irfft(X*A/np.sqrt(1+(350/f)**6),len(x))
def to(x,w=.06):
    y=loc(x)**2;k=int(SR*w);c=np.convolve(y,np.ones(k)/k,'same');return 10*np.log10(c.max()+1e-12)
JS="""async([l,n])=>{const c=new OfflineAudioContext(1,44100*4,44100);GIOT(c,c.destination,l,.02,n);const r=await c.startRendering();return Array.from(r.getChannelData(0))}"""
MUC={'bam':-19,'vao':-18,'muc':-21,'canh':-27,'cham':-25,'chon':-33,'tha':-24,'cap':-21,'nham':-23,'dung':-19,'moc':-18.5,'sai':-22,'ketqua':-14,'bac':-21,'moi':-20,'nhay':-19,'giu':-21,'chup':-16,'viet':-28}
F='nguon/ung-dung/03-bo-tieng.js'
async def main():
    s=open(F,encoding='utf-8').read().split('/* ---------- phát hiệu ứng trong app')[0];ghi='ghi' in sys.argv
    if ghi:s=re.sub(r'/\*TO\*/.*?/\*HET\*/','/*TO*/{}/*HET*/',s)
    async with async_playwright() as pw:
        b=await pw.chromium.launch();p=await b.new_page();await p.add_script_tag(content=s+';window.GIOT=GIOT');T={}
        async def do(l,n):
            x=np.array(await p.evaluate(JS,[l,n]));e=np.abs(x);i=np.where(e>e.max()*.02)[0];return to(x),e.max(),i[-1]/SR-.02
        for l in MUC:
            d,e,g=await do(l,5 if l=='moc' else 1);T[l]=round(float(10**((MUC[l]-d)/20)),2);print(f'{l:7} to {d:6.1f} dB  đỉnh {e:.2f}  dài {g:.2f}s')
        for n in range(1,36):
            d,e,g=await do('moc' if n%5==0 else 'dung',n);print(f'combo {n:2} to {d:6.1f}  đỉnh {e:.2f}  dài {g:.2f}s')
        await b.close()
    if ghi:
        a=open(F,encoding='utf-8').read();open(F,'w',encoding='utf-8').write(re.sub(r'/\*TO\*/.*?/\*HET\*/',lambda m:'/*TO*/'+json.dumps(T).replace('"','').replace(' ','')+'/*HET*/',a))
    L=[]
    for f in sorted(glob.glob('nguon/am-thanh/*.mp3'))[::12]:
        r=subprocess.run(['ffmpeg','-v','quiet','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout;L.append(to(np.frombuffer(r,np.float32).astype(float)))
    print('giọng đọc câu nghe:',round(float(np.median(L)),1),'dB')
asyncio.run(main())
