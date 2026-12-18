/* Tăng THANG mỗi khi đổi bậc hoặc độ khó cả ngân hàng: để tải lại gói tiếng, và không so điểm hai thang khác nhau. Khi đó tăng cả số đầu mã kết quả trong pack(). */
const THANG=2;
/* ---------- âm thanh ---------- */
/* Phát qua Web Audio (chạy được cả khi trang bị nhúng trong app), hỏng thì lùi về thẻ audio thường. */
let ac=null,node=null,fb=null,turn=0;const bufs={};
function wake(){try{if(!ac){try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}ac=new (window.AudioContext||window.webkitAudioContext)()}
 if(ac.state!=="running"){const p=ac.resume();if(p&&p.catch)p.catch(()=>{})}}catch(e){}return ac}
["click","keydown"].forEach(t=>addEventListener(t,e=>{if(!(e.target.closest&&e.target.closest("input,textarea")))wake()},{capture:true}));
/* Tiếng chia 5 gói theo bậc, tải sau khi trang đã dùng được. Bản một file: gói nằm cuối file. Bản trên mạng: file audio-1..5.json. */
const packs={};
function loadPack(v){if(packs[v])return packs[v];return packs[v]=(async()=>{
  const inl=()=>{const e=document.getElementById("au-"+v);return e&&e.dataset.ok!==undefined&&e.nextElementSibling?JSON.parse(e.textContent):null};
  if(ONEFILE){for(let n=0;n<600;n++){const d=inl();if(d)return Object.assign(AUDIO,d);if(document.readyState!=="loading"){const e=document.getElementById("au-"+v);if(e)return Object.assign(AUDIO,JSON.parse(e.textContent));break}await new Promise(r=>setTimeout(r,200))}throw new Error("no pack")}
  const r=await fetch("audio-"+v+".json?b="+THANG);if(!r.ok)throw new Error("http "+r.status);return Object.assign(AUDIO,await r.json())})().catch(e=>{delete packs[v];throw e})}
async function preload(v){for(const x of [1,2,3,4,5].sort((a,b)=>Math.abs(a-v)-Math.abs(b-v)))try{await loadPack(x)}catch(e){}}
const raw=async id=>{if(!AUDIO[id])await loadPack(BANK[id][1]);return AUDIO[id]};
const decode=async id=>{if(bufs[id])return bufs[id];const b=atob(await raw(id)),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
 return bufs[id]=await new Promise((ok,no)=>{const p=ac.decodeAudioData(u.buffer,ok,no);if(p&&p.catch)p.catch(no)})};
const running=()=>new Promise((ok,no)=>{let n=0;(function f(){if(ac&&ac.state==="running")ok();else if(++n>30)no(new Error("suspended"));else setTimeout(f,50)})()});
async function play(id,btn){stopAudio();const me=turn;wake();btn.classList.add("play");const end=()=>btn.classList.remove("play");
 try{const b=await decode(id);await running();if(me!==turn){end();return false}
  node=ac.createBufferSource();node.buffer=b;node.connect(ac.destination);node.onended=end;node.start();return true}
 catch(e){if(me!==turn){end();return false}
  if(!AUDIO[id]){end();throw e}fb=new Audio("data:audio/mpeg;base64,"+AUDIO[id]);fb.onended=end;try{await fb.play();return true}catch(x){end();throw x}}}
function stopAudio(){turn++;if(node){try{node.stop()}catch(e){}node=null}if(fb){fb.pause();fb=null}document.querySelectorAll(".spk.play").forEach(b=>b.classList.remove("play"))}
function tone(list){try{wake();list.forEach(([f,at,len,v])=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.08,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len+.02)})}catch(e){}}

