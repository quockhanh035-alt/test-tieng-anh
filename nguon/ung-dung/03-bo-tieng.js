/* ---------- bộ tiếng "Giọt nước": hiệu ứng do máy tự tạo, không dùng file thu ---------- */
/* GIOT(ctx, ra, luc, t, n): luc = thời điểm (khóa của TO), t = lúc kêu theo đồng hồ ctx, n = combo thứ mấy. Chỉnh độ to: chạy cong-cu/do-tieng.py ghi */
const GIOT=(()=>{
 const not=s=>523.25*2**(s/12);   // s = số nửa cung tính từ nốt Đô
 /* Combo 1 đến 4: bản thầy thích, mỗi câu hai nốt, câu sau cao hơn câu trước. Từ câu 6 vẫn hai nốt đó, mỗi chặng 5 câu nâng giọng (TANG) và có hợp âm mềm đỡ bên dưới, dày dần.
    Combo KHÔNG có tiếng nảy trầm, tiếng gió rít hay chùm nốt leo nhanh (thầy chê 22/12). HOP: các hợp âm của mốc combo */
 const LEO=[0,2,4,7,9,12],TANG=[2,4,5,7,9,9],HOP=[[-3,4,9,12],[0,5,9,12],[0,4,7,12]];
 const BAC=n=>n>=100?[-5,-3,-1,0,2,4,5,7,9,11,12,14,16,17,19,21,23,24][Math.min(17,n-100)]:[0,4,7,12,16,19][Math.min(5,n)];
 const TO=/*TO*/{bam:0.5,vao:0.52,muc:0.75,canh:0.98,cham:1.02,chon:0.19,tha:0.48,cap:1.14,nham:0.64,dung:0.66,moc:0.53,sai:0.67,ketqua:0.44,bac:0.72,moi:0.54,nhay:0.52,giu:1.77,chup:0.87,viet:0.09}/*HET*/;
 const kho=new WeakMap(),phong=new WeakMap();   // phong: một bộ vang dùng chung cho mọi tiếng, tạo mỗi tiếng một bộ thì hết bộ nhớ
 /* tiếng gió và tiếng vang: tính một lần cho mỗi bộ phát */
 function vat(c){let v=kho.get(c);if(v)return v;const s=c.sampleRate,m=Math.round(s*.45),gio=c.createBuffer(1,s>>1,s),vang=c.createBuffer(2,m,s);let x=7;const r=()=>(x=x*16807%2147483647)/1073741823-1;
  const d=gio.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=r();for(let k=0;k<2;k++){const e=vang.getChannelData(k);let y=0;for(let i=0;i<m;i++){y+=(r()-y)*.45;e[i]=y*Math.exp(-i/s*11)}}
  v={gio,vang};kho.set(c,v);return v}
 /* tiếng bút: ma sát = tiếng ồn × tốc độ ngòi bút × thớ giấy (kênh 0), mỗi nét có một tiếng chạm nhỏ xuống mặt sổ (kênh 1). NET: các nét của từng chữ [lúc bắt đầu, dài, độ cong] */
 function nganBut(c){const s=c.sampleRate,L=Math.round(s*1.62),B=c.createBuffer(2,L,s),d=B.getChannelData(0),e=B.getChannelData(1),NET=[[[0,.118,2]],[[0,.112,2]],[[.012,.062,0]],[[0,.05,0],[.066,.054,0]],[[0,.12,2]],[[.012,.062,0]],[[0,.114,2]],[[0,.12,1]],[[0,.11,2]],[[0,.052,1],[.064,.066,1]]],a=1-Math.exp(-6.283*230/s);let x=11,y=0;const r=()=>(x=x*16807%2147483647)/1073741823-1,R=()=>(r()+1)/2;
  NET.forEach((N,i)=>N.forEach(([t0,len,cong])=>{const i0=Math.round((i*.15+t0+R()*.008)*s),m=Math.round(len*s),f0=R()*6,to=.8+.4*R(),v0=.55+.3*R();
   for(let j=0;j<m&&i0+j<L;j++){const u=j/m,toc=Math.min(1,u*9)*Math.min(1,(1-u)*5)*(cong?v0+(1-v0)*Math.cos(6.283*cong*u+f0)**2:.6+.4*Math.sin(3.1416*u));y+=(r()-y)*a;d[i0+j]+=r()*to*toc*(.22+.78*Math.min(1.6,Math.abs(y)*Math.sqrt(2/a)*1.25)**1.15)}
   for(let j=0;j<s*.03&&i0+j<L;j++){const t=j/s;e[i0+j]+=to*(Math.sin(6.283*265*t)*Math.exp(-t*170)*.5+r()*Math.exp(-t*900)*.8)}}));return B}
 return Object.assign((c,ra,luc,t,n=1)=>{
  const V=vat(c),g=c.createGain();g.gain.value=(TO[luc]||1)*(luc==="dung"&&n>5?.85:1);g.connect(ra);let cv=phong.get(ra);if(!cv){const u=c.createGain();cv=c.createConvolver();cv.buffer=V.vang;u.gain.value=.35;cv.connect(u).connect(ra);phong.set(ra,cv)}if(luc!=="viet")g.connect(cv);   // viết sát tai thì không vang
  const bao=(at,len,v,att)=>{const e=c.createGain(),b=t+at;e.gain.setValueAtTime(0,b);e.gain.linearRampToValueAtTime(v,b+att);e.gain.exponentialRampToValueAtTime(v*.004,b+Math.max(len,att+.01));e.gain.linearRampToValueAtTime(0,b+Math.max(len,att+.01)+.01);e.connect(g);return e};
  const keo=(kieu,tu,den,nhanh,at,len,v,att=.004)=>{const s=c.createOscillator(),b=t+at;s.type=kieu;s.frequency.setValueAtTime(tu,b);s.frequency.exponentialRampToValueAtTime(den,b+nhanh);s.connect(bao(at,len,v,att));s.start(b);s.stop(b+len+.04)};
  const gio=(tu,den,at,len,v,att=.002,q=1)=>{const s=c.createBufferSource(),l=c.createBiquadFilter(),b=t+at;s.buffer=V.gio;s.loop=true;l.type="bandpass";l.Q.value=q;l.frequency.setValueAtTime(tu,b);l.frequency.exponentialRampToValueAtTime(den,b+len);s.connect(l).connect(bao(at,len,v,att));s.start(b,at*3%.4);s.stop(b+len+.04)};
  const giot=(f,at,v=1,len=.17)=>{keo("sine",f*.5,f,.042,at,len,v*.5);keo("sine",f*2.2,f*2,.04,at+.012,len*.5,v*.09)};
  const em=(f,at,len,v)=>keo("sine",f,f,.01,at,len,v,.03);
  const lanh=(f,at,v)=>{keo("sine",f*.8,f,.02,at,.16,v*.2,.002);keo("sine",f*2,f*2,.01,at,.05,v*.05,.002)};   // bọt nhỏ lấp lánh
  const bup=(at,v)=>{keo("sine",330,88,.09,at,.2,v*.5,.002);keo("triangle",520,170,.06,at,.09,v*.22,.002);gio(1800,900,at,.012,v*.3,.001)};   // cú nảy trầm, loa điện thoại vẫn ra được
  /* chuông: hai sóng lệch nhau một chút cho óng, ngân dài */
  const chuong=(f,at,len,v)=>{keo("sine",f,f,.01,at,len,v*.3,.003);keo("sine",f*1.004,f*1.004,.01,at,len*.9,v*.22,.003);keo("sine",f*2,f*2,.01,at,len*.6,v*.12,.002);keo("sine",f*3,f*3,.01,at,len*.3,v*.05,.002)};
  /* tiếng mềm cho combo: vào chậm (att, giây) nên không giật mình */
  const mem=(f,at,len,v,att)=>{keo("sine",f,f,.01,at,len,v*.34,att);keo("sine",f*1.003,f*1.003,.01,at,len*.9,v*.22,att*1.2);keo("sine",f*2,f*2,.01,at,len*.45,v*.05,att)};
  const chang=Math.max(0,Math.floor((n-1)/5)-1),k=n<6?0:TANG[Math.min(TANG.length-1,chang)],j=(n-1)%5;
  ({bam(){giot(not(0),0);giot(not(4),.075);giot(not(12),.15,1.1,.3)},
   vao(){giot(not(7),0);giot(not(12),.08,1,.2);giot(not(16),.16,1,.35);bup(.16,.5)},
   muc(){giot(not(7),0,1,.16)},
   canh(){gio(380,1900,0,.4,.5,.16,1.4);giot(not(7),.2,.4,.12)},
   cham(){giot(not(9),0,.6,.085)},
   /* chọn từ, đặt từ, chọn đáp án lúc làm bài: tiếng gió thoảng, không có nốt nhạc nên không xen vào chuỗi leo thang (thầy chọn 22/12) */
   chon(){gio(520,1500,0,.2,1,.075,.8);gio(1500,3300,.012,.17,.32,.07,.7)},
   tha(){keo("sine",880,420,.05,0,.11,.5);gio(1500,1500,.01,.05,.12)},
   cap(){giot(not([0,4,7,12,16][n-1]),0,.9,.2);lanh(not([12,16,19,24,28][n-1]),.05,.5)},
   nham(){keo("sine",440,349,.12,0,.16,.5);keo("triangle",440,349,.12,0,.12,.14)},
   sai(){keo("sine",466,392,.16,0,.16,.5);keo("triangle",466,392,.12,0,.12,.12);keo("sine",370,294,.28,.15,.28,.5);keo("triangle",370,294,.22,.15,.22,.16)},
   /* leo thang. n dưới 100: thang ngắn, mỗi nấc nhảy một quãng rộng. 100 trở lên: thang dài (IELTS, lộ trình), lên đều từng bậc gam, không lặp. 200 trở lên: hợp âm chốt ở nấc cuối, luôn cao hơn nốt vừa kêu (200 + số nửa cung) */
   bac(){if(n>=200){const h=n-200;[4,7,12].forEach((s,i)=>giot(not(h+s),i*.07,.75+.1*i,.2+.1*i));em(not(h+12),.15,.6,.1);lanh(not(Math.min(43,h+24)),.22,.6);lanh(not(Math.min(43,h+28)),.3,.4);return}
    const h=BAC(n);giot(not(h),0,.9,.24);em(not(h),.01,.4,.08)},
   dung(){const a=not(LEO[j]+k),b=not(LEO[j+2]+k);giot(a,0,.9);giot(b,.08,1.1,.3);em(b,.09,.4,.1);
    if(n>5)[0,4,7].forEach(s=>mem(not(s+k),.02,.55+.12*j,.1+.05*j,.07))},
   /* mốc combo: hợp âm chuông dâng lên từ từ rồi ngân khoảng 2 giây, các nốt vào cùng lúc. Mốc 10 có hai hợp âm, 15 trở lên có ba; nốt trên cùng đứng yên, các nốt giữa hạ dần về, không leo lên */
   moc(){const H=HOP.slice(-Math.min(3,Math.floor(n/5)));H.forEach((h,q)=>{const cuoi=q===H.length-1;h.forEach((s,i)=>mem(not(s+k),q*.4,cuoi?2.4:.85,(cuoi?.6:.42)*(1-.12*i),.11))})},
   /* bậc đã đếm xong từng nốt, đây là hợp âm chốt */
   ketqua(){bup(0,1.5);[-12,0,4,7,12,16,19].forEach((s,i)=>{giot(not(s),i*.03,.6,.8);chuong(not(s),i*.03,2.6,.4)});[24,28,31,36].forEach((s,i)=>{lanh(not(s),.35+i*.11,.8);lanh(not(s),.95+i*.11,.35)})},
   /* nháy mắt: "tinh" */
   nhay(){lanh(not(19),0,.7);chuong(not(31),.05,1.1,.8);chuong(not(36),.06,.7,.4);lanh(not(43),.13,.5)},
   /* giữ nút: leo dần tám nấc */
   giu(){const f=not([0,2,4,5,7,9,11,12][Math.min(8,n)-1]);giot(f,0,.8,.13);lanh(f*2,.05,.3+.06*n)},
   /* chụp ảnh: chỉ có tiếng cơ khí, không có nốt nhạc. Gương lật lên, màn trập đóng, rồi mô tơ đẩy phim ra */
   chup(){gio(6500,3000,0,.024,2.4,.001,.6);gio(2300,900,.012,.034,1.7,.001,.9);gio(5200,2500,.085,.022,2.1,.001,.6);gio(1700,650,.1,.045,1.6,.001,.9);for(let i=0;i<20;i++)gio(1450+(i%2)*300,1250,.24+i*.031,.03,.2,.005,4)},
   /* bút bi viết cả ngày lên ảnh: một tiếng liền 1,5 giây cho 10 chữ, mỗi chữ 0,15 giây, khớp nhịp chữ hiện trong picture() */
   viet(){const q=c.createBufferSource(),tach=c.createChannelSplitter(2),loc=(kieu,f,Q,g=0)=>{const l=c.createBiquadFilter();l.type=kieu;l.frequency.value=f;l.Q.value=Q;l.gain.value=g;return l};q.buffer=V.but||(V.but=nganBut(c));q.connect(tach);
    const noi=(kenh,L,v)=>{const w=c.createGain();w.gain.value=v;tach.connect(L[0],kenh);L.reduce((a,b)=>a.connect(b)).connect(w).connect(g)};
    noi(0,[loc("highpass",900,.6),loc("peaking",3000,.9,7),loc("lowpass",7600,.6)],.8);   // ngòi miết trên giấy
    noi(0,[loc("bandpass",520,.8)],.5);noi(1,[loc("lowpass",3200,.6)],.42);q.start(t)},   // mặt sổ rung theo, và tiếng ngòi chạm xuống
   moi(){giot(not(9),0,.9);giot(not(14),.09,.9);giot(not(19),.18,.8,.28);lanh(not(26),.26,.6)}})[luc]()},{BAC,LUC:["bac","bam","vao","muc","canh","cham","chon","tha","cap","nham","dung","moc","sai","ketqua","moi","nhay","giu","chup","viet"]})})();
/* ---------- phát hiệu ứng trong app ---------- */
/* Hiệu ứng đi cùng đường với câu nghe (biến duong), nên nghe được câu hỏi thì cũng nghe được hiệu ứng:
   "web": máy tạo tiếng ngay lúc cần, qua Web Audio (Android, máy tính).
   "the": tính sẵn thành đoạn tiếng rồi phát bằng 5 thẻ audio thay phiên (iPhone, iPad). Web Audio trên Safari có lúc câm mà vẫn báo đang chạy, thầy Khánh gặp ngày 20/12.
   Đường "the" hỏng thì tự quay về "web". */
let treo=0;   // thẻ audio nhận lệnh mà không chạy mấy lần liền; từ 2 lần thì hiệu ứng chuyển hẳn sang Web Audio
let huBat=store.get("kb_hu2",true)!==false,huRa=null,huDen=0;   // huDen: lúc đuôi vang gần nhất tắt hẳn
/* đang đọc câu nghe thì im lặng hoàn toàn */
const dangDoc=()=>!!document.querySelector(".spk.play");
/* đầu ra chung: chặn đỉnh cho khỏi rè */
const raHu=c=>{const g=c.createGain(),e=c.createDynamicsCompressor();e.threshold.value=-4;e.ratio.value=12;e.attack.value=.002;e.release.value=.12;g.connect(e).connect(c.destination);return g};
function keu(luc,n){if(!huBat||document.hidden||dangDoc())return;(duong==="the"&&treo<2?keuThe:keuWeb)(luc,n)}
function keuWeb(luc,n){try{wake();const c=ac,t=Date.now(),f=()=>{
  if(!huRa||huRa.context!==c)huRa=raHu(c);
  GIOT(c,huRa,luc,c.currentTime+.005,n);huDen=Math.max(huDen,t+(luc==="moc"||luc==="ketqua"?3200:700))};
 /* bộ phát chưa chạy: đợi tối đa 0,4 giây rồi bỏ, không để dồn lại rồi kêu một lúc */
 if(c.state==="running")f();else c.resume().then(()=>{if(c===ac&&Date.now()-t<400&&!dangDoc())f()}).catch(()=>{})}catch(e){}}
/* KENH: 5 thẻ audio, mỗi thẻ nhớ đang giữ tiếng nào (k). khoHu: tiếng đang tính, sanHu: địa chỉ tiếng đã tính xong. */
const KENH=Array.from({length:5},()=>{const a=new Audio();a.preload="auto";a.setAttribute("playsinline","");return{a,k:"",lan:0,mo:false}}),khoHu={},sanHu={};
/* nấc 0 phải khác nấc 1: từng dùng chung một tên nên hai nấc đầu của thang kêu y hệt nhau trên iPhone */const tenHu=(luc,n)=>/^(cap|giu|bac|dung|moc)$/.test(luc)?luc+"-"+(n===undefined?1:n):luc,ranh=e=>e.a.paused||e.a.ended;
/* tính một hiệu ứng thành đoạn tiếng WAV, cắt phần im lặng ở cuối */
function taoHu(luc,n){const k=tenHu(luc,n);return khoHu[k]||(khoHu[k]=(async()=>{
  const R=44100,c=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,R*(luc==="moc"||luc==="ketqua"?4:2),R);GIOT(c,raHu(c),luc,.005,n);
  const b=await new Promise((ok,no)=>{c.oncomplete=e=>ok(e.renderedBuffer);const p=c.startRendering();if(p&&p.catch)p.catch(no)}),A=b.getChannelData(0),B=b.getChannelData(1);
  let m=A.length;while(m>441&&Math.abs(A[m-1])<.0006&&Math.abs(B[m-1])<.0006)m--;
  const u=new ArrayBuffer(44+m*4),d=new DataView(u),w=(o,t)=>{for(let i=0;i<t.length;i++)d.setUint8(o+i,t.charCodeAt(i))};
  w(0,"RIFF");d.setUint32(4,36+m*4,true);w(8,"WAVEfmt ");d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,2,true);d.setUint32(24,R,true);d.setUint32(28,R*4,true);d.setUint16(32,4,true);d.setUint16(34,16,true);w(36,"data");d.setUint32(40,m*4,true);
  const z=new Int16Array(u,44);for(let i=0;i<m;i++){z[2*i]=Math.max(-1,Math.min(1,A[i]))*32767;z[2*i+1]=Math.max(-1,Math.min(1,B[i]))*32767}
  return sanHu[k]=URL.createObjectURL(new Blob([u],{type:"audio/wav"}))})().catch(e=>{delete khoHu[k];throw e}))}
/* chọn thẻ rảnh lâu nhất; cả 5 đang kêu thì lấy thẻ kêu lâu nhất */
const layKenh=()=>KENH.reduce((a,b)=>ranh(a)===ranh(b)?(b.lan<a.lan?b:a):ranh(a)?a:b);
function keuThe(luc,n){const t=Date.now(),k=tenHu(luc,n),ganh=()=>{if(Date.now()-t<400&&!dangDoc())keuWeb(luc,n)},f=()=>{
  const e=KENH.find(e=>e.k===k&&ranh(e))||layKenh();e.lan=t;
  try{if(e.k!==k){e.k=k;e.a.src=sanHu[k]}else if(e.a.currentTime)e.a.currentTime=0;
   const p=e.a.play();if(p&&p.catch)p.catch(x=>{if(x.name!=="AbortError"){e.k="";e.mo=false;ganh()}});
   setTimeout(()=>{if(e.lan===t&&!document.hidden){if(!e.a.paused&&!e.a.currentTime)treo++;else if(e.a.currentTime)treo=0}},900)}catch(x){e.k="";ganh()}};
 if(sanHu[k])f();else taoHu(luc,n).then(()=>{if(Date.now()-t<400&&huBat&&!dangDoc()&&!document.hidden)f()},ganh)}
/* gọi trước cho tiếng sắp cần: tính sẵn và nạp vào một thẻ rảnh, lúc chạm là kêu ngay */
function napHu(luc,n){if(duong!=="the"||!huBat)return;const k=tenHu(luc,n);taoHu(luc,n).then(()=>{if(KENH.some(e=>e.k===k))return;const e=layKenh();if(e.mo&&ranh(e)){e.k=k;e.lan=Date.now();e.a.src=sanHu[k]}}).catch(()=>{})}
/* mở khóa 5 thẻ, phải nằm trong cú chạm của học sinh */
function moKenh(){KENH.forEach(e=>{if(e.mo||!ranh(e))return;e.mo=true;e.k="";try{e.a.src=SILENT;const p=e.a.play();if(p&&p.catch)p.catch(x=>{if(x.name==="NotAllowedError")e.mo=false})}catch(x){e.mo=false}})}
/* lúc rảnh tính sẵn các tiếng hay dùng, tiếng cần trước thì tính trước */
if(duong==="the")(async()=>{const L=["cham","nhay","chon","bam","muc","canh","vao","sai","nham","tha","ketqua","moi","chup","viet"].map(l=>[l]);for(let i=0;i<8;i++){if(i<5)L.push(["cap",i+1]);if(i<6)L.push(["bac",i]);L.push(["giu",i+1])}
 /* tiếng leo thang dài (IELTS, lộ trình) và tiếng chốt: trước 22/12 chưa tính sẵn, iPhone phải tính ngay lúc thang đang chạy nên giật */
 for(let i=0;i<14;i++)L.push(["bac",100+i]);new Set([0,1,2,3,4,5,100,101,102,103,104,105,106,107,108,109].map(i=>200+GIOT.BAC(i))).forEach(n=>L.push(["bac",n]));
 for(const [l,n] of L){try{await taoHu(l,n)}catch(e){}await new Promise(r=>setTimeout(r,60))}})();
/* im dần trước khi đọc câu nghe */
function imHu(){KENH.forEach(e=>{if(e.k&&!ranh(e))e.a.pause()});const g=huRa;huRa=null;if(g)try{g.gain.setTargetAtTime(0,g.context.currentTime,.08);setTimeout(()=>g.disconnect(),700)}catch(e){}}
