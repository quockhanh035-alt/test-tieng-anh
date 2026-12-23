/* ---------- mở đầu ---------- */
let S=null, cur=null, t0=0;
const saved=store.get("kb_cur",null);
if(saved&&Array.isArray(saved.ans)&&saved.ans.length&&saved.ans.every(x=>BANK[x[0]])&&Date.now()-saved.at<864e5){const b=$("#resume");b.hidden=false;b.textContent=`Làm tiếp bài của ${tenGoi(String(saved.name))} (câu ${saved.ans.length+1}/${saved.total||TOTAL})`;b.onclick=()=>{S=saved;keu("bam");if(S.cur&&S.cur.v!==3)S.cur=null;try{if(S.ans.length>=N()){t0=Date.now();finish()}else leave("start",begin)}catch(e){store.del("kb_cur");location.reload()}}}
/* kết quả bài vừa xong nằm lại trong máy 7 ngày (22/12): lỡ thoát trình duyệt của Messenger, Zalo thì mở lại link là xem được. Trước đó làm xong mà chưa bấm Share rồi thoát là mất. */
const daXong=store.get("kb_kq",null);
if(daXong&&daXong.r&&Array.isArray(daXong.r.ans)&&daXong.r.ans.length&&daXong.r.ans.every(x=>BANK[x[0]])&&Date.now()-daXong.at<6048e5){const b=$("#xemkq");b.hidden=false;b.textContent=`Xem lại kết quả của ${tenGoi(String(daXong.r.name))}`;b.onclick=()=>{keu("bam");try{result(daXong.r,grade(daXong.r.ans),daXong.tu)}catch(e){store.del("kb_kq");location.reload()}}}
else store.del("kb_kq");
/* ô tên luôn trống khi mở link (thầy dặn 22/12): máy không nhớ tên người làm trước, xóa cả tên bản cũ đã lưu */
store.del("kb_name");$("#nm").value="";
$("#nm").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();enterName()}};
function press(el,fn){let y=null;el.addEventListener("touchstart",e=>{y=e.touches[0].clientY},{passive:true});el.addEventListener("touchend",e=>{if(y===null||el.disabled)return;const d=Math.abs(e.changedTouches[0].clientY-y);y=null;if(d>14)return;e.preventDefault();wake();fn()});el.addEventListener("click",fn)}
const enterName=()=>{const n=$("#nm").value.trim();if(!n)return;
 S={name:n,total:TOTAL,start:1,active:SKILLS.slice(),ans:[],ms:0,st:0,at:Date.now()};$("#nm").blur();keu("bam");show("pick")};
document.querySelectorAll(".hu").forEach((b,_,L)=>{const v=()=>L.forEach(x=>x.setAttribute("aria-pressed",huBat));v();b.onclick=()=>{huBat=!huBat;store.set("kb_hu2",huBat);v();if(huBat)keu("muc");else imHu();toast(huBat?"Đã bật hiệu ứng":"Đã tắt hiệu ứng")}});
press($("#st"),enterName);const named=()=>$("#st").disabled=!$("#nm").value.trim();["input","change","keyup","blur"].forEach(e=>$("#nm").addEventListener(e,named));addEventListener("pageshow",named);named();
/* chọn mức, rồi chọn số câu: ô vừa chạm sáng lên một nhịp rồi mới sang màn sau */
const chon=(b,fn)=>{if(chon.ban)return;chon.ban=true;keu("muc");b.classList.add("on");b.setAttribute("aria-checked","true");setTimeout(()=>{chon.ban=false;b.classList.remove("on");b.setAttribute("aria-checked","false");fn()},CALM?0:260)};
/* bốn ô mức là bốn nút giữ (thầy dặn 22/12: giữ thẳng vào ô, không thêm nút riêng). Vừa chạm thì ô sáng lên và bảng nói mức đó gồm những gì; giữ đủ thì sang màn sau; thả sớm thì ô vẫn sáng, nhãn "Giữ để chọn" lắc một cái. */
function chonMuc(b,v){const w=$("#pick .bw");if(b.getAttribute("aria-checked")==="true")return;keu("muc");document.querySelectorAll("#pk .op").forEach(x=>x.setAttribute("aria-checked",x===b));
 mood(w,["hi","listen","yay","win"][v-1],"one");w.classList.add("noib");$(".goid").hidden=false;w.querySelector(".pap").innerHTML=`<div class="bong2" role="status">${MOTA[v-1].map(([e,t])=>`<p><span>${e}</span>${t}</p>`).join("")}</div>`}
[["Mới bắt đầu",1],["Biết cơ bản",2],["Giao tiếp được",3],["Khá tốt",4]].forEach(([t,v])=>{const b=document.createElement("button");b.className="op mucb";b.type="button";b.setAttribute("role","radio");b.setAttribute("aria-checked","false");b.innerHTML=`<i></i><span class="lvb" aria-hidden="true">${[1,2,3,4].map(x=>`<i class="${x<=v?"o":""}" style="height:${x*6}px"></i>`).join("")}</span><span>${t}</span><em class="goig">👆 Giữ để chọn</em>`;
 giuNut(b,()=>{S.start=v;keu("canh");show("dai")},()=>true,{xuong:()=>chonMuc(b,v),som:()=>{[b.querySelector(".goig"),$(".goid")].forEach(g=>{g.classList.remove("lacg");void g.offsetWidth;g.classList.add("lacg")})}});$("#pk").append(b)});
document.querySelectorAll(".len button").forEach(b=>b.onclick=()=>chon(b,()=>{S.total=+b.dataset.n;leave("dai",begin)}));

/* ---------- màn chào: chữ ký, bàn tay mời chạm, bảng ngủ rồi tỉnh dậy nháy mắt, hỏi tên ----------
   Tiếng của câu nghe được tải ngay từ lúc chữ ký hiện. Phải có một cú chạm thì iPhone mới cho kêu, nên cú chạm theo bàn tay cũng là lúc mở tiếng.
   Chạm xong bảng ngủ ít nhất 0,7 giây, lâu nhất 4 giây: mạng chậm thì cứ vào, phần còn lại tải tiếp. Vào lại trong cùng phiên thì hỏi tên luôn. */
const tai=Promise.all([1,2,3,4,5].map(v=>loadPack(v).catch(()=>{})).concat(document.fonts?document.fonts.ready:[]));
const nghi=ms=>new Promise(r=>setTimeout(r,ms));
/* nháy mắt kèm tiếng "tinh" */
function nhayMat(w){mood(w,"nhay","up");keu("nhay");const r=w.querySelector(".face").getBoundingClientRect();emit(r.left+r.width*.74,r.top+r.height*.4,9,{a0:3.6,a1:6.6,v:95,T:620,c:PAL[1],s:11,star:true});setTimeout(()=>{if(w.isConnected)mood(w,"hi","one")},620)}
(async()=>{const m=$("#start"),w=m.querySelector(".bw"),pha=p=>{m.classList.remove("ky","ngu","day");if(p)m.classList.add(p)},hoi=()=>{pha();mood(w,"hi","one")};
 if(TRONGAPP)await xinRa();   // mở trong Zalo, Messenger thì xin sang Safari, Chrome trước
 let cu=false;try{cu=sessionStorage.getItem("kb_vao")==="1";sessionStorage.setItem("kb_vao","1")}catch(e){}
 if(cu||location.hash||!$("#resume").hidden||!$("#xemkq").hidden){hoi();return}   // có bài để quay lại thì bỏ màn chào, thấy nút ngay
 w.insertAdjacentHTML("beforeend",'<div class="zz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></div>');
 const ve=m.querySelector(".ck");
 if(CALM)await nghi(900);else{let qua;const cham=new Promise(r=>qua=r),T=["touchend","click","keydown"];T.forEach(t=>addEventListener(t,qua));
  await Promise.race([cham,Promise.all(ve.getAnimations?ve.getAnimations({subtree:true}).map(a=>a.finished.catch(()=>{})):[]).then(()=>nghi(1500))]);
  m.classList.add("mo");await Promise.race([cham,nghi(750)]);m.classList.remove("ky");m.classList.add("tap");await cham;T.forEach(t=>removeEventListener(t,qua));
  if(m.hidden)return;keu("cham");m.classList.remove("tap","mo");pha("ngu");await Promise.all([nghi(700),Promise.race([tai,nghi(4000)])]);
  pha("day");mood(w,"listen","dn");await nghi(300);mood(w,"win","up");w.classList.add("ok");await nghi(380);nhayMat(w);await nghi(660)}
 hoi()})();
