/* ---------- mã kết quả ---------- */
const sum=b=>{let h=0x811c;for(const x of b){h^=x;h=(h*0x0193+0x2b)&0xffff}return h};
function pack(r){const nb=new TextEncoder().encode(r.name),m=Math.floor(r.date/6e4),sec=Math.min(65535,Math.round(r.ms/1000));
 const b=[3,m>>>24&255,m>>>16&255,m>>>8&255,m&255,sec>>8,sec&255,r.ans.length];r.ans.forEach(([i,c])=>{const v=i<<3|c;b.push(v>>8,v&255)});b.push(...nb);const h=sum(b);
 return "KB2-"+btoa(String.fromCharCode(h>>8,h&255,...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function unpack(code){try{const s=atob(code.slice(4).replace(/-/g,"+").replace(/_/g,"/")),a=[...s].map(c=>c.charCodeAt(0)),b=a.slice(2);
 if((a[0]<<8|a[1])!==sum(b)||![1,2,3].includes(b[0]))return null;const n=b[7],ans=[];for(let k=0;k<n;k++){const x=b[8+2*k],y=b[9+2*k];ans.push(b[0]===1?[x,y]:[(x<<8|y)>>3,y&7])}if(ans.some(x=>!BANK[x[0]]||x[1]>5))return null;
 return {cu:b[0]<3,date:((b[1]*16777216)+(b[2]<<16)+(b[3]<<8)+b[4])*6e4,ms:(b[5]<<8|b[6])*1000,ans,name:new TextDecoder().decode(new Uint8Array(b.slice(8+2*n)))}}catch(e){return null}}

/* ---------- kết quả ---------- */
const posText=(t,lv)=>{if(lv===0)return"";const f=t-CUT-lv;return lv===5?"":f<.33?"mức đầu":f<.67?"mức giữa":"mức cuối"};
const fullLv=g=>{const p=posText(g.t,g.lv);return p?`${LV[g.lv]}, ${p}`:g.lv===5?"C1 trở lên":"A0"};
const pct=t=>Math.max(2,Math.min(98,(t-CUT)/6*100));
function finish(){
 const r={name:S.name,date:Date.now(),ms:S.ms,ans:S.ans},g=grade(S.ans),k=key(S.name);
 const sn=store.get("kb_seen",{});sn[k]=[...new Set([...(sn[k]||[]),...S.ans.map(a=>a[0])])];if(sn[k].length>230)sn[k]=sn[k].slice(-150);store.set("kb_seen",sn);store.del("kb_cur");
 result(r,g)}
function tags(r,g){const w=[],o=[];r.ans.slice().sort((a,b)=>diff(BANK[a[0]])-diff(BANK[b[0]])).forEach(([i,c])=>{const q=BANK[i];if(!LADUNG(c)&&diff(q)<=g.t+.75&&!w.includes(q[3]))w.push(q[3])});
 r.ans.slice().sort((a,b)=>diff(BANK[b[0]])-diff(BANK[a[0]])).forEach(([i,c])=>{const q=BANK[i];if(c===0&&!o.includes(q[3])&&!w.includes(q[3]))o.push(q[3])});return{w:w.slice(0,4),o:o.slice(0,4)}}
/* mỗi kỹ năng một màu, một hình: dùng chung cho trang kết quả và ảnh */
const KN={g:{c:"#2F74D0",n:"#DCE9FA",p:"M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z"},v:{c:"#C9610A",n:"#FCE6D2",p:"M4 9h10v11H4zM9 5.5V4h11v11h-2.5"},l:{c:"#8348C9",n:"#ECE0F9",p:"M4 14v-2a8 8 0 0 1 16 0v2M4 14h3.5v6H4zM20 14h-3.5v6H20z"},r:{c:"#12855A",n:"#D5F2E5",p:"M12 6.5C10 5 7 4.5 3.5 4.5v14c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2v-14C17 4.5 14 5 12 6.5zM12 6.5v14"}};
const skillRows=g=>SKILLS.filter(s=>g.skills[s]).map(s=>`<div class="sk" style="--kc:${KN[s].c};--kn:${KN[s].n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${KN[s].p}"/></svg><span>${SN[s]}</span><div><i style="width:${pct(g.skills[s].t)}%"></i></div><strong>${LV[g.skills[s].lv]}</strong></div>`).join("");
/* nhân vật nhỏ: dùng cho cầu thang bậc và thẻ rủ bạn */
const NHO=(nen,vien,lop)=>`<svg class="${lop}" viewBox="0 0 42 36" aria-hidden="true"><rect x="3" y="3" width="36" height="29" rx="7" fill="${nen}" stroke="${vien}" stroke-width="4"/><path d="M12 15q3-5 6 0M24 15q3-5 6 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M16.500 20h9q-1 5-4.500 5T16.500 20z" fill="#fff"/></svg>`;
const CAO=k=>15+k*11.5;   /* chiều cao cột bậc thứ k, theo % */
/* ba màn hình: r1 trình độ và từng kỹ năng, r2 báo cáo theo CEFR và lộ trình, r3 lưu kết quả và rủ bạn. tu: mở thẳng màn nào (từ Zalo quay lại thì mở r3) */
function result(r,g,tu){
 const tg=tags(r,g),noL=!g.skills.l,code=pack(r);
 let run=0,best=0;r.ans.forEach(a=>{run=LADUNG(a[1])?run+1:0;best=Math.max(best,run)});const ok=r.ans.filter(a=>LADUNG(a[1])).length,sec=Math.round(r.ms/1000);
 const TAY=matchMedia("(pointer:coarse)").matches,SHR=!!navigator.share&&TAY,MO=!!ZALO&&(TAY||!/zaloapp\.com/.test(ZALO)); /* SHR: bảng chia sẻ của điện thoại. MO: mở thẳng Zalo thầy; link mã QR mở trên máy tính chỉ ra trang chủ Zalo nên ẩn */
 const lo=[];for(let k=g.lv;k<6;k++){const c=COURSES[LV[k]];if(!lo.some(x=>x.ten===c.ten))lo.push(c)}
 const VE='<button class="ve" type="button" aria-label="Quay lại"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>',BONG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.500 3 2 6.700 2 11.300c0 2.600 1.500 5 3.800 6.500L5 21.500l4.300-2.200c.9.200 1.800.3 2.700.3 5.500 0 10-3.700 10-8.300S17.500 3 12 3z"/></svg>',OKI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l5 5L20 7"/></svg>';
 $("#res").innerHTML=`<section class="trg" id="r1"><div class="top"><div class="brand">Thầy Khánh IELTS</div></div><h1 class="an">Kết quả của ${esc(r.name)}</h1><div class="bw"></div><div class="cards">
 <section class="card cho">${skillRows(g)}</section>
 <div class="st"><div class="cho">Đúng<b>0</b></div><div class="cho">Combo<b>x0</b></div><div class="cho">Thời gian<b>0:00</b></div></div>
 ${noL?`<p class="note cho">Chưa làm phần nghe.</p>`:""}</div>
 <div class="chan cho"><button class="btn wide" id="t2">Xem báo cáo chi tiết</button></div></section>
 <section class="trg" id="r2" hidden><div class="top">${VE}<h1>Báo cáo trình độ CEFR</h1></div><div class="cards">
 <section class="card cot"><div class="bac">${LV.map((l,k)=>`<div style="--lc:${LC[k]};height:${CAO(k)}%"><i></i><b>${l}</b></div>`).join("")}${NHO("#17474C","#F4BE66","leo")}</div></section>
 <section class="card"><h2>Ước tính tương đương</h2>${QUYDOI.map(([t,c,v])=>`<div class="qd cho" style="--kc:${c}"><b>${t}</b><div><i></i></div><strong>${v[g.lv]}</strong></div>`).join("")}</section>
 <section class="card"><h2>Bậc ${LV[g.lv]} làm được gì?</h2><ul class="bh">${BH[g.lv].map(x=>`<li class="cho">${OKI}<span>${x}</span></li>`).join("")}</ul></section>
 ${tg.o.length||tg.w.length?`<section class="card two-l cho ${tg.o.length&&tg.w.length?"b":""}">${tg.o.length?`<div><h2>Bạn làm tốt</h2><ul>${tg.o.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}${tg.w.length?`<div><h2>Nên ôn lại</h2><ul>${tg.w.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}</section>`:""}
 <section class="card path cho"><h2>Lộ trình của bạn</h2><ol class="lo">${lo.slice(0,3).map((c,i)=>`<li><b>${esc(c.ten)}</b>${i?"":esc(c.moTa)+(c.link?`<br><a class="btn" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(NUTLINK)}</a>`:"")}</li>`).join("")}</ol></section>
 <button class="btn wide giu" id="t3"><i></i><span>Tôi đã hiểu trình độ của mình<small>Bấm giữ</small></span></button></div></section>
 <section class="trg" id="r3" hidden><div class="top">${VE}</div><h1 class="an">Lưu kết quả và rủ bạn bè</h1><div class="bw"></div><div class="cards">
 <section class="card gui"><h2>Gửi kết quả cho thầy Khánh nhé 😊</h2>${SHR||!MO?`<button class="btn zl xanh" id="zs">${BONG}Gửi qua Zalo</button>`:`<a class="btn zl xanh" id="zl" href="${esc(zaloUrl())}" target="_blank" rel="noopener">${BONG}Gửi qua Zalo</a>`}<button class="btn sec zl" id="im">Lưu ảnh kết quả</button>${SHR&&MO?`<a class="btn sec zl" id="zl" href="${esc(zaloUrl())}" target="_blank" rel="noopener">Kết bạn với thầy</a>`:""}</section>
 <button class="moi shr" aria-label="Rủ bạn bè, ai giỏi hơn?"><span class="m0">Rủ bạn bè</span><span class="dau">${NHO("#17474C","#fff","m1")}<b class="vs">VS</b>${NHO("#E5194B","#fff","m2")}</span><strong class="ai" aria-hidden="true">${[..."Ai giỏi hơn?"].map((c,i)=>`<i style="--i:${i}">${c===" "?"&nbsp;":c}</i>`).join("")}</strong></button>
 <button class="link" id="again" style="justify-self:center">Làm lại</button></div></section>`;
 show("res");board($("#r1 .bw"),"win","up",`<div class="cua">Trình độ ước tính của ${esc(r.name)}</div><div class="lvl">${LV[g.lv]}</div>`,"21,18");$("#r1 .bw").classList.add("mua");board($("#r3 .bw"),"hi","one",'<div class="tx"></div>',"46,36");lay($("#r3 .bw"),words(`Cảm ơn ${r.name} đã làm bài!`),1.35,600);
 reveal(g,ok,r.ans.length,best,sec,tu);
 const txt=`Kết quả test tiếng Anh - Thầy Khánh IELTS\nTên: ${r.name}\nNgày: ${dstr(r.date)}\nTrình độ (tham khảo): ${fullLv(g)}\nIELTS ước tính: ${IELTS[g.lv]}\n${SKILLS.filter(s=>g.skills[s]).map(s=>SN[s]+": "+LV[g.skills[s].lv]).join(", ")}\nMã: ${code}`;
 const giu=()=>{try{sessionStorage.setItem("kb_res",JSON.stringify({at:Date.now(),r}))}catch(_){}};
 if(MO)$("#zl").onclick=e=>{if(!copyNow(txt)){e.preventDefault();toast("Không sao chép được, hãy dùng nút lưu ảnh");return}giu();toast("Đã chép kết quả, dán vào Zalo rồi gửi")};
 if($("#zs"))$("#zs").onclick=()=>{if(!SHR){copy(txt,"Đã chép kết quả, mở Zalo rồi dán gửi thầy");giu();return}const c=copyOld(txt);giu();navigator.share({text:txt}).catch(e=>{if(e.name!=="AbortError"&&e.name!=="InvalidStateError")toast(c?"Đã chép kết quả, dán vào Zalo rồi gửi":"Không mở được, hãy dùng nút Lưu ảnh kết quả")})};
 $("#im").onclick=()=>{keu("chup");rung(20);const f=$("#flash");f.classList.remove("go");void f.offsetWidth;f.classList.add("go");picture(r,g)};$("#again").onclick=()=>{try{sessionStorage.removeItem("kb_res")}catch(_){}location.reload()}}
const zaloUrl=()=>/^https:/.test(ZALO)?ZALO:"https://zalo.me/"+ZALO.replace(/\D/g,"");
function copyOld(t){let ok=false;const a=document.createElement("textarea");a.value=t;a.readOnly=true;a.style.cssText="position:fixed;top:0;left:0;opacity:0;font-size:16px";document.body.append(a);a.select();a.setSelectionRange(0,t.length);try{ok=document.execCommand("copy")}catch(_){}a.remove();return ok}
/* chép ngay trong cú chạm, không chờ, để trình duyệt vẫn cho mở Zalo */
function copyNow(t){const ok=copyOld(t);if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(()=>{if(!ok)toast("Không sao chép được, hãy dùng nút lưu ảnh")});return true}return ok}
async function copy(t,m){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){ok=copyOld(t)}toast(ok?m||"Đã sao chép, dán vào Zalo để gửi":"Không sao chép được, hãy dùng nút lưu ảnh")}
/* kết quả hiện dần, mỗi lúc chỉ một thứ chạy nên các tiếng không chồng lên nhau */
const LC=["#B9DADC","#8FE0B0","#FFD45E","#FF9A3C","#E5194B","#7A2BF0"];
function anim(ms,fn,end){if(CALM){fn(1);end&&end();return}const t=performance.now();(function f(){const p=Math.min(1,(performance.now()-t)/ms);fn(1-(1-p)**3);p<1?requestAnimationFrame(f):end&&end()})()}
function reveal(g,ok,n,best,sec,tu){const lv=$("#r1 .lvl"),box=[...document.querySelectorAll("#r1 .st div")],say=[v=>Math.round(ok*v)+"/"+n,v=>"x"+Math.round(best*v),v=>{const s=Math.round(sec*v);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}],rb=$("#r1 .bw"),T=["r1","r2","r3"].map(x=>$("#"+x)),sk=[...document.querySelectorAll("#r1 .sk i")],wd=sk.map(e=>e.style.width);
 /* cầu thang bậc: từng cột dâng lên, nhân vật nhảy theo, dừng ở bậc của học sinh */
 const cot=[...document.querySelectorAll("#r2 .bac>div")],leo=$("#r2 .leo"),dung=k=>{cot.forEach((e,i)=>e.classList.toggle("on",i<=k));leo.style.left=(k+.5)/6*100+"%";leo.style.bottom=CAO(k)+"%"},qd=[...document.querySelectorAll("#r2 .qd")],DAY=(g.lv+1)/6*100+"%";
 /* tr: màn đang mở. Hàng đợi: việc xong mới tới việc sau; sang màn khác thì bỏ phần còn lại và hiện hết ngay. */
 let tr=0,hang=[],ban=false;const xongTr=[];
 const con=k=>rb.isConnected&&tr===k,cho=(ms,f)=>CALM?f():setTimeout(f,ms),kt=(k,l,n)=>{if(!CALM&&con(k))keu(l,n)},hien=e=>{if(e&&e.classList.contains("cho")){e.classList.remove("cho");e.classList.add("hien")}};
 const tiep=k=>{if(!con(k))return;const j=hang.shift();ban=!!j;if(j)j(nghi=>cho(nghi,()=>tiep(k)))},xep=(k,j)=>{hang.push(j);if(!ban)tiep(k)};
 const no=(e,y,n,o)=>{const r=e.getBoundingClientRect();if(r.width)emit(r.left+r.width/2,r.top+r.height*y,n,{a0:0,a1:6.283,star:true,...o})};
 const see=(e,fn)=>{if(CALM||!window.IntersectionObserver)return fn();const o=new IntersectionObserver(x=>{if(x.some(y=>y.isIntersecting)){o.disconnect();fn()}},{threshold:.25});o.observe(e)};
 const het=k=>{xongTr[k]=true;T[k-1].querySelectorAll(".cho").forEach(hien);if(k===1){lv.textContent=LV[g.lv];box.forEach((e,i)=>e.querySelector("b").textContent=say[i](1));sk.forEach((e,i)=>e.style.width=wd[i])}if(k===2){dung(g.lv);cot[g.lv].classList.add("la");qd.forEach(e=>e.querySelector("i").style.width=DAY)}};
 const MO={
  /* màn 1: bậc đếm lên, từng kỹ năng, ba ô số, lời ghi, rồi nút */
  1(){lv.textContent=LV[0];sk.forEach(e=>e.style.width="0");const buoc=k=>{if(!con(1)||xongTr[1])return;if(k>g.lv){rb.classList.add("ok");confetti();keu("ketqua");rung([30,50,30,50,90]);no(rb,.45,40,{v:230,T:700,c:PAL[1],s:12});return cho(1300,()=>tiep(1))}
    lv.textContent=LV[k];lv.classList.remove("pp");void lv.offsetWidth;lv.classList.add("pp");kt(1,"bac",k);cho(k===g.lv?420:330,()=>buoc(k+1))};ban=true;
   sk.forEach((e,i)=>hang.push(xong=>{if(!i)hien($("#r1 .card"));cho(i?0:160,()=>{if(xongTr[1])return;e.style.width=wd[i];cho(420,()=>{kt(1,"cap",i+1);xong(300)})})}));
   box.forEach((e,i)=>hang.push(xong=>{const b=e.querySelector("b");e.classList.remove("cho");e.classList.add("run");anim(480,v=>b.textContent=say[i](v),()=>{e.classList.remove("run");e.classList.add("fin");if(xongTr[1])return;no(e,.5,16,{v:90,T:520,c:PAL[i===0?1:i===1?2:0]});kt(1,"cap",i+1);xong(340)})}));
   hang.push(xong=>{hien($("#r1 .note"));xong(200)});hang.push(xong=>{het(1);kt(1,"vao");xong(0)});cho(350,()=>buoc(0))},
  /* màn 2: cầu thang CEFR, điểm tương đương IELTS, TOEIC, APTIS, bậc này làm được gì, rồi các thẻ khi kéo tới */
  2(){leo.style.bottom="0";hang.push(xong=>{(function b(k){if(!con(2)||xongTr[2])return;dung(k);kt(2,"bac",k);cho(k===g.lv?460:340,()=>{if(k<g.lv)return b(k+1);cot[k].classList.add("la");no(cot[k],0,34,{v:170,T:700,c:PAL[1],s:12});kt(2,"vao");xong(750)})})(0)});
   qd.forEach((e,i)=>hang.push(xong=>{hien(e);cho(60,()=>e.querySelector("i").style.width=DAY);cho(420,()=>{kt(2,"cap",i+1);xong(300)})}));ban=true;cho(420,()=>tiep(2));
   see($("#r2 .bh"),()=>document.querySelectorAll("#r2 .bh li").forEach((e,i)=>xep(2,xong=>{hien(e);kt(2,"cap",i+1);xong(340)})));
   document.querySelectorAll("#r2 .card.cho").forEach(e=>see(e,()=>xep(2,xong=>{hien(e);kt(2,"muc");xong(380)})))},
  /* màn 3: bảng nháy mắt cảm ơn */
  3(){cho(620,()=>{if(con(3))nhayMat($("#r3 .bw"))})}};
 const mo=k=>{if(tr)het(tr);hang=[];ban=false;tr=k;T.forEach((e,i)=>e.hidden=i!==k-1);scrollTo(0,0);fitAll();if(xongTr[k]&&k<3)return;MO[k]()};
 $("#t2").onclick=()=>{keu("canh");mo(2)};giuNut($("#t3"),()=>{keu("vao");mo(3)});document.querySelectorAll("#res .ve").forEach((b,i)=>b.onclick=()=>{keu("cham");mo(i+1)});
 /* sốt ruột thì chạm vào màn hình: hiện hết ngay */
 $("#r1").onclick=e=>{if(!xongTr[1]&&!e.target.closest("button")){hang=[];het(1);if(rb.classList.contains("ok"))keu("cham");else{rb.classList.add("ok");confetti();keu("ketqua")}}};
 if(CALM||tu)[1,2,3].forEach(het);mo(tu||1)}
/* nút phải bấm giữ: màu dâng dần trong 1,2 giây, tiếng leo tám nấc, thả sớm thì tụt về. Bàn phím và máy đọc màn hình: bấm thường là được. */
function giuNut(b,xong){let T=0,n=0;const bo=()=>{if(!T)return;clearInterval(T);T=0;b.classList.remove("dang");keu("tha");toast("Giữ lâu hơn một chút nhé")},
 bat=e=>{if(T||e.button>0)return;n=1;b.classList.add("dang");keu("giu",1);T=setInterval(()=>{if(++n>8){clearInterval(T);T=0;b.classList.remove("dang");rung([20,30,60]);xong();return}keu("giu",n);rung(8)},150)};
 b.addEventListener("pointerdown",bat);["pointerup","pointercancel","pointerleave"].forEach(t=>b.addEventListener(t,bo));b.addEventListener("contextmenu",e=>e.preventDefault());b.addEventListener("click",e=>{if(e.detail===0&&!T)xong()})}
function confetti(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=["#FFD978","#fff","#17474C","#F59CA6"];for(let i=0;i<48;i++){const e=document.createElement("i");e.className="cf";e.style.cssText=`left:${Math.random()*93}vw;background:${c[i%4]};animation-duration:${.9+Math.random()*.7}s;animation-delay:${Math.random()*.2}s`;document.body.append(e);setTimeout(()=>e.remove(),2200)}}

const DL=window.claude&&window.claude.use?window.claude.use("downloads").catch(()=>null):null;
/* ảnh kết quả trong khung phim lấy liền: viền trắng, phần trắng bên dưới ghi ngày giờ bằng chữ viết tay */
async function picture(r,g){
 const F='"Be Vietnam Pro",sans-serif';try{await Promise.all(["400","600","800"].map(w=>document.fonts.load(w+" 40px "+F,"Trình độ A1")).concat(document.fonts.load("68px But","0")))}catch(e){}
 const c=document.createElement("canvas");c.width=1080;c.height=1720;const x=c.getContext("2d");
 x.fillStyle="#FBFAF6";x.fillRect(0,0,1080,1720);const gi=new Date(r.date),hai=v=>String(v).padStart(2,"0");x.save();x.translate(540,1556);x.rotate(-.025);x.font='68px But,cursive';x.textAlign="center";x.fillStyle="#24406E";x.fillText(dstr(r.date)+"   "+hai(gi.getHours())+":"+hai(gi.getMinutes()),0,0);x.restore();
 x.save();x.translate(80,92);x.scale(920/1080,920/1080);x.beginPath();x.rect(0,0,1080,1455);x.clip();x.fillStyle="#85CED1";x.fillRect(0,0,1080,1455);x.translate(0,78);
 const rr=(a,b,w,h,q,f)=>{x.beginPath();x.moveTo(a+q,b);x.arcTo(a+w,b,a+w,b+h,q);x.arcTo(a+w,b+h,a,b+h,q);x.arcTo(a,b+h,a,b,q);x.arcTo(a,b,a+w,b,q);x.fillStyle=f;x.fill()};
 const T=(s,a,b,z,w,f,al)=>{x.font=w+" "+z+"px "+F;x.fillStyle=f;x.textAlign=al||"left";x.fillText(s,a,b)};
 const fit=(s,m,z,w)=>{x.font=w+" "+z+"px "+F;while(x.measureText(s).width>m&&z>20){z-=2;x.font=w+" "+z+"px "+F}return z};
 T("Thầy Khánh IELTS",80,108,44,800,"#0B3338");
 x.strokeStyle="#0B3338";x.lineWidth=18;x.lineCap=x.lineJoin="round";[[460,-1],[620,1]].forEach(([a,d])=>{x.beginPath();x.moveTo(a,730);x.lineTo(a,786);x.lineTo(a+d*36,786);x.stroke()});
 [[80,-1],[1000,1]].forEach(([a,d])=>{x.beginPath();x.moveTo(a,470);x.quadraticCurveTo(a+d*58,470,a+d*46,372);x.stroke();x.beginPath();x.arc(a+d*46,366,18,0,7);x.fillStyle="#0B3338";x.fill()});
 rr(80,166,920,586,56,"#D99A3C");rr(80,154,920,586,56,"#F4BE66");rr(102,176,876,542,38,"#17474C");
 x.strokeStyle="#fff";x.lineWidth=11;[[478],[602]].forEach(([a])=>{x.beginPath();x.moveTo(a-22,248);x.quadraticCurveTo(a,214,a+22,248);x.stroke()});
 x.beginPath();x.moveTo(508,262);x.lineTo(572,262);x.quadraticCurveTo(566,302,540,302);x.quadraticCurveTo(514,302,508,262);x.fillStyle="#fff";x.fill();
 x.fillStyle="#F59CA6";[[428],[652]].forEach(([a])=>{x.beginPath();x.arc(a,278,14,0,7);x.fill()});
 const nt="Trình độ ước tính của "+r.name;T(nt,540,368,fit(nt,800,40,600),600,"#fff","center");
 T(LV[g.lv],540,600,250,800,"#FFD978","center");T("IELTS ước tính: "+IELTS[g.lv],540,680,38,600,"#fff","center");
 const sk=SKILLS.filter(s=>g.skills[s]),h=94*sk.length+56;rr(80,820,920,h,40,"#fff");
 sk.forEach((s,k)=>{const y=820+74+k*94,K=KN[s];rr(116,y-32,64,64,18,K.c);x.save();x.translate(127,y-21);x.scale(1.75,1.75);x.strokeStyle="#fff";x.lineWidth=2.4;x.stroke(new Path2D(K.p));x.restore();T(SN[s],202,y+13,38,600,"#0B3338");rr(400,y-17,430,34,17,K.n);rr(400,y-17,Math.max(34,430*pct(g.skills[s].t)/100),34,17,K.c);rr(856,y-30,108,60,20,K.c);T(LV[g.skills[s].lv],910,y+15,40,800,"#fff","center")});
 x.restore();x.strokeStyle="rgba(11,51,56,.16)";x.lineWidth=3;x.strokeRect(80,92,920,1239);
 const url=c.toDataURL("image/png"),blob=await new Promise(f=>c.toBlob(f,"image/png")),fn="ket-qua-tieng-anh-"+LV[g.lv]+".png";
 $("#shot").src=url;let file=null;try{file=new File([blob],fn,{type:"image/png"})}catch(e){}
 const can=file&&navigator.canShare&&navigator.canShare({files:[file]});$("#ish").hidden=!can;$("#ish").onclick=()=>navigator.share({files:[file]}).catch(()=>{});
 const dl=DL&&await Promise.race([DL,new Promise(f=>setTimeout(()=>f(null),1500))]);$("#idl").hidden=!!DL&&!dl;
 $("#idl").onclick=async()=>{if(dl){try{await dl.save({filename:fn,data:blob})}catch(e){toast("Chưa lưu được, hãy nhấn giữ vào ảnh")}return}const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();a.remove()};await nghi(CALM?0:240);moHop($("#di"))}

/* ---------- chia sẻ ---------- */
document.addEventListener("click",e=>{const b=e.target.closest(".shr");if(!b)return;if(b.classList.contains("moi")){const r=b.getBoundingClientRect();emit(r.left+r.width/2,r.top+r.height/2,26,{a0:0,a1:6.283,v:220,T:650,c:PAL[3],s:11,star:true});keu("moi");rung([15,30,25])}moHop($("#ds"))});
if(!SITE_URL)document.head.insertAdjacentHTML("beforeend","<style>.shr{display:none!important}</style>");
/* điện thoại: bảng chia sẻ có sẵn lời mời; máy khác: chép lời mời */
$("#si").onclick=()=>{const t=LOIMOI+" "+SITE_URL,chep=()=>{$("#ds").close();copy(t,"Đã chép lời mời, dán để gửi")};if(navigator.share&&matchMedia("(pointer:coarse)").matches)navigator.share({text:t}).then(()=>$("#ds").close()).catch(e=>{if(e.name!=="AbortError"&&e.name!=="InvalidStateError")chep()});else chep()};
/* sang Zalo rồi quay lại mà trang bị tải lại: hiện lại kết quả, không bắt làm lại từ đầu */
try{const x=JSON.parse(sessionStorage.getItem("kb_res")||"null");if(x&&Date.now()-x.at<36e5&&!location.hash&&x.r.ans.every(a=>BANK[a[0]]))setTimeout(()=>result(x.r,grade(x.r.ans),3),0)}catch(e){}
