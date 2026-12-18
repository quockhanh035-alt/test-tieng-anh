/* ---------- mở đầu ---------- */
let S=null, cur=null, t0=0, LEN=TOTAL;
const saved=store.get("kb_cur",null);
if(saved&&Array.isArray(saved.ans)&&saved.ans.length&&saved.ans.every(x=>BANK[x[0]])&&Date.now()-saved.at<864e5){const b=$("#resume");b.hidden=false;b.textContent=`Làm tiếp bài của ${saved.name} (câu ${saved.ans.length+1}/${saved.total||TOTAL})`;b.onclick=()=>{S=saved;keu("bam");if(S.cur&&S.cur.v!==3)S.cur=null;try{if(S.ans.length>=N()){t0=Date.now();finish()}else leave("start",begin)}catch(e){store.del("kb_cur");location.reload()}}}
$("#nm").value=store.get("kb_name","");
document.querySelectorAll(".len button").forEach(b=>b.onclick=()=>{LEN=+b.dataset.n;keu("muc");document.querySelectorAll(".len button").forEach(x=>x.setAttribute("aria-checked",x===b))});
$("#nm").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();enterName()}};
function press(el,fn){let y=null;el.addEventListener("touchstart",e=>{y=e.touches[0].clientY},{passive:true});el.addEventListener("touchend",e=>{if(y===null||el.disabled)return;const d=Math.abs(e.changedTouches[0].clientY-y);y=null;if(d>14)return;e.preventDefault();wake();fn()});el.addEventListener("click",fn)}
const enterName=()=>{const n=$("#nm").value.trim();if(!n)return;
 store.set("kb_name",$("#nm").value.trim());S={name:n,total:LEN,start:1,active:SKILLS.slice(),ans:[],ms:0,st:0,at:Date.now()};$("#nm").blur();keu("bam");show("pick")};
document.querySelectorAll(".hu").forEach((b,_,L)=>{const v=()=>L.forEach(x=>x.setAttribute("aria-pressed",huBat));v();b.onclick=()=>{huBat=!huBat;store.set("kb_hu",huBat);v();if(huBat)keu("muc");else imHu();toast(huBat?"Đã bật hiệu ứng":"Đã tắt hiệu ứng")}});
press($("#st"),enterName);$("#st").textContent="Bắt đầu";const named=()=>$("#st").disabled=!$("#nm").value.trim();["input","change","keyup","blur"].forEach(e=>$("#nm").addEventListener(e,named));addEventListener("pageshow",named);named();
[["Mới bắt đầu",1],["Biết cơ bản",2],["Giao tiếp được",3],["Khá tốt",4]].forEach(([t,v])=>{const b=document.createElement("button");b.className="op";b.innerHTML=`<span class="lvb" aria-hidden="true">${[1,2,3,4].map(x=>`<i class="${x<=v?"o":""}" style="height:${x*6}px"></i>`).join("")}</span><span>${t}</span>`;b.onclick=()=>{S.start=v;keu("muc");show("snd")};$("#pk").append(b)});
const thu=()=>play("check",$("#sc")).catch(()=>toast("Máy này không phát được tiếng"));$("#sc").onclick=thu;
$("#sy").onclick=()=>leave("snd",begin);
/* chưa nghe thấy: đổi đường phát và thử lại; lần sau mới cho bỏ phần nghe */
let sua=false;
$("#sn").onclick=()=>{if(!sua){sua=true;doiDuong();$("#sn").textContent="Bỏ phần nghe";toast("Đã đổi cách phát, tăng âm lượng nhé");thu();return}S.active=["g","v","r"];leave("snd",begin)};

