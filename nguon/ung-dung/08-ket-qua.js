/* ---------- mã kết quả ---------- */
const sum=b=>{let h=0x811c;for(const x of b){h^=x;h=(h*0x0193+0x2b)&0xffff}return h};
function pack(r){const nb=new TextEncoder().encode(r.name),m=Math.floor(r.date/6e4),sec=Math.min(65535,Math.round(r.ms/1000));
 const b=[3,m>>>24&255,m>>>16&255,m>>>8&255,m&255,sec>>8,sec&255,r.ans.length];r.ans.forEach(([i,c])=>{const v=i<<3|c;b.push(v>>8,v&255)});b.push(...nb);const h=sum(b);
 return "KB2-"+btoa(String.fromCharCode(h>>8,h&255,...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function unpack(code){try{const s=atob(code.slice(4).replace(/-/g,"+").replace(/_/g,"/")),a=[...s].map(c=>c.charCodeAt(0)),b=a.slice(2);
 if((a[0]<<8|a[1])!==sum(b)||![1,2,3].includes(b[0]))return null;const n=b[7],ans=[];for(let k=0;k<n;k++){const x=b[8+2*k],y=b[9+2*k];ans.push(b[0]===1?[x,y]:[(x<<8|y)>>3,y&7])}if(ans.some(x=>!BANK[x[0]]||x[1]>4))return null;
 return {cu:b[0]<3,date:((b[1]*16777216)+(b[2]<<16)+(b[3]<<8)+b[4])*6e4,ms:(b[5]<<8|b[6])*1000,ans,name:new TextDecoder().decode(new Uint8Array(b.slice(8+2*n)))}}catch(e){return null}}

/* ---------- kết quả ---------- */
const posText=(t,lv)=>{if(lv===0)return"";const f=t-CUT-lv;return lv===5?"":f<.33?"mức đầu":f<.67?"mức giữa":"mức cuối"};
const fullLv=g=>{const p=posText(g.t,g.lv);return p?`${LV[g.lv]}, ${p}`:g.lv===5?"C1 trở lên":"A0"};
const pct=t=>Math.max(2,Math.min(98,(t-CUT)/6*100));
function finish(){
 const r={name:S.name,date:Date.now(),ms:S.ms,ans:S.ans},g=grade(S.ans),hk="kb_hist",H=store.get(hk,{}),k=key(S.name),prev=(H[k]||[]).filter(x=>x.th===THANG).slice(-1)[0];
 (H[k]=H[k]||[]).push({d:r.date,t:g.t,lv:g.lv,th:THANG});store.set(hk,H);
 const sn=store.get("kb_seen",{});sn[k]=[...new Set([...(sn[k]||[]),...S.ans.map(a=>a[0])])];if(sn[k].length>230)sn[k]=sn[k].slice(-150);store.set("kb_seen",sn);store.del("kb_cur");
 result(r,g,prev);tone([[523,0,.12],[659,.08,.12],[784,.16,.12],[1047,.24,.35,.1]]);}
function tags(r,g){const w=[],o=[];r.ans.slice().sort((a,b)=>diff(BANK[a[0]])-diff(BANK[b[0]])).forEach(([i,c])=>{const q=BANK[i];if(c!==0&&diff(q)<=g.t+.75&&!w.includes(q[3]))w.push(q[3])});
 r.ans.slice().sort((a,b)=>diff(BANK[b[0]])-diff(BANK[a[0]])).forEach(([i,c])=>{const q=BANK[i];if(c===0&&!o.includes(q[3])&&!w.includes(q[3]))o.push(q[3])});return{w:w.slice(0,4),o:o.slice(0,4)}}
const skillRows=g=>SKILLS.filter(s=>g.skills[s]).map(s=>`<div class="sk"><span>${SN[s]}</span><div><i style="width:${pct(g.skills[s].t)}%"></i></div><strong>${LV[g.skills[s].lv]}</strong></div>`).join("");
const ladder=g=>`<div class="lad">${LV.map((l,k)=>`<span style="--lc:${LC[k]}"><i></i></span>`).join("")}${LV.map(l=>`<em>${l}</em>`).join("")}<div class="pin">Bạn</div></div>`;
function result(r,g,prev){
 const c=COURSES[LV[g.lv]],tg=tags(r,g),noL=!g.skills.l,code=pack(r);let cmp="";
 if(prev){const d=g.t-prev.t;cmp=`<p style="margin-top:10px">Lần trước (${dstr(prev.d)}): <b>${LV[prev.lv]}</b>, lần này: <b>${LV[g.lv]}</b>. ${Math.abs(d)<.4?"Hai lần gần như ngang nhau.":d>0?"Lần này cao hơn.":"Lần này thấp hơn."}</p>`}
 let run=0,best=0;r.ans.forEach(a=>{run=a[1]===0?run+1:0;best=Math.max(best,run)});const ok=r.ans.filter(a=>a[1]===0).length,sec=Math.round(r.ms/1000);
 const TAY=matchMedia("(pointer:coarse)").matches,SHR=!!navigator.share&&TAY,MO=!!ZALO&&(TAY||!/zaloapp\.com/.test(ZALO)); /* SHR: bảng chia sẻ của điện thoại. MO: mở thẳng Zalo thầy; link mã QR mở trên máy tính chỉ ra trang chủ Zalo nên ẩn */
 $("#res").innerHTML=`<div class="top"><div class="brand">Thầy Khánh IELTS</div></div><div class="ti"><h1>Kết quả của ${esc(r.name)}</h1></div><div class="bw"></div><div class="cards">
 <div class="st"><div class="wait">Đúng<b>0</b></div><div class="wait">Combo<b>x0</b></div><div class="wait">Thời gian<b>0:00</b></div></div>
 <section class="card">${ladder(g)}<p class="note">Kết quả tham khảo, có thể lệch một bậc.</p>${g.near!==null?`<p class="note">Sát ranh giới ${LV[Math.min(g.lv,g.near)]} và ${LV[Math.max(g.lv,g.near)]}.</p>`:""}${g.lv===5?`<p class="note">Bậc cao nhất của bài test.</p>`:""}${cmp}</section>
 <section class="card"><h2>Từng kỹ năng</h2>${skillRows(g)}<p class="note">Tham khảo, mỗi kỹ năng chỉ ${Math.min(...Object.values(g.skills).map(x=>x.n))} đến ${Math.max(...Object.values(g.skills).map(x=>x.n))} câu.${noL?" Chưa làm phần nghe.":""}</p></section>
 <section class="card"><h2>IELTS ${IELTS[g.lv]}</h2><p>Ước tính, chưa đo Nói và Viết.</p></section>
 ${tg.o.length||tg.w.length?`<section class="card two-l ${tg.o.length&&tg.w.length?"b":""}">${tg.o.length?`<div><h2>Bạn làm tốt</h2><ul>${tg.o.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}${tg.w.length?`<div><h2>Nên ôn lại</h2><ul>${tg.w.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`:""}</section>`:""}
 <section class="card path"><div>Lộ trình phù hợp</div><h2>${esc(c.ten)}</h2><p>${esc(c.moTa)}</p>${c.link?`<a class="btn" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(NUTLINK)}</a>`:""}</section>
 <section class="card"><h2>Gửi cho thầy Khánh</h2>${SHR?`<button class="btn zl" id="zs">Gửi qua Zalo</button><p class="note zn">Chọn Zalo, rồi chọn thầy Khánh.</p>`:""}${MO?`<a class="btn zl${SHR?" sec":""}" id="zl" href="${esc(zaloUrl())}" target="_blank" rel="noopener">${SHR?"Mở Zalo thầy Khánh":"Gửi qua Zalo"}</a><p class="note zn">${SHR?"Chưa kết bạn với thầy? Kết quả được chép sẵn, mở Zalo rồi dán.":"Kết quả được chép sẵn. Zalo mở ra, bạn chỉ cần dán rồi gửi."}</p>`:""}<div class="acts"><button class="btn${MO||SHR?" sec":""}" id="cp">Sao chép</button><button class="btn sec" id="im">Lưu ảnh</button></div></section>
 <button class="btn sec shr">Rủ bạn bè</button>
 <button class="link" id="again" style="justify-self:center">Làm lại</button></div>`;
 const rb=$("#res .bw");show("res");board(rb,"win","up",`<div class="lvl">${LV[g.lv]}</div><div class="can">${CAN[g.lv]}</div>`,"21,17");reveal(g,ok,r.ans.length,best,sec);
 const txt=`Kết quả test tiếng Anh - Thầy Khánh IELTS\nTên: ${r.name}\nNgày: ${dstr(r.date)}\nTrình độ (tham khảo): ${fullLv(g)}\nIELTS ước tính: ${IELTS[g.lv]}\n${SKILLS.filter(s=>g.skills[s]).map(s=>SN[s]+": "+LV[g.skills[s].lv]).join(", ")}\nMã: ${code}`;
 const giu=()=>{try{sessionStorage.setItem("kb_res",JSON.stringify({at:Date.now(),r}))}catch(_){}};
 if(MO)$("#zl").onclick=e=>{if(!copyNow(txt)){e.preventDefault();toast("Không sao chép được, hãy dùng nút lưu ảnh");return}giu();toast("Đã chép kết quả, dán vào Zalo rồi gửi")};
 if(SHR)$("#zs").onclick=()=>{const c=copyOld(txt);giu();navigator.share({text:txt}).catch(e=>{if(e.name!=="AbortError"&&e.name!=="InvalidStateError")toast(c?"Đã chép kết quả, dán vào Zalo rồi gửi":"Không mở được, hãy dùng nút Sao chép")})};
 $("#cp").onclick=()=>copy(txt);$("#im").onclick=()=>picture(r,g);$("#again").onclick=()=>{try{sessionStorage.removeItem("kb_res")}catch(_){}location.reload()}}
const zaloUrl=()=>/^https:/.test(ZALO)?ZALO:"https://zalo.me/"+ZALO.replace(/\D/g,"");
function copyOld(t){let ok=false;const a=document.createElement("textarea");a.value=t;a.readOnly=true;a.style.cssText="position:fixed;top:0;left:0;opacity:0;font-size:16px";document.body.append(a);a.select();a.setSelectionRange(0,t.length);try{ok=document.execCommand("copy")}catch(_){}a.remove();return ok}
/* chép ngay trong cú chạm, không chờ, để trình duyệt vẫn cho mở Zalo */
function copyNow(t){const ok=copyOld(t);if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(()=>{if(!ok)toast("Không sao chép được, hãy dùng nút lưu ảnh")});return true}return ok}
async function copy(t,m){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){ok=copyOld(t)}toast(ok?m||"Đã sao chép, dán vào Zalo để gửi":"Không sao chép được, hãy dùng nút lưu ảnh")}
/* kết quả hiện dần: bậc, ba ô đếm số, rồi chữ Bạn chạy tới điểm của học sinh */
const LC=["#B9DADC","#8FE0B0","#FFD45E","#FF9A3C","#E5194B","#7A2BF0"];
function anim(ms,fn,end){if(CALM){fn(1);end&&end();return}const t=performance.now();(function f(){const p=Math.min(1,(performance.now()-t)/ms);fn(1-(1-p)**3);p<1?requestAnimationFrame(f):end&&end()})()}
function reveal(g,ok,n,best,sec){const lv=$("#res .lvl"),box=[...document.querySelectorAll("#res .st div")],say=[v=>Math.round(ok*v)+"/"+n,v=>"x"+Math.round(best*v),v=>{const s=Math.round(sec*v);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}],rb=$("#res .bw"),can=$("#res .can");let tiles=false,wait=null;can.classList.add("off");
 let last=-1;anim(CALM?0:700,v=>{const k=Math.min(g.lv,Math.floor(v*(g.lv+.999)));if(k!==last){last=k;lv.textContent=LV[k];lv.classList.remove("pp");void lv.offsetWidth;lv.classList.add("pp");tone([[440+k*80,0,.06,.05]])}},()=>{lv.textContent=LV[g.lv];can.classList.remove("off");rb.classList.add("ok");confetti();const r=rb.getBoundingClientRect();emit(r.left+r.width/2,r.top+r.height*.45,40,{a0:0,a1:6.283,v:230,T:700,c:PAL[1],s:12,star:true})});
 const go=i=>{if(i>2){tiles=true;wait&&wait();return}const e=box[i],b=e.querySelector("b");e.classList.remove("wait");e.classList.add("run");anim(380,v=>b.textContent=say[i](v),()=>{e.classList.remove("run");e.classList.add("fin");const r=e.getBoundingClientRect();emit(r.left+r.width/2,r.top+r.height/2,16,{a0:0,a1:6.283,v:90,T:520,c:PAL[i===0?1:i===1?2:0],star:true});tone([[660+i*120,0,.09,.07]]);go(i+1)})};setTimeout(()=>go(0),CALM?0:760);
 const lad=$("#res .lad"),pin=lad.querySelector(".pin"),sg=[...lad.querySelectorAll("span i")],nm=[...lad.querySelectorAll("em")],end=pct(g.t),put=x=>{const k=Math.min(5,Math.floor(x/100*6));pin.style.left=`clamp(26px,${x}%,calc(100% - 26px))`;pin.style.background=k?["","#12804A","#8A5A00","#B34700","#E5194B","#7A2BF0"][k]:"";sg.forEach((e,i)=>e.style.setProperty("--p",Math.max(0,Math.min(1,x/100*6-i))));nm.forEach((e,i)=>e.classList.toggle("f",i===k))};
 const sk=[...document.querySelectorAll("#res .sk i")],wd=sk.map(e=>e.style.width);sk.forEach(e=>e.style.width="0");put(0);
 const see=(e,fn)=>{if(CALM||!window.IntersectionObserver)return fn();const o=new IntersectionObserver(x=>{if(x.some(y=>y.isIntersecting)){o.disconnect();fn()}},{threshold:.6});o.observe(e)};
 see(lad,()=>{const f=()=>anim(500+g.lv*230,v=>put(end*v),()=>{put(end);pin.classList.add("end");const r=pin.getBoundingClientRect();emit(r.left+r.width/2,r.top+r.height/2,26,{a0:0,a1:6.283,v:130,T:620,c:PAL[TIER(0)],star:true,s:11});tone([[784,0,.1,.08],[1175,.08,.2,.08]])});tiles?f():wait=f});
 sk.forEach((e,i)=>see(e.parentNode,()=>setTimeout(()=>e.style.width=wd[i],i*90)))}
function confetti(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=["#FFD978","#fff","#17474C","#F59CA6"];for(let i=0;i<48;i++){const e=document.createElement("i");e.className="cf";e.style.cssText=`left:${Math.random()*100}vw;background:${c[i%4]};animation-duration:${.9+Math.random()*.7}s;animation-delay:${Math.random()*.2}s`;document.body.append(e);setTimeout(()=>e.remove(),2200)}}

const DL=window.claude&&window.claude.use?window.claude.use("downloads").catch(()=>null):null;
async function picture(r,g){
 const F='"Be Vietnam Pro",sans-serif';try{await Promise.all(["400","600","800"].map(w=>document.fonts.load(w+" 40px "+F,"Trình độ A1")))}catch(e){}
 const c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d");
 const rr=(a,b,w,h,q,f)=>{x.beginPath();x.moveTo(a+q,b);x.arcTo(a+w,b,a+w,b+h,q);x.arcTo(a+w,b+h,a,b+h,q);x.arcTo(a,b+h,a,b,q);x.arcTo(a,b,a+w,b,q);x.fillStyle=f;x.fill()};
 const T=(s,a,b,z,w,f,al)=>{x.font=w+" "+z+"px "+F;x.fillStyle=f;x.textAlign=al||"left";x.fillText(s,a,b)};
 const fit=(s,m,z,w)=>{x.font=w+" "+z+"px "+F;while(x.measureText(s).width>m&&z>20){z-=2;x.font=w+" "+z+"px "+F}return z};
 x.fillStyle="#85CED1";x.fillRect(0,0,1080,1350);T("Thầy Khánh IELTS",80,108,44,800,"#0B3338");T(dstr(r.date),1000,108,32,600,"#0B3338","right");
 x.strokeStyle="#0B3338";x.lineWidth=18;x.lineCap=x.lineJoin="round";[[460,-1],[620,1]].forEach(([a,d])=>{x.beginPath();x.moveTo(a,730);x.lineTo(a,786);x.lineTo(a+d*36,786);x.stroke()});
 [[80,-1],[1000,1]].forEach(([a,d])=>{x.beginPath();x.moveTo(a,470);x.quadraticCurveTo(a+d*58,470,a+d*46,372);x.stroke();x.beginPath();x.arc(a+d*46,366,18,0,7);x.fillStyle="#0B3338";x.fill()});
 rr(80,166,920,586,56,"#D99A3C");rr(80,154,920,586,56,"#F4BE66");rr(102,176,876,542,38,"#17474C");
 x.strokeStyle="#fff";x.lineWidth=11;[[478],[602]].forEach(([a])=>{x.beginPath();x.moveTo(a-22,248);x.quadraticCurveTo(a,214,a+22,248);x.stroke()});
 x.beginPath();x.moveTo(508,262);x.lineTo(572,262);x.quadraticCurveTo(566,302,540,302);x.quadraticCurveTo(514,302,508,262);x.fillStyle="#fff";x.fill();
 x.fillStyle="#F59CA6";[[428],[652]].forEach(([a])=>{x.beginPath();x.arc(a,278,14,0,7);x.fill()});
 const nt="Trình độ tiếng Anh của "+r.name;T(nt,540,368,fit(nt,800,40,600),600,"#fff","center");
 T(LV[g.lv],540,600,250,800,"#FFD978","center");T("IELTS ước tính: "+IELTS[g.lv],540,680,38,600,"#fff","center");
 const sk=SKILLS.filter(s=>g.skills[s]),h=94*sk.length+56;rr(80,820,920,h,40,"#fff");
 sk.forEach((s,k)=>{const y=820+74+k*94;T(SN[s],128,y+12,38,600,"#0B3338");rr(350,y-16,500,32,16,"#D9F0F0");rr(350,y-16,Math.max(32,500*pct(g.skills[s].t)/100),32,16,"#17474C");T(LV[g.skills[s].lv],952,y+14,42,800,"#0B3338","right")});
 T("Kết quả tham khảo, chưa đo Nói và Viết",540,1312,28,400,"#0B3338","center");
 const url=c.toDataURL("image/png"),blob=await new Promise(f=>c.toBlob(f,"image/png")),fn="ket-qua-tieng-anh-"+LV[g.lv]+".png";
 $("#shot").src=url;let file=null;try{file=new File([blob],fn,{type:"image/png"})}catch(e){}
 const can=file&&navigator.canShare&&navigator.canShare({files:[file]});$("#ish").hidden=!can;$("#ish").onclick=()=>navigator.share({files:[file]}).catch(()=>{});
 const dl=DL&&await Promise.race([DL,new Promise(f=>setTimeout(()=>f(null),1500))]);$("#idl").hidden=!!DL&&!dl;
 $("#idl").onclick=async()=>{if(dl){try{await dl.save({filename:fn,data:blob})}catch(e){toast("Chưa lưu được, hãy nhấn giữ vào ảnh")}return}const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();a.remove()};$("#di").showModal()}
$("#icl").onclick=()=>$("#di").close();

/* ---------- chia sẻ ---------- */
$("#su").textContent=SITE_URL;$("#sf").href="https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(SITE_URL);
document.addEventListener("click",e=>{if(e.target.closest(".shr"))$("#ds").showModal()});
if(!SITE_URL)document.head.insertAdjacentHTML("beforeend","<style>.shr{display:none!important}</style>");
$("#sl").onclick=()=>{$("#ds").close();copy(SITE_URL,"Đã sao chép link")};
$("#si").onclick=()=>{$("#ds").close();copy(LOIMOI+" "+SITE_URL,"Đã sao chép lời mời")};
$("#sx").onclick=()=>$("#ds").close();
/* sang Zalo rồi quay lại mà trang bị tải lại: hiện lại kết quả, không bắt làm lại từ đầu */
try{const x=JSON.parse(sessionStorage.getItem("kb_res")||"null");if(x&&Date.now()-x.at<36e5&&!location.hash&&x.r.ans.every(a=>BANK[a[0]]))setTimeout(()=>result(x.r,grade(x.r.ans)),0)}catch(e){}
