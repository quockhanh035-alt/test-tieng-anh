/* ---------- bộ tiếng "Giọt nước": hiệu ứng do máy tự tạo, không dùng file thu ---------- */
/* GIOT(ctx, ra, luc, t, n): luc = thời điểm (khóa của TO), t = lúc kêu theo đồng hồ ctx, n = combo thứ mấy. Chỉnh độ to: chạy cong-cu/do-tieng.py ghi */
const GIOT=(()=>{
 const not=s=>523.25*2**(s/12);   // s = số nửa cung tính từ nốt Đô
 const TANG=[0,2,4,5];            // mỗi chặng 5 câu: cả bài nâng giọng lên
 /* combo 1 đến 4: hợp âm căng dần, dừng ở chỗ "chưa xong"; mốc 5 giải quyết về hợp âm chủ, nên nghe đã */
 const NAC=[[0,7],[0,5,9],[4,7,12],[7,11,14,19]],CHU=[12,16,19,24],MOC=[[CHU],[[11,14,19,23],CHU],[[9,12,17,21],[11,14,19,23],CHU]];
 const TO=/*TO*/{bam:0.5,vao:0.52,muc:0.75,canh:0.99,cham:1.01,tha:0.48,cap:1.14,nham:0.63,dung:0.65,moc:0.36,sai:0.68,ketqua:0.43,moi:0.54}/*HET*/;
 const kho=new WeakMap(),phong=new WeakMap();   // phong: một bộ vang dùng chung cho mọi tiếng, tạo mỗi tiếng một bộ thì hết bộ nhớ
 /* tiếng gió và tiếng vang: tính một lần cho mỗi bộ phát */
 function vat(c){let v=kho.get(c);if(v)return v;const s=c.sampleRate,m=Math.round(s*.4),gio=c.createBuffer(1,s>>1,s),vang=c.createBuffer(2,m,s);let x=7;const r=()=>(x=x*16807%2147483647)/1073741823-1;
  const d=gio.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=r();for(let k=0;k<2;k++){const e=vang.getChannelData(k);let y=0;for(let i=0;i<m;i++){y+=(r()-y)*.45;e[i]=y*Math.exp(-i/s*11)}}
  v={gio,vang};kho.set(c,v);return v}
 return Object.assign((c,ra,luc,t,n=1)=>{
  const V=vat(c),g=c.createGain();g.gain.value=(TO[luc]||1)*(luc==="dung"?[1,.9,.92,.84][(n-1)%5]:luc==="moc"&&n%10===0?1.1:1);g.connect(ra);let cv=phong.get(ra);if(!cv){const u=c.createGain();cv=c.createConvolver();cv.buffer=V.vang;u.gain.value=.32;cv.connect(u).connect(ra);phong.set(ra,cv)}g.connect(cv);
  const bao=(at,len,v,att)=>{const e=c.createGain(),b=t+at;e.gain.setValueAtTime(0,b);e.gain.linearRampToValueAtTime(v,b+att);e.gain.exponentialRampToValueAtTime(v*.004,b+Math.max(len,att+.01));e.gain.linearRampToValueAtTime(0,b+Math.max(len,att+.01)+.01);e.connect(g);return e};
  const keo=(kieu,tu,den,nhanh,at,len,v,att=.004)=>{const s=c.createOscillator(),b=t+at;s.type=kieu;s.frequency.setValueAtTime(tu,b);s.frequency.exponentialRampToValueAtTime(den,b+nhanh);s.connect(bao(at,len,v,att));s.start(b);s.stop(b+len+.04)};
  const gio=(tu,den,at,len,v,att=.002,q=1)=>{const s=c.createBufferSource(),l=c.createBiquadFilter(),b=t+at;s.buffer=V.gio;s.loop=true;l.type="bandpass";l.Q.value=q;l.frequency.setValueAtTime(tu,b);l.frequency.exponentialRampToValueAtTime(den,b+len);s.connect(l).connect(bao(at,len,v,att));s.start(b,at*3%.4);s.stop(b+len+.04)};
  const giot=(f,at,v=1,len=.17)=>{keo("sine",f*.5,f,.042,at,len,v*.5);keo("sine",f*2.2,f*2,.04,at+.012,len*.5,v*.09)};
  const em=(f,at,len,v)=>keo("sine",f,f,.01,at,len,v,.03);
  const lanh=(f,at,v)=>{keo("sine",f*.8,f,.02,at,.16,v*.2,.002);keo("sine",f*2,f*2,.01,at,.05,v*.05,.002)};   // bọt nhỏ lấp lánh
  const bup=(at,v)=>{keo("sine",330,88,.09,at,.2,v*.5,.002);keo("triangle",520,170,.06,at,.09,v*.22,.002);gio(1800,900,at,.012,v*.3,.001)};   // cú nảy trầm, loa điện thoại vẫn ra được
  const k=TANG[Math.min(3,Math.floor((n-1)/5))];
  ({bam(){giot(not(0),0);giot(not(4),.075);giot(not(12),.15,1.1,.3)},
   vao(){giot(not(7),0);giot(not(12),.08,1,.2);giot(not(16),.16,1,.35);bup(.16,.5)},
   muc(){giot(not(7),0,1,.16)},
   canh(){gio(380,1900,0,.4,.5,.16,1.4);giot(not(7),.2,.4,.12)},
   cham(){giot(not(9),0,.6,.085)},
   tha(){keo("sine",880,420,.05,0,.11,.5);gio(1500,1500,.01,.05,.12)},
   cap(){giot(not([0,4,7,12,16][n-1]),0,.9,.2);lanh(not([12,16,19,24,28][n-1]),.05,.5)},
   nham(){keo("sine",440,349,.12,0,.16,.5);keo("triangle",440,349,.12,0,.12,.14)},
   sai(){keo("sine",466,392,.16,0,.16,.5);keo("triangle",466,392,.12,0,.12,.12);keo("sine",370,294,.28,.15,.28,.5);keo("triangle",370,294,.22,.15,.22,.16)},
   dung(){const j=(n-1)%5,A=NAC[j]||NAC[3],d=[.075,.055,.052,.042][j]||.042,z=(A.length-1)*d;
    A.forEach((s,i)=>giot(not(s+k),i*d,.8+.1*i,i===A.length-1?.34:.16));em(not(A[A.length-1]+k),z,.4,.1);bup(z,.3+.17*j);
    for(let i=0;i<j*2;i++)lanh(not(A[i%A.length]+12+(i>=A.length?12:0)+k),z+.06+i*.038,.5+.1*j);
    if(j===3)gio(500,3600,0,.34,.2,.24,1.6)},
   /* mốc 5, 10, 15: lao lên, nổ "bùm" vào hợp âm sáng, bọt bay lên rồi vọng lại. Mốc càng cao càng nhiều nhịp. */
   moc(){const M=MOC[Math.min(2,Math.floor(n/5)-1)],Z=.15,B=.17;[0,4,7,12].forEach((s,i)=>giot(not(s+k),i*.036,.6+.1*i,.1));gio(500,5200,0,.17,.5,.14,1.2);
    M.forEach((H,h)=>{const at=Z+h*B,cuoi=h===M.length-1;bup(at,cuoi?1.5:1);H.forEach((s,i)=>{giot(not(s+k),at+i*.011,cuoi?.8:.6,cuoi?.75:.22);if(cuoi)em(not(s+k),at+.02,1,.07)})});
    const at=Z+(M.length-1)*B;gio(2600,7500,at,.4,.22,.004,.7);em(not(k),at,.9,.16);
    [24,28,31,36,31,36,40].forEach((s,i)=>{lanh(not(s+k-(s>36?4:0)),at+.1+i*.05,1-.07*i);lanh(not(s+k-(s>36?4:0)),at+.42+i*.05,.42-.04*i)})},
   ketqua(){[0,4,2,7,4,9,7,12,9,16].forEach((s,i)=>giot(not(s),i*.075*(1-i*.02),.5+.05*i,.14));bup(.74,1.1);[-12,0,4,7,12,16].forEach((s,i)=>{giot(not(s),.74+i*.014,.62,.9);em(not(s),.76,1.5,.06)});[24,28,31,36].forEach((s,i)=>{lanh(not(s),.9+i*.06,.9);lanh(not(s),1.22+i*.06,.4)})},
   moi(){giot(not(9),0,.9);giot(not(14),.09,.9);giot(not(19),.18,.8,.28);lanh(not(26),.26,.6)}})[luc]()},{LUC:["bam","vao","muc","canh","cham","tha","cap","nham","dung","moc","sai","ketqua","moi"]})})();
/* ---------- phát hiệu ứng trong app ---------- */
let huBat=store.get("kb_hu",true)!==false,huRa=null;
/* đang đọc câu nghe thì im lặng hoàn toàn */
const dangDoc=()=>!!document.querySelector(".spk.play");
function keu(luc,n){if(!huBat||dangDoc())return;try{wake();const c=ac,t=Date.now(),f=()=>{
  if(!huRa||huRa.context!==c){const g=c.createGain(),e=c.createDynamicsCompressor();e.threshold.value=-8;e.ratio.value=8;e.attack.value=.002;e.release.value=.12;g.connect(e).connect(c.destination);huRa=g}
  GIOT(c,huRa,luc,c.currentTime+.005,n)};
 /* bộ phát chưa chạy: đợi tối đa 0,4 giây rồi bỏ, không để dồn lại rồi kêu một lúc */
 if(c.state==="running")f();else c.resume().then(()=>{if(c===ac&&Date.now()-t<400&&!dangDoc())f()}).catch(()=>{})}catch(e){}}
/* tắt nhanh phần đuôi còn vang, gọi trước khi đọc câu nghe */
function imHu(){const g=huRa;huRa=null;if(g)try{g.gain.setTargetAtTime(0,g.context.currentTime,.015);setTimeout(()=>g.disconnect(),300)}catch(e){}}
