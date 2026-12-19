/* ---------- bố cục trang làm bài: a, b hoặc c ---------- */
const QS=new URLSearchParams(location.search),DEMO=QS.has("chon");
let LAY=/^[abc]$/.test(QS.get("bc"))?QS.get("bc"):DEMO&&store.get("kb_lay")||"a",SAMPLE=false;   // SAMPLE: đang xem câu mẫu, không tính là bài làm
/* ---------- nhân vật Bảng: một khung duy nhất cho mọi trang ---------- */
const W='stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const EYE={dot:'<circle class="eye" cx="42" cy="20" r="6.5" fill="#fff"/><circle class="eye" cx="90" cy="20" r="6.5" fill="#fff"/>',
 up:`<path d="M33 22q9-13 18 0M81 22q9-13 18 0" ${W}/>`,
 glass:`<circle cx="42" cy="20" r="15" ${W}/><circle cx="90" cy="20" r="15" ${W}/><path d="M57 18q9-6 18 0" ${W}/><circle class="eye" cx="44" cy="22" r="5" fill="#fff"/><circle class="eye" cx="92" cy="22" r="5" fill="#fff"/>`};
const CHEEK='<circle cx="22" cy="35" r="6" fill="#F59CA6" opacity=".85"/><circle cx="110" cy="35" r="6" fill="#F59CA6" opacity=".85"/>';
const FACE={hi:EYE.dot+CHEEK+`<path d="M54 32q12 14 24 0" ${W}/>`,
 gap:EYE.dot+`<path d="M58 37h16M33 7q9-6 18-1M81 4q9-6 18-1" ${W}/>`,
 read:EYE.glass+`<path d="M60 39q6 4 12 0" ${W}/>`,
 listen:EYE.up+CHEEK+`<circle cx="66" cy="36" r="5" ${W}/>`,
 win:EYE.up+CHEEK+'<path class="mom" d="M52 30h28q-2 17-14 17T52 30z" fill="#fff"/>',
 yay:EYE.up+CHEEK+'<path class="mom" d="M54 28h24q-1.5 14-12 14T54 28z" fill="#fff"/>',   /* như win nhưng miệng gọn, để không chạm chữ trên bảng */
 ngu:`<path d="M33 18q9 11 18 0M81 18q9 11 18 0" ${W}/><circle cx="66" cy="37" r="5" ${W}/>`+CHEEK,
 nhay:'<circle cx="42" cy="20" r="6.5" fill="#fff"/>'+CHEEK+`<path d="M80 24q10-13 20 0" ${W}/><path d="M52 31h28q-2 17-14 17T52 31z" fill="#fff"/>`,
 sad:EYE.dot+`<path d="M54 41q12-11 24 0M32 8l14-4M100 8l-14-4" ${W}/>`};
const ARM=s=>`<svg class="arm ${s}" viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true"><g class="dn"><path d="M60 20Q16 30 24 80"/><path class="h" d="M24 84h.01"/></g><g class="up"><path class="c" d="M22 8L10-12"/><path d="M60 62Q12 62 22 14"/><path class="h" d="M22 10h.01"/></g></svg>`;
const SPK='<svg viewBox="0 0 46 46" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18v10h7l10 8V10l-10 8z" fill="currentColor"/><path class="w" d="M30 17q4 6 0 12"/><path class="w w2" d="M36 11q8 12 0 24"/></svg>';
function board(w,m,a,html,size,cls){      // w: khung, m: nét mặt, a: tay (dn, one, up, hold), size: "cỡ chữ iPad, cỡ chữ điện thoại"
 w.className="bw";w._lay=null;w.innerHTML=`<div class="bd${cls==="dic"?" side":""}" data-a="${a}">${m==="listen"?'<div class="phones"><i></i><i></i></div>':""}${ARM("l")}${ARM("r")}<svg class="face" viewBox="0 0 132 50" aria-hidden="true">${FACE[m]}</svg><svg class="legs" viewBox="0 0 120 32" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#0B3338" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path class="c1" d="M34 0v22h-14" vector-effect="non-scaling-stroke"/><path class="c2" d="M86 0v22h14" vector-effect="non-scaling-stroke"/></g></svg></div><div class="pap"><div class="in ${cls||""}" data-f="${size}">${html}</div></div>`;fit(w)}
const MC=document.createElement("canvas").getContext("2d");
const em=(s,wt)=>{MC.font=(wt||600)+' 100px "Be Vietnam Pro",system-ui,sans-serif';return MC.measureText(s).width/100};
/* Đoạn văn -> các dòng dài gần bằng nhau. T: [[từ, rộng (em)], ...] mỗi đoạn một mảng. */
function lines(T,max,sp){const n=T.length,W=[0];T.forEach((t,i)=>W.push(W[i]+t[1]));const len=(i,j)=>W[j]-W[i]+sp*(j-i-1);
 let k=1,c=0;T.forEach((t,i)=>{const w=t[1]+(i>c?sp:0);if(i>c&&len(c,i+1)>max){k++;c=i}});if(k>=n)return T.map((t,i)=>[i,i+1]);
 const avg=(W[n]+sp*(n-k))/k,D=[Array(n+1).fill(1e9)],B=[[]];D[0][0]=0;
 for(let r=1;r<=k;r++){D[r]=Array(n+1).fill(1e9);B[r]=[];for(let j=r;j<=n;j++)for(let i=r-1;i<j;i++){const l=len(i,j);if(l>max&&j-i>1)continue;const v=D[r-1][i]+(l-avg)**2;if(v<D[r][j]){D[r][j]=v;B[r][j]=i}}}
 const R=[];let j=n;for(let r=k;r>0;r--){R.unshift([B[r][j],j]);j=B[r][j]}return R}
/* Chữ trên bảng: chọn cỡ chữ lớn nhất vừa bảng rồi chia dòng. Gọi lại khi đổi cỡ màn hình. */
function lay(w,P,lh,wt,extra,res){const e=w.querySelector(".in"),box=e.querySelector(".tx");const nf=v=>{w.querySelector(".bd").classList.toggle("nf",v);w.querySelector(".pap").classList.toggle("nf",v)};w._lay=()=>{if(!e.clientHeight)return;nf(false);one();if(LAY!=="b"&&parseFloat(e.style.fontSize)<Math.min(16.5,+e.dataset.f.split(",")[1])){nf(true);one()}};const one=()=>{const [big,small]=e.dataset.f.split(",").map(Number),sp=em(" ",wt)+(extra||0),M=P.map(p=>p.map(t=>[t[0],t[1]===undefined?em(t[2],wt):t[1]]));
  let f=innerWidth>=700?big:small,R;const at=f=>{const max=(e.clientWidth-4)/f-(res||0),R=M.map(p=>lines(p,max,sp)),n=R.reduce((s,r)=>s+r.length,0),ok=!M.some(p=>p.some(t=>t[1]>max))&&n*lh*f<=e.clientHeight;
   let u=1;R.forEach((r,i)=>{if(r.length<2)return;const L=r.map(([a,b])=>M[i].slice(a,b).reduce((s,t)=>s+t[1],0)+sp*(b-a-1));u=Math.min(u,Math.min(...L)/Math.max(...L))});return{R,ok,u}};
  while(f>11&&!at(f).ok)f-=.5;
  /* nhỏ chữ một chút nếu nhờ vậy các dòng đều hơn */
  let best=f,bs=at(f).u;for(let d=.5;d<=f*.22&&f-d>=15;d+=.5){const v=at(f-d),sc=v.u-.035*d;if(v.ok&&sc>bs){bs=sc;best=f-d}}f=best;R=at(f).R;
  e.style.fontSize=f+"px";const keep=box.querySelectorAll("[data-live]"),old={};keep.forEach(s=>old[s.dataset.s]=s);
  box.innerHTML=M.map((p,i)=>R[i].map(([a,b])=>`<span class="ln">${p.slice(a,b).map(t=>t[0]).join(" ")}</span>`).join("")).join("");Object.keys(old).forEach(k=>{const n=box.querySelector(`[data-live][data-s="${k}"]`);if(n)n.replaceWith(old[k])})};w._lay()}
const words=s=>s.split("\n").map(p=>p.split(" ").filter(Boolean).map(t=>[esc(t),undefined,t]));
/* Câu có chỗ trống: ô trống rộng bằng từ dài nhất, nên chọn từ nào câu cũng đứng yên. */
function gapWords(stem,opts,pad){const wd=Math.max(2.6,...opts.map(o=>em(o,800)))+pad;let n=0;return[stem.replace(/___/g," ___").split(" ").filter(Boolean).map(t=>{if(!t.startsWith("___"))return[esc(t),undefined,t];const r=t.slice(3);return[`<span class="slot" data-live data-s="${n++}" style="width:${wd.toFixed(2)}em"></span>${esc(r)}`,wd+.24+em(r)]})]}
function mood(w,m,a){w.querySelectorAll(".mieng").forEach(e=>e.remove());w.querySelector(".face").innerHTML=FACE[m];w.querySelector(".bd").dataset.a=a}
function fit(w){if(w._lay)return w._lay();const e=w.querySelector(".in");if(!e||!e.clientHeight)return;const [big,small]=e.dataset.f.split(",").map(Number);let f=innerWidth>=700?big:small;e.style.fontSize=f+"px";
 while((e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1)&&f>11){f-=.5;e.style.fontSize=f+"px"}}
const fitAll=()=>document.querySelectorAll("main:not([hidden]) .bw").forEach(fit);
/* Chia 3 cỡ theo chiều cao. Đang gõ tên (bàn phím ảo mở) thì giữ nguyên, để nút không nhảy chỗ. */
function size(){const t=document.activeElement;if(t&&/^(INPUT|TEXTAREA)$/.test(t.tagName))return;
 const H=innerHeight-(DEMO?52:0),W=innerWidth,wide=W>=700,cl=(a,x,b)=>Math.round(Math.min(b,Math.max(a,x))),R=document.documentElement;
 const v=wide?{tp:56,ti:cl(44,H*.06,60),mt:cl(18,H*.026,30),lg:cl(30,H*.05,54),oh:cl(50,H*.07,70),og:cl(10,H*.017,18),fh:cl(84,H*.115,112)}
  :{tp:H<620?44:48,ti:cl(30,H*.054,44),mt:18,lg:cl(24,H*.044,36),oh:cl(40,H*.0665,54),og:cl(7,H*.0155,13),fh:cl(68,H*.113,90)};
 const sq=H<620&&!wide;if(sq){v.tp=40;v.mt=15;v.lg=20;v.fh=62;v.ti=28}const work=sq?196+(LAY==="c"?14:0):(wide?5*(v.oh-6)+4*v.og:38+4*v.oh+3*v.og)+12+(LAY==="c"?20:0),free=H-8-v.tp-v.fh-work;
 v.bh=cl(140,free-v.ti-v.mt-v.lg,wide?300:LAY==="c"?212:222);v.tb=cl(72,H*.115,wide?108:92);v.ch=cl(140,free-v.tb-20,wide?300:210);
 R.classList.toggle("sm",H<720&&!wide);for(const k in v)R.style.setProperty("--"+k,v[k]+"px");R.classList.toggle("hs",v.bh<186);R.classList.toggle("sq",sq);R.classList.remove("la","lb","lc");R.classList.add("l"+LAY)}
size();addEventListener("resize",()=>{size();fitAll();fitWork()});$("#nm").addEventListener("blur",()=>setTimeout(()=>{size();fitAll();fitWork()},350));
if(document.fonts){if(document.fonts.ready)document.fonts.ready.then(fitAll);if(document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",fitAll)}
document.querySelectorAll(".bw[data-m]").forEach(w=>{const t=w.textContent.trim();board(w,w.dataset.m,w.dataset.a,'<div class="tx"></div>',w.dataset.f);lay(w,words(t),1.4,600)});
const CALM=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* chớp mắt mỗi 4,6 giây cho các khuôn mặt đang hiện; trang ẩn đi thì thôi */
setInterval(()=>{if(document.hidden)return;document.querySelectorAll(".face").forEach(f=>{if(!f.getClientRects().length)return;f.classList.remove("chop");void f.getBoundingClientRect();f.classList.add("chop")})},4600);
