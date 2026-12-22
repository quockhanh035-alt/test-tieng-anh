/* ---------- làm bài ---------- */
const CHOICE={gap:1,pic:1,q:1},MOTCHAM={pic:1,q:1};   // MOTCHAM: chạm là chấm. Câu điền từ có nút Kiểm tra (thầy dặn 22/12)
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const norm=a=>a.join(" ").toLowerCase();
const vnOf=q=>q[5].split("|")[0], preOf=q=>q[4]==="ord"?q[5].split("|")[1]||"":"";
function answerText(q){const [,,,,k,s,o,b]=q;                         // câu trả lời đúng, viết thành chữ
 if(k==="ord")return cap((preOf(q)?preOf(q)+" ":"")+o[0].join(" "))+(vnOf(q).endsWith("?")?"?":".");
 if(k==="dic")return b.slice(3);
 if(k==="drag"){let i=0;return s.replace(/___/g,()=>o[0][i++])}
 if(k==="err")return s.replace(/\[.*?\]/,o[0]);
 if(k==="mat")return o.map(p=>p.join(" = ")).join(", ");
 return k==="gap"?s.replace("___",o[0]):o[0]}
const seenOf=n=>new Set(store.get("kb_seen",{})[key(n)]||[]);
const shuf=n=>{const p=[...Array(n).keys()];for(let k=n-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[p[k],p[j]]=[p[j],p[k]]}return p};
/* ghép cặp: không cặp nào được nằm thẳng hàng sẵn */
const ghep=()=>{const l=shuf(5);let r;do r=shuf(5);while(r.some((x,i)=>x===l[i]));return[l,r]};
/* rời trang chuẩn bị: nút và chữ mờ đi, bảng đứng yên */
function leave(id,fn){if(CALM)return fn();const m=$("#"+id);if(m.classList.contains("out"))return;m.classList.add("out");keu("canh");setTimeout(()=>{fn();m.classList.remove("out")},200)}
/* vào bài: bảng đếm Ready, 3, 2, 1, Start!, rồi các phần còn lại trượt vào. Chạm để bỏ qua. */
function begin(){stopAudio();if(S.active.includes("l"))preload(S.start);const z=$("#quiz"),w=$("#qb");phase="intro";
 const go=()=>{t0=Date.now();if(S.cur)cur=S.cur;else draw();render()};
 if(CALM){show("quiz");return go()}
 z.classList.add("intro");$("#work").innerHTML="";$("#qt").textContent="";head();show("quiz");
 const say=(t,m,a,vang)=>{board(w,m,a,'<div class="tx" lang="en"></div>',"110,92");lay(w,words(t),1.15,800);const x=w.querySelector(".tx");if(vang)x.style.color="var(--yel)";x.animate([{opacity:0,transform:"scale(.6)"},{opacity:1,transform:"none"}],{duration:240,easing:"cubic-bezier(.3,1.6,.5,1)"})};
 let T,end=false;
 const fin=()=>{if(end)return;end=true;clearTimeout(T);z.removeEventListener("pointerdown",fin);const o=w.querySelector(".bd").getBoundingClientRect();z.classList.add("enter");z.classList.remove("intro");go();
  const b=w.querySelector(".bd"),n=b.getBoundingClientRect();if(Math.abs(o.width-n.width)+Math.abs(o.top-n.top)>2)b.animate([{transformOrigin:"0 0",transform:`translate(${o.left-n.left}px,${o.top-n.top}px) scale(${o.width/n.width},${o.height/n.height})`},{transformOrigin:"0 0",transform:"none"}],{duration:480,easing:"cubic-bezier(.3,.9,.3,1)"});
  w.querySelector(".pap").animate([{opacity:0},{opacity:0,offset:.3},{opacity:1}],{duration:480});setTimeout(()=>z.classList.remove("enter"),900)};
 const DEM=[["Ready","hi","one",750],["3","hi","up",560],["2","hi","dn",560],["1","hi","up",560],["Start!","win","up",680,1]];
 (function buoc(k){if(end)return;if(k===DEM.length)return fin();const [t,m,a,ms,vang]=DEM[k];say(t,m,a,vang);if(k)keu(vang?"vao":"muc");if(vang)w.classList.add("ok");T=setTimeout(()=>buoc(k+1),ms)})(0);setTimeout(()=>z.addEventListener("pointerdown",fin),300)}
function draw(){const i=nextItem(S.ans,S.start,S.active,seenOf(S.name),Math.random,N()),q=BANK[i],k=q[4],o=q[6];let p;
 if(CHOICE[k]){p=shuf(4);const nv=o.map(x=>/^[£$]?\d+([:.]\d+)?$/.test(x)?+x.replace(/[£$]/,"").replace(":","."):NaN);if(nv.every(x=>!isNaN(x)))p.sort((a,b)=>nv[a]-nv[b])}   // đáp án là số: xếp tăng dần
 else if(k==="mat")p=ghep();
 else if(k!=="err"){const n=o[0].length;do p=shuf(n+o[1].length);while(n>2&&p.filter(x=>x<n).every((x,j)=>x===j))}
 cur=S.cur={i,p,plays:0,v:3};keep()}
function keep(){const n=Date.now();S.ms+=Math.min(n-t0,3e5);t0=n;S.at=n;if(!SAMPLE)store.set("kb_cur",S)}

const TITLE={gap:"Điền vào chỗ trống",pic:"Chọn hình đúng",r:"Đọc và trả lời",l:"Nghe và trả lời",ord:"Sắp xếp thành câu",dic:"Nghe và sắp xếp",err:"Chạm vào chỗ sai",drag:"Kéo từ vào chỗ trống",mat:"Ghép cặp"};
let Q=null, phase="ask", hien=0;         // hien: lúc câu hỏi vừa hiện, để cú chạm đúp ở nút Tiếp tục không rơi vào câu mới                  // Q: cách xử lý của dạng bài đang hiện
const ready=b=>$("#go").disabled=!b;
const inBoard=(x,y)=>{const r=$("#qb").getBoundingClientRect();return x>r.left-20&&x<r.right+20&&y>r.top-10&&y<r.bottom+24};

function render(){phase="ask";const c1=(S.st||0)+1;napHu(c1%5?"dung":"moc",c1);napHu("sai");const q=BANK[cur.i],[s,,,,k,stem,op,body]=q,w=$("#qb"),work=$("#work");
 $("#qt").textContent=TITLE[k==="q"?s:k];work.className="";work.style.paddingBottom="";work.innerHTML="";$(".fb").style.fontSize="";
 const f=$(".foot");f.classList.remove("good","bad","one","cogt","mo");$(".nkeo").hidden=true;$(".fb").innerHTML="";$("#go").textContent=k==="mat"||MOTCHAM[k]?"Tiếp tục":"Kiểm tra";ready(false);hien=Date.now();
 (CHOICE[k]?choiceQ:k==="err"?errQ:k==="mat"?matQ:k==="drag"?dragQ:ordQ)(q,w,work);
 work.classList.remove("in2");void work.offsetWidth;work.classList.add("in2");
 head();fitWork()}
function head(){const n=Math.min(N(),S.ans.length+(phase==="ask"?1:0));$(".bar>i").style.width=(n/N()*100)+"%";$(".bar").setAttribute("aria-valuenow",n);$(".bar").setAttribute("aria-valuemax",N());$(".num").textContent=n+"/"+N();
 const s=S.st||0,c=$(".cb");if(s>1)c.innerHTML=`<i class="lq"></i><i class="ls"></i><span class="ch"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 1L4 14h6l-1 9 10-13h-7z" fill="currentColor"/></svg></span>Combo x${s}`;c.classList.toggle("on",s>1);c.dataset.t=$(".bar").dataset.t=TIER(s);c.dataset.n=$(".bar").dataset.n=Math.min(s,4);if(phase==="done"||!$(".saot"))saoThanh(s)}
/* KHÔNG CUỘN: mọi thứ phải vừa một màn hình. Thiếu chỗ thì lần lượt: ẩn đáp án thừa (sau khi chấm), giảm cỡ ô. */
function fitWork(){if($("#quiz").hidden||phase==="intro")return;const w=$("#work"),f=$(".foot"),L=()=>[...w.children].filter(e=>e.offsetHeight),done=phase==="done";
 const room=()=>f.getBoundingClientRect().top-w.getBoundingClientRect().top-(LAY==="c"?14:0)-8,need=()=>{const l=L();return l.length?l[l.length-1].offsetTop+l[l.length-1].offsetHeight-l[0].offsetTop:0};
 w.classList.remove("c1","c2","c3","c4","c5");w.querySelectorAll(".gone").forEach(e=>e.classList.remove("gone"));w.style.paddingBottom="";$(".fb").style.fontSize="";
 const set=()=>{const x=f.offsetHeight-parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--fh"));w.style.paddingBottom="";const l=L();if(done&&l.length&&l[l.length-1].getBoundingClientRect().bottom+10>f.getBoundingClientRect().top)w.style.paddingBottom=Math.max(12,x+12)+"px"};
 const ok=()=>need()<=room();
 const R=new Map();if(done)w.querySelectorAll(".op,.ask").forEach(e=>R.set(e,e.getBoundingClientRect().top));
 const st=[()=>{},...(done?[()=>w.querySelectorAll(".op.dim").forEach(e=>e.classList.add("gone"))]:[]),()=>w.classList.add("c1"),()=>w.classList.add("c2"),()=>w.classList.add("c4"),...(done?[()=>$(".fb").style.fontSize=innerHeight<620?"13.5px":"14.5px",()=>w.classList.add("c3"),()=>w.classList.add("c5")]:[])];
 for(const s of st){s();if(ok())break}set();
 return{ok:ok(),R}}
/* chặn kéo trang trong lúc làm bài */
$("#quiz").addEventListener("touchmove",e=>{if(innerHeight>460&&e.cancelable)e.preventDefault()},{passive:false});

/* phần nghe: nút loa dùng chung */
const HEAR=`<div class="hear"><button class="spk" aria-label="Nghe">${SPK}</button><div><div class="lf"></div><button id="nol" type="button"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8v4h3l4 3.4V4.6L6 8z" fill="currentColor"/><path d="M13.5 8l4 4M17.5 8l-4 4"/></svg>Không nghe được</button></div></div>`;
function speaker(w){const sp=w.querySelector(".spk"),lf=w.querySelector(".lf"),my=cur,upd=()=>{const r=3-my.plays;lf.textContent=my.plays===0?"Bấm để nghe":r?`Còn ${r} lần nghe`:"Hết lượt nghe";sp.disabled=r<=0&&phase==="ask"};
 const go=()=>{if(my.plays>=3&&phase==="ask")return;play(my.i,sp).then(ok=>{if(ok&&phase==="ask"){my.plays++;keep()}if(sp.isConnected)upd()}).catch(()=>{sp.classList.remove("play");if(sp.isConnected){upd();lf.textContent="Chưa tải được tiếng, bấm để thử lại"}});if(!AUDIO[my.i])lf.textContent="Đang tải tiếng…"};
 sp.onclick=()=>{if(!sp.classList.contains("play"))go()};upd();if(my.plays===0)imHu();if(my.plays===0)setTimeout(()=>{if(sp.isConnected&&cur===my&&phase==="ask"&&!sp.classList.contains("play")&&my.plays===0&&!document.querySelector("dialog[open]"))go()},250)}

/* thư, tin nhắn: dòng cuối chỉ có tên người viết (trong ngân hàng phải xuống dòng trước tên) thì thêm gạch ngang và viết nghiêng */
const thu=s=>{const P=words(s),c=P[P.length-1];if(P.length>1&&c.length===1&&/^[A-Z][a-z]+$/.test(c[0][2])){const t=c[0][2];P[P.length-1]=[[`<i class="kten">–\u00a0${esc(t)}</i>`,undefined,"–\u00a0"+t]]}return P};
/* 1. chọn đáp án (điền từ, chọn hình, đọc, nghe) */
function choiceQ(q,w,work){const [s,,,,k,stem,op,body]=q;let sel=null;
 if(k==="gap"){board(w,"gap","one",'<div class="tx" lang="en"></div>',"30,24");lay(w,gapWords(stem,op,.3),1.5,600)}
 else if(k==="pic"){board(w,"hi","one",'<div class="tx" lang="en"></div>',"46,38");lay(w,words(stem),1.4,600)}
 else if(s==="r"){board(w,"read","dn",'<div class="tx" lang="en"></div>',"22,18.5","pass");lay(w,thu(body),1.5,400)}
 else{board(w,"listen","hold",HEAR,"18,17");speaker(w)}
 const long=op.some(o=>o.length>15);
 work.innerHTML=(k==="q"?`<p class="ask" lang="en">${esc(stem)}</p>`:"")+`<div class="opts${k==="pic"||!long?" two":""}${k==="q"?" q":""}" role="radiogroup" aria-label="Các lựa chọn">${cur.p.map((o,j)=>`<button class="op${k==="pic"?" pic":""}${k==="gap"?" mv":""}" role="radio" aria-checked="false" lang="en" data-k="${j}"><b aria-hidden="true">${j+1}</b><span>${esc(op[o])}</span></button>`).join("")}</div>`;
 const ops=[...work.querySelectorAll(".op")],slot=w.querySelector(".slot");
 let choose=j=>{sel=j;ops.forEach((b,n)=>b.setAttribute("aria-checked",n===j));if(slot){slot.innerHTML=`<em>${esc(op[cur.p[j]])}</em>`;slot.classList.add("on");slot.classList.remove("pop");void slot.offsetWidth;slot.classList.add("pop")}ready(true)};
 if(k==="gap"){const c0=choose;choose=j=>{if(j===sel)return;c0(j);tick("tha")}}
 Q={tap:j=>choose(+j),drop:k==="gap"?(j,x,y)=>{if(inBoard(x,y))choose(+j)}:null,keys:4,choose:j=>choose(j),mot:()=>MOTCHAM[k]&&sel!==null,right:()=>cur.p[sel]===0,code:()=>cur.p[sel],
  reveal(ok,skip){ops.forEach((b,n)=>{b.disabled=true;const good=cur.p[n]===0;b.setAttribute("aria-checked","false");if(good)b.classList.add("good","wv");else if(n===sel&&!skip)b.classList.add("bad");else b.classList.add("dim")});
   if(slot){slot.innerHTML=`<em>${esc(op[0])}</em>`;slot.classList.add("on","good")}}}}

/* khay chữ: thử xếp câu dài nhất để chốt cỡ chữ và số dòng, sau đó không đổi nữa */
function lockTray(w,tray,all){const nf=v=>{w.querySelector(".bd").classList.toggle("nf",v);w.querySelector(".pap").classList.toggle("nf",v)};w._lay=()=>{const e=w.querySelector(".in");if(!e.clientHeight)return;nf(false);one(e);if(LAY!=="b"&&parseFloat(e.style.fontSize)<16){nf(true);one(e)}};const one=e=>{const [big,small]=e.dataset.f.split(",").map(Number),now=[...tray.childNodes],g=document.createDocumentFragment();now.forEach(n=>g.append(n));
  tray.style.height="";tray.innerHTML=all.map(t=>`<span class="tile">${esc(t)}</span>`).join("");let f=innerWidth>=700?big:small,rows;for(;;f-=.5){e.style.fontSize=f+"px";rows=Math.max(2,Math.round((tray.lastChild.offsetTop-tray.firstChild.offsetTop)/(2.7*f))+1);tray.style.height=(rows*2.7*f)+"px";if((e.scrollHeight<=e.clientHeight+1&&tray.scrollWidth<=tray.clientWidth+1)||f<=11)break;tray.style.height=""}
  tray.innerHTML="";tray.append(g)};w._lay()}
const wave=t=>t.querySelectorAll(".tile.good").forEach((e,i)=>{e.classList.add("wv");e.style.animationDelay=i*38+"ms"});

/* 2. sắp xếp câu, và 3. nghe rồi sắp xếp */
function ordQ(q,w,work){const [,,,,k,,op]=q,all=[...op[0],...op[1]],pre=preOf(q),put=[];
 if(k==="dic"){board(w,"listen","hold",HEAR+'<div class="tray" lang="en"></div>',"22,19","dic");speaker(w)}
 else board(w,"gap","one",`<div class="vn">${esc(vnOf(q))}</div><div class="tray" lang="en"></div>`,"23,18.5");
 const tray=w.querySelector(".tray");lockTray(w,tray,[...(pre?[pre]:[]),...op[0],...op[1].slice(0,1)]);work.innerHTML='<div class="bank" lang="en"></div>';const bank=work.firstChild;
 const paint=cls=>flip(()=>{tray.innerHTML=(pre?`<span class="tile fix">${esc(pre)}</span>`:"")+put.map(t=>`<button class="tile ${cls||""}" data-k="${t}" ${cls?"disabled":""}>${esc(all[t])}</button>`).join("");
  bank.innerHTML=cur.p.map(t=>put.includes(t)?`<span class="tile hole" aria-hidden="true">${esc(all[t])}</span>`:`<button class="tile" data-k="${t}" ${cls?"disabled":""}>${esc(all[t])}</button>`).join("");if(cls==="good")wave(tray)});
 /* xếp đúng hết là chấm luôn, không cần bấm Kiểm tra (vẫn bấm được nếu muốn) */
 let dem=0;const upd=()=>{paint();ready(put.length>0);tick(put.length>dem?"tha":"cham");dem=put.length;fitWork();const c=cur;if(put.length>=op[0].length&&hop(put))setTimeout(()=>{if(cur===c&&phase==="ask"&&hop(put))check()},380)};paint();
 const at=(x,y,self)=>{const L=[...tray.querySelectorAll("[data-k]")].filter(e=>+e.dataset.k!==self);for(let n=0;n<L.length;n++){const r=L[n].getBoundingClientRect();if(y<r.top-4||(y<=r.bottom+6&&x<r.left+r.width/2))return n}return L.length};
 const hop=L=>{const a=norm([...(pre?[pre]:[]),...L.map(t=>all[t])]);return a===norm([...(pre?[pre]:[]),...op[0]])||op[2].some(x=>x.toLowerCase()===a)};
 Q={tap(t){t=+t;const n=put.indexOf(t);n<0?put.push(t):put.splice(n,1);upd()},
  drop(t,x,y){t=+t;const on=inBoard(x,y),n=on?at(x,y,t):0,o=put.indexOf(t);if(o>=0)put.splice(o,1);if(on)put.splice(n,0,t);upd()},
  right(){return hop(put)},
  /* gần đúng: nhấc đúng một từ đặt sang chỗ khác là thành câu đúng */
  gan(){return put.some((t,i)=>{const r=put.filter((_,n)=>n!==i);return put.some((_,n)=>n!==i&&hop([...r.slice(0,n),t,...r.slice(n)]))})},
  code(){return this.right()?0:1},reveal(ok){paint(ok?"good":"bad")}}}

/* 4. kéo từ vào nhiều chỗ trống */
function dragQ(q,w,work){const [,,,,,stem,op]=q,all=[...op[0],...op[1]],n=op[0].length,put=Array(n).fill(null),part=stem.split("___");
 board(w,"gap","one",'<div lang="en" class="tx dg"></div>',"25,20","drg");const dg=w.querySelector(".dg");lay(w,gapWords(stem,all,.9),2.05,600);work.innerHTML='<div class="bank" lang="en"></div>';const bank=work.firstChild;
 const paint=done=>flip(()=>{dg.querySelectorAll(".slot").forEach(e=>{const t=put[+e.dataset.s];e.classList.toggle("on",t!==null);e.innerHTML=t===null?"":`<button class="tile ${done?(t===+e.dataset.s?"good":"bad"):""}" data-k="${t}" ${done?"disabled":""}>${esc(all[t])}</button>`});if(done)wave(dg);
  bank.innerHTML=cur.p.map(t=>put.includes(t)?`<span class="tile hole" aria-hidden="true">${esc(all[t])}</span>`:`<button class="tile" data-k="${t}" ${done?"disabled":""}>${esc(all[t])}</button>`).join("")});
 let dem=0;const upd=()=>{const n=put.filter(x=>x!==null).length;paint();ready(!put.includes(null));tick(n>dem?"tha":"cham");dem=n;fitWork()};paint();
 Q={tap(t){t=+t;const o=put.indexOf(t);if(o>=0)put[o]=null;else{const f=put.indexOf(null);if(f<0)put[n-1]=t;else put[f]=t}upd()},
  drop(t,x,y){t=+t;const o=put.indexOf(t);let best=-1,bd=1e9;if(inBoard(x,y))dg.querySelectorAll(".slot").forEach(e=>{const i=+e.dataset.s,r=e.getBoundingClientRect(),on=x>r.left-6&&x<r.right+6&&y>r.top-8&&y<r.bottom+8,d=on?-1:Math.hypot(x-r.left-r.width/2,(y-r.top-r.height/2)*1.6)+(put[i]!==null&&put[i]!==t?400:0);if(d<bd){bd=d;best=i}});
   if(best<0){if(o>=0)put[o]=null}else{const old=put[best];put[best]=t;if(o>=0&&o!==best)put[o]=old}upd()},
  right:()=>put.every((t,i)=>t!==null&&all[t]===op[0][i]),code(){return this.right()?0:1},reveal(){paint(true)}}}

/* 5. tìm chỗ sai */
function errQ(q,w,work){const stem=q[5];let sel=null;const T=[];stem.split(/(\[.*?\])/).forEach(p=>{const b=p[0]==="[";p.replace(/[\[\]]/g,"").split(" ").filter(Boolean).forEach(t=>T.push([t,b]))});
 for(let i=T.length-1;i>0;i--)if(/^[.,?!]+$/.test(T[i][0])){T[i-1][0]+=T[i][0];T.splice(i,1)}
 board(w,"read","one",'<div class="tx" lang="en"></div>',"30,24");
 lay(w,[T.map((t,i)=>[`<button class="tok" data-live data-s="${i}" aria-pressed="false" data-k="${i}">${esc(t[0])}</button>`,em(t[0])+.46])],1.8,600,0,Math.max(0,em(q[6][0])-em(stem.match(/\[(.*?)\]/)[1].split(" ")[0])));
 work.innerHTML='<div class="pk" lang="en" aria-hidden="true">?</div>';const pk=work.firstChild,bare=t=>t.replace(/[.,?!]+$/,"");
 const E=[...w.querySelectorAll(".tok")];
 Q={tap(i){sel=+i;E.forEach((e,n)=>e.setAttribute("aria-pressed",n===sel));pk.textContent=bare(T[sel][0]);pk.classList.add("on");ready(true);tick()},right:()=>T[sel][1],code(){return this.right()?0:1},
  reveal(ok,skip){pk.classList.add("on");pk.innerHTML=`<s>${esc(bare(T.filter(t=>t[1]).map(t=>t[0]).join(" ")))}</s><b>${esc(q[6][0])}</b>`;E.forEach((e,n)=>{e.disabled=true;e.setAttribute("aria-pressed","false");if(T[n][1]){if(n>0&&T[n-1][1])e.hidden=true;else{e.textContent=q[6][0]+(T.filter(t=>t[1]).pop()[0].match(/[.,?!]+$/)||[""])[0];e.classList.add("good")}}else if(n===sel&&!skip)e.classList.add("bad")})}}}

/* 6. ghép cặp: làm xong tự chấm, được nhầm 1 lần */
function matQ(q,w,work){const op=q[6],done=new Set();let a=null,miss=0;
 board(w,"hi","one",`<div>${esc(q[5])}</div><div class="dots">${"<i></i>".repeat(5)}</div>`,"29,23");
 const side=(s,c)=>{const en=/[^\x00-\x7F]/.test(op.map(p=>p[c]).join(""))?"vi":"en";return cur.p[c].map(i=>`<button class="pr" aria-pressed="false" lang="${en}" data-k="${s}${i}">${esc(op[i][c])}</button>`)};
 const L=side("L",0),R=side("R",1);work.innerHTML=`<div class="prs">${L.map((x,i)=>x+R[i]).join("")}</div>`;const el=k=>work.querySelector(`[data-k=${k}]`);
 const press=(k,v)=>el(k).setAttribute("aria-pressed",v);
 const pair=(x,y)=>{press(x,false);press(y,false);a=null;const i=x.slice(1);
  if(i===y.slice(1)){done.add(i);[x,y].forEach(k=>{const e=el(k);e.classList.remove("bad");e.classList.add("good");e.disabled=true;setTimeout(()=>e.classList.add("done"),160)});w.querySelectorAll(".dots i")[done.size-1].classList.add("on");keu("cap",done.size);if(done.size===5)setTimeout(()=>{if(phase==="ask"&&Q===me)check()},180)}
  else{miss++;[x,y].forEach(k=>{const e=el(k);e.classList.remove("bad");void e.offsetWidth;e.classList.add("bad");setTimeout(()=>e.classList.remove("bad"),320)});keu("nham")}};
 const me=Q={tap(k){if(done.has(k.slice(1)))return;if(!a){a=k;press(k,true);tick()}else if(a===k){press(k,false);a=null}else if(a[0]===k[0]){press(a,false);a=k;press(k,true);tick()}else pair(a,k)},
  drop(k,x,y){const t=document.elementFromPoint(x,y),e=t&&t.closest(".pr");if(e&&!e.disabled&&e.dataset.k[0]!==k[0]){if(a)press(a,false);pair(k,e.dataset.k)}},
  right:()=>done.size===5&&miss<=1,code(){return this.right()?0:1},miss:()=>miss,reveal(ok,skip){work.querySelectorAll(".pr").forEach(e=>e.disabled=true);if(skip)work.querySelector(".prs").innerHTML=op.map(p=>p.map(t=>`<button class="pr good" disabled>${esc(t)}</button>`).join("")).join("")}}}

/* chạm và kéo: dùng chung cho mọi dạng */
const tick=l=>{keu(l||"cham");rung(8)};
let from=null;
function flip(fn){const R={};document.querySelectorAll("#quiz .tile[data-k]").forEach(e=>R[e.dataset.k]=e.getBoundingClientRect());if(from)R[from.k]=from.r;from=null;fn();if(CALM)return;
 document.querySelectorAll("#quiz .tile[data-k]").forEach(e=>{const o=R[e.dataset.k];if(!o||!e.animate)return;const r=e.getBoundingClientRect(),x=o.left-r.left,y=o.top-r.top;if(Math.abs(x)+Math.abs(y)>2){e.style.pointerEvents="none";const n=e.animate([{transform:`translate(${x}px,${y}px)`},{transform:"none"}],{duration:130,easing:"ease-out"});n.onfinish=n.oncancel=()=>e.style.pointerEvents=""}})}
let D=null, quiet=0;
$("#quiz").addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(!b||b.disabled||phase!=="ask"||!Q||Date.now()-hien<250||(quiet&&Date.now()-quiet.t<400&&Math.hypot(e.clientX-quiet.x,e.clientY-quiet.y)<4&&!(quiet=null)))return;const k=b.dataset.k,f=document.activeElement===b&&e.detail===0;Q.tap(k);motCham();if(f&&phase==="ask"){const n=document.querySelector(`#quiz [data-k="${k}"]`);if(n&&!n.disabled)n.focus()}});
$("#quiz").addEventListener("pointerdown",e=>{const b=e.target.closest("[data-k]");if(!b||b.disabled||phase!=="ask"||!Q||!Q.drop||e.button>0||!e.isPrimary)return;D={b,k:b.dataset.k,x:e.clientX,y:e.clientY,g:null,id:e.pointerId}});
addEventListener("pointermove",e=>{if(!D||e.pointerId!==D.id)return;const dx=e.clientX-D.x,dy=e.clientY-D.y;
 if(!D.g){if(Math.hypot(dx,dy)<8)return;const r=D.b.getBoundingClientRect(),g=D.b.cloneNode(true);g.removeAttribute("data-k");g.className+=" ghost";g.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;font-size:${getComputedStyle(D.b).fontSize}`;document.body.append(g);D.g=g;D.l=r.left;D.t=r.top;D.b.classList.add("src");try{D.b.setPointerCapture(D.id)}catch(x){}}
 D.g.style.left=D.l+dx+"px";D.g.style.top=D.t+dy+"px";$("#qb").classList.toggle("drop",!D.b.classList.contains("pr")&&inBoard(e.clientX,e.clientY));e.preventDefault()},{passive:false});
function lift(e,ok){if(!D||e.pointerId!==D.id)return;const d=D;D=null;if(!d.g)return;from={k:d.k,r:d.g.getBoundingClientRect()};d.g.remove();d.b.classList.remove("src");$("#qb").classList.remove("drop");quiet={t:Date.now(),x:e.clientX,y:e.clientY};document.querySelectorAll("#quiz .tile").forEach(t=>t.getAnimations&&t.getAnimations().forEach(n=>n.finish()));if(ok&&phase==="ask"){Q.drop(d.k,e.clientX,e.clientY);motCham()}from=null}
addEventListener("pointerup",e=>lift(e,true));addEventListener("pointercancel",e=>lift(e,false));

/* chọn hình, nghe, đọc: chạm là chấm luôn, không cần nút Kiểm tra */
const motCham=()=>{if(phase==="ask"&&Q&&Q.mot&&Q.mot())check()};

/* chấm ngay */
const YES=["Đúng rồi!","Chuẩn luôn!","Quá tốt!","Xuất sắc!","Tuyệt vời!","Giỏi lắm!"];let khoaToi=0;   // chưa qua mốc giờ này thì không sang câu sau được
/* rung lắc màn hình khi sai hoặc đạt mốc combo */
function lac(){if(CALM)return;[$("#qb .bd"),$("#work")].forEach(e=>e&&e.animate([0,-9,8,-7,5,-3,0].map((x,i)=>({transform:`translateX(${x}px) rotate(${x*.09}deg)`})),{duration:380,easing:"ease-out"}))}
/* chỉ bài đọc hoặc câu quá dài (bảng phải ẩn mặt mới đủ chỗ): chấm xong thì cất chữ đi, hiện lại mặt và một câu khen hoặc động viên. Còn lại giữ nguyên chữ trên bảng. */
const KHEN=["Well done!","Very good!","Great job!","Excellent!"],DONG=["Nice effort!","Try again!","Nice try!"];
function thayChu(w,ok){const e=w.querySelector(".in"),L=ok?KHEN:DONG;w._lay=null;w.querySelectorAll(".nf").forEach(x=>x.classList.remove("nf"));e.className="in";e.dataset.f="60,42";e.innerHTML=`<div class="nice${ok?"":" hong"}" lang="en">${L[Math.floor(Math.random()*L.length)]}</div>`;fit(w)}
function check(skip){if(phase!=="ask")return;
 /* câu sắp xếp chỉ lệch chỗ một từ: cho xem lại một lượt, chưa tính sai. Nút Kiểm tra khóa tới khi học sinh đổi gì đó. */
 if(!skip&&!cur.lai&&Q.gan&&!Q.right()&&Q.gan()){cur.lai=1;keep();ready(false);keu("nham");rung(25);lac();toast("Gần đúng! Lệch chỗ một từ");return}
 const q=BANK[cur.i],k=q[4],ok=!skip&&Q.right(),code=skip?4:ok&&cur.lai?5:Q.code(),w=$("#qb");phase="done";stopAudio();
 if(!ok&&Date.now()-hien<(CHOICE[k]?2500:4500))S.voi=(S.voi||0)+1;   /* sai mà bấm quá nhanh: dấu hiệu nghịch, xem finish() */
 const had=S.st||0;S.ans.push([cur.i,code]);S.cur=null;S.st=ok?had+1:0;keep();Q.reveal(ok,skip);
 const big=ok&&S.st%5===0;khoaToi=Date.now()+(big&&!CALM?MOC:220);PT.length=0;if(k!=="dic"&&w.querySelector(".bd.nf"))thayChu(w,ok);mood(w,ok?"yay":"sad",ok?"up":"dn");w.classList.remove("ok","no");void w.offsetWidth;w.classList.add(ok?"ok":"no");
 if(ok){burst(big,TIER(S.st));keu(big?"moc":"dung",S.st)}else if(!skip)keu("sai");
 rung(ok?big?[25,40,25,40,70]:18:skip?0:[45,50,45]);if(!skip&&(!ok||big))lac();
 /* giải thích: mỗi ý một dòng ngắn có biểu tượng, nằm trong tấm kéo lên từ thanh dưới. Mặc định chỉ hiện lời khen trên nút, có tay nắm ở giữa mép trên báo là kéo lên được */
 const p=[],B=(ic,lab,txt)=>p.push(`<div class="gr"><span class="gi" aria-hidden="true">${ic}</span><div><small>${lab}</small><p>${txt}</p></div></div>`);
 if(!ok&&k!=="mat"&&k!=="err"&&!CHOICE[k])B("✅","Đáp án đúng",`<span lang="en">${esc(k==="gap"?q[6][0]:answerText(q))}</span>`);
 if(k==="err")B("🔍","Lỗi sai ở đâu",esc(q[7]));
 if(VI[cur.i])B("🇻🇳","Nghĩa tiếng Việt",esc(VI[cur.i]));else if(k==="ord"&&ok)B("✅","Câu đúng",`<span lang="en">${esc(answerText(q))}</span>`);
 if(!ok&&q[0]==="l"&&k==="q")B("🎧","Lời thoại",`<span lang="en">${esc(q[7].replace(/^[MW]: /gm,"").replace(/\n/g," / "))}</span>`);
 if(!ok&&q[0]==="g"&&k!=="err"&&TIP[q[3]])B("💡","Mẹo nhớ",esc(TIP[q[3]]));
 $(".fb").innerHTML=`<h2>${ok?YES[Math.floor(Math.random()*YES.length)]:skip?"Xem đáp án":k==="mat"?`Nhầm ${Q.miss()} lần`:"Chưa đúng"}</h2>`+(p.length?`<div class="gt">${p.join("")}</div>`:"");
 $(".foot").classList.toggle("cogt",!!p.length);$(".nkeo").hidden=!p.length;moGT(false);
$(".foot").classList.add(ok?"good":"bad");$(".foot").classList.toggle("one",!p.length);$("#go").textContent=S.ans.length>=N()?"Xem kết quả":"Tiếp tục";ready(true);head();
 const fr=fitWork();if(fr&&!CALM)fr.R.forEach((y,e)=>{if(!e.offsetHeight)return;const d=y-e.getBoundingClientRect().top;if(Math.abs(d)>2)e.animate([{transform:`translateY(${d}px)`},{transform:"none"}],{duration:200,easing:"ease-out"})});
 const b=$(".bar"),c=$(".cb");b.classList.remove("hit","lose");void b.offsetWidth;if(ok){b.classList.add("hit");barStars(S.st);if(S.st>1){c.classList.remove("pop");void c.offsetWidth;c.classList.add("pop")}if(big)bigText("Combo x"+S.st,["","#F0A000","#F27A2A","#D22C9C"][TIER(S.st)])}else if(had>1)b.classList.add("lose")}
function next(){if(Date.now()<khoaToi)return;stopAudio();if(S.ans.length>=N()&&!SAMPLE){finish();return}draw();if(document.activeElement)document.activeElement.blur();render()}
$("#go").onclick=()=>phase==="ask"?check():next();
$("#qb").addEventListener("click",e=>{if(e.target.closest("#nol")){stopAudio();moHop($("#dn"))}});
/* sửa tiếng: đổi đường phát rồi nghe lại ngay, không tính lượt, tối đa 2 lần mỗi câu */
$("#nf").onclick=()=>{$("#dn").close();const sp=$("#qb .spk"),c=cur;if(!sp)return;if(phase==="ask"&&(c.sua||0)>=2){toast("Câu này đã sửa tiếng 2 lần");return}doiDuong();if(phase==="ask"){c.sua=(c.sua||0)+1;if(!c.plays)c.plays=1;keep()}
 play(c.i,sp).then(ok=>{if(ok)toast("Đã đổi cách phát tiếng")}).catch(()=>toast("Vẫn chưa phát được, hãy bỏ phần nghe"))};
$("#ny").onclick=()=>{$("#dn").close();stopAudio();S.active=S.active.filter(x=>x!=="l");if(phase==="done")next();else{draw();render()}toast("Đã bỏ phần nghe, số câu vẫn giữ nguyên")};
$("#quit").onclick=()=>{stopAudio();moHop($("#dq"))};
$("#qn").onclick=()=>$("#dq").close();
$("#qy").onclick=()=>{keep();location.reload()};
addEventListener("keydown",e=>{if($("#quiz").hidden||$("#dq").open||$("#dn").open||phase==="intro"||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
 if(/^[1-4]$/.test(e.key)&&phase==="ask"&&Q.keys){Q.choose(+e.key-1);motCham()}
 else if(e.key==="Enter"){const t=e.target.closest&&e.target.closest("button");if(phase==="done"){if(t&&t.id==="quit")return;e.preventDefault();next()}else if(!$("#go").disabled&&!(t&&!t.matches(".op")&&t.id!=="go")){e.preventDefault();check()}}});
addEventListener("visibilitychange",()=>{if(S&&!$("#quiz").hidden){if(document.hidden)keep();else t0=Date.now()}});

/* tấm giải thích: kéo tay nắm lên thì mở, kéo xuống thì đóng, chạm thì đổi. Tay nắm nằm thẳng trong .foot, không nằm trong .fb: .fb có hiệu ứng trượt nên lúc đang trượt mọi thứ bên trong bị tính vị trí theo .fb và lệch khỏi giữa màn hình */
const moGT=mo=>{const m=$(".nkeo");$(".foot").classList.toggle("mo",mo);m.setAttribute("aria-expanded",mo);m.querySelector("span").textContent=mo?"Kéo xuống để thu lại":"Kéo lên xem giải thích"};
{const f=$(".foot"),m=$(".nkeo");let y0=null,da=false;const dat=mo=>{moGT(mo);keu("muc")},mo=()=>f.classList.contains("mo");
 m.addEventListener("pointerdown",e=>{y0=e.clientY;da=false;try{m.setPointerCapture(e.pointerId)}catch(_){}});
 m.addEventListener("pointermove",e=>{if(y0===null||da)return;const d=e.clientY-y0;if(Math.abs(d)>22){da=true;if(mo()===d>0)dat(d<0)}});
 m.addEventListener("pointerup",()=>{if(y0!==null&&!da)dat(!mo());y0=null});m.addEventListener("pointercancel",()=>{y0=null});m.addEventListener("touchstart",e=>{if(e.cancelable)e.preventDefault()},{passive:false})}
