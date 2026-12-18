/* Tăng THANG mỗi khi đổi bậc hoặc độ khó cả ngân hàng: để tải lại gói tiếng, và không so điểm hai thang khác nhau. Khi đó tăng cả số đầu mã kết quả trong pack(). */
const THANG=2;
/* ---------- âm thanh ---------- */
/* Hai đường phát độc lập, đường này câm thì sang đường kia:
   "web" = Web Audio (hiệu ứng luôn đi đường này), "the" = một thẻ audio dùng lại mãi, đã được mở khóa trong cú chạm đầu tiên.
   iPhone, iPad: câu nghe đi đường "the" trước, vì Web Audio trên Safari có lúc báo "running" mà không ra tiếng (WebKit 283419).
   Bộ phát Web Audio được tạo lại trong cú chạm kế tiếp mỗi khi: rời trang rồi quay lại, bị máy ngắt, đồng hồ đứng im, hoặc đã dùng quá 2 phút. */
let ac=null,node=null,turn=0,stale=false,born=0,nhip=null,free=false;const bufs={},urls={};
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform||"")&&navigator.maxTouchPoints>1;
let duong=IOS?"the":"web";
const tag=new Audio();tag.preload="auto";tag.setAttribute("playsinline","");
/* 0,1 giây im lặng để mở khóa thẻ audio */
const SILENT=(()=>{const n=800,u=new Uint8Array(44+n),d=new DataView(u.buffer),w=(o,t)=>{for(let i=0;i<t.length;i++)u[o+i]=t.charCodeAt(i)};w(0,"RIFF");d.setUint32(4,36+n,true);w(8,"WAVEfmt ");d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,"data");d.setUint32(40,n,true);u.fill(128,44);return URL.createObjectURL(new Blob([u],{type:"audio/wav"}))})();
/* cham = true: đang ở trong cú chạm của học sinh, lúc duy nhất iPhone cho tạo bộ phát mới và mở khóa thẻ audio */
function wake(cham){try{const now=Date.now();
 if(cham&&ac){if(ac.state==="running"){const t=ac.currentTime;if(nhip&&now-nhip.at>500&&t===nhip.t)stale=true;nhip={t,at:now}}
  if(ac.state==="closed"||ac.state==="interrupted"||now-born>12e4)stale=true;
  if(stale&&!node){const o=ac;ac=null;try{const p=o.close();if(p&&p.catch)p.catch(()=>{})}catch(e){}}}
 if(!ac){try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}
  const c=new (window.AudioContext||window.webkitAudioContext)();ac=c;stale=false;born=now;nhip=null;c.onstatechange=()=>{if(c===ac&&c.state==="interrupted"){stale=true;if(node)stopAudio()}}}
 if(ac.state!=="running"){const p=ac.resume();if(p&&p.catch)p.catch(()=>{})}}catch(e){}
 if(cham&&!free&&tag.paused){free=true;try{tag.src=SILENT;const p=tag.play();if(p&&p.catch)p.catch(e=>{if(e.name==="NotAllowedError")free=false})}catch(e){free=false}}
 return ac}
["touchend","click","keydown"].forEach(t=>addEventListener(t,e=>{if(!(e.target.closest&&e.target.closest("input,textarea")))wake(true)},{capture:true,passive:true}));
document.addEventListener("visibilitychange",()=>{stale=true;if(document.hidden)stopAudio()});addEventListener("pageshow",e=>{if(e.persisted)stale=true});
/* Tiếng chia 5 gói theo bậc, tải sau khi trang đã dùng được. Bản một file: gói nằm cuối file. Bản trên mạng: file audio-1..5.json. */
const packs={};
function loadPack(v){if(packs[v])return packs[v];return packs[v]=(async()=>{
  const inl=()=>{const e=document.getElementById("au-"+v);return e&&e.dataset.ok!==undefined&&e.nextElementSibling?JSON.parse(e.textContent):null};
  if(ONEFILE){for(let n=0;n<600;n++){const d=inl();if(d)return Object.assign(AUDIO,d);if(document.readyState!=="loading"){const e=document.getElementById("au-"+v);if(e)return Object.assign(AUDIO,JSON.parse(e.textContent));break}await new Promise(r=>setTimeout(r,200))}throw new Error("no pack")}
  const r=await fetch("audio-"+v+".json?b="+THANG);if(!r.ok)throw new Error("http "+r.status);return Object.assign(AUDIO,await r.json())})().catch(e=>{delete packs[v];throw e})}
async function preload(v){for(const x of [1,2,3,4,5].sort((a,b)=>Math.abs(a-v)-Math.abs(b-v)))try{await loadPack(x)}catch(e){}}
const raw=async id=>{if(!AUDIO[id])await loadPack(BANK[id][1]);return AUDIO[id]};
const bytes=async id=>{const b=atob(await raw(id)),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
const soon=(p,ms)=>new Promise((ok,no)=>{const h=setTimeout(()=>no(new Error("quá giờ")),ms);Promise.resolve(p).then(x=>{clearTimeout(h);ok(x)},e=>{clearTimeout(h);no(e)})});
const until=(f,ms)=>new Promise((ok,no)=>{const t=Date.now();(function g(){if(f())ok();else if(Date.now()-t>ms)no(new Error("không chạy"));else setTimeout(g,40)})()});
const decode=async id=>{if(bufs[id])return bufs[id];const u=await bytes(id);
 return bufs[id]=await soon(new Promise((ok,no)=>{const p=ac.decodeAudioData(u.buffer,ok,no);if(p&&p.catch)p.catch(no)}),4000)};
/* mỗi đường chỉ báo "đã phát" khi đồng hồ của nó thật sự chạy */
const PHAT={
 async web(id,me,end){if(!ac)throw new Error("không có Web Audio");const b=await decode(id);await until(()=>me!==turn||ac.state==="running",1200);if(me!==turn)return false;
  const c=ac,n=c.createBufferSource(),t=c.currentTime;n.buffer=b;n.connect(c.destination);n.onended=()=>{if(node===n)node=null;end()};node=n;n.start();
  try{await until(()=>me!==turn||c.currentTime>t+.03,700)}catch(e){stale=true;n.onended=null;try{n.stop()}catch(_){}if(node===n)node=null;throw e}
  return me===turn},
 async the(id,me,end){const u=urls[id]||(urls[id]=URL.createObjectURL(new Blob([await bytes(id)],{type:"audio/mpeg"})));if(me!==turn)return false;
  tag.onended=end;tag.onpause=null;tag.src=u;
  try{await soon(tag.play(),2500);await until(()=>me!==turn||tag.currentTime>0||tag.ended,900)}catch(e){if(me!==turn)return false;if(e.name==="NotAllowedError")free=false;tag.onended=null;tag.pause();throw e}
  tag.onpause=end; /* cuộc gọi, Siri dừng tiếng giữa chừng: nhả nút loa để bấm lại được */
  return me===turn}};
async function play(id,btn){stopAudio();const me=turn;wake();btn.classList.add("play");const end=()=>{if(me===turn)btn.classList.remove("play")};let loi;
 try{await raw(id)}catch(e){end();throw e}
 for(const d of duong==="the"?["the","web"]:["web","the"]){if(me!==turn)return false;try{return await PHAT[d](id,me,end)}catch(e){loi=e}}
 if(me!==turn)return false;end();throw loi}
/* học sinh báo không nghe thấy: đổi sang đường kia cho tới khi tải lại trang */
function doiDuong(){stopAudio();duong=duong==="the"?"web":"the";stale=true;wake(true)}
function stopAudio(){turn++;if(node){const n=node;node=null;try{n.stop()}catch(e){}}if(!tag.paused&&tag.src!==SILENT)tag.pause();document.querySelectorAll(".spk.play").forEach(b=>b.classList.remove("play"))}
function tone(list){try{wake();list.forEach(([f,at,len,v])=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.08,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len+.02)})}catch(e){}}

