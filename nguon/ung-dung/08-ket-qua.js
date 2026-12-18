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

 /* làm cho có: từ 40% câu trở lên vừa sai vừa bấm quá nhanh, hoặc trung bình dưới 3,5 giây một câu mà đúng chưa tới nửa. Làm nhanh mà đúng thì không sao, làm sai mà chậm cũng không sao. */
 const n=S.ans.length,dung=S.ans.filter(a=>LADUNG(a[1])).length;if((S.voi||0)>=n*.4||S.ms/n<3500&&dung<n/2)khoan(r,g);else result(r,g)}
/* mời làm lại cho đàng hoàng. Vẫn để lối xem kết quả, phòng khi đoán nhầm một em làm thật. */
function khoan(r,g){$("#res").innerHTML=`<section class="trg" id="r0"><h1 class="an">Bạn làm hơi vội</h1><div class="bw"></div><section class="card"><h2>Bạn làm hơi vội rồi 🙈</h2><p>Làm lại thật tập trung<br>để thầy chấm đúng nhất nhé!</p><button class="btn wide vangn" id="lai0">Làm lại nghiêm túc 💪</button></section><button class="link" id="van0">Vẫn xem kết quả</button></section>`;
 show("res");const w=$("#r0 .bw");board(w,"gap","one",'<div class="tx"></div>',"54,44");lay(w,words("Khoan đã!"),1.3,800);w.classList.add("nhe");keu("nham");rung([30,60,30]);$("#lai0").onclick=()=>{keu("bam");setTimeout(()=>location.reload(),260)};$("#van0").onclick=()=>result(r,g)}
/* Bạn làm tốt: chỉ khen chủ điểm làm đúng hết và vừa sức (không quá nửa bậc trên trình độ), để không khen nhầm câu đoán trúng. Ưu tiên ngữ pháp, rồi tới mỗi kỹ năng một ý. Nên ôn lại: chủ điểm vừa sức mà còn sai, dễ trước. */
function tags(r,g){const M={},S0={};r.ans.forEach(([i,c])=>{const q=BANK[i],ten=q[0]==="v"&&!/^(Cụm|Từ|Kết hợp|Tính từ|Danh từ|Động từ|Tiền tố|Dạng|Cặp)/.test(q[3])?"Từ vựng "+q[3].charAt(0).toLowerCase()+q[3].slice(1):q[3],m=M[ten]||(M[ten]={ten,s:q[0],sai:9,B:0});S0[ten]=q[0];if(LADUNG(c))m.B=Math.max(m.B,diff(q));else m.sai=Math.min(m.sai,diff(q))});
 const L=Object.values(M),tot=L.filter(m=>m.sai===9&&m.B<=g.t+.5).sort((a,b)=>b.B-a.B),o=tot.filter(m=>m.s==="g").slice(0,2);["v","l","r"].forEach(k=>{const m=tot.find(x=>x.s===k);if(m&&o.length<4)o.push(m)});tot.forEach(m=>{if(o.length<4&&!o.includes(m))o.push(m)});
 const w=L.filter(m=>m.sai<=g.t+.75).sort((a,b)=>a.sai-b.sai).slice(0,4);return{S0,o:o.map(m=>m.ten),w:w.map(m=>m.ten)}}
/* mỗi kỹ năng một màu, một hình: dùng chung cho trang kết quả và ảnh */
const KN={g:{c:"#2F74D0",n:"#DCE9FA",p:"M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z"},v:{c:"#C9610A",n:"#FCE6D2",p:"M4 9h10v11H4zM9 5.5V4h11v11h-2.5"},l:{c:"#8348C9",n:"#ECE0F9",p:"M4 14v-2a8 8 0 0 1 16 0v2M4 14h3.5v6H4zM20 14h-3.5v6H20z"},r:{c:"#12855A",n:"#D5F2E5",p:"M12 6.5C10 5 7 4.5 3.5 4.5v14c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2v-14C17 4.5 14 5 12 6.5zM12 6.5v14"}};
const skillRows=g=>SKILLS.filter(s=>g.skills[s]).map(s=>`<div class="sk" style="--kc:${KN[s].c};--kn:${KN[s].n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${KN[s].p}"/></svg><span>${SN[s]}</span><div><i style="width:${pct(g.skills[s].t)}%"></i></div><strong>${LV[g.skills[s].lv]}</strong></div>`).join("");
/* bốn màn hình: r1 trình độ và từng kỹ năng; r2 thang đo, chọn chứng chỉ; r3 tự chạy qua từng ý rồi tới lộ trình; r4 gửi thầy, mở quà, thách đấu. tu: mở thẳng màn nào (từ Zalo quay lại thì mở r4) */
/* hộp quà 3D: mặt trước, mặt bên tối hơn, nắp có mặt trên nhìn chéo, ruy băng vòng qua hai mặt và nơ phồng; than và nap tách riêng để nắp bật ra khi mở */
const QUA=`<span class="hop" aria-hidden="true"><svg class="than" viewBox="0 0 160 160"><defs><linearGradient id="qf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF4D78"/><stop offset="1" stop-color="#D8113F"/></linearGradient><linearGradient id="qs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B30E37"/><stop offset="1" stop-color="#7E0827"/></linearGradient><linearGradient id="qr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE98F"/><stop offset="1" stop-color="#F5B800"/></linearGradient><linearGradient id="qrs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D99A00"/><stop offset="1" stop-color="#A86F00"/></linearGradient></defs><ellipse cx="84" cy="148" rx="64" ry="9" fill="#04191C" opacity=".35"/><path d="M112 78L140 64V132L112 146z" fill="url(#qs)"/><rect x="22" y="78" width="90" height="68" rx="4" fill="url(#qf)"/><path d="M126 71L134 67V135L126 139z" fill="url(#qrs)"/><rect x="58" y="78" width="18" height="68" fill="url(#qr)"/><path d="M30 86L44 86L30 120z" fill="#fff" opacity=".22"/><path d="M84 92l24 0M84 104l24 0" stroke="#fff" stroke-opacity=".14" stroke-width="3" stroke-linecap="round"/><g fill="#fff" opacity=".28"><circle cx="38" cy="132" r="3"/><circle cx="96" cy="124" r="2.5"/><circle cx="46" cy="104" r="2"/><circle cx="132" cy="96" r="2" opacity=".6"/></g><path d="M22 84H112V91H22zM112 84L140 70V77L112 91z" fill="#5E0620" opacity=".22"/></svg><svg class="nap" viewBox="0 0 160 160"><defs><linearGradient id="lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8AA6"/><stop offset="1" stop-color="#FF557D"/></linearGradient><linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF4D78"/><stop offset="1" stop-color="#E5194B"/></linearGradient><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE98F"/><stop offset="1" stop-color="#F5C400"/></linearGradient></defs><path d="M16 60L44 46H146L118 60z" fill="url(#lt)"/><path d="M118 60L146 46V70L118 84z" fill="#B50F38"/><rect x="16" y="60" width="102" height="24" rx="3" fill="url(#lf)"/><path d="M20 61.5H114" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/><path d="M58 60H76L104 46H86z" fill="#FFE27A"/><path d="M25.8 55.1H127.8L136.2 50.9H34.2z" fill="#FFE27A"/><rect x="58" y="60" width="18" height="24" fill="#F5C400"/><path d="M128.5 54.8L136.5 50.8V74.8L128.5 78.8z" fill="#C98E00"/><path d="M81 52C62 54 40 40 50 26C58 15 74 26 81 52z" fill="url(#lg)" stroke="#C98E00" stroke-width="3" stroke-linejoin="round"/><path d="M81 52C100 54 124 42 114 27C106 16 88 26 81 52z" fill="url(#lg)" stroke="#C98E00" stroke-width="3" stroke-linejoin="round"/><path d="M78 48C70 42 60 34 56 30M84 48C92 42 102 34 108 30" stroke="#C98E00" stroke-opacity=".55" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M76 56L66 76l8-3 3 8 4-23zM86 56l10 20-8-3-3 8-4-23z" fill="#F5C400" stroke="#C98E00" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="81" cy="51" rx="9" ry="7" fill="#FFE27A" stroke="#C98E00" stroke-width="3"/><ellipse cx="78.5" cy="49" rx="3" ry="2" fill="#fff" opacity=".7"/><path d="M24 66h18" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/></svg></span>`;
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
 <div class="chan cho"><button class="btn wide vangn" id="t2">Xem báo cáo chi tiết</button></div></section>
 <section class="trg" id="r2" hidden><div class="top">${VE}<h1>Thang đo trình độ</h1></div>
 <div class="khung"></div>
 <div class="loc" role="radiogroup" aria-label="Chọn chứng chỉ">${Object.keys(THANGDO).map(k=>`<button type="button" role="radio" data-k="${k}" style="--nut:${THANGDO[k].nut};--chu:${THANGDO[k].chu}">${k}</button>`).join("")}</div>
 <button class="btn wide tiep" id="t3"></button></section>
 <section class="trg" id="r3" hidden><div class="top">${VE}</div><h1 class="an">Kết quả chi tiết và lộ trình</h1><div class="cards dl">
 <section class="card tS cho"></section>
 ${the("tA","🌟",`Bậc ${LV[g.lv]} làm được gì?`,BH[g.lv].map(x=>hang(...x)).join(""))}
 ${the("tB","💪","Bạn làm tốt",tg.o.map(x=>hang(emo(x,tg.S0[x]),esc(x))).join(""))}
 ${the("tC","🔥","Nên ôn lại",tg.w.map(x=>hang(emo(x,tg.S0[x]),esc(x))).join(""))}
 <section class="card tD cho"><h2><span class="e">🗺️</span><span id="tlo"></span></h2><ol class="lo"></ol></section>
 ${NHO("#17474C","#F4BE66","dan")}</div>
 <button class="btn wide giu cho" id="t4"><i></i><span>Tôi đã hiểu trình độ của mình!</span></button></section>
 <section class="trg" id="r4" hidden><div class="top">${VE}<button class="lai giu" id="again"><i></i><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.900M20 3.500v4.800h-4.800"/></svg>Làm lại bài</span></button></div><h1 class="an">Gửi kết quả và thách bạn bè</h1><div class="bw"></div>
 <section class="card gui"><h2>Gửi kết quả cho thầy Khánh nhé 😊</h2>${SHR||!MO?`<button class="btn zl xanh" id="zs">${BONG}Gửi kết quả qua Zalo</button>`:`<a class="btn zl xanh" id="zl" href="${esc(zaloUrl())}" target="_blank" rel="noopener">${BONG}Gửi kết quả qua Zalo</a>`}<div class="doi"><button class="btn sec" id="im"><span class="e">📸</span>Lưu ảnh kết quả</button>${SHR&&MO?`<a class="btn sec" id="zl" href="${esc(zaloUrl())}" target="_blank" rel="noopener"><span class="e vay">👋</span>Kết bạn với thầy</a>`:""}</div></section>
 <div class="o4"><span class="den" aria-hidden="true"></span><button class="qua khoa an0" id="qua" aria-label="Hộp quà"><span class="tia"></span>${QUA}<b></b></button>
 <button class="moi" hidden aria-label="Rủ bạn bè, xem tiếng Anh ai giỏi hơn"><span class="m0">Rủ bạn bè</span><span class="dau">${NHO("#17474C","#fff","m1")}<b class="vs">VS</b>${NHO("#E5194B","#fff","m2")}</span><strong class="ai" aria-hidden="true">${[..."Xem tiếng Anh|ai giỏi hơn?"].map((c,i)=>c==="|"?"<br>":`<i style="--i:${i}">${c===" "?"&nbsp;":c}</i>`).join("")}</strong></button></div></section>`;
 show("res");board($("#r1 .bw"),"win","up",`<div class="cua" style="font-size:min(1em,calc((100vw - 112px)/${em("Trình độ ước tính của "+r.name,600).toFixed(1)}))">Trình độ ước tính của ${esc(r.name)}</div><div class="lvl">${LV[g.lv]}</div>`,"21,18");$("#r1 .bw").classList.add("mua");
 const w4=$("#r4 .bw");board(w4,"hi","one",'<div class="tx"></div>',"44,36");let cau="";const noi=t=>{cau=t;lay(w4,[[[esc(t),undefined,t]]],1.3,700);const x=w4.querySelector(".tx");if(!CALM)x.animate([{opacity:0,transform:"scale(.8)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.3,1.6,.5,1)"})};noi(`Cảm ơn ${r.name}!`);w4.classList.add("nhe");
 const giu=()=>{try{sessionStorage.setItem("kb_res",JSON.stringify({at:Date.now(),r}))}catch(_){}};
 /* gửi xong thì hộp quà mở khóa. Chưa gửi mà chạm quà: lần đầu bảng nhắc gửi thầy, lần sau vẫn mở, không giữ học sinh lại. */
 const qua=$("#qua"),nhan=qua.querySelector("b");let gui=tu===4,lan=0;nhan.textContent=gui?"Mở quà 🎁":"Gửi kết quả qua Zalo để mở quà";if(gui)qua.classList.remove("khoa");
 const daGui=()=>{if(gui)return;gui=true;qua.classList.remove("khoa");nhan.textContent="Mở quà 🎁";noi("Tuyệt vời! Mở quà nào");mood(w4,"win","up");keu("cap",5);rung([20,40,40])};
 qua.onclick=()=>{if(qua.classList.contains("mo"))return;if(!gui&&!lan++){qua.classList.remove("lac");void qua.offsetWidth;qua.classList.add("lac");const z=$("#r4 .xanh");z.classList.remove("nhac");void z.offsetWidth;z.classList.add("nhac");noi("Gửi kết quả trước nhé!");mood(w4,"gap","one");keu("nham");return}
  qua.classList.add("mo");keu("moc",5);rung([25,40,25,40,70]);confetti();const b=qua.getBoundingClientRect();emit(b.left+b.width/2,b.top+b.height*.4,44,{a0:0,a1:6.283,v:230,T:820,c:PAL[3],s:13,star:true});mood(w4,"win","up");noi("Quà là lời thách đấu!");
  setTimeout(()=>{qua.hidden=true;$("#r4 .moi").hidden=false},CALM?0:850)};
 $("#r4 .moi").onclick=e=>{const b=e.currentTarget.getBoundingClientRect();emit(b.left+b.width/2,b.top+b.height/2,26,{a0:0,a1:6.283,v:220,T:650,c:PAL[3],s:11,star:true});keu("moi");rung([15,30,25]);moHop($("#ds"));thachDau()};
 THACH=LOIMOI.replace("{ten}",r.name).replace("{dung}",ok+"/"+r.ans.length).replace("{combo}",best);$("#diem").textContent=`${r.name}: ${ok}/${r.ans.length} câu, combo x${best}`;
 reveal(r,g,ok,r.ans.length,best,sec,tu);
 const tin=()=>`Em chào thầy Khánh, em gửi thầy kết quả test tiếng Anh ạ.\nTên: ${r.name}\nNgày: ${dstr(r.date)}\nTrình độ (tham khảo): ${fullLv(g)}\n${r.thi==="CEFR"?"":`Em muốn theo: ${r.thi}\n`}IELTS ước tính: ${ielts(g)}\n${SKILLS.filter(s=>g.skills[s]).map(s=>SN[s]+": "+LV[g.skills[s].lv]).join(", ")}\nMã: ${code}`;
 if(MO)$("#zl").onclick=e=>{if(!copyNow(tin())){e.preventDefault();toast("Không sao chép được, hãy dùng nút Lưu ảnh kết quả");return}giu();toast("Kết bạn xong, dán tin vào khung chat nhé 💬");setTimeout(daGui,600)};
 /* bảng chia sẻ mở với tin đã soạn sẵn; chép tin chỉ là đường lùi khi máy không có bảng chia sẻ */
 if($("#zs"))$("#zs").onclick=()=>{giu();if(!SHR){copy(tin(),"Đã chép kết quả, mở Zalo rồi dán gửi thầy").then(daGui);return}const c=copyOld(tin());navigator.share({text:tin()}).then(daGui).catch(e=>{if(e.name==="AbortError"||e.name==="InvalidStateError")return;toast(c?"Máy chưa mở được chia sẻ. Đã chép sẵn tin, dán vào Zalo nhé":"Không mở được, hãy dùng nút Lưu ảnh kết quả");if(c)daGui()})};
 $("#im").onclick=()=>{keu("chup");rung(20);const f=$("#flash");f.classList.remove("go");void f.offsetWidth;f.classList.add("go");picture(r,g,r.thi)};giuNut($("#again"),()=>{try{sessionStorage.removeItem("kb_res")}catch(_){}location.reload()})}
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
  const B=D.buoc(g),ms=B.length>6?210:310,v=khung.firstChild,leo=v.querySelector(".leo"),dat=i=>{leo.style.transform=`translate(${B[i][0].toFixed(1)}px,${B[i][1].toFixed(1)}px)`;v.querySelectorAll("[data-b]").forEach(e=>e.classList.toggle("on",+e.dataset.b<=i));if(D.goc)v.querySelector(".kim").style.transform=`rotate(${(-120+(D.goc(g)+120)*(i+1)/B.length).toFixed(1)}deg)`};
  const cuoi=()=>{dat(B.length-1);v.classList.add("cuoi")};if(im||CALM)return cuoi();leo.style.transform=`translate(${B[0][0]}px,${CK+30}px)`;void leo.getBoundingClientRect();
  const b=i=>{if(me!==luot||!con(2))return;dat(i);kt(2,"bac",Math.min(5,i));setTimeout(()=>{if(me!==luot||!con(2))return;if(i<B.length-1)return b(i+1);v.classList.add("cuoi");no(v.querySelector(".leo1"),.6,36,{v:170,T:760,c:PAL[1],s:12});kt(2,"vao");rung(30)},ms)};setTimeout(()=>b(0),260)};
 document.querySelectorAll("#r2 .loc button").forEach(b=>b.onclick=()=>{keu("muc");chon(b.dataset.k)});
 /* lộ trình theo chứng chỉ đã chọn và bậc hiện tại */
 const loTrinh=()=>{const L=LOTRINH[r.thi],k=g.lv,B=k<2?[NEN,TIEN,L.thi]:k===2?[TIEN,L.thi,L.cao]:k===3?[L.thi,L.cao]:k===4?[L.cao]:[GIOI],D=L.dich[Math.max(3,k)]||"",d0=k<2?L.dich[3]:k<4?L.dich[4]:L.dich[5];
  const vs=r.thi==="VSTEP"?["","","","4.0 – 5.5 điểm","6.0 – 8.0 điểm","8.5 – 10 điểm"][k]:"";$("#r3 .tS").innerHTML=`<small>${r.thi} ước tính</small><strong style="${r.thi==="CEFR"?`--so:${LC[k]}`:""}">${quyDoi(r.thi,g)}</strong>${vs?`<em>${vs}</em>`:""}`;T[2].classList.toggle("sang",r.thi==="VSTEP");
  $("#tlo").textContent=r.thi==="CEFR"?"Lộ trình của bạn":"Lộ trình "+r.thi+" của bạn";
  const dinh=t=>esc(t).replace(/ ([→–+]) ?/g,"\u00a0$1\u00a0"),ghi=x=>B.indexOf(x)===0&&x[3]?`<br><a class="btn" href="${esc(x[3])}" target="_blank" rel="noopener">${esc(NUTLINK)}</a>`:"";
  $("#r3 .lo").innerHTML=`<li class="cho"><span class="e">📍</span><div><b>Bạn đang ở bậc ${LV[k]}</b></div></li>`+B.map(x=>`<li class="cho"><span class="e">${x[0]}</span><div><b>${dinh(x[1])}</b>${dinh(x[2])}${ghi(x)}</div></li>`).join("")+`<li class="cho dich0"><span class="cup"><span class="hq"></span><span class="e">🏆</span></span><small>Đích của bạn</small><b>${r.thi==="CEFR"?"Bậc ":r.thi+" "}${esc(d0||D)}</b></li>`};
 const MO={
  /* màn 1: bậc đếm lên, từng kỹ năng, ba ô số, lời ghi, rồi nút */
  1(){lv.textContent=LV[0];sk.forEach(e=>e.style.width="0");const buoc=k=>{if(!con(1)||xongTr[1])return;if(k>g.lv){rb.classList.add("ok");confetti();keu("ketqua");rung([30,50,30,50,90]);no(rb,.45,40,{v:230,T:700,c:PAL[1],s:12});return cho(1300,tiep)}
    lv.textContent=LV[k];lv.classList.remove("pp");void lv.offsetWidth;lv.classList.add("pp");kt(1,"bac",k);cho(k===g.lv?420:330,()=>buoc(k+1))};
   sk.forEach((e,i)=>hang.push(xong=>{if(!i)hien($("#r1 .card"));cho(i?0:160,()=>{if(xongTr[1])return;e.style.width=wd[i];cho(420,()=>{kt(1,"cap",i+1);xong(300)})})}));
   box.forEach((e,i)=>hang.push(xong=>{const b=e.querySelector("b");e.classList.remove("cho");e.classList.add("run");anim(480,v=>b.textContent=say[i](v),()=>{e.classList.remove("run");e.classList.add("fin");if(xongTr[1])return;no(e,.5,16,{v:90,T:520,c:PAL[i===0?1:i===1?2:0]});kt(1,"cap",i+1);xong(340)})}));
   hang.push(xong=>{hien($("#r1 .note"));xong(200)});hang.push(xong=>{het(1);kt(1,"vao");xong(0)});cho(350,()=>buoc(0))},
  2(){chon(r.thi,xongTr[2]);xongTr[2]=true},
  /* màn 3: tự chạy từ trên xuống, chậm vừa đủ đọc, nhân vật nhảy tới từng ý và trang tự kéo theo. Khóa cuộn tới khi chạy xong, rồi nút mới hiện. */
  3(){if(CALM)return het(3);loTrinh();const t4=$("#t4"),E=[...T[2].querySelectorAll(".dl .cho")],dan=$("#r3 .dan"),dl=$("#r3 .dl"),khoa=e=>{if(con(3)&&!xongTr[3]&&e.cancelable)e.preventDefault()};let n=0;T[2].classList.add("dangchay");t4.classList.remove("moi0");
   ["touchmove","wheel"].forEach(t=>T[2].addEventListener(t,khoa,{passive:false}));
   /* trang chỉ trôi xuống, không bao giờ nhích lên: đích cuộn chỉ tăng, một vòng lặp duy nhất trôi êm tới đích (chậm dần), ý mới tới thì đích dời xuống tiếp chứ không chạy lại từ đầu */
   let muc=scrollY,dang=0;const keo=y=>{muc=Math.max(muc,Math.min(y,document.documentElement.scrollHeight-innerHeight));if(dang)return;dang=1;let t0=performance.now();requestAnimationFrame(function f(t){const d=muc-scrollY;if(!con(3)||d<.5){dang=0;return}scrollTo(0,scrollY+Math.max(.5,d*(1-Math.exp(-Math.min(50,t-t0)/170))));t0=t;requestAnimationFrame(f)})};
   /* tới đích: hào quang mở ra sau cúp, giấy màu và sao phun lên từ chính cái cúp, ba đợt nhỏ dần */
   const cup=e=>{const c=e.querySelector(".cup");kt(3,"moc",10);rung([30,40,30,40,90]);[0,260,560,950].forEach((d,k)=>setTimeout(()=>{if(!con(3))return;const q=c.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height*.42;emit(x,y,[46,30,24,18][k],{a0:3.5,a1:5.92,v:[270,220,180,150][k],T:1500,g:210,c:PAL[k%2?1:3],s:13});emit(x,y,[22,12,10,8][k],{a0:0,a1:6.283,v:150,T:900,g:30,c:PAL[1],s:12,star:true})},d))};
   const b=i=>{if(!con(3)||xongTr[3])return;if(i===E.length){setTimeout(()=>{if(!con(3))return;xongTr[3]=true;T[2].classList.remove("dangchay");hien(t4);kt(3,"vao");keo(1e6);t4.classList.add("moi0")},1900);return}
    const e=E[i],the=e.matches("section"),so=e.matches(".tS"),lo=!!e.closest(".lo"),dich=e.matches(".dich0");hien(e);const q=e.getBoundingClientRect(),c=dl.getBoundingClientRect();
    if(so||dich)dan.classList.remove("co");else{dan.style.transform=`translate(0,${(q.top-c.top+(the?12:Math.min(40,q.height/2)-18)).toFixed(0)}px)`;dan.classList.add("co");dan.classList.remove("nhay");void dan.getBoundingClientRect();dan.classList.add("nhay")}
    if(so)no(e,.55,30,{v:170,T:760,c:PAL[1],s:12});else if(!the&&!dich)no(e.querySelector(".e"),.5,lo?14:7,{v:lo?90:56,T:520,c:PAL[lo?1:0],s:9});
    if(dich)cup(e);else kt(3,so?"dung":the?"muc":lo?"bac":"cap",so?4:the?1:lo?Math.min(5,n++):1+(i%5));/* điểm nhìn: đáy ý vừa hiện nằm ở khoảng 70% màn hình (thẻ mới thì lấy đáy tiêu đề thẻ), cúp đích nằm giữa màn */const h=the&&!so?e.querySelector("h2").getBoundingClientRect():q;keo(scrollY+(dich?q.top+q.height/2-innerHeight*.5:h.bottom-innerHeight*.7));setTimeout(()=>b(i+1),so?1500:the?800:lo?1500:1050)};cho(450,()=>b(0))},
  /* màn 4: bảng cảm ơn, nháy mắt, rồi đưa hộp quà ra */
  4(){const w=$("#r4 .bw"),q=$("#qua"),dua=()=>{q.classList.remove("an0");q.classList.add("ra")};if(xongTr[4])return dua();xongTr[4]=true;cho(620,()=>{if(con(4))nhayMat(w)});cho(1500,()=>{if(!con(4))return;mood(w,"win","up");dua();kt(4,"vao");rung(20)})}};
 const mo=k=>{if(tr===1)het(1);if(tr===3)het(3);hang=[];luot++;tr=k;T.forEach((e,i)=>e.hidden=i!==k-1);scrollTo(0,0);fitAll();if(k===1&&xongTr[1])return;if(k===3&&xongTr[3]){xongTr[3]=false;T[2].querySelectorAll(".hien").forEach(e=>{e.classList.remove("hien");e.classList.add("cho")})}MO[k]()};
 $("#t2").onclick=()=>{keu("canh");mo(2)};t3.onclick=()=>{keu("canh");mo(3)};giuNut($("#t4"),()=>{keu("vao");mo(4)});document.querySelectorAll("#res .ve").forEach((b,i)=>b.onclick=()=>{keu("cham");mo(i+1)});
 /* sốt ruột thì chạm vào màn 1: hiện hết ngay */
 $("#r1").onclick=e=>{if(!xongTr[1]&&!e.target.closest("button")){hang=[];het(1);if(rb.classList.contains("ok"))keu("cham");else{rb.classList.add("ok");confetti();keu("ketqua")}}};
 if(CALM||tu)[1,2,3].forEach(k=>het(k));mo(tu||1)}
/* nút phải bấm giữ: màu dâng dần trong 1,2 giây theo đúng ngón tay, tiếng leo tám nấc, thả sớm thì tụt về. Bàn phím và máy đọc màn hình: bấm thường là được. */
function giuNut(b,xong){let t0=0,n=0;const i=b.querySelector("i"),dat=(p,mem)=>{i.style.transition=mem?"transform .28s ease-out":"none";i.style.transform=`scaleX(${p})`};
 const bo=()=>{if(!t0)return;t0=0;b.classList.remove("dang");dat(0,true);keu("tha");toast("Giữ lâu hơn một chút nhé")};
 const bat=e=>{if(t0||e.button>0)return;t0=performance.now();n=0;b.classList.add("dang");(function f(){if(!t0)return;const p=Math.min(1,(performance.now()-t0)/1200),k=Math.min(8,1+Math.floor(p*8));dat(p);if(k>n){n=k;keu("giu",n);rung(8)}if(p<1)return requestAnimationFrame(f);t0=0;b.classList.remove("dang");rung([20,30,60]);xong();dat(0)})()};
 b.addEventListener("pointerdown",bat);["pointerup","pointercancel","pointerleave"].forEach(t=>b.addEventListener(t,bo));b.addEventListener("touchstart",e=>{if(e.cancelable)e.preventDefault()},{passive:false});b.addEventListener("click",e=>{if(e.detail===0&&!t0)xong()})}
function confetti(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=["#FFD978","#fff","#17474C","#F59CA6"];for(let i=0;i<48;i++){const e=document.createElement("i");e.className="cf";e.style.cssText=`left:${Math.random()*93}vw;background:${c[i%4]};animation-duration:${.9+Math.random()*.7}s;animation-delay:${Math.random()*.2}s`;document.body.append(e);setTimeout(()=>e.remove(),2200)}}

const DL=window.claude&&window.claude.use?window.claude.use("downloads").catch(()=>null):null;
/* ảnh kết quả như tấm phim lấy liền thật: giấy hơi ngà có thớ, ảnh lõm vào khung, màu ngả ấm, góc tối nhẹ, vệt bóng lướt chéo. Phần trắng bên dưới ghi ngày bằng nét bút. */
async function picture(r,g,thi){
 const F='"Be Vietnam Pro",sans-serif';try{await Promise.all(["400","600","800"].map(w=>document.fonts.load(w+" 40px "+F,"Trình độ A1")).concat(document.fonts.load("150px But","0")))}catch(e){}
 const c=document.createElement("canvas");c.width=1080;c.height=1720;const x=c.getContext("2d"),gr=(a,b,d,e,L)=>{const q=x.createLinearGradient(a,b,d,e);L.forEach(([p,m])=>q.addColorStop(p,m));return q},bong=(m,b,y)=>{x.shadowColor=m||"transparent";x.shadowBlur=b||0;x.shadowOffsetY=y||0};
 x.fillStyle=gr(0,0,1080,1720,[[0,"#FFFFFF"],[.5,"#FBF9F3"],[1,"#EFEBE0"]]);x.fillRect(0,0,1080,1720);for(let i=0;i<5200;i++){x.fillStyle=i%2?"rgba(120,104,70,.05)":"rgba(255,255,255,.5)";x.fillRect(i*7919%1080,i*104729%1720,2+i%3,1+i%2)}
 x.save();x.translate(80,92);x.scale(920/1080,920/1080);x.beginPath();x.rect(0,0,1080,1455);x.clip();const nen=x.createRadialGradient(540,520,60,540,700,1100);nen.addColorStop(0,"#B4E6E6");nen.addColorStop(.5,"#85CED1");nen.addColorStop(1,"#4FA3A8");x.fillStyle=nen;x.fillRect(0,0,1080,1455);
 x.save();x.translate(540,520);x.fillStyle="rgba(255,255,255,.1)";for(let k=0;k<16;k++){x.rotate(Math.PI/8);x.beginPath();x.moveTo(0,0);x.lineTo(1300,-120);x.lineTo(1300,120);x.fill()}x.restore();x.translate(0,78);
 const rr=(a,b,w,h,q,f)=>{x.beginPath();x.moveTo(a+q,b);x.arcTo(a+w,b,a+w,b+h,q);x.arcTo(a+w,b+h,a,b+h,q);x.arcTo(a,b+h,a,b,q);x.arcTo(a,b,a+w,b,q);x.fillStyle=f;x.fill()};
 const T=(s,a,b,z,w,f,al)=>{x.font=w+" "+z+"px "+F;x.fillStyle=f;x.textAlign=al||"left";x.fillText(s,a,b)};
 const fit=(s,m,z,w)=>{x.font=w+" "+z+"px "+F;while(x.measureText(s).width>m&&z>20){z-=2;x.font=w+" "+z+"px "+F}return z};
 T("Thầy Khánh IELTS",80,108,44,800,"#0B3338");
 x.strokeStyle="#0B3338";x.lineWidth=18;x.lineCap=x.lineJoin="round";[[460,-1],[620,1]].forEach(([a,d])=>{x.beginPath();x.moveTo(a,730);x.lineTo(a,786);x.lineTo(a+d*36,786);x.stroke()});
 [[80,-1],[1000,1]].forEach(([a,d])=>{x.beginPath();x.moveTo(a,470);x.quadraticCurveTo(a+d*58,470,a+d*46,372);x.stroke();x.beginPath();x.arc(a+d*46,366,18,0,7);x.fillStyle="#0B3338";x.fill()});
 bong("rgba(4,27,30,.5)",60,34);rr(80,166,920,586,56,"#D99A3C");bong();rr(80,154,920,586,56,"#F4BE66");rr(102,176,876,542,38,"#17474C");
 x.strokeStyle="#fff";x.lineWidth=11;[[478],[602]].forEach(([a])=>{x.beginPath();x.moveTo(a-22,248);x.quadraticCurveTo(a,214,a+22,248);x.stroke()});
 x.beginPath();x.moveTo(508,262);x.lineTo(572,262);x.quadraticCurveTo(566,302,540,302);x.quadraticCurveTo(514,302,508,262);x.fillStyle="#fff";x.fill();
 x.fillStyle="#F59CA6";[[428],[652]].forEach(([a])=>{x.beginPath();x.arc(a,278,14,0,7);x.fill()});
 const nt="Trình độ ước tính của "+r.name;T(nt,540,368,fit(nt,800,40,600),600,"#fff","center");
 T(LV[g.lv],540,600,250,800,"#FFD978","center");const ct=thi==="CEFR"?"IELTS":thi;T(ct+" ước tính: "+quyDoi(ct,g),540,680,38,600,"#fff","center");
 const sk=SKILLS.filter(s=>g.skills[s]),h=94*sk.length+56;bong("rgba(4,27,30,.42)",46,26);rr(80,820,920,h,40,"#fff");bong();
 sk.forEach((s,k)=>{const y=820+74+k*94,K=KN[s];rr(116,y-32,64,64,18,K.c);x.save();x.translate(127,y-21);x.scale(1.75,1.75);x.strokeStyle="#fff";x.lineWidth=2.4;x.stroke(new Path2D(K.p));x.restore();T(SN[s],202,y+13,38,600,"#0B3338");rr(400,y-17,430,34,17,K.n);rr(400,y-17,Math.max(34,430*pct(g.skills[s].t)/100),34,17,K.c);rr(856,y-30,108,60,20,K.c);T(LV[g.skills[s].lv],910,y+15,40,800,"#fff","center")});
 x.restore();
 /* ánh màu phim, góc tối, mép lõm, vệt bóng */
 x.save();x.beginPath();x.rect(80,92,920,1240);x.clip();x.fillStyle="rgba(255,196,110,.1)";x.fillRect(80,92,920,1240);const toi=x.createRadialGradient(540,690,420,540,710,940);toi.addColorStop(0,"rgba(0,20,30,0)");toi.addColorStop(1,"rgba(0,20,30,.42)");x.fillStyle=toi;x.fillRect(80,92,920,1240);
 [[80,92,80,132,.42],[80,92,112,92,.3],[1000,92,976,92,.2],[80,1332,80,1314,.14]].forEach(([a,b,d,e,m])=>{x.fillStyle=gr(a,b,d,e,[[0,`rgba(0,0,0,${m})`],[1,"rgba(0,0,0,0)"]]);x.fillRect(80,92,920,1240)});
 x.fillStyle=gr(80,92,820,1100,[[0,"rgba(255,255,255,.34)"],[.3,"rgba(255,255,255,.1)"],[.46,"rgba(255,255,255,.02)"],[.47,"rgba(255,255,255,0)"]]);x.fillRect(80,92,920,1240);x.restore();x.strokeStyle="rgba(255,255,255,.95)";x.lineWidth=4;x.strokeRect(77,89,926,1246);x.strokeStyle="rgba(70,55,25,.2)";x.lineWidth=2;x.strokeRect(79,91,922,1242);
 const ngay=dstr(r.date),chuaghi=c.toDataURL("image/jpeg",.93);x.save();x.translate(540,1590);x.rotate(-.035);x.font='150px But,cursive';x.textAlign="center";x.fillStyle="#22345C";x.fillText(ngay,0,0);x.restore();
 const url=c.toDataURL("image/png"),blob=await new Promise(f=>c.toBlob(f,"image/png")),fn="ket-qua-tieng-anh-"+LV[g.lv]+".png";
 const anh=$("#shot"),nv=$("#nviet");anh.src=CALM?url:chuaghi;nv.innerHTML="";let file=null;try{file=new File([blob],fn,{type:"image/png"})}catch(e){}
 const can=file&&navigator.canShare&&navigator.canShare({files:[file]});$("#ish").hidden=!can;$("#ish").onclick=()=>navigator.share({files:[file]}).catch(()=>{});
 const dl=DL&&await Promise.race([DL,new Promise(f=>setTimeout(()=>f(null),1500))]);$("#idl").hidden=!!DL&&!dl;
 $("#idl").onclick=async()=>{if(dl){try{await dl.save({filename:fn,data:blob})}catch(e){toast("Chưa lưu được, hãy nhấn giữ vào ảnh")}return}const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();a.remove()};await nghi(CALM?0:240);moHop($("#di"));if(CALM)return;
 /* ngày hiện dần từng nét; viết xong thì thay bằng ảnh đã có ngày, để nhấn giữ lưu ảnh cũng đủ */
 nv.style.fontSize=anh.clientWidth*150/1080+"px";nv.innerHTML=[...ngay].map((k,i)=>`<i style="animation-delay:${1500+i*150}ms">${k}</i>`).join("");const me=picture.lan=(picture.lan||0)+1;[...ngay].forEach((k,i)=>setTimeout(()=>{if($("#di").open&&me===picture.lan)keu("viet")},1500+i*150));
 setTimeout(()=>{if(me!==picture.lan)return;anh.src=url;nv.innerHTML=""},1500+ngay.length*150+500)}

/* ---------- chia sẻ ---------- */
/* Rủ bạn bè: hiện mã QR và mở luôn bảng chia sẻ của máy trong cùng cú chạm. Máy không có bảng chia sẻ thì chép lời mời. */
let THACH="";
function thachDau(){const t=THACH+" "+SITE_URL;if(navigator.share&&matchMedia("(pointer:coarse)").matches)navigator.share({text:t}).catch(e=>{if(e.name!=="AbortError"&&e.name!=="InvalidStateError")copy(t,"Đã chép lời thách đấu")});else copy(t,"Đã chép lời thách đấu, dán để gửi")}
$("#si").onclick=()=>{keu("bam");thachDau()};
/* sang Zalo rồi quay lại mà trang bị tải lại: hiện lại kết quả, không bắt làm lại từ đầu */
try{const x=JSON.parse(sessionStorage.getItem("kb_res")||"null");if(x&&Date.now()-x.at<36e5&&!location.hash&&x.r.ans.every(a=>BANK[a[0]]))setTimeout(()=>result(x.r,grade(x.r.ans),4),0)}catch(e){}
