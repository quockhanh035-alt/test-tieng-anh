/* ---------- mã kết quả ---------- */
const sum=b=>{let h=0x811c;for(const x of b){h^=x;h=(h*0x0193+0x2b)&0xffff}return h};
/* Mã KB3 (từ 20/12/2026), dài khoảng 40 ký tự. Cả bài nén thành một con số lớn rồi viết bằng 64 chữ cái:
   bản thang điểm, số câu, đã làm những câu nào (xếp theo số câu, mất thứ tự làm), đúng sai và chọn gì ở từng câu, combo, phút, ngày. Tên nằm trong tin nhắn, không nằm trong mã.
   Mã đọc lại bằng số thứ tự câu, nên thêm câu vào cuối ngân hàng không làm hỏng mã cũ. Mã KB2 cũ vẫn đọc được. */
const CHU64="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",NGAY0=Date.UTC(2026,0,1)-252e5,BANTHANG=4;
/* số cách chọn k thứ trong n thứ */
const toHop=(n,k)=>{let r=BigInt(1);if(k>n)return BigInt(0);for(let i=1;i<=k;i++)r=r*BigInt(n-k+i)/BigInt(i);return r};
const comboCua=a=>{let x=0,b=0;a.forEach(y=>{x=LADUNG(y[1])?x+1:0;b=Math.max(b,x)});return b};
/* số kiểm tra: gõ sai hay dán thiếu thì biết ngay */
const soat=(v,A,o)=>sum([v,A.length,...o,...A.flatMap(x=>[x[0]>>8,x[0]&255,x[1]])])&4095;
function pack(r){const A=r.ans.slice().sort((a,b)=>a[0]-b[0]),n=A.length;
 if(typeof BigInt==="undefined"||n>63||A.some((x,k)=>k&&x[0]===A[k-1][0]||x[1]===4))return packCu(r);
 const ngay=Math.max(0,Math.min(4095,Math.floor((r.date-NGAY0)/864e5))),o=[Math.min(63,comboCua(r.ans)),Math.max(1,Math.min(127,Math.round(r.ms/6e4))),ngay>>8,ngay&255];let N=BigInt(0);const them=(v,m)=>{N=N*BigInt(m)+BigInt(v)};
 A.forEach(([i,c],k)=>{N+=toHop(i,k+1)});A.forEach(x=>{if(x[1]>0&&x[1]<4)them(x[1]-1,3)});A.forEach(x=>them(x[1]===5?2:x[1]?1:0,3));them(ngay,4096);them(o[1],128);them(o[0],64);them(soat(BANTHANG,A,o),4096);them(n,64);them(BANTHANG,8);
 let s="";while(N>0){s+=CHU64[Number(N%BigInt(64))];N/=BigInt(64)}return "KB3-"+s}
function unpack(code){if(!/^KB3-/.test(code))return unpackCu(code);
 try{let N=BigInt(0);for(const c of code.slice(4).split("").reverse()){const v=CHU64.indexOf(c);if(v<0)return null;N=N*BigInt(64)+BigInt(v)}
  const lay=m=>{const v=Number(N%BigInt(m));N/=BigInt(m);return v},v=lay(8),n=lay(64),ks=lay(4096),combo=lay(64),phut=lay(128),ngay=lay(4096),C=[];for(let k=0;k<n;k++)C.unshift(lay(3));for(let k=n-1;k>=0;k--)C[k]=C[k]===2?5:C[k]&&lay(3)+1;
  const A=[];for(let k=n,i=BANK.length-1;k>0;k--){while(i>=0&&toHop(i,k)>N)i--;if(i<0)return null;N-=toHop(i,k);A.unshift([i,C[k-1]]);i--}
  if(!n||N!==BigInt(0)||soat(v,A,[combo,phut,ngay>>8,ngay&255])!==ks)return null;
  return {cu:v<BANTHANG,date:NGAY0+ngay*864e5+432e5,ms:phut*6e4,combo,ans:A,name:""}}catch(e){return null}}
/* tên học sinh đứng ngay trước bậc, chỉ tìm trong tin của chính mã đó (từ sau mã trước): "Lan Anh: B1, IELTS ước tính 4.5" */
const tenTrongTin=(tin,code)=>{const m=tin.slice(0,tin.indexOf(code)).split(/KB[123]-[\w-]+/).pop().match(/^.+(?=: (?:A0|A1|A2|B1|B2|C1)\b)/gm);return m?m[m.length-1].trim():""};
/* mã cũ KB1, KB2 */
function packCu(r){const nb=new TextEncoder().encode(r.name),m=Math.floor(r.date/6e4),sec=Math.min(65535,Math.round(r.ms/1000));
 const b=[4,m>>>24&255,m>>>16&255,m>>>8&255,m&255,sec>>8,sec&255,r.ans.length];r.ans.forEach(([i,c])=>{const v=i<<3|c;b.push(v>>8,v&255)});b.push(...nb);const h=sum(b);
 return "KB2-"+btoa(String.fromCharCode(h>>8,h&255,...b)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}
function unpackCu(code){try{const s=atob(code.slice(4).replace(/-/g,"+").replace(/_/g,"/")),a=[...s].map(c=>c.charCodeAt(0)),b=a.slice(2);
 if((a[0]<<8|a[1])!==sum(b)||![1,2,3,4].includes(b[0]))return null;const n=b[7],ans=[];for(let k=0;k<n;k++){const x=b[8+2*k],y=b[9+2*k];ans.push(b[0]===1?[x,y]:[(x<<8|y)>>3,y&7])}if(ans.some(x=>!BANK[x[0]]||x[1]>5))return null;
 return {cu:b[0]<4,date:((b[1]*16777216)+(b[2]<<16)+(b[3]<<8)+b[4])*6e4,ms:(b[5]<<8|b[6])*1000,ans,name:new TextDecoder().decode(new Uint8Array(b.slice(8+2*n)))}}catch(e){return null}}

/* ---------- kết quả ---------- */
const posText=(t,lv)=>{if(lv===0)return"";const f=t-CUT-lv;return lv===5?"":f<.33?"mức đầu":f<.67?"mức giữa":"mức cuối"};
const fullLv=g=>{const p=posText(g.t,g.lv);return p?`${LV[g.lv]}, ${p}`:g.lv===5?"C1 trở lên":"A0"};
function finish(){
 const r={name:S.name,date:Date.now(),ms:S.ms,ans:S.ans},g=grade(S.ans),k=key(S.name);
 const sn=store.get("kb_seen",{});sn[k]=[...new Set([...(sn[k]||[]),...S.ans.map(a=>a[0])])];if(sn[k].length>230)sn[k]=sn[k].slice(-150);store.set("kb_seen",sn);store.del("kb_cur");

 /* làm cho có: từ 40% câu trở lên vừa sai vừa bấm quá nhanh, hoặc trung bình dưới 3,5 giây một câu mà đúng chưa tới nửa. Làm nhanh mà đúng thì không sao, làm sai mà chậm cũng không sao. */
 const n=S.ans.length,dung=S.ans.filter(a=>LADUNG(a[1])).length;if((S.voi||0)>=n*.4||S.ms/n<3500&&dung<n/2)khoan(r,g);else result(r,g)}
/* tên gọi ngắn để dùng khắp trang kết quả: tên dài thì lấy hai chữ cuối (Nguyễn Thị Lan Anh thành Lan Anh), viết hoa chữ đầu */
const tenGoi=n=>{const w=n.trim().split(/\s+/).map(x=>x.charAt(0).toLocaleUpperCase("vi")+x.slice(1));let t=w.join(" ");if([...t].length>12)t=w.slice(-2).join(" ");if([...t].length>12)t=w[w.length-1];return[...t].length>13?[...t].slice(0,12).join("")+"…":t};
/* chữ trên nút luôn nằm một dòng: tên dài hoặc máy hẹp thì chữ nhỏ lại */
const motDong=t=>`font-size:min(19px,calc((100vw - 2*var(--pad) - 36px)/${em(t,800).toFixed(1)}));white-space:nowrap`;
/* mời làm lại cho đàng hoàng. Vẫn để lối xem kết quả, phòng khi đoán nhầm một em làm thật. */
function khoan(r,g){const TEN=esc(tenGoi(r.name));$("#res").innerHTML=`<section class="trg" id="r0"><h1 class="an">${TEN} làm hơi vội</h1><div class="bw"></div><section class="card"><h2>${TEN} làm hơi vội rồi 🙈</h2><p>Làm lại thật tập trung<br>để thầy chấm đúng nhất nhé!</p><button class="btn wide vangn" id="lai0">Làm lại nghiêm túc 💪</button></section><button class="link" id="van0">Vẫn xem kết quả</button></section>`;
 show("res");const w=$("#r0 .bw");board(w,"gap","one",'<div class="tx"></div>',"54,44");lay(w,words("Khoan đã!"),1.3,800);w.classList.add("nhe");keu("nham");rung([30,60,30]);$("#lai0").onclick=()=>{keu("bam");setTimeout(()=>location.reload(),260)};$("#van0").onclick=()=>result(r,g)}
/* Bạn làm tốt: chỉ khen chủ điểm làm đúng hết và vừa sức (không quá nửa bậc trên trình độ), để không khen nhầm câu đoán trúng. Ưu tiên ngữ pháp, rồi tới mỗi kỹ năng một ý. Nên ôn lại: chủ điểm vừa sức mà còn sai, dễ trước. */
const tenCD=q=>q[0]==="v"&&!/^(Cụm|Từ|Kết hợp|Tính từ|Danh từ|Động từ|Tiền tố|Dạng|Cặp)/.test(q[3])?"Từ vựng "+q[3].charAt(0).toLowerCase()+q[3].slice(1):q[3];
function tags(r,g){const M={},S0={};r.ans.forEach(([i,c])=>{const q=BANK[i],ten=tenCD(q),m=M[ten]||(M[ten]={ten,s:q[0],sai:9,B:0});S0[ten]=q[0];if(LADUNG(c))m.B=Math.max(m.B,diff(q));else m.sai=Math.min(m.sai,diff(q))});
 const L=Object.values(M),tot=L.filter(m=>m.sai===9&&m.B<=g.t+.5).sort((a,b)=>b.B-a.B),o=tot.filter(m=>m.s==="g").slice(0,2);["v","l","r"].forEach(k=>{const m=tot.find(x=>x.s===k);if(m&&o.length<4)o.push(m)});tot.forEach(m=>{if(o.length<4&&!o.includes(m))o.push(m)});
 const w=L.filter(m=>m.s==="g"&&m.sai<9).sort((a,b)=>a.sai-b.sai).slice(0,4);return{S0,o:o.map(m=>m.ten),w:w.map(m=>m.ten)}}
/* biểu tượng lưu ảnh: màn hình điện thoại có tấm ảnh bên trong, mũi tên tải xuống (thầy chê máy ảnh 📸 chưa rõ ý) */
const LUU='<span class="luu" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><rect x="5" y="1.500" width="19" height="29" rx="4.500" fill="#0B3338"/><rect x="7.500" y="5" width="14" height="20.500" rx="1.500" fill="#BFEDEE"/><circle cx="12" cy="9.800" r="2.200" fill="#FFB020"/><path d="M7.500 21l4.500-6 3.500 4 2.500-3 3.500 4.500v5h-14z" fill="#1FA58F"/></svg><svg class="mui" viewBox="0 0 32 32" fill="none"><circle cx="23.500" cy="22.500" r="8" fill="#0068FF" stroke="#fff" stroke-width="2"/><path d="M23.500 18v8M20 23l3.500 3.500 3.500-3.500" stroke="#fff" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
/* mỗi kỹ năng một màu, một hình: dùng chung cho trang kết quả và ảnh */
const KN={g:{c:"#2F74D0",n:"#DCE9FA",p:"M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19z"},v:{c:"#C9610A",n:"#FCE6D2",p:"M4 9h10v11H4zM9 5.5V4h11v11h-2.5"},l:{c:"#8348C9",n:"#ECE0F9",p:"M4 14v-2a8 8 0 0 1 16 0v2M4 14h3.5v6H4zM20 14h-3.5v6H20z"},r:{c:"#12855A",n:"#D5F2E5",p:"M12 6.5C10 5 7 4.5 3.5 4.5v14c3.5 0 6.5.5 8.5 2 2-1.5 5-2 8.5-2v-14C17 4.5 14 5 12 6.5zM12 6.5v14"}};
/* thanh kỹ năng chia 6 nấc A0 đến C1, tô tới hết nấc của học sinh và chỉ ghi bậc đó (thầy dặn 22/12). Kỹ năng chưa làm (bỏ phần nghe) thì để trống. */
const skillRows=g=>SKILLS.map(s=>[s,g.skills[s]]).map(([s,k])=>`<div class="sk" style="--kc:${KN[s].c};--kn:${KN[s].n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${KN[s].p}"/></svg><span>${SN[s]}</span><div class="nac6"><i style="width:${k?((k.lv+1)/.06).toFixed(2):0}%"></i></div><strong>${k?LV[k.lv]:"–"}</strong></div>`).join("");
/* bốn màn hình: r1 trình độ và từng kỹ năng; r2 thang đo, chọn chứng chỉ; r3 tự chạy qua từng ý rồi tới lộ trình; r4 gửi thầy, mở quà, thách đấu. tu: mở thẳng màn nào (từ Zalo quay lại thì mở r4) */
/* hộp quà 3D vẽ tay: mặt trước có ánh sáng chiếu từ góc trái trên, mặt bên tối hơn, nắp nhìn chéo, ruy băng bóng như lụa, nơ phồng có chỗ sáng chỗ tối. than và nap tách riêng để nắp bật ra khi mở */
const QUA=`<span class="hop" aria-hidden="true"><svg class="than" viewBox="0 0 160 160"><defs><linearGradient id="qf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5C86"/><stop offset="0.55" stop-color="#E4194C"/><stop offset="1" stop-color="#B00C37"/></linearGradient><radialGradient id="qfh" cx=".22" cy=".18" r=".75"><stop offset="0" stop-color="#fff" stop-opacity="0.42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="qs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C5133F"/><stop offset="1" stop-color="#6E0522"/></linearGradient><linearGradient id="qr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C98A00"/><stop offset="0.18" stop-color="#FFE680"/><stop offset="0.38" stop-color="#FFF6C4"/><stop offset="0.62" stop-color="#FFCF2E"/><stop offset="1" stop-color="#B97A00"/></linearGradient><linearGradient id="qrs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0A400"/><stop offset="1" stop-color="#7D5400"/></linearGradient><linearGradient id="qam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A0216" stop-opacity="0.55"/><stop offset="1" stop-color="#4A0216" stop-opacity="0"/></linearGradient></defs><ellipse cx="84" cy="149" rx="66" ry="9" fill="#04191C" opacity=".38"/><path d="M112 78L140 64V132L112 146z" fill="url(#qs)"/><path d="M126 71L134 67V135L126 139z" fill="url(#qrs)"/><path d="M127.5 70.3V138.3" stroke="#FFE07A" stroke-opacity=".45" stroke-width="1.2"/><rect x="22" y="78" width="90" height="68" rx="4" fill="url(#qf)"/><rect x="22" y="78" width="90" height="68" rx="4" fill="url(#qfh)"/><rect x="58" y="78" width="18" height="68" fill="url(#qr)"/><path d="M29 94Q41 90 52 94L47 136Q38 138 30 136z" fill="#fff" opacity=".16"/><path d="M23.2 82V142" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/><path d="M112 79V145" stroke="#fff" stroke-opacity=".28" stroke-width="1.4"/><path d="M22 84H112V100H22z" fill="url(#qam)"/><path d="M112 84L140 70V86L112 100z" fill="url(#qam)" opacity=".8"/><g fill="#fff"><circle cx="38" cy="128" r="2.6" opacity=".35"/><circle cx="98" cy="122" r="2.2" opacity=".3"/><circle cx="90" cy="108" r="1.5" opacity=".3"/><circle cx="132" cy="104" r="1.6" opacity=".22"/></g></svg><svg class="nap" viewBox="0 0 160 160"><defs><linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFB3C4"/><stop offset="1" stop-color="#FF5E86"/></linearGradient><linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7096"/><stop offset="1" stop-color="#D9123F"/></linearGradient><linearGradient id="ls" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CC1441"/><stop offset="1" stop-color="#8A0A2C"/></linearGradient><linearGradient id="lr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C98A00"/><stop offset="0.18" stop-color="#FFE680"/><stop offset="0.38" stop-color="#FFF6C4"/><stop offset="0.62" stop-color="#FFCF2E"/><stop offset="1" stop-color="#B97A00"/></linearGradient><radialGradient id="lb" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#FFF8D2"/><stop offset="0.55" stop-color="#FFD43B"/><stop offset="1" stop-color="#E09A00"/></radialGradient><radialGradient id="lk" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#FFF6C6"/><stop offset="1" stop-color="#F0B000"/></radialGradient></defs><path d="M16 60L44 46H146L118 60z" fill="url(#lt)"/><path d="M118 60L146 46V70L118 84z" fill="url(#ls)"/><rect x="16" y="60" width="102" height="24" rx="3" fill="url(#lf)"/><path d="M58 60H76L104 46H86z" fill="#FFE98C"/><path d="M25.8 55.1H127.8L136.2 50.9H34.2z" fill="#FFE98C"/><rect x="58" y="60" width="18" height="24" fill="url(#lr)"/><path d="M128.5 54.8L136.5 50.8V74.8L128.5 78.8z" fill="#C08600"/><path d="M20 61.6H114" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/><path d="M44 46.6H145" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/><path d="M17 83H117" stroke="#7A0626" stroke-opacity=".35" stroke-width="2"/><path d="M24 67h20" stroke="#fff" stroke-opacity=".4" stroke-width="3.5" stroke-linecap="round"/><path d="M77 57L64 79l9-3.5 3.5 9L81 58zM85 57l13 22-9-3.5-3.5 9L81 58z" fill="url(#lr)" stroke="#B07800" stroke-width="2" stroke-linejoin="round"/><path d="M81 52C61 55 37 41 48 25C57 13 74 25 81 52z" fill="url(#lb)" stroke="#B07800" stroke-width="2.5" stroke-linejoin="round"/><path d="M81 52C101 55 126 42 115 26C106 14 88 25 81 52z" fill="url(#lb)" stroke="#B07800" stroke-width="2.5" stroke-linejoin="round"/><path d="M80 50C72 44 63 37 58 31C62 39 70 46 80 50zM82 50C90 44 100 37 106 31C101 39 93 46 82 50z" fill="#B07800" opacity=".45"/><ellipse cx="55" cy="31" rx="6" ry="3.2" transform="rotate(-35 55 31)" fill="#fff" opacity=".75"/><ellipse cx="104" cy="30" rx="5" ry="2.8" transform="rotate(35 104 30)" fill="#fff" opacity=".6"/><ellipse cx="81" cy="51" rx="9.5" ry="7.5" fill="url(#lk)" stroke="#B07800" stroke-width="2.5"/><ellipse cx="78" cy="48.5" rx="3.4" ry="2.2" fill="#fff" opacity=".8"/></svg></span>`;
function result(r,g,tu){
 const TEN=tenGoi(r.name),TE=esc(TEN),tg=tags(r,g),code=pack(r);if(!THANGDO[r.thi])r.thi="CEFR";
 const best=comboCua(r.ans),ok=r.ans.filter(a=>LADUNG(a[1])).length,sec=Math.round(r.ms/1000);
 const TAY=matchMedia("(pointer:coarse)").matches,SHR=!!navigator.share&&TAY,MO=!!ZALO&&(TAY||!/zaloapp\.com/.test(ZALO)); /* SHR: bảng chia sẻ của điện thoại. MO: mở thẳng Zalo thầy; link mã QR mở trên máy tính chỉ ra trang chủ Zalo nên ẩn */
 const VE='<button class="ve" type="button" aria-label="Quay lại"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>',ZLOGO='<img class="zlogo" src="data:image/png;base64,/*LOGOZALO*/" alt="" aria-hidden="true">';
 const hang=(e,t,ct)=>`<li class="cho" data-ct="${esc(ct)}"><span class="e">${e}</span><b>${t}</b>${XEM}</li>`,the=(lop,e,t,ds)=>ds?`<section class="card ${lop} cho"><h2><span class="e">${e}</span>${t}</h2><ul class="ds">${ds}</ul></section>`:"";
 $("#res").innerHTML=`<section class="trg" id="r1"><h1 class="an">Kết quả của ${esc(r.name)}</h1><div class="bw"></div><div class="cards">
 <section class="card cho">${skillRows(g)}</section>
 <div class="st"><div class="cho">Đúng<b>0</b></div><div class="cho">Combo<b>x0</b></div><div class="cho">Thời gian<b>0:00</b></div></div></div>
 <div class="chan cho"><div class="g1">${SHR||!MO?`<button class="btn zl xanh" id="zs1">${ZLOGO}Share cho thầy Khánh</button>`:`<a class="btn zl xanh" id="zl1" href="${esc(zaloUrl())}" target="_blank" rel="noopener">${ZLOGO}Share cho thầy Khánh</a>`}</div><button class="btn wide vangn giu" id="t2" style="${motDong("Xem báo cáo của "+TEN)}"><i></i><span>Xem báo cáo của ${TE}</span></button></div></section>
 <section class="trg" id="r2" hidden><div class="top">${VE}<h1 class="an">Thang đo trình độ</h1></div>
 <div class="khung"></div>
 <div class="loc" role="radiogroup" aria-label="Chọn chứng chỉ">${Object.keys(THANGDO).map(k=>`<button type="button" role="radio" data-k="${k}" style="--nut:${THANGDO[k].nut};--chu:${THANGDO[k].chu}">${k}</button>`).join("")}</div>
 <button class="btn wide tiep giu" id="t3"><i></i><span></span></button></section>
 <section class="trg" id="r3" hidden><div class="top">${VE}</div><h1 class="an">Kết quả chi tiết và lộ trình</h1><div class="cards dl">
 <section class="card tS cho"></section>
 ${the("tA","🌟",`${TE} làm được gì ở bậc ${LV[g.lv]}?`,BH[g.lv].map(x=>hang(...x,"bac")).join(""))}
 ${the("tB","💪",`${TE} làm tốt`,tg.o.map(x=>hang(emo(x,tg.S0[x]),esc(x),"cd:"+x)).join(""))}
 ${the("tC","🔥",`${TE} nên ôn lại`,tg.w.map(x=>hang(emo(x,tg.S0[x]),esc(x),"cd:"+x)).join(""))}
 <section class="card tD cho"><h2><span class="e">🗺️</span><span id="tlo"></span></h2><ol class="lo"></ol></section>
 <div class="dan">${NV("#F4BE66",TEN)}</div></div>
 <button class="btn wide giu cho khoa" id="t4"><i></i><span></span></button></section>
 <section class="trg" id="r4" hidden><div class="top">${VE}<button class="lai giu" id="again"><i></i><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.900M20 3.500v4.800h-4.800"/></svg>Làm lại bài</span></button></div><h1 class="an">Gửi kết quả và thách bạn bè</h1><div class="bw"></div>
 <section class="card gui">${SHR||!MO?`<button class="btn zl xanh" id="zs">${ZLOGO}Share kết quả cho thầy Khánh!!!</button>`:`<a class="btn zl xanh" id="zl" href="${esc(zaloUrl())}" target="_blank" rel="noopener">${ZLOGO}Share kết quả cho thầy Khánh!!!</a>`}<div class="doi"><button class="btn sec" id="im">${LUU}Lưu ảnh kết quả</button>${SHR&&MO?`<a class="btn sec" id="zl" href="${esc(zaloUrl())}" target="_blank" rel="noopener"><span class="e vay">👋</span>Kết bạn với thầy</a>`:""}</div></section>
 <div class="o4"><span class="den" aria-hidden="true"></span><button class="qua khoa an0" id="qua" aria-label="Hộp quà"><span class="tia"></span>${QUA}<b></b></button>
 <button class="moi" hidden aria-label="Rủ bạn bè, xem tiếng Anh ai giỏi hơn"><span class="dau"><span class="mat">${NHO("#00A9B8","#fff","m1")}<b>${TE}</b></span><b class="vs">VS</b><span class="mat">${NHO("#7A2BF0","#fff","m2")}<b>Bạn bè</b></span></span><strong class="ai" aria-hidden="true">${[..."Xem tiếng Anh|ai giỏi hơn?"].map((c,i)=>c==="|"?"<br><u>&nbsp;</u>":`<i style="--i:${i}">${c===" "?"&nbsp;":c}</i>`).join("")}</strong><span class="m0">Rủ bạn bè ngay <i>👉</i></span></button></div></section>`;
 show("res");board($("#r1 .bw"),"win","up",`<div class="cua" style="font-size:min(1em,calc((100vw - 112px)/${em("Trình độ ước tính của "+r.name,600).toFixed(1)}))">Trình độ ước tính của ${esc(r.name)}</div><div class="lvl">${LV[g.lv]}</div>`,"21,18");$("#r1 .bw").classList.add("mua");tachMat($("#r1 .bw"));
 const w4=$("#r4 .bw");board(w4,"hi","one",'<div class="tx"></div>',"44,36");let cau="";const noi=t=>{cau=t;lay(w4,[[[esc(t),undefined,t]]],1.3,700);const x=w4.querySelector(".tx");if(!CALM)x.animate([{opacity:0,transform:"scale(.8)"},{opacity:1,transform:"none"}],{duration:260,easing:"cubic-bezier(.3,1.6,.5,1)"})};noi(`Cảm ơn ${TEN}!`);w4.classList.add("nhe");
 /* nhớ bài để quay lại từ Zalo không mất kết quả. tu: màn mở lại (gửi ở màn đầu thì về màn đầu, đi tiếp được) */
 const giu=(tu=4)=>{try{sessionStorage.setItem("kb_res",JSON.stringify({at:Date.now(),r,tu}))}catch(_){}};
 /* gửi xong thì hộp quà mở khóa. Chưa gửi mà chạm quà: lần đầu bảng nhắc gửi thầy, lần sau vẫn mở, không giữ học sinh lại. */
 const qua=$("#qua"),nhan=qua.querySelector("b");let gui=!!tu,lan=0;/* lời nhắc dưới hộp quà chỉ hiện sau khi học sinh chạm thử vào hộp lúc còn khóa */nhan.textContent=gui?"Mở quà 🎁":`${TEN} share với thầy Khánh để nhận quà!!!`;nhan.hidden=!gui;if(gui)qua.classList.remove("khoa");
 const daGui=()=>{if(gui)return;gui=true;qua.classList.remove("khoa");nhan.textContent="Mở quà 🎁";nhan.hidden=false;noi(`${TEN} ơi, mở quà nào!`);mood(w4,"win","up");keu("cap",5);rung([20,40,40])};
 qua.onclick=()=>{if(qua.classList.contains("mo"))return;if(!gui&&!lan++){qua.classList.remove("lac");void qua.offsetWidth;qua.classList.add("lac");const z=$("#r4 .xanh");z.classList.remove("nhac");void z.offsetWidth;z.classList.add("nhac");nhan.hidden=false;nhan.classList.add("bong");noi(`${TEN} share trước nhé!`);mood(w4,"gap","one");keu("nham");return}
  qua.classList.add("mo");keu("moc",5);rung([25,40,25,40,70]);confetti();const b=qua.getBoundingClientRect();emit(b.left+b.width/2,b.top+b.height*.4,44,{a0:0,a1:6.283,v:230,T:820,c:PAL[3],s:13,star:true});mood(w4,"win","up");noi(`${TEN} thách đấu ngay!`);setTimeout(()=>{if(!$("#r4").hidden)noi(`Ai giỏi hơn ${TEN}?`)},2600);
  /* nắp bật ra xong thì ô thách đấu nhảy ra từ trong hộp (nhỏ, đúng chỗ hộp quà) rồi phóng to phủ kín khung */
  const m=$("#r4 .moi"),o4=$("#r4 .o4"),hb=qua.querySelector(".hop").getBoundingClientRect();setTimeout(()=>{m.hidden=false;if(CALM){qua.hidden=true;o4.classList.add("mo");return}const mb=m.getBoundingClientRect(),k=Math.max(.12,hb.width*.6/mb.width);
   m.animate([{transform:`translate(${(hb.left+hb.width/2-mb.left-mb.width/2).toFixed(1)}px,${(hb.top+hb.height*.45-mb.top-mb.height/2).toFixed(1)}px) scale(${k.toFixed(3)}) rotate(-8deg)`,opacity:.3},{transform:`translate(0,${(-mb.height*.06).toFixed(1)}px) scale(1.04)`,opacity:1,offset:.72},{transform:"none",opacity:1}],{duration:620,easing:"cubic-bezier(.3,1.2,.5,1)"}).onfinish=()=>{qua.hidden=true;o4.classList.add("mo")}},CALM?0:380)};
 $("#r4 .moi").onclick=e=>{const b=e.currentTarget.getBoundingClientRect();emit(b.left+b.width/2,b.top+b.height/2,26,{a0:0,a1:6.283,v:220,T:650,c:PAL[3],s:11,star:true});keu("moi");rung([15,30,25]);moHop($("#ds"));thachDau()};
 THACH=LOIMOI.replace("{ten}",r.name).replace("{dung}",ok+"/"+r.ans.length).replace("{combo}",best);$("#diem").textContent=`${r.name}: ${ok}/${r.ans.length} câu, combo x${best}`;
 reveal(r,g,ok,r.ans.length,best,sec,tu,TEN,tg);
 const tin=()=>`Em chào thầy Khánh, em gửi kết quả test tiếng Anh ạ.\n${r.name}: ${LV[g.lv]}, IELTS ước tính ${ielts(g)}\nĐúng ${ok}/${r.ans.length}, combo x${best}, ${Math.max(1,Math.round(r.ms/6e4))} phút\n${SKILLS.filter(s=>g.skills[s]).map(s=>SN[s]+" "+LV[g.skills[s].lv]).join(", ")}\n${r.thi==="CEFR"?"":`Em muốn học ${r.thi}\n`}Mã: ${code}`;
 /* hai chỗ gửi thầy: đáy màn đầu (học sinh hay gửi ngay ở đây) và màn cuối. Cùng một cách gửi. */
 const quaZalo=m=>e=>{if(!copyNow(tin())){e.preventDefault();toast("Không sao chép được, hãy dùng nút Lưu ảnh kết quả");return}if(m)giu(m);toast("Kết bạn xong, dán tin vào khung chat nhé 💬");setTimeout(daGui,600)};
 if(MO){$("#zl").onclick=quaZalo(4);if($("#zl1"))$("#zl1").onclick=quaZalo(1)}
 /* bảng chia sẻ mở với tin đã soạn sẵn; chép tin chỉ là đường lùi khi máy không có bảng chia sẻ */
 let daChep=false,dangChup=false,boAnh=!SHR||!guiDuocAnh();
 /* hướng dẫn 3 bước nằm ở nửa trên màn hình, đúng chỗ bảng chia sẻ của điện thoại không che (thầy dặn 22/12). Tắt khi: gửi xong, đóng bảng chia sẻ, từ Zalo quay lại, hoặc chạm vào trang. */
 const chiDuong=()=>{const h=$("#hd");if(h.open)return()=>{};h.innerHTML=`<ol><li><span class="ic">${ZLOGO}</span><b>Chọn Zalo</b></li><li><span class="ic"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#BFEDEE"/><circle cx="24" cy="19" r="8.500" fill="#0E8E98"/><path d="M8.500 42a15.500 13 0 0 1 31 0a24 24 0 0 1-31 0z" fill="#0E8E98"/></svg></span><b>Chọn tên<br>thầy Khánh</b></li><li><span class="ic"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#0068FF"/><path d="M12 23.500L36 12l-7 25-6.500-9.500z" fill="#fff"/><path d="M36 12L22.500 27.500" stroke="#0068FF" stroke-width="2.200"/></svg></span><b>Bấm Gửi</b></li></ol><span class="xuongd" aria-hidden="true"><svg viewBox="0 0 40 26" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6l15 14L35 6"/></svg></span>`;
  const T=["pageshow","pointerdown"],tat=()=>{document.removeEventListener("visibilitychange",hien);T.forEach(t=>removeEventListener(t,tat,true));if(h.open)h.close()},hien=()=>{if(!document.hidden)tat()};h.showModal();document.addEventListener("visibilitychange",hien);T.forEach(t=>addEventListener(t,tat,true));return tat};
 const moShare=(d,xong)=>{const tat=chiDuong();return navigator.share(d).then(()=>{tat();xong&&xong();daGui()},e=>{tat();throw e})},hongShare=()=>{toast(daChep?"Máy chưa mở được chia sẻ. Đã chép sẵn tin, dán vào Zalo nhé":"Không mở được, hãy dùng nút Lưu ảnh kết quả");if(daChep)daGui()},thoi=e=>e.name==="AbortError"||e.name==="InvalidStateError";
 /* bấm Share (thầy dặn 22/12): máy ảnh nháy, ảnh lấy liền rơi ra, bút ghi ngày xong thì bảng chia sẻ tự mở với ảnh đó, kèm tin có mã để thầy đọc.
    Trình duyệt chỉ cho mở bảng chia sẻ trong khoảng 5 giây sau cú chạm (iPhone quá cũ thì ngắn hơn), nên hiệu ứng gói trong 2,7 giây. Quá giờ, bị chặn, hoặc học sinh đóng bảng chia sẻ: ảnh vẫn nằm đó, dưới ảnh có nút Gửi cho thầy Khánh và Kết bạn với thầy. */
 const chupGui=async m=>{if(dangChup)return;dangChup=true;const d=$("#di"),ish=$("#ish"),kb=$("#ikb");d.classList.add("chay");nhayDen();let A;
  try{A=await anhKQ(r,g,r.thi);if($("#r"+m).hidden){d.classList.remove("chay");dangChup=false;return}/* máy vẽ chậm, học sinh đã sang màn khác */ish.hidden=false;ish.className="btn zl xanh";ish.innerHTML=ZLOGO+"Gửi cho thầy Khánh";$("#idl").innerHTML=LUU+"Lưu ảnh kết quả";kb.hidden=!MO;if(MO){kb.href=zaloUrl();kb.onclick=quaZalo(0)}
   const gui=tuDong=>{const u=navigator.userActivation;if(tuDong&&u&&!u.isActive)return;moShare(boAnh?{text:tin()}:{files:[A.file],text:tin()},()=>d.close()).catch(e=>{if(thoi(e))return;if(e.name!=="NotAllowedError")boAnh=true;if(!tuDong)hongShare()})};
   ish.onclick=()=>gui(false);await moAnh(A,true);d.classList.remove("chay");dangChup=false;if(d.open)gui(true)}
  catch(e){d.classList.remove("chay");dangChup=false;if(d.open)d.close();boAnh=true;moShare({text:tin()}).catch(e=>{if(!thoi(e))hongShare()})}};
 const chiaSe=m=>()=>{giu(m);if(!SHR){copy(tin(),"Đã chép kết quả, mở Zalo rồi dán gửi thầy").then(daGui);return}daChep=copyOld(tin());if(!boAnh)return chupGui(m);moShare({text:tin()}).catch(e=>{if(!thoi(e))hongShare()})};
 if($("#zs"))$("#zs").onclick=chiaSe(4);if($("#zs1"))$("#zs1").onclick=chiaSe(1);
 $("#im").onclick=()=>{nhayDen();picture(r,g,r.thi)};giuNut($("#again"),()=>{try{sessionStorage.removeItem("kb_res")}catch(_){}location.reload()})}
const zaloUrl=()=>/^https:/.test(ZALO)?ZALO:"https://zalo.me/"+ZALO.replace(/\D/g,"");
function copyOld(t){let ok=false;const a=document.createElement("textarea");a.value=t;a.readOnly=true;a.style.cssText="position:fixed;top:0;left:0;opacity:0;font-size:16px";(document.querySelector("dialog[open]")||document.body).append(a);a.select();a.setSelectionRange(0,t.length);try{ok=document.execCommand("copy")}catch(_){}a.remove();return ok}
/* chép ngay trong cú chạm, không chờ, để trình duyệt vẫn cho mở Zalo */
function copyNow(t){const ok=copyOld(t);if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(()=>{if(!ok)toast("Không sao chép được, hãy dùng nút lưu ảnh")});return true}return ok}
async function copy(t,m){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){ok=copyOld(t)}toast(ok?m||"Đã sao chép, dán vào Zalo để gửi":"Không sao chép được, hãy dùng nút lưu ảnh")}
/* kết quả hiện dần, mỗi lúc chỉ một thứ chạy nên các tiếng không chồng lên nhau */
const LC=["#B9DADC","#8FE0B0","#FFD45E","#FF9A3C","#E5194B","#7A2BF0"];
function anim(ms,fn,end){if(CALM){fn(1);end&&end();return}const t=performance.now();(function f(){const p=Math.min(1,(performance.now()-t)/ms);fn(1-(1-p)**3);p<1?requestAnimationFrame(f):end&&end()})()}
function reveal(r,g,ok,n,best,sec,tu,TEN,tg){const TE=esc(TEN);const lv=$("#r1 .lvl"),box=[...document.querySelectorAll("#r1 .st div")],say=[v=>Math.round(ok*v)+"/"+n,v=>"x"+Math.round(best*v),v=>{const s=Math.round(sec*v);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}],rb=$("#r1 .bw"),T=["r1","r2","r3","r4"].map(x=>$("#"+x)),sk=[...document.querySelectorAll("#r1 .sk i")],wd=sk.map(e=>e.style.width);
 /* tr: màn đang mở. Hàng đợi ở màn 1: việc xong mới tới việc sau; sang màn khác thì bỏ phần còn lại và hiện hết ngay. */
 let tr=0,hang=[];const xongTr=[];
 /* điểm to ở màn thang đo (chữ số nổi khối) được chép nguyên sang thẻ đầu màn lộ trình, và lúc chuyển màn thì bay từ chỗ cũ sang chỗ mới, để hai màn cùng một kiểu chữ */
 let soAnh=null,bay=false;const DEF='<svg class="lop" width="0" height="0" aria-hidden="true"><defs><linearGradient id="bongso3" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stop-color="#fff" stop-opacity=".75"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg>';
 /* chụp nhóm số điểm đang chạy hiệu ứng ở màn thang đo (chữ số nổi khối và các sao lấp lánh quanh nó, mỗi thứ một miếng riêng), cùng khung nền, để chép sang màn lộ trình mà hiệu ứng vẫn chạy tiếp */
 const layAnh=()=>{const kh=$("#r2 .khung"),L=[...document.querySelectorAll("#r2 .hopt:not(.di) .lop.so3l,#r2 .hopt:not(.di) .lop.lapl")];let q,h;
  if(L.length){const H0=$("#r2 .hopt:not(.di)").getBoundingClientRect(),R=L.map(e=>{const p=k=>parseFloat(e.style[k]),left=H0.left+p("left"),top=H0.top+p("top"),width=p("width"),height=p("height");return{left,top,width,height,right:left+width,bottom:top+height}}),x0=Math.min(...R.map(r=>r.left)),y0=Math.min(...R.map(r=>r.top)),x1=Math.max(...R.map(r=>r.right)),y1=Math.max(...R.map(r=>r.bottom)),w=x1-x0,hh=y1-y0,pc=n=>n.toFixed(2)+"%";
   q={left:x0,top:y0,width:w,height:hh};h=L.map((e,k)=>{const c=e.cloneNode(true),r=R[k];c.style.left=pc((r.left-x0)/w*100);c.style.top=pc((r.top-y0)/hh*100);c.style.width=pc(r.width/w*100);c.style.height=pc(r.height/hh*100);return c.outerHTML}).join("")}
  else{const e=$("#r2 .thang .so3");if(!e)return null;const b=e.getBBox();if(!b.width)return null;q=e.getBoundingClientRect();h=`<svg class="lop so3l" viewBox="${b.x} ${b.y} ${b.width} ${b.height}" style="left:0;top:0;width:100%;height:100%">${e.outerHTML}</svg>`}
  return{goc:ghiNhip(L),h:DEF+h.replace(/url\(#bongso\)/g,"url(#bongso3)"),q,ti:q.width/q.height,kr:kh.getBoundingClientRect(),nen:getComputedStyle(kh).backgroundImage}};
 /* nối nhịp: ghi lại từng miếng đang ở nhịp nào (phải ghi lúc màn cũ còn hiện, ẩn đi là mất) rồi cho miếng chép sang chạy tiếp từ đúng nhịp đó */
 const ghiNhip=A=>{try{return[...A].map(a=>a.getAnimations().map(x=>({n:x.animationName,p:(x.currentTime||0)-x.effect.getTiming().delay})))}catch(_){return[]}},
  noiNhip=(G,B)=>{try{[...B].forEach((b,i)=>b.getAnimations().forEach(y=>{const x=(G[i]||[]).find(x=>x.n===y.animationName);if(x)y.currentTime=x.p+y.effect.getTiming().delay}))}catch(_){}};
 const soSvg=a=>`<span class="sog giu" style="aspect-ratio:${a.ti.toFixed(3)}">${a.h}</span>`;
 const con=k=>rb.isConnected&&tr===k,cho=(ms,f)=>CALM?f():setTimeout(f,ms),kt=(k,l,n)=>{if(!CALM&&con(k))keu(l,n)},hien=e=>{if(e&&e.classList.contains("cho")){e.classList.remove("cho");e.classList.add("hien")}};
 const tiep=()=>{if(!con(1))return;const j=hang.shift();if(j)j(nghi=>cho(nghi,tiep))};
 const no=(e,y,n,o)=>{const r=e.getBoundingClientRect();if(r.width)emit(r.left+r.width/2,r.top+r.height*y,n,{a0:0,a1:6.283,star:true,...o})};
 const het=k=>{xongTr[k]=true;if(k===3){loTrinh();T[2].classList.add("mo")}T[k-1].querySelectorAll(".cho").forEach(hien);if(k===1){lv.textContent=LV[g.lv];lv.style.setProperty("--lc",LC[g.lv]);box.forEach((e,i)=>e.querySelector("b").textContent=say[i](1));sk.forEach((e,i)=>e.style.width=wd[i])}};
 /* màn 2: vẽ thang của chứng chỉ vừa chọn, nhân vật nhảy từng chặng tới bậc của học sinh */
 /* thang đang chạy thì nút dưới xám, không giữ được; chạy xong mới sáng lên. Thang nào đã chạy trọn một lần thì lần sau hiện luôn (thầy dặn 22/12: giữ nút lúc thang đang chạy từng làm iPhone đứng hình). */
 let luot=0,nenTruoc="";const DACHIEU=new Set(),khung=$("#r2 .khung"),t3=$("#t3"),khoaT3=x=>{t3.classList.toggle("khoa",x);t3.setAttribute("aria-disabled",x)};
 const chon=(k,im)=>{const me=++luot,D=THANGDO[k],san=im||CALM||DACHIEU.has(k);r.thi=k;khoaT3(!san);document.querySelectorAll("#r2 .loc button").forEach(b=>{const on=b.dataset.k===k;b.setAttribute("aria-checked",on);b.classList.toggle("on",on)});
  T.forEach(e=>["--n1","--n2","--nut","--chu","--day"].forEach((v,i)=>e.style.setProperty(v,[...D.nen,D.nut,D.chu,D.day][i])));CK=Math.round(Math.max(250,Math.min(430,320*(khung.clientHeight-20)/Math.min(620,khung.clientWidth-16)))||260);
  /* đổi thang: hình cũ mờ đi tại chỗ trong lúc hình mới hiện lên, nền tan dần sang màu mới, không chớp trắng */
  const cuH=khung.querySelector(".hopt:not(.di)"),nenCu=cuH&&nenTruoc;if(cuH&&!im&&!CALM){cuH.classList.add("di");setTimeout(()=>cuH.remove(),200);khung.insertAdjacentHTML("afterbegin",`<i class="nk" style="background:${nenCu}"></i>`);const e=khung.firstChild;setTimeout(()=>e.remove(),420)}else khung.innerHTML="";nenTruoc=getComputedStyle(khung).backgroundImage;
  const hopt=document.createElement("div");hopt.className="hopt"+(san?" dachieu":"");hopt.innerHTML=KHUNG(k,g)+`<div class="lop nv">${NV(k==="VSTEP"?"#fff":"#F4BE66",TEN)}</div>`;khung.append(hopt);t3.classList.remove("moi0");t3.lastChild.textContent=`Xem lộ trình${k==="CEFR"?"":" "+k} của ${TEN}`;t3.style.cssText=motDong(`Xem lộ trình IELTS của ${TEN}`);
  const B=D.buoc(g),dai=B.length>6,ms=dai?210:310,v=hopt.firstChild,nv=hopt.querySelector(".nv"),nv1=nv.firstChild,ten=nv.querySelector(".ten");let o=oThang(hopt),nay=-1;
  /* đặt nhân vật ở bước i; bảng tên tự dịch ngang để không chạm mép khung */
  const dung=(x,y)=>{const X=o.ox+x*o.s,w=ten.offsetWidth/2,ph=D.tenMax?o.ox+D.tenMax*o.s:o.W-1;nv.style.transform=`translate(${px1(X)},${px1(o.oy+y*o.s)})`;ten.style.transform=`translateX(${px1(Math.max(w+1-X,Math.min(0,ph-w-X)))})`},
   dat=i=>{nay=i;dung(...B[i]);hopt.querySelectorAll("[data-b]").forEach(e=>e.classList.toggle("on",+e.dataset.b<=i));if(D.goc){const e=hopt.querySelector(".kiml");if(e)e.style.transform=`rotate(${(-120+(D.goc(g)+120)*(i+1)/B.length).toFixed(1)}deg)`}},
   xep=()=>{o=oThang(hopt);nv.style.setProperty("--s",o.s.toFixed(4));tachNac(hopt,v,k,g);if(v.classList.contains("cuoi"))tachLop(hopt,v,k,g)};
  xep();hopt.classList.add("yen");dung(B[0][0],CK+34);
  let cu=hopt.clientWidth+"x"+hopt.clientHeight;new ResizeObserver(()=>{const t=hopt.clientWidth+"x"+hopt.clientHeight;if(!hopt.clientWidth||t===cu)return;cu=t;hopt.classList.add("yen");xep();if(nay>=0)dat(nay);void hopt.offsetWidth;hopt.classList.remove("yen")}).observe(hopt);
  const tach=()=>{DACHIEU.add(k);khoaT3(false);v.classList.add("cuoi");hopt.classList.add("xong");tachLop(hopt,v,k,g);t3.classList.add("moi0")};
  if(san){dat(B.length-1);return tach()}
  void hopt.offsetWidth;hopt.classList.remove("yen");
  const b=i=>{if(me!==luot||!con(2))return;dat(i);nv1.animate([{transform:"none"},{transform:"translateY(-26%) scale(.97,1.05)",offset:.45},{transform:"translateY(0) scale(1.07,.93)",offset:.85},{transform:"none"}],{duration:ms,easing:"ease-out"});kt(2,"bac",dai?100+i:i);
   setTimeout(()=>{if(me!==luot||!con(2))return;if(i<B.length-1)return b(i+1);tach();no(nv1,.6,36,{v:170,T:760,c:PAL[1],s:12});kt(2,"bac",200+GIOT.BAC(dai?100+i:i));rung(30)},ms)};setTimeout(()=>b(0),260)};
 document.querySelectorAll("#r2 .loc button").forEach(b=>b.onclick=()=>{keu("muc");chon(b.dataset.k)});
 /* lộ trình theo chứng chỉ đã chọn và bậc hiện tại: mỗi chặng là một khóa, trong chặng có nhiều nấc điểm, bấm vào từng nấc để xem phải học gì */
 /* nút cuối màn lộ trình: xám, ghi "Xem chi tiết 2/5" tới khi mở hết các mục của lộ trình, rồi mới xanh lên và giữ được (thầy dặn 21/12). Chạm lúc còn xám thì mở mục chưa xem kế tiếp. */
 const DAXEM=new Set(),muc=()=>[...document.querySelectorAll("#r3 .lo [data-ct]")],conLai=()=>muc().filter(e=>!e.classList.contains("da")).length;
 const capNhat=()=>{const t4=$("#t4"),c=conLai(),L=muc().length,t=c?`Xem chi tiết ${L-c}/${L}`:`${TEN} đã hiểu trình độ của mình!`,cu=t4.classList.contains("khoa");t4.classList.toggle("khoa",!!c);t4.setAttribute("style",motDong(t));t4.querySelector("span").textContent=t;if(cu&&!c&&t4.classList.contains("hien")){t4.classList.remove("hien");void t4.offsetWidth;t4.classList.add("hien")}};
 /* bàn tay ở màn chào chạm mẫu hai lần vào nút Xem đang thấy trên màn (không thấy thì chạm vào nút xám) */
 const tayChi=()=>{const m=document.querySelector(".tp .cho0");if(CALM||!m||!conLai())return;const ok=e=>{const b=e.getBoundingClientRect();return b.top>60&&b.bottom<innerHeight-20},x=muc().filter(e=>!e.classList.contains("da")).map(e=>e.querySelector(".xp")).filter(e=>e&&ok(e)).pop()||$("#t4"),b=x.getBoundingClientRect(),d=document.createElement("div");d.className="tay1 tap";d.append(m.cloneNode(true));d.style.left=(b.left+scrollX+b.width/2-18)+"px";d.style.top=(b.top+scrollY+b.height/2-18)+"px";document.body.append(d);const bo=()=>{d.style.opacity=0;setTimeout(()=>d.remove(),650)};setTimeout(bo,2250);   /* chạm xong hai lần thì mờ dần rồi mới gỡ */
  addEventListener("pointerdown",bo,{once:true})};
 const loTrinh=()=>{const L=LOTRINH[r.thi],k=g.lv,d0=k<2?L.dich[3]:k<4?L.dich[4]:L.dich[5],CC=r.thi==="CEFR"?"":r.thi+" ";
  const vs=r.thi==="VSTEP"?["","","","4.0 – 5.5 điểm","6.0 – 8.0 điểm","8.5 – 10 điểm"][k]:"";$("#r3 .tS").innerHTML=`<small>${r.thi} ước tính của ${TE}</small>${soAnh?`<span class="soa" role="img" aria-label="${quyDoi(r.thi,g)}">${soSvg(soAnh)}</span>`:`<strong style="${r.thi==="CEFR"?`--so:${LC[k]}`:""}">${quyDoi(r.thi,g)}</strong>`}${vs?`<em>${vs}</em>`:""}`;T[2].classList.toggle("sang",r.thi==="VSTEP");
  $("#tlo").textContent=`Lộ trình ${CC}của ${TEN}`;
  const dinh=t=>esc(t).replace(/ ([→–+]) ?/g,"\u00a0$1\u00a0"),N=nacCuaEm(r,g);let o="",cu=null;
  N.forEach((x,i)=>{if(x.ch!==cu){cu=x.ch;o+=`<li class="cho"><i class="dgo"></i><span class="e">${cu[0]}</span><div><b>${dinh(cu[1])}</b>${gach(cu[2])}${i===0&&cu[3]?`<br><a class="btn" href="${esc(cu[3])}" target="_blank" rel="noopener">${esc(NUTLINK)}</a>`:""}</div></li>`}
   o+=`<li class="cho nho" data-ct="nac:${i}"><i class="dgo"></i><span class="e"><i></i></span><div><b>${CC}${dinh(x.ten)}</b>${x.gio?`<span class="gio">${x.gio}+ giờ</span>`:""}${XP}</div></li>`});
  if(!N.length)o=`<li class="cho" data-ct="nac:C1"><i class="dgo"></i><span class="e">${GIOI[0]}</span><div><b>${dinh(GIOI[1])}</b>${gach(GIOI[2])}</div>${XP}</li>`;
  const tong=N.reduce((a,x)=>a+x.gio,0);
  $("#r3 .lo").innerHTML=`<li class="cho" data-ct="bac"><i class="dgo"></i><span class="e">📍</span><div><b>${TE} đang ở bậc ${LV[k]}</b></div>${XP}</li>${o}<li class="cho dich0"><span class="cup"><span class="hq"></span><span class="e"><i>🏆</i></span></span><small>Đích của ${TE}</small><b>${r.thi==="CEFR"?"Bậc ":CC}${esc(d0)}</b>${tong?`<em>1 giờ mỗi ngày, khoảng ${baoLau(tong)}</em>`:""}</li>`;muc().forEach(e=>{if(DAXEM.has(r.thi+e.dataset.ct))e.classList.add("da")});capNhat()};
 /* chạm vào một mục (sau khi lộ trình chiếu xong) thì mở tấm chi tiết */
 T[2].addEventListener("click",e=>{const x=e.target.closest("[data-ct]");if(!x||e.target.closest("a")||!T[2].classList.contains("mo"))return;keu("cham");if(x.closest(".lo")){x.classList.add("da");DAXEM.add(r.thi+x.dataset.ct);capNhat()}moChiTiet(x.dataset.ct,r,g,TEN,tg)});
 const MO={
  /* màn 1: bậc đếm lên, từng kỹ năng, ba ô số, lời ghi, rồi nút */
  1(){lv.textContent=LV[0];sk.forEach(e=>e.style.width="0");const buoc=k=>{if(!con(1)||xongTr[1])return;if(k>g.lv){rb.classList.add("ok");confetti();keu("ketqua");rung([30,50,30,50,90]);no(lv,.5,46,{v:240,T:760,c:PAL[1],s:13});return cho(1300,tiep)}
    lv.textContent=LV[k];lv.style.setProperty("--lc",LC[k]);lv.classList.remove("pp");void lv.offsetWidth;lv.classList.add("pp");if(k)no(lv,.5,8+k*3,{v:90+k*16,T:520,c:PAL[1],s:10});kt(1,"bac",k);cho(k===g.lv?420:330,()=>buoc(k+1))};
   sk.forEach((e,i)=>hang.push(xong=>{if(!i)hien($("#r1 .card"));cho(i?0:160,()=>{if(xongTr[1])return;e.style.width=wd[i];cho(420,()=>{kt(1,"cap",i+1);xong(300)})})}));
   box.forEach((e,i)=>hang.push(xong=>{const b=e.querySelector("b");e.classList.remove("cho");e.classList.add("run");anim(480,v=>b.textContent=say[i](v),()=>{e.classList.remove("run");e.classList.add("fin");if(xongTr[1])return;no(e,.5,16,{v:90,T:520,c:[["#7BE3A6","#fff","#2FBF6E"],PAL[2],PAL[1]][i]});kt(1,"cap",i+1);xong(340)})}));
   hang.push(xong=>{het(1);kt(1,"vao");sanAnh(r,g,700);xong(0)});cho(350,()=>buoc(0))},
  2(){chon(r.thi,xongTr[2]);xongTr[2]=true},
  /* màn 3: tự chạy từ trên xuống, chậm vừa đủ đọc, nhân vật nhảy tới từng ý và trang tự kéo theo. Khóa cuộn tới khi chạy xong, rồi nút mới hiện. */
  3(){if(CALM)return het(3);loTrinh();const t4=$("#t4"),E=[...T[2].querySelectorAll(".dl .cho")],dan=$("#r3 .dan"),dl=$("#r3 .dl"),khoa=e=>{if(con(3)&&!xongTr[3]&&e.cancelable)e.preventDefault()};let n=0;T[2].classList.add("dangchay");T[2].classList.remove("mo");t4.classList.remove("moi0");
   ["touchmove","wheel"].forEach(t=>T[2].addEventListener(t,khoa,{passive:false}));
   /* trang chỉ trôi xuống, không bao giờ nhích lên: đích cuộn chỉ tăng, một vòng lặp duy nhất trôi êm tới đích (chậm dần), ý mới tới thì đích dời xuống tiếp chứ không chạy lại từ đầu */
   let muc=scrollY,dang=0,tha=false;const keo=y=>{if(tha)return;muc=Math.max(muc,Math.min(y,document.documentElement.scrollHeight-innerHeight));if(dang)return;dang=1;let t0=performance.now(),cu=-1,dung=0;requestAnimationFrame(function f(t){const d=muc-scrollY;
     /* dừng khi đã tới nơi (iPhone làm tròn vị trí cuộn nên không đòi khớp từng nửa điểm ảnh), khi trang không nhúc nhích nữa, hoặc khi học sinh tự cuộn lúc đã chiếu xong: không bao giờ giữ trang ở đáy */
     if(tha||!con(3)||d<1.5){dang=0;return}if(Math.abs(scrollY-cu)<.1){if(++dung>6){dang=0;return}}else dung=0;cu=scrollY;scrollTo(0,scrollY+Math.max(1,d*(1-Math.exp(-Math.min(50,t-t0)/170))));t0=t;requestAnimationFrame(f)})};
   ["touchstart","wheel","keydown"].forEach(t=>T[2].addEventListener(t,()=>{if(xongTr[3])tha=true},{passive:true}));
   /* tới đích: hào quang mở ra sau cúp, giấy màu và sao phun lên từ chính cái cúp, ba đợt nhỏ dần */
   const cup=e=>{const c=e.querySelector(".cup");kt(3,"moc",10);rung([30,40,30,40,90]);[0,260,560,950].forEach((d,k)=>setTimeout(()=>{if(!con(3))return;const q=c.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height*.42;emit(x,y,[46,30,24,18][k],{a0:3.5,a1:5.92,v:[270,220,180,150][k],T:1500,g:210,c:PAL[k%2?1:3],s:13});emit(x,y,[22,12,10,8][k],{a0:0,a1:6.283,v:150,T:900,g:30,c:PAL[1],s:12,star:true})},d))};
   const b=i=>{if(!con(3)||xongTr[3])return;if(i===E.length){setTimeout(()=>{if(!con(3))return;xongTr[3]=true;T[2].classList.remove("dangchay");T[2].classList.add("mo");hien(t4);kt(3,"vao");keo(1e6);t4.classList.add("moi0");setTimeout(()=>{if(con(3))tayChi()},900)},1900);return}
    const e=E[i],the=e.matches("section"),so=e.matches(".tS"),lo=!!e.closest(".lo"),dich=e.matches(".dich0");hien(e);const q=e.getBoundingClientRect(),c=dl.getBoundingClientRect();
    if(so||dich)dan.classList.remove("co");else{dan.style.transform=`translate(0,${(q.top-c.top+(the?12:Math.min(40,q.height/2)-18)).toFixed(0)}px)`;dan.classList.add("co");dan.firstChild.animate([{transform:"none"},{transform:"translateY(-13px) scale(.96,1.06)",offset:.4},{transform:"translateY(0) scale(1.08,.92)",offset:.78},{transform:"none"}],{duration:520,easing:"ease-out"})}
    if(so)no(e,.55,30,{v:170,T:760,c:PAL[1],s:12});else if(!the&&!dich)no(e.querySelector(".e"),.5,lo?14:7,{v:lo?90:56,T:520,c:PAL[lo?1:0],s:9});
    if(dich)cup(e);else kt(3,so?"dung":the?"muc":"bac",so?4:the?1:lo?106+n++:100+(i%6));/* điểm nhìn: đáy ý vừa hiện nằm ở khoảng 70% màn hình (thẻ mới thì lấy đáy tiêu đề thẻ), cúp đích nằm giữa màn */const h=the&&!so?e.querySelector("h2").getBoundingClientRect():q;keo(scrollY+(dich?q.top+q.height/2-innerHeight*.5:h.bottom-innerHeight*.7));setTimeout(()=>b(i+1),so?1500:the?800:e.matches(".nho")?620:lo?1250:950)};
   /* chuyển màn: khung nền của thang đo thu lại vào thẻ đầu, nhóm số điểm thu nhỏ bay theo vào chỗ của nó. Chỉ dịch và co (máy không phải vẽ lại), nhịp đập chạy tiếp đúng chỗ đang dở nên không khựng lúc đổi.
      Tắt hiệu ứng trồi lên của màn trước khi đo: từng đo lúc màn còn lệch 26 điểm nên số hạ cánh xong lại nhảy một cái. */
   const tS=$("#r3 .tS"),dich=tS.querySelector(".soa .sog");if(!bay||!dich)return cho(450,()=>b(0));bay=false;T[2].style.animation="none";
   tS.classList.remove("cho");const nr=dich.getBoundingClientRect(),tr=tS.getBoundingClientRect(),o=soAnh.q,K=soAnh.kr,TG=680,EZ="cubic-bezier(.45,0,.15,1)",chay={duration:TG,easing:EZ,fill:"both"};
   const nen=document.createElement("div");nen.className="bay bayn";Object.assign(nen.style,{left:px1(K.left),top:px1(K.top),width:px1(K.width),height:px1(K.height),backgroundImage:soAnh.nen});
   const f=document.createElement("div");f.className="bay";f.innerHTML=soSvg(soAnh);Object.assign(f.style,{left:px1(o.left),top:px1(o.top),width:px1(o.width),height:px1(o.height)});document.body.append(nen,f);dich.style.visibility="hidden";noiNhip(soAnh.goc,f.querySelectorAll(".so3l,.lapl"));
   [...tS.children].forEach(e=>{if(!e.contains(dich))e.animate([{opacity:0},{opacity:0,offset:.6},{opacity:1}],{duration:TG+160,fill:"backwards"})});
   const tD=`translate(${px1(tr.left-K.left)},${px1(tr.top-K.top)}) scale(${(tr.width/K.width).toFixed(4)},${(tr.height/K.height).toFixed(4)})`;nen.animate([{transform:"none"},{transform:tD}],chay);nen.animate([{opacity:1},{opacity:1,offset:.7},{opacity:0}],{duration:TG+120,fill:"both"});tS.animate([{opacity:0},{opacity:0,offset:.45},{opacity:1,offset:.72},{opacity:1}],{duration:TG+120});
   f.animate([{transform:"none"},{transform:`translate(${px1(nr.left-o.left)},${px1(nr.top-o.top)}) scale(${(nr.width/o.width).toFixed(4)})`}],chay).onfinish=()=>{noiNhip(ghiNhip(f.querySelectorAll(".so3l,.lapl")),dich.querySelectorAll(".so3l,.lapl"));dich.style.visibility="";requestAnimationFrame(()=>f.remove())};/* không trả lại hiệu ứng trồi ở đây: trả lại là nó chạy lại, cả màn tụt 26 điểm rồi trồi lên lần nữa */setTimeout(()=>nen.remove(),TG+180);cho(TG+60,()=>b(0))},
  /* màn 4: bảng cảm ơn, nháy mắt, rồi đưa hộp quà ra */
  4(){const w=$("#r4 .bw"),q=$("#qua"),dua=()=>{q.classList.remove("an0");q.classList.add("ra")};sanAnh(r,g,2600);if(xongTr[4])return dua();xongTr[4]=true;cho(620,()=>{if(con(4))nhayMat(w)});cho(1500,()=>{if(!con(4))return;mood(w,"win","up");dua();kt(4,"vao");rung(20)})}};
 const mo=k=>{if(tr===1)het(1);if(tr===3)het(3);hang=[];luot++;tr=k;T.forEach((e,i)=>{e.style.animation="";e.hidden=i!==k-1});scrollTo(0,0);fitAll();if(k===1&&xongTr[1])return;if(k===3&&xongTr[3]){xongTr[3]=false;T[2].querySelectorAll(".hien").forEach(e=>{e.classList.remove("hien");e.classList.add("cho")})}MO[k]()};
 giuNut($("#t2"),()=>{keu("canh");mo(2)});giuNut(t3,()=>{keu("canh");soAnh=layAnh();bay=!!soAnh;mo(3)},()=>!t3.classList.contains("khoa"));giuNut($("#t4"),()=>{keu("vao");mo(4)},()=>!conLai());{let xam=false;$("#t4").addEventListener("pointerdown",()=>{xam=conLai()>0});$("#t4").addEventListener("pointerup",()=>{const x=xam&&tr===3&&muc().find(e=>!e.classList.contains("da"));xam=false;if(x&&T[2].classList.contains("mo"))x.click()})}document.querySelectorAll("#res .ve").forEach((b,i)=>b.onclick=()=>{keu("cham");mo(i+1)});
 /* sốt ruột thì chạm vào màn 1: hiện hết ngay */
 $("#r1").onclick=e=>{if(!xongTr[1]&&!e.target.closest("button")){hang=[];het(1);if(rb.classList.contains("ok"))keu("cham");else{rb.classList.add("ok");confetti();keu("ketqua")}}};
 if(CALM||tu)[1,2,3].forEach(k=>het(k));mo(tu||1)}
/* nút phải bấm giữ: màu dâng dần trong 1,2 giây theo đúng ngón tay, tiếng leo tám nấc, thả sớm thì tụt về. Bàn phím và máy đọc màn hình: bấm thường là được. */
/* i là lớp màu đầy đủ (mặt và chân nút), chỉ mở dần từ trái sang bằng clip-path, nên chân nút đổi màu cùng mặt nút. xuong: lúc vừa đặt tay; som: thả sớm thì làm gì thay cho lời nhắc */
function giuNut(b,xong,duoc=()=>true,{xuong,som}={}){let t0=0,n=0;const i=b.querySelector("i"),dat=(p,mem)=>{i.style.transition=mem?"clip-path .28s ease-out":"none";i.style.clipPath=`inset(0 ${(100-p*100).toFixed(2)}% 0 0)`};
 const bo=()=>{if(!t0)return;t0=0;b.classList.remove("dang");dat(0,true);keu("tha");som?som():toast("Giữ lâu hơn một chút nhé")};
 const bat=e=>{if(t0||e.button>0||!duoc())return;xuong&&xuong();t0=performance.now();n=0;b.classList.add("dang");(function f(){if(!t0)return;const p=Math.min(1,(performance.now()-t0)/1200),k=Math.min(8,1+Math.floor(p*8));dat(p);if(k>n){n=k;keu("giu",n);rung(8)}if(p<1)return requestAnimationFrame(f);t0=0;b.classList.remove("dang");rung([20,30,60]);xong();dat(0)})()};
 b.addEventListener("pointerdown",bat);["pointerup","pointercancel","pointerleave"].forEach(t=>b.addEventListener(t,bo));b.addEventListener("touchstart",e=>{if(e.cancelable)e.preventDefault()},{passive:false});b.addEventListener("click",e=>{if(e.detail===0&&!t0&&(duoc()||!e.isTrusted))xong()})}
function confetti(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=["#FFD978","#fff","#17474C","#F59CA6"];for(let i=0;i<48;i++){const e=document.createElement("i");e.className="cf";e.style.cssText=`left:${Math.random()*93}vw;background:${c[i%4]};animation-duration:${.9+Math.random()*.7}s;animation-delay:${Math.random()*.2}s`;document.body.append(e);setTimeout(()=>e.remove(),2200)}}

const DL=window.claude&&window.claude.use?window.claude.use("downloads").catch(()=>null):null;
/* nháy đèn, kêu tách */
const nhayDen=()=>{keu("chup");rung(20);const f=$("#flash");f.classList.remove("go");void f.offsetWidth;f.classList.add("go")};
/* máy có gửi được tệp ảnh qua bảng chia sẻ không */
const guiDuocAnh=()=>{try{return !!navigator.canShare&&navigator.canShare({files:[new File(["a"],"a.png",{type:"image/png"})],text:"a"})}catch(e){return false}};
/* ảnh vẽ một lần rồi giữ lại (đổi chứng chỉ thì vẽ lại), vẽ trước lúc học sinh rảnh tay để bấm Share là có ngay */
let ANHCU={};const anhKQ=(r,g,thi)=>{const k=[r.date,r.name,thi].join("|");if(ANHCU.k!==k){const a=ANHCU={k,p:veAnh(r,g,thi)};a.p.catch(()=>{if(ANHCU===a)ANHCU={}})}return ANHCU.p};
const sanAnh=(r,g,ms)=>{if(navigator.share)setTimeout(()=>anhKQ(r,g,r.thi).catch(()=>{}),ms)};
/* ảnh kết quả như tấm phim lấy liền thật: giấy hơi ngà có thớ, ảnh lõm vào khung, màu ngả ấm, góc tối nhẹ, vệt bóng lướt chéo. Phần trắng bên dưới ghi ngày bằng nét bút. */
async function veAnh(r,g,thi){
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
 sk.forEach((s,k)=>{const y=820+74+k*94,K=KN[s];rr(116,y-32,64,64,18,K.c);x.save();x.translate(127,y-21);x.scale(1.75,1.75);x.strokeStyle="#fff";x.lineWidth=2.4;x.stroke(new Path2D(K.p));x.restore();T(SN[s],202,y+13,38,600,"#0B3338");for(let n=0;n<6;n++)rr(400+n*72.7,y-15,66.5,30,8,n<=g.skills[s].lv?K.c:K.n);rr(856,y-30,108,60,20,K.c);T(LV[g.skills[s].lv],910,y+15,40,800,"#fff","center")});
 x.restore();
 /* ánh màu phim, góc tối, mép lõm, vệt bóng */
 x.save();x.beginPath();x.rect(80,92,920,1240);x.clip();x.fillStyle="rgba(255,196,110,.1)";x.fillRect(80,92,920,1240);const toi=x.createRadialGradient(540,690,420,540,710,940);toi.addColorStop(0,"rgba(0,20,30,0)");toi.addColorStop(1,"rgba(0,20,30,.42)");x.fillStyle=toi;x.fillRect(80,92,920,1240);
 [[80,92,80,132,.42],[80,92,112,92,.3],[1000,92,976,92,.2],[80,1332,80,1314,.14]].forEach(([a,b,d,e,m])=>{x.fillStyle=gr(a,b,d,e,[[0,`rgba(0,0,0,${m})`],[1,"rgba(0,0,0,0)"]]);x.fillRect(80,92,920,1240)});
 x.fillStyle=gr(80,92,820,1100,[[0,"rgba(255,255,255,.34)"],[.3,"rgba(255,255,255,.1)"],[.46,"rgba(255,255,255,.02)"],[.47,"rgba(255,255,255,0)"]]);x.fillRect(80,92,920,1240);x.restore();x.strokeStyle="rgba(255,255,255,.95)";x.lineWidth=4;x.strokeRect(77,89,926,1246);x.strokeStyle="rgba(70,55,25,.2)";x.lineWidth=2;x.strokeRect(79,91,922,1242);
 const ngay=dstr(r.date),chuaghi=c.toDataURL("image/jpeg",.93);x.save();x.translate(540,1590);x.rotate(-.035);x.font='150px But,cursive';x.textAlign="center";x.fillStyle="#22345C";x.fillText(ngay,0,0);x.restore();
 const url=c.toDataURL("image/png"),blob=await new Promise(f=>c.toBlob(f,"image/png")),fn="ket-qua-tieng-anh-"+LV[g.lv]+".png";
 let file=null;try{file=new File([blob],fn,{type:"image/png"})}catch(e){}return{url,chuaghi,blob,file,fn,ngay}}
/* nút Lưu ảnh kết quả ở màn cuối */
async function picture(r,g,thi){const A=await anhKQ(r,g,thi),{file}=A,ish=$("#ish");ish.className="btn";ish.textContent="Chia sẻ ảnh";ish.hidden=!(file&&navigator.canShare&&navigator.canShare({files:[file]}));ish.onclick=()=>navigator.share({files:[file]}).catch(()=>{});$("#ikb").hidden=true;$("#idl").innerHTML=LUU+"Lưu ảnh về máy";moAnh(A)}
/* mở khung ảnh: ảnh rơi ra, sáng dần, bút ghi ngày từng nét; viết xong thì thay bằng ảnh đã có ngày, để nhấn giữ lưu ảnh cũng đủ. nhanh: bản gọn khi bấm Share. Xong việc mới trả về. */
async function moAnh({url,chuaghi,blob,fn,ngay},nhanh){const d=$("#di"),anh=$("#shot"),nv=$("#nviet"),me=moAnh.lan=(moAnh.lan||0)+1,T0=nhanh?750:1500;
 anh.src=CALM?url:chuaghi;nv.innerHTML="";d.classList.toggle("nhanh",!!nhanh);
 const luu=dl=>{$("#idl").hidden=!!DL&&!dl;$("#idl").onclick=async()=>{if(dl){try{await dl.save({filename:fn,data:blob})}catch(e){toast("Chưa lưu được, hãy nhấn giữ vào ảnh")}return}const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=fn;document.body.append(a);a.click();a.remove()}};
 luu(DL&&await Promise.race([DL,nghi(1500).then(()=>null)]));if(!CALM)await Promise.all([nghi(nhanh?160:240),Promise.race([anh.decode?anh.decode().catch(()=>{}):0,nghi(500)])]);
 moHop(d);if(CALM)return;nv.style.fontSize=anh.clientWidth*150/1080+"px";nv.innerHTML=[...ngay].map((k,i)=>`<i style="animation-delay:${T0+i*150}ms">${k}</i>`).join("");
 const dong=new Promise(r=>d.addEventListener("close",r,{once:true}));dong.then(()=>{if(me===moAnh.lan)imHu()});setTimeout(()=>{if(d.open&&me===moAnh.lan)keu("viet")},T0);
 await Promise.race([dong,nghi(T0+ngay.length*150+(nhanh?120:500))]);if(me!==moAnh.lan||!d.open)return;anh.src=url;nv.innerHTML=""}

/* ---------- chia sẻ ---------- */
/* Rủ bạn bè: hiện mã QR và mở luôn bảng chia sẻ của máy trong cùng cú chạm. Máy không có bảng chia sẻ thì chép lời mời. */
let THACH="";
function thachDau(){const t=THACH+" "+SITE_URL;if(navigator.share&&matchMedia("(pointer:coarse)").matches)navigator.share({text:t}).catch(e=>{if(e.name!=="AbortError"&&e.name!=="InvalidStateError")copy(t,"Đã chép lời thách đấu")});else copy(t,"Đã chép lời thách đấu, dán để gửi")}
$("#si").onclick=()=>{keu("bam");thachDau()};
/* sang Zalo rồi quay lại mà trang bị tải lại: hiện lại kết quả, không bắt làm lại từ đầu */
try{const x=JSON.parse(sessionStorage.getItem("kb_res")||"null");if(x&&Date.now()-x.at<36e5&&!location.hash&&x.r.ans.every(a=>BANK[a[0]]))setTimeout(()=>result(x.r,grade(x.r.ans),x.tu||4),0)}catch(e){}
