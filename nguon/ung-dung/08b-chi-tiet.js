/* ---------- tấm chi tiết của màn lộ trình: làm được gì, từng chủ điểm, từng nấc ----------
   Không dùng AI và không gọi máy chủ: mọi lời khuyên ghép từ bài làm của chính học sinh và chữ thầy viết trong cau-hinh.js. */
/* nút Xem ở lộ trình: nút vàng có chữ, xem rồi thì nhạt đi và có dấu ✓ */
/* mọi chữ ở lộ trình và tấm chi tiết là gạch đầu dòng, mỗi dòng một ý thật ngắn, cách nhau bằng dấu | trong cau-hinh.js. Thầy cấm đoạn văn câu dài (22/12). */
const gach=t=>t.split("|").map(x=>`<span class="gd">${esc(x)}</span>`).join("");
/* mẹo ngữ pháp viết thành câu thì tách mỗi câu một gạch */
const tachCau=t=>t.replace(/\.\s*$/,"").replace(/([.?!]) +/g,(m,d)=>(d==="."?"":d)+"|");
const XP='<span class="xp">Xem</span>';
const XEM='<svg class="xem" viewBox="0 0 12 20" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l6 7-6 7"/></svg>';
const KNN={...KN,n:{c:"#D6336C",n:"#FBE0EA",p:"M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zM6 11.500a6 6 0 0 0 12 0M12 17.500V21"},w:{c:"#0E7F8A",n:"#D3F1F3",p:"M5 4h14v16H5zM8.500 9h7M8.500 12.500h7M8.500 16h4"}},TENKN={...SN,n:"Nói",w:"Viết"};
/* các nấc còn phải qua, mỗi nấc GIONAC giờ. Bỏ qua nấc lẻ ở quá gần, vì bài test sai số cỡ nửa bậc */
function nacCuaEm(r,g){const L=LOTRINH[r.thi],k=g.lv,x=Math.max(k,Math.min(k+.95,g.t-CUT));if(k>4)return[];const tran=k<2?(r.thi==="IELTS"?4.67:4):5;
 const R=MOCDO[r.thi].filter(m=>m[0]>x&&m[0]<=tran&&!(m[0]%1&&m[0]-x<.25));
 return R.map(([v,ten])=>({v,ten,gio:GIONAC,ch:v<=2?NEN:v<=3?TIEN:v<(r.thi==="IELTS"?5:4.1)?L.thi:L.cao}))}
/* đổi giờ ra thời gian nói cho dễ hình dung, mỗi ngày 1 giờ */
const baoLau=h=>{const m=Math.round(h/30),n=Math.round(m/6)/2;return m<12?m+" tháng":n%1?Math.floor(n)+" năm rưỡi":n+" năm"};
/* kỹ năng thấp nhất, chỉ nêu khi thấp hơn hẳn, vì mỗi kỹ năng chỉ có vài câu */
const yeuNhat=g=>{const L=SKILLS.filter(s=>g.skills[s]).sort((a,b)=>g.skills[a].t-g.skills[b].t);return L.length>1&&g.skills[L[L.length-1]].t-g.skills[L[0]].t>=.6?L[0]:""};
const TENIELTS={g:"Grammar",v:"Vocabulary",l:"Listening",r:"Reading",n:"Speaking",w:"Writing"};
const dongCT=(k,t,nhan="",T=TENKN)=>`<li style="--kc:${KNN[k].c};--kn:${KNN[k].n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${KNN[k].p}"/></svg><div><b>${T[k]}${nhan?` <em>${nhan}</em>`:""}</b>${gach(t)}</div></li>`;
/* một câu đã làm, viết lại thành câu hoàn chỉnh, kèm nghĩa và mẹo */
function cauCT(i,c,TE){const q=BANK[i],k=q[4],ok=LADUNG(c),en=t=>`<span lang="en">${t}</span>`,dam=t=>`<mark>${esc(t)}</mark>`;let h="";
 if(k==="gap"||k==="drag"){const A=k==="gap"?[q[6][0]]:q[6][0];let n=0;h=en(q[5].split("___").map((p,j,L)=>esc(p)+(j<L.length-1?dam(A[n++]||""):"")).join(""))}
 else if(k==="err")h=en(q[5].split(/(\[[^\]]*\])/).map(p=>p[0]==="["?`<s>${esc(p.slice(1,-1))}</s> ${dam(q[6][0])}`:esc(p)).join(""));
 else if(k==="pic")h=`${en(dam(q[5]))} ${q[6][0]}`;
 else if(k==="mat")h=q[6].map(p=>`${en(dam(p[0]))} = ${esc(p[1])}`).join("<br>");
 else if(k==="q"){h=`${en(esc(q[5]))}<br>${en(dam(q[6][0]))}`}
 else h=en(dam(answerText(q)));
 const chon=!ok&&CHOICE[k]&&q[6][c]!==undefined?`<p class="sai">${TE} chọn: <s>${esc(q[6][c])}</s></p>`:"",them=k==="err"?q[7]:VI[i]||(k==="ord"?vnOf(q):"");
 return`<li class="${ok?"d":"s"}"><i>${ok?"✓":"✗"}</i><div><p>${h}</p>${chon}${them?`<p class="ng">${esc(them)}</p>`:""}</div></li>`}
function moChiTiet(ct,r,g,TEN,tg){const d=$("#dct"),TE=esc(TEN),D=THANGDO[r.thi],CC=r.thi==="CEFR"?"":r.thi+" ",yeu=yeuNhat(g);let dau="",than="";
 const dinhDau=(e,t,chip)=>`<span class="e">${e}</span><h2>${t}</h2>${chip?`<p>${chip}</p>`:""}`;
 if(ct==="bac"){const k=g.lv,L=["l","r","n","w"];dau=dinhDau("🌟",`Bậc ${LV[k]} làm được gì?`);/* Nói, Viết bài test không đo, nên tiêu đề tả cái bậc, không khẳng định về học sinh */
  than=`<ul class="ctk">${L.map(s=>dongCT(s,LAMDUOC[k][s])).join("")}</ul>${k<5?`<h3>Lên ${LV[k+1]}, ${TE} sẽ làm được</h3><ul class="ctk">${L.map(s=>dongCT(s,LAMDUOC[k+1][s])).join("")}</ul>`:""}`}
 else if(ct.startsWith("cd:")){const ten=ct.slice(3),A=r.ans.filter(a=>tenCD(BANK[a[0]])===ten),dg=A.filter(a=>LADUNG(a[1])).length,s=BANK[A[0][0]][0],loi=dg<A.length;dau=dinhDau(emo(ten,s),esc(ten),`${TE} đúng ${dg}/${A.length} câu`);
  const meo=s==="g"&&TIP[BANK[A[0][0]][3]];than=`<ul class="ctc">${A.map(a=>cauCT(a[0],a[1],TE)).join("")}</ul>${meo?`<div class="meo"><b>💡 Mẹo nhớ</b>${gach(tachCau(meo))}</div>`:""}${loi?`<h3>${TE} ôn thế này</h3><div class="ctp">${gach((r.thi==="IELTS"&&CACHON_IELTS[s]||CACHON[s]).join("|"))}</div>`:""}`}
 else{const N=nacCuaEm(r,g),x=ct==="nac:C1"?{v:6,ten:GIOI[1],gio:0,ch:GIOI}:N[+ct.slice(4)];if(!x)return;const ie=r.thi==="IELTS",vt=x.v===3.67?3.5:x.v===4.67?4.5:x.v,C={...CANHOC[vt],...(ie?CANHOC_IELTS[vt]:{})},T=ie?TENIELTS:TENKN,MN=ie?MOINGAY_IELTS:MOINGAY,de=DETHI[r.thi][x.v<=3?0:1],on=tg.w.filter(t=>r.ans.some(a=>tenCD(BANK[a[0]])===t&&BANK[a[0]][1]<=Math.ceil(x.v)));
  dau=dinhDau(x.ch[0],(x.v===6?"":CC)+esc(x.ten),x.gio?`${x.gio}+ giờ, khoảng ${baoLau(x.gio)}`:"");
  than=`<h3>${TE} cần học</h3><ul class="ctk">${["g","v","l","r","n","w"].map(s=>dongCT(s,C[s],s===yeu?"ưu tiên":"",T)).join("")}</ul>${on.length?`<h3>Vá trước những chỗ ${TE} vừa sai</h3><div class="ctp">${gach(on.join("|"))}</div>`:""}
  <h3>Mỗi ngày 1 giờ</h3><ul class="ctg">${MN.map(t=>`<li><b>20 phút</b> ${esc(t)}</li>`).join("")}${yeu?`<li><b>Thêm 10 phút</b> ${T[yeu]}</li>`:""}</ul>${de?`<h3>${r.thi==="CEFR"?"Luyện gì":"Đề "+r.thi}</h3><div class="ctp">${gach(de)}</div>`:""}
  <div class="meo"><b>✅ Sẵn sàng lên nấc khi</b>${gach(C.x)}</div>`}
 ["--n1","--n2"].forEach((v,i)=>d.style.setProperty(v,D.nen[i]));d.classList.toggle("sang",r.thi==="VSTEP");d.querySelector(".ctd").innerHTML=dau;d.querySelector(".cth").innerHTML=than;moHop(d);d.querySelector(".cth").scrollTop=0}
