/* ---------- mã kết quả ---------- */
const sum=b=>{let h=0x811c;for(const x of b){h^=x;h=(h*0x0193+0x2b)&0xffff}return h};
function pack(r){const nb=new TextEncoder().encode(r.name),m=Math.floor(r.date/6e4),sec=Math.min(65535,Math.round(r.ms/1000));
 const b=[4,m>>>24&255,m>>>16&255,m>>>8&255,m&255,sec>>8,sec&255,r.ans.length];r.ans.forEach(([i,c])=>{const v=i<<3|c;b.push(v>>8,v&255)});b.push(...nb);const h=sum(b);
 return "KB2-"+btoa(String.fromCharCode(h>>8,h&255,...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function unpack(code){try{const s=atob(code.slice(4).replace(/-/g,"+").replace(/_/g,"/")),a=[...s].map(c=>c.charCodeAt(0)),b=a.slice(2);
 if((a[0]<<8|a[1])!==sum(b)||![1,2,3,4].includes(b[0]))return null;const n=b[7],ans=[];for(let k=0;k<n;k++){const x=b[8+2*k],y=b[9+2*k];ans.push(b[0]===1?[x,y]:[(x<<8|y)>>3,y&7])}if(ans.some(x=>!BANK[x[0]]||x[1]>5))return null;
 return {cu:b[0]<4,date:((b[1]*16777216)+(b[2]<<16)+(b[3]<<8)+b[4])*6e4,ms:(b[5]<<8|b[6])*1000,ans,name:new TextDecoder().decode(new Uint8Array(b.slice(8+2*n)))}}catch(e){return null}}

/* ---------- kết quả ---------- */
const posText=(t,lv)=>{if(lv===0)return"";const f=t-CUT-lv;return lv===5?"":f<.33?"mức đầu":f<.67?"mức giữa":"mức cuối"};
const fullLv=g=>{const p=posText(g.t,g.lv);return p?`${LV[g.lv]}, ${p}`:g.lv===5?"C1 trở lên":"A0"};
const pct=t=>Math.max(2,Math.min(98,(t-CUT)/6*100));
function finish(){
 const r={name:S.name,date:Date.now(),ms:S.ms,ans:S.ans},g=grade(S.ans),k=key(S.name);
 const sn=store.get("kb_seen",{});sn[k]=[...new Set([...(sn[k]||[]),...S.ans.map(a=>a[0])])];if(sn[k].length>230)sn[k]=sn[k].slice(-150);store.set("kb_seen",sn);store.del("kb_cur");
 result(r,g)}
function tags(r,g){const w=[],o=[],S0={};r.ans.slice().sort((a,b)=>diff(BANK[a[0]])-diff(BANK[b[0]])).forEach(([i,c])=>{const q=BANK[i];if(!LADUNG(c)&&diff(q)<=g.t+.75&&!w.includes(q[3]))w.push(q[3]);S0[q[3]]=q[0]});
 r.ans.slice().sort((a,b)=>diff(BANK[b[0]])-diff(BANK[a[0]])).forEach(([i,c])=>{const q=BANK[i];if(c===0&&!o.includes(q[3])&&!w.includes(q[3]))o.push(q[3]);S0[q[3]]=q[0]});return{S0,w:w.slice(0,4),o:o.slice(0,4)}}
/* mỗi kỹ năng một màu, một hình: dùng chung cho trang kết quả và ảnh */
const KN={g:{c:"#2F74D0",n:"#DCE9FA",p:"M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z"},v:{c:"#C9610A",n:"#FCE6D2",p:"M4 9h10v11H4zM9 5.5V4h11v11h-2.5"},l:{c:"#8348C9",n:"#ECE0F9",p:"M4 14v-2a8 8 0 0 1 16 0v2M4 14h3.5v6H4zM20 14h-3.5v6H20z"},r:{c:"#12855A",n:"#D5F2E5",p:"M12 6.5C10 5 7 4.5 3.5 4.5v14c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2v-14C17 4.5 14 5 12 6.5zM12 6.5v14"}};
const skillRows=g=>SKILLS.filter(s=>g.skills[s]).map(s=>`<div class="sk" style="--kc:${KN[s].c};--kn:${KN[s].n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${KN[s].p}"/></svg><span>${SN[s]}</span><div><i style="width:${pct(g.skills[s].t)}%"></i></div><strong>${LV[g.skills[s].lv]}</strong></div>`).join("");
/* bốn màn hình: r1 trình độ và từng kỹ năng; r2 thang đo, chọn chứng chỉ; r3 tự chạy qua từng ý rồi tới lộ trình; r4 gửi thầy, mở quà, thách đấu. tu: mở thẳng màn nào (từ Zalo quay lại thì mở r4) */
const QUA=`<svg viewBox="0 0 160 160" aria-hidden="true"><g class="than"><rect x="24" y="74" width="112" height="74" rx="10" fill="#E5194B"/><rect x="24" y="74" width="112" height="16" fill="#B50F38"/><rect x="69" y="74" width="22" height="74" fill="#FFD84D"/><path d="M34 100v34M126 100v34" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/></g><g class="nap"><rect x="15" y="50" width="130" height="30" rx="9" fill="#FF3D6B"/><rect x="69" y="50" width="22" height="30" fill="#FFE27A"/><path d="M80 50C58 50 36 42 42 24c5-15 30-8 38 26zM80 50c22 0 44-8 38-26-5-15-30-8-38 26z" fill="#FFD84D" stroke="#E0A100" stroke-width="4" stroke-linejoin="round"/><circle cx="80" cy="48" r="9" fill="#FFE27A" stroke="#E0A100" stroke-width="4"/></g></svg>`;
function result(r,g,tu){
 const tg=tags(r,g),noL=!g.skills.l,code=pack(r);if(!THANGDO[r.thi])r.thi="CEFR";
 let run=0,best=0;r.ans.forEach(a=>{run=LADUNG(a[1])?run+1:0;best=Math.max(best,run)});const ok=r.ans.filter(a=>LADUNG(a[1])).length,sec=Math.round(r.ms/1000);
 const TAY=matchMedia("(pointer:coarse)").matches,SHR=!!navigator.share&&TAY,MO=!!ZALO&&(TAY||!/zaloapp\.com/.test(ZALO)); /* SHR: bảng chia sẻ của điện thoại. MO: mở thẳng Zalo thầy; link mã QR mở trên máy tính chỉ ra trang chủ Zalo nên ẩn */
 const VE='<button class="ve" type="button" aria-label="Quay lại"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>',BONG='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.500 3 2 6.700 2 11.300c0 2.600 1.500 5 3.800 6.500L5 21.500l4.300-2.200c.9.200 1.800.3 2.700.3 5.500 0 10-3.700 10-8.300S17.500 3 12 3z"/></svg>';
 const hang=(e,t)=>`<li class="cho"><span class="e">${e}</span><b>${t}</b></li>`,the=(lop,e,t,ds)=>ds?`<section class="card ${lop} cho"><h2><span class="e">${e}</span>${t}</h2><ul class="ds">${ds}</ul></section>`:"";
 $("#res").innerHTML=`<section class="trg" id="r1"><div class="top"><div class="brand">Thầy Khánh IELTS</div></div><h1 class="an">Kết quả của ${esc(r.name)}</h1><div class="bw"></div><div class="cards">
 <section class="card cho">${skillRows(g)}</section>
 <div class="st"><div class="cho">Đúng<b>0</b></div><div class="cho">Combo<b>x0</b></div><div class="cho">Thời gian<b>0:00</b></div></div>
 ${noL?`<p class="note cho">Chưa làm phần nghe.</p>`:""}</div>
 <div class="chan cho"><button class="btn wide" id="t2">Xem báo cáo chi tiết</button></div></section>
 <section class="trg" id="r2" hidden><div class="top">${VE}<h1>Thang đo trình độ</h1></div>
 <div class="khung"></div>
 <div class="loc" role="radiogroup" aria-label="Chọn chứng chỉ">${Object.keys(THANGDO).map(k=>`<button type="button" role="radio" data-k="${k}" style="--nut:${THANGDO[k].nut};--chu:${THANGDO[k].chu}">${k}</button>`).join("")}</div>
 <button class="btn wide tiep" id="t3"></button></section>
 <section class="trg" id="r3" hidden><div class="top">${VE}<h1>Bạn ở bậc ${LV[g.lv]}</h1></div><div class="cards dl">
 ${the("tA","🌟",`Bậc ${LV[g.lv]} làm được gì?`,BH[g.lv].map(x=>hang(...x)).join(""))}
 ${the("tB","💪","Bạn làm tốt",tg.o.map(x=>hang(emo(x,tg.S0[x]),esc(x))).join(""))}
 ${the("tC","🔥","Nên ôn lại",tg.w.map(x=>hang(emo(x,tg.S0[x]),esc(x))).join(""))}
 <section class="card tD cho"><h2><span class="e">🗺️</span><span id="tlo"></span></h2><ol class="lo"></ol></section>
 ${NHO("#17474C","#F4BE66","dan")}</div>
 <button class="btn wide giu" id="t4"><i></i><span>Tôi đã hiểu trình độ của mình</span></button></section>
 <section class="trg" id="r4" hidden><div class="top">${VE}<button class="link" id="again">Làm lại</button></div><h1 class="an">Gửi kết quả và thách bạn bè</h1><div class="bw"></div>
 <section class="card gui"><h2>Gửi kết quả cho thầy Khánh nhé 😊</h2>${SHR||!MO?`<button class="btn zl xanh" id="zs">${BONG}Gửi qua Zalo</button>`:`<a class="btn zl xanh" id="zl" href="${esc(zaloUrl())}" target="_blank" rel="noopener">${BONG}Gửi qua Zalo</a>`}<div class="doi"><button class="btn sec" id="im"><span class="e">📸</span>Lưu ảnh kết quả</button>${SHR&&MO?`<a class="btn sec" id="zl" href="${esc(zaloUrl())}" target="_blank" rel="noopener"><span class="e vay">👋</span>Kết bạn với thầy</a>`:""}</div></section>
 <div class="o4"><button class="qua khoa an0" id="qua" aria-label="Hộp quà"><span class="tia"></span>${QUA}<b></b></button>
 <button class="moi" hidden aria-label="Rủ bạn bè, ai giỏi hơn?"><span class="m0">Rủ bạn bè</span><span class="dau">${NHO("#17474C","#fff","m1")}<b class="vs">VS</b>${NHO("#E5194B","#fff","m2")}</span><strong class="ai" aria-hidden="true">${[..."Ai giỏi hơn?"].map((c,i)=>`<i style="--i:${i}">${c===" "?"&nbsp;":c}</i>`).join("")}</strong></button></div></section>`;
 show("res");board($("#r1 .bw"),"win","up",`<div class="cua">Trình độ ước tính của ${esc(r.name)}</div><div class="lvl">${LV[g.lv]}</div>`,"21,18");$("#r1 .bw").classList.add("mua");
 const w4=$("#r4 .bw");board(w4,"hi","one",'<div class="tx"></div>',"44,36");let cau="";const noi=t=>{cau=t;lay(w4,words(t),1.3,700);const x=w4.querySelector(".tx");if(!CALM)x.animate([{opacity:0,transform:"scale(.8)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.3,1.6,.5,1)"})};noi(`Cảm ơn ${r.name}!`);
 const giu=()=>{try{sessionStorage.setItem("kb_res",JSON.stringify({at:Date.now(),r}))}catch(_){}};
 /* gửi xong thì hộp quà mở khóa. Chưa gửi mà chạm quà: lần đầu bảng nhắc gửi thầy, lần sau vẫn mở, không giữ học sinh lại. */
 const qua=$("#qua"),nhan=qua.querySelector("b");let gui=tu===4,lan=0;nhan.textContent=gui?"Mở quà 🎁":"Gửi thầy để mở quà";if(gui)qua.classList.remove("khoa");
 const daGui=()=>{if(gui)return;gui=true;qua.classList.remove("khoa");nhan.textContent="Mở quà 🎁";noi("Tuyệt vời! Mở quà nào");mood(w4,"win","up");keu("cap",5);rung([20,40,40])};
 qua.onclick=()=>{if(qua.classList.contains("mo"))return;if(!gui&&!lan++){qua.classList.remove("lac");void qua.offsetWidth;qua.classList.add("lac");const z=$("#r4 .xanh");z.classList.remove("nhac");void z.offsetWidth;z.classList.add("nhac");noi("Gửi thầy trước nhé!");mood(w4,"gap","one");keu("nham");return}
  qua.classList.add("mo");keu("moc",5);rung([25,40,25,40,70]);confetti();const b=qua.getBoundingClientRect();emit(b.left+b.width/2,b.top+b.height*.4,44,{a0:0,a1:6.283,v:230,T:820,c:PAL[3],s:13,star:true});mood(w4,"win","up");noi("Quà là lời thách đấu!");
  setTimeout(()=>{qua.hidden=true;$("#r4 .moi").hidden=false},CALM?0:850)};
 $("#r4 .moi").onclick=e=>{const b=e.currentTarget.getBoundingClientRect();emit(b.left+b.width/2,b.top+b.height/2,26,{a0:0,a1:6.283,v:220,T:650,c:PAL[3],s:11,star:true});keu("moi");rung([15,30,25]);moHop($("#ds"));thachDau()};
 THACH=LOIMOI.replace("{ten}",r.name).replace("{dung}",ok+"/"+r.ans.length).replace("{combo}",best);$("#diem").textContent=`${r.name}: ${ok}/${r.ans.length} câu, combo x${best}`;
 reveal(r,g,ok,r.ans.length,best,sec,tu);
 const tin=()=>`Em chào thầy Khánh, em gửi thầy kết quả test tiếng Anh ạ.\nTên: ${r.name}\nNgày: ${dstr(r.date)}\nTrình độ (tham khảo): ${fullLv(g)}\n${r.thi==="CEFR"?"":`Em muốn theo: ${r.thi}\n`}IELTS ước tính: ${IELTS[g.lv]}\n${SKILLS.filter(s=>g.skills[s]).map(s=>SN[s]+": "+LV[g.skills[s].lv]).join(", ")}\nMã: ${code}`;
 if(MO)$("#zl").onclick=e=>{if(!copyNow(tin())){e.preventDefault();toast("Không sao chép được, hãy dùng nút Lưu ảnh kết quả");return}giu();toast("Kết bạn xong, dán tin vào khung chat nhé 💬");setTimeout(daGui,600)};
 /* bảng chia sẻ mở với tin đã soạn sẵn; chép tin chỉ là đường lùi khi máy không có bảng chia sẻ */
 if($("#zs"))$("#zs").onclick=()=>{giu();if(!SHR){copy(tin(),"Đã chép kết quả, mở Zalo rồi dán gửi thầy").then(daGui);return}const c=copyOld(tin());navigator.share({text:tin()}).then(daGui).catch(e=>{if(e.name==="AbortError"||e.name==="InvalidStateError")return;toast(c?"Máy chưa mở được chia sẻ. Đã chép sẵn tin, dán vào Zalo nhé":"Không mở được, hãy dùng nút Lưu ảnh kết quả");if(c)daGui()})};
 $("#im").onclick=()=>{keu("chup");rung(20);const f=$("#flash");f.classList.remove("go");void f.offsetWidth;f.classList.add("go");picture(r,g,r.thi)};$("#again").onclick=()=>{try{sessionStorage.removeItem("kb_res")}catch(_){}location.reload()}}
const zaloUrl=()=>/^https:/.test(ZALO)?ZALO:"https://zalo.me/"+ZALO.replace(/\D/g,"");
function copyOld(t){let ok=false;const a=document.createElement("textarea");a.value=t;a.readOnly=true;a.style.cssText="position:fixed;top:0;left:0;opacity:0;font-size:16px";document.body.append(a);a.select();a.setSelectionRange(0,t.length);try{ok=document.execCommand("copy")}catch(_){}a.remove();return ok}
/* chép ngay trong cú chạm, không chờ, để trình duyệt vẫn cho mở Zalo */
function copyNow(t){const ok=copyOld(t);if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(()=>{if(!ok)toast("Không sao chép được, hãy dùng nút lưu ảnh")});return true}return ok}
async function copy(t,m){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){ok=copyOld(t)}toast(ok?m||"Đã sao chép, dán vào Zalo để gửi":"Không sao chép được, hãy dùng nút lưu ảnh")}
/* kết quả hiện dần, mỗi lúc chỉ một thứ chạy nên các tiếng không chồng lên nhau */
const LC=["#B9DADC","#8FE0B0","#FFD45E","#FF9A3C","#E5194B","#7A2BF0"];
function anim(ms,fn,end){if(CALM){fn(1);end&&end();return}const t=performance.now();(function f(){const p=Math.min(1,(performance.now()-t)/ms);fn(1-(1-p)**3);p<1?requestAnimationFrame(f):end&&end()})()}
function reveal(r,g,ok,n,best,sec,tu){const lv=$("#r1 .lvl"),box=[...document.querySelectorAll("#r1 .st div")],say=[v=>Math.round(ok*v)+"/"+n,v=>"x"+Math.round(best*v),v=>{const s=Math.round(sec*v);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}],rb=$("#r1 .bw"),T=["r1","r2","r3","r4"].map(x=>$("#"+x)),sk=[...document.querySelectorAll("#r1 .sk i")],wd=sk.map(e=>e.style.width);
 /* tr: màn đang mở. Hàng đợi ở màn 1: việc xong mới tới việc sau; sang màn khác thì bỏ phần còn lại và hiện hết ngay. */
 let tr=0,hang=[];const xongTr=[];
 const con=k=>rb.isConnected&&tr===k,cho=(ms,f)=>CALM?f():setTimeout(f,ms),kt=(k,l,n)=>{if(!CALM&&con(k))keu(l,n)},hien=e=>{if(e&&e.classList.contains("cho")){e.classList.remove("cho");e.classList.add("hien")}};
 const tiep=()=>{if(!con(1))return;const j=hang.shift();if(j)j(nghi=>cho(nghi,tiep))};
 const no=(e,y,n,o)=>{const r=e.getBoundingClientRect();if(r.width)emit(r.left+r.width/2,r.top+r.height*y,n,{a0:0,a1:6.283,star:true,...o})};
 const het=k=>{xongTr[k]=true;if(k===3)loTrinh();T[k-1].querySelectorAll(".cho").forEach(hien);if(k===1){lv.textContent=LV[g.lv];box.forEach((e,i)=>e.querySelector("b").textContent=say[i](1));sk.forEach((e,i)=>e.style.width=wd[i])}};
 /* màn 2: vẽ thang của chứng chỉ vừa chọn, nhân vật nhảy từng chặng tới bậc của học sinh */
 let luot=0;const khung=$("#r2 .khung"),t3=$("#t3");
 const chon=(k,im)=>{const me=++luot,D=THANGDO[k];r.thi=k;document.querySelectorAll("#r2 .loc button").forEach(b=>{const on=b.dataset.k===k;b.setAttribute("aria-checked",on);b.classList.toggle("on",on)});
  T.forEach(e=>["--n1","--n2","--nut","--chu","--day"].forEach((v,i)=>e.style.setProperty(v,[...D.nen,D.nut,D.chu,D.day][i])));CK=Math.round(Math.max(250,Math.min(430,320*(khung.clientHeight-20)/(khung.clientWidth-16)))||260);khung.innerHTML=KHUNG(k,g);t3.textContent=k==="CEFR"?"Tiếp tục xem lộ trình":"Tiếp tục xem lộ trình "+k;
  const B=D.buoc(g),ms=B.length>6?210:310,v=khung.firstChild,leo=v.querySelector(".leo"),dat=i=>{leo.style.transform=`translate(${B[i][0].toFixed(1)}px,${B[i][1].toFixed(1)}px)`;v.querySelectorAll("[data-b]").forEach(e=>e.classList.toggle("on",+e.dataset.b<=i))};
  const cuoi=()=>{dat(B.length-1);v.classList.add("cuoi")};if(im||CALM)return cuoi();leo.style.transform=`translate(${B[0][0]}px,${CK+30}px)`;void leo.getBoundingClientRect();
  const b=i=>{if(me!==luot||!con(2))return;dat(i);kt(2,"bac",Math.min(5,i));setTimeout(()=>{if(me!==luot||!con(2))return;if(i<B.length-1)return b(i+1);v.classList.add("cuoi");no(v.querySelector(".leo1"),.6,36,{v:170,T:760,c:PAL[1],s:12});kt(2,"vao");rung(30)},ms)};setTimeout(()=>b(0),260)};
 document.querySelectorAll("#r2 .loc button").forEach(b=>b.onclick=()=>{keu("muc");chon(b.dataset.k)});
 /* lộ trình theo chứng chỉ đã chọn và bậc hiện tại */
 const loTrinh=()=>{const L=LOTRINH[r.thi],k=g.lv,B=k<2?[NEN,TIEN,L.thi]:k===2?[TIEN,L.thi,L.cao]:k===3?[L.thi,L.cao]:k===4?[L.cao]:[GIOI],D=L.dich[Math.max(3,k)]||"",d0=k<2?L.dich[3]:k<4?L.dich[4]:L.dich[5];
  $("#tlo").textContent=r.thi==="CEFR"?"Lộ trình của bạn":"Lộ trình "+r.thi+" của bạn";
  const dinh=t=>esc(t).replace(/ ([→–+]) ?/g,"\u00a0$1\u00a0"),ghi=x=>B.indexOf(x)===0&&x[3]?`<br><a class="btn" href="${esc(x[3])}" target="_blank" rel="noopener">${esc(NUTLINK)}</a>`:"";
  $("#r3 .lo").innerHTML=`<li class="cho"><span class="e">📍</span><div><b>Bạn đang ở bậc ${LV[k]}</b></div></li>`+B.map(x=>`<li class="cho"><span class="e">${x[0]}</span><div><b>${dinh(x[1])}</b>${dinh(x[2])}${ghi(x)}</div></li>`).join("")+`<li class="cho dich0"><span class="e">🏆</span><div><b>Đích: ${r.thi==="CEFR"?"bậc ":r.thi+" "}${esc(d0||D)}</b></div></li>`};
 const MO={
  /* màn 1: bậc đếm lên, từng kỹ năng, ba ô số, lời ghi, rồi nút */
  1(){lv.textContent=LV[0];sk.forEach(e=>e.style.width="0");const buoc=k=>{if(!con(1)||xongTr[1])return;if(k>g.lv){rb.classList.add("ok");confetti();keu("ketqua");rung([30,50,30,50,90]);no(rb,.45,40,{v:230,T:700,c:PAL[1],s:12});return cho(1300,tiep)}
    lv.textContent=LV[k];lv.classList.remove("pp");void lv.offsetWidth;lv.classList.add("pp");kt(1,"bac",k);cho(k===g.lv?420:330,()=>buoc(k+1))};
   sk.forEach((e,i)=>hang.push(xong=>{if(!i)hien($("#r1 .card"));cho(i?0:160,()=>{if(xongTr[1])return;e.style.width=wd[i];cho(420,()=>{kt(1,"cap",i+1);xong(300)})})}));
   box.forEach((e,i)=>hang.push(xong=>{const b=e.querySelector("b");e.classList.remove("cho");e.classList.add("run");anim(480,v=>b.textContent=say[i](v),()=>{e.classList.remove("run");e.classList.add("fin");if(xongTr[1])return;no(e,.5,16,{v:90,T:520,c:PAL[i===0?1:i===1?2:0]});kt(1,"cap",i+1);xong(340)})}));
   hang.push(xong=>{hien($("#r1 .note"));xong(200)});hang.push(xong=>{het(1);kt(1,"vao");xong(0)});cho(350,()=>buoc(0))},
  2(){chon(r.thi,xongTr[2]);xongTr[2]=true},
  /* màn 3: tự chạy từ trên xuống, chậm vừa đủ đọc. Nhân vật nhảy tới từng ý, trang tự kéo theo. Học sinh tự kéo thì trang thôi kéo và hiện nhanh phần còn lại. */
  3(){if(CALM)return het(3);loTrinh();const E=[...T[2].querySelectorAll(".cho")],dan=$("#r3 .dan"),dl=$("#r3 .dl"),t4=$("#t4");let tay=false,chay=0,n=0;T[2].classList.add("dangchay");
   const thoi=()=>{tay=true;cancelAnimationFrame(chay)};["touchmove","wheel"].forEach(t=>T[2].addEventListener(t,thoi,{passive:true}));
   const keo=(y,ms)=>{cancelAnimationFrame(chay);const a=scrollY,z=Math.max(0,Math.min(y,document.documentElement.scrollHeight-innerHeight)),t=performance.now();if(tay||Math.abs(z-a)<4)return;(function f(){const p=Math.min(1,(performance.now()-t)/ms),e=p<.5?4*p**3:1-(-2*p+2)**3/2;scrollTo(0,a+(z-a)*e);if(p<1&&!tay)chay=requestAnimationFrame(f)})()};
   const b=i=>{if(!con(3)||xongTr[3])return;if(i===E.length){xongTr[3]=true;T[2].classList.remove("dangchay");keo(1e6,900);kt(3,"vao");confetti();dan.classList.add("xong");cho(500,()=>t4.classList.add("moi0"));return}
    const e=E[i],the=e.matches("section"),lo=!!e.closest(".lo");hien(e);const q=e.getBoundingClientRect(),c=dl.getBoundingClientRect();dan.style.transform=`translate(0,${(q.top-c.top+(the?12:Math.min(40,q.height/2)-18)).toFixed(0)}px)`;dan.classList.add("co");dan.firstElementChild&&(dan.classList.remove("nhay"),void dan.getBoundingClientRect(),dan.classList.add("nhay"));
    if(!the)no(e.querySelector(".e"),.5,lo?14:7,{v:lo?90:56,T:520,c:PAL[lo?1:0],s:9});kt(3,the?"muc":lo?"bac":"cap",the?1:lo?Math.min(5,n++):1+(i%5));keo(scrollY+q.top+q.height/2-innerHeight*.6,700);setTimeout(()=>b(i+1),tay?240:the?800:lo?1500:1050)};cho(450,()=>b(0))},
  /* màn 4: bảng cảm ơn, nháy mắt, rồi đưa hộp quà ra */
  4(){const w=$("#r4 .bw"),q=$("#qua"),dua=()=>{q.classList.remove("an0");q.classList.add("ra")};if(xongTr[4])return dua();xongTr[4]=true;cho(620,()=>{if(con(4))nhayMat(w)});cho(1500,()=>{if(!con(4))return;mood(w,"win","up");dua();kt(4,"vao");rung(20)})}};
 const mo=k=>{if(tr===1)het(1);if(tr===3)het(3);hang=[];luot++;tr=k;T.forEach((e,i)=>e.hidden=i!==k-1);scrollTo(0,0);fitAll();if(k===1&&xongTr[1])return;if(k===3&&xongTr[3]){xongTr[3]=false;T[2].querySelectorAll(".hien").forEach(e=>{e.classList.remove("hien");e.classList.add("cho")})}MO[k]()};
 $("#t2").onclick=()=>{keu("canh");mo(2)};t3.onclick=()=>{keu("canh");mo(3)};giuNut($("#t4"),()=>{keu("vao");mo(4)});document.querySelectorAll("#res .ve").forEach((b,i)=>b.onclick=()=>{keu("cham");mo(i+1)});
 /* sốt ruột thì chạm vào màn 1: hiện hết ngay */
 $("#r1").onclick=e=>{if(!xongTr[1]&&!e.target.closest("button")){hang=[];het(1);if(rb.classList.contains("ok"))keu("cham");else{rb.classList.add("ok");confetti();keu("ketqua")}}};
 if(CALM||tu)[1,2,3].forEach(k=>het(k));mo(tu||1)}
/* nút phải bấm giữ: màu dâng dần trong 1,2 giây, tiếng leo tám nấc, thả sớm thì tụt về. Bàn phím và máy đọc màn hình: bấm thường là được. */
function giuNut(b,xong){let T=0,n=0;const bo=()=>{if(!T)return;clearInterval(T);T=0;b.classList.remove("dang");keu("tha");toast("Giữ lâu hơn một chút nhé")},
 bat=e=>{if(T||e.button>0)return;n=1;b.classList.add("dang");keu("giu",1);T=setInterval(()=>{if(++n>8){clearInterval(T);T=0;b.classList.remove("dang");rung([20,30,60]);xong();return}keu("giu",n);rung(8)},150)};
 b.addEventListener("pointerdown",bat);["pointerup","pointercancel","pointerleave"].forEach(t=>b.addEventListener(t,bo));b.addEventListener("contextmenu",e=>e.preventDefault());b.addEventListener("click",e=>{if(e.detail===0&&!T)xong()})}
function confetti(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=["#FFD978","#fff","#17474C","#F59CA6"];for(let i=0;i<48;i++){const e=document.createElement("i");e.className="cf";e.style.cssText=`left:${Math.random()*93}vw;background:${c[i%4]};animation-duration:${.9+Math.random()*.7}s;animation-delay:${Math.random()*.2}s`;document.body.append(e);setTimeout(()=>e.remove(),2200)}}

const DL=window.claude&&window.claude.use?window.claude.use("downloads").catch(()=>null):null;
/* ảnh kết quả trong khung phim lấy liền: viền trắng, phần trắng bên dưới ghi ngày giờ bằng chữ viết tay */
async function picture(r,g,thi){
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
 T(LV[g.lv],540,600,250,800,"#FFD978","center");const ct=thi==="CEFR"?"IELTS":thi;T(ct+" ước tính: "+(ct==="IELTS"?IELTS:QUYDOI[ct])[g.lv],540,680,38,600,"#fff","center");
 const sk=SKILLS.filter(s=>g.skills[s]),h=94*sk.length+56;rr(80,820,920,h,40,"#fff");
 sk.forEach((s,k)=>{const y=820+74+k*94,K=KN[s];rr(116,y-32,64,64,18,K.c);x.save();x.translate(127,y-21);x.scale(1.75,1.75);x.strokeStyle="#fff";x.lineWidth=2.4;x.stroke(new Path2D(K.p));x.restore();T(SN[s],202,y+13,38,600,"#0B3338");rr(400,y-17,430,34,17,K.n);rr(400,y-17,Math.max(34,430*pct(g.skills[s].t)/100),34,17,K.c);rr(856,y-30,108,60,20,K.c);T(LV[g.skills[s].lv],910,y+15,40,800,"#fff","center")});
 x.restore();x.strokeStyle="rgba(11,51,56,.16)";x.lineWidth=3;x.strokeRect(80,92,920,1239);
 const url=c.toDataURL("image/png"),blob=await new Promise(f=>c.toBlob(f,"image/png")),fn="ket-qua-tieng-anh-"+LV[g.lv]+".png";
 $("#shot").src=url;let file=null;try{file=new File([blob],fn,{type:"image/png"})}catch(e){}
 const can=file&&navigator.canShare&&navigator.canShare({files:[file]});$("#ish").hidden=!can;$("#ish").onclick=()=>navigator.share({files:[file]}).catch(()=>{});
 const dl=DL&&await Promise.race([DL,new Promise(f=>setTimeout(()=>f(null),1500))]);$("#idl").hidden=!!DL&&!dl;
 $("#idl").onclick=async()=>{if(dl){try{await dl.save({filename:fn,data:blob})}catch(e){toast("Chưa lưu được, hãy nhấn giữ vào ảnh")}return}const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();a.remove()};await nghi(CALM?0:240);moHop($("#di"))}

/* ---------- chia sẻ ---------- */
/* Rủ bạn bè: hiện mã QR và mở luôn bảng chia sẻ của máy trong cùng cú chạm. Máy không có bảng chia sẻ thì chép lời mời. */
let THACH="";
function thachDau(){const t=THACH+" "+SITE_URL;if(navigator.share&&matchMedia("(pointer:coarse)").matches)navigator.share({text:t}).catch(e=>{if(e.name!=="AbortError"&&e.name!=="InvalidStateError")copy(t,"Đã chép lời thách đấu")});else copy(t,"Đã chép lời thách đấu, dán để gửi")}
$("#si").onclick=()=>{keu("bam");thachDau()};
/* sang Zalo rồi quay lại mà trang bị tải lại: hiện lại kết quả, không bắt làm lại từ đầu */
try{const x=JSON.parse(sessionStorage.getItem("kb_res")||"null");if(x&&Date.now()-x.at<36e5&&!location.hash&&x.r.ans.every(a=>BANK[a[0]]))setTimeout(()=>result(x.r,grade(x.r.ans),4),0)}catch(e){}
