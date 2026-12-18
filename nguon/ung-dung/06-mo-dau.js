/* ---------- mở đầu ---------- */
let S=null, cur=null, t0=0;
const saved=store.get("kb_cur",null);
if(saved&&Array.isArray(saved.ans)&&saved.ans.length&&saved.ans.every(x=>BANK[x[0]])&&Date.now()-saved.at<864e5){const b=$("#resume");b.hidden=false;b.textContent=`Làm tiếp bài của ${saved.name} (câu ${saved.ans.length+1}/${saved.total||TOTAL})`;b.onclick=()=>{S=saved;keu("bam");if(S.cur&&S.cur.v!==3)S.cur=null;try{if(S.ans.length>=N()){t0=Date.now();finish()}else leave("start",begin)}catch(e){store.del("kb_cur");location.reload()}}}
$("#nm").value=store.get("kb_name","");
$("#nm").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();enterName()}};
function press(el,fn){let y=null;el.addEventListener("touchstart",e=>{y=e.touches[0].clientY},{passive:true});el.addEventListener("touchend",e=>{if(y===null||el.disabled)return;const d=Math.abs(e.changedTouches[0].clientY-y);y=null;if(d>14)return;e.preventDefault();wake();fn()});el.addEventListener("click",fn)}
const enterName=()=>{const n=$("#nm").value.trim();if(!n)return;
 store.set("kb_name",n);S={name:n,total:TOTAL,start:1,active:SKILLS.slice(),ans:[],ms:0,st:0,at:Date.now()};$("#nm").blur();keu("bam");show("pick")};
document.querySelectorAll(".hu").forEach((b,_,L)=>{const v=()=>L.forEach(x=>x.setAttribute("aria-pressed",huBat));v();b.onclick=()=>{huBat=!huBat;store.set("kb_hu",huBat);v();if(huBat)keu("muc");else imHu();toast(huBat?"Đã bật hiệu ứng":"Đã tắt hiệu ứng")}});
press($("#st"),enterName);const named=()=>$("#st").disabled=!$("#nm").value.trim();["input","change","keyup","blur"].forEach(e=>$("#nm").addEventListener(e,named));addEventListener("pageshow",named);named();
/* chọn mức, rồi chọn số câu: ô vừa chạm sáng lên một nhịp rồi mới sang màn sau */
const chon=(b,fn)=>{if(chon.ban)return;chon.ban=true;keu("muc");b.classList.add("on");b.setAttribute("aria-checked","true");setTimeout(()=>{chon.ban=false;b.classList.remove("on");b.setAttribute("aria-checked","false");fn()},CALM?0:260)};
[["Mới bắt đầu",1],["Biết cơ bản",2],["Giao tiếp được",3],["Khá tốt",4]].forEach(([t,v])=>{const b=document.createElement("button");b.className="op";b.innerHTML=`<span class="lvb" aria-hidden="true">${[1,2,3,4].map(x=>`<i class="${x<=v?"o":""}" style="height:${x*6}px"></i>`).join("")}</span><span>${t}</span>`;b.onclick=()=>chon(b,()=>{S.start=v;show("dai")});$("#pk").append(b)});
document.querySelectorAll(".len button").forEach(b=>b.onclick=()=>chon(b,()=>{S.total=+b.dataset.n;leave("dai",begin)}));

/* ---------- màn chào: chữ ký, bảng ngủ trong lúc tải, tỉnh dậy nháy mắt, rồi hỏi tên ----------
   Tiếng của câu nghe được tải ngay từ lúc chữ ký hiện. Bảng ngủ ít nhất 1,1 giây, lâu nhất 4 giây: mạng chậm thì cứ vào, phần còn lại tải tiếp trong lúc học sinh gõ tên và chọn mức.
   Chạm vào màn hình là bỏ qua. Vào lại trong cùng phiên (Làm lại, Dừng, từ Zalo về) thì hỏi tên luôn. */
const tai=Promise.all([1,2,3,4,5].map(v=>loadPack(v).catch(()=>{})).concat(document.fonts?document.fonts.ready:[]));
const nghi=ms=>new Promise(r=>setTimeout(r,ms));
/* nháy mắt kèm tiếng "tinh". Trả về false nếu máy chưa cho kêu: iPhone chỉ cho trang web kêu sau cú chạm đầu tiên. */
function nhayMat(w,xong){const keuDuoc=!!ac;mood(w,"nhay","up");if(keuDuoc)keu("nhay");const r=w.querySelector(".face").getBoundingClientRect();emit(r.left+r.width*.74,r.top+r.height*.4,9,{a0:3.6,a1:6.6,v:95,T:620,c:PAL[1],s:11,star:true});setTimeout(()=>{if(w.isConnected)mood(w,"hi",xong||"one")},620);return keuDuoc}
(async()=>{const m=$("#start"),w=m.querySelector(".bw"),pha=p=>{m.classList.remove("ky","ngu","day");if(p)m.classList.add(p)},hoi=()=>{pha();mood(w,"hi","one")};
 let cu=false;try{cu=sessionStorage.getItem("kb_vao")==="1";sessionStorage.setItem("kb_vao","1")}catch(e){}
 if(cu||location.hash){hoi();return}
 w.insertAdjacentHTML("beforeend",'<div class="zz" aria-hidden="true"><i>z</i><i>z</i><i>z</i></div>');
 let qua;const cham=new Promise(r=>qua=r);m.addEventListener("click",qua);
 const ve=m.querySelector(".ck");await Promise.race([cham,Promise.all(ve.getAnimations?ve.getAnimations({subtree:true}).map(a=>a.finished.catch(()=>{})):[]).then(()=>nghi(CALM?900:380))]);
 if(!CALM){pha("ngu");await Promise.race([cham,Promise.all([nghi(1100),Promise.race([tai,nghi(4000)])])]);m.removeEventListener("click",qua);
  if(!m.hidden){pha("day");mood(w,"listen","dn");await nghi(300);mood(w,"win","up");w.classList.add("ok");await nghi(380);
   /* chưa kêu được thì để dành: học sinh chạm ô tên là bảng nháy mắt lại, lần này có tiếng */
   if(!nhayMat(w))["touchend","click"].forEach(t=>$("#nm").addEventListener(t,function f(){if(nhayMat.roi)return;nhayMat.roi=true;wake();nhayMat(w)}));
   await nghi(640)}}
 hoi()})();
