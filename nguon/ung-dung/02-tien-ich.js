/* ---------- tiện ích ---------- */
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const key=n=>n.trim().toLowerCase().replace(/\s+/g," ");
/* tên gọi ngắn để dùng khắp trang kết quả và hai nút quay lại bài ở trang đầu: tên dài thì lấy hai chữ cuối (Nguyễn Thị Lan Anh thành Lan Anh), viết hoa chữ đầu */
const tenGoi=n=>{const w=n.trim().split(/\s+/).map(x=>x.charAt(0).toLocaleUpperCase("vi")+x.slice(1));let t=w.join(" ");if([...t].length>12)t=w.slice(-2).join(" ");if([...t].length>12)t=w[w.length-1];return[...t].length>13?[...t].slice(0,12).join("")+"…":t};
const dstr=ms=>{const d=new Date(ms),p=x=>String(x).padStart(2,"0");return p(d.getDate())+"/"+p(d.getMonth()+1)+"/"+d.getFullYear()};
function toast(t){const e=$("#toast");(document.querySelector("dialog[open]")||document.body).append(e);/* cửa sổ đang mở nằm trên mọi thứ, lời báo phải nằm trong nó mới thấy */e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2600)}
/* mở cửa sổ: không để viền chọn sẵn trên nút đầu tiên; đóng bằng dấu X hoặc chạm ra ngoài */
function moHop(d){d.showModal();const h=d.querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
document.addEventListener("click",e=>{const d=e.target.closest("dialog");if(d&&(e.target.closest(".dx")||e.target===d&&!d.classList.contains("chay")/* đang chụp ảnh gửi thầy: chạm ra ngoài không đóng */&&d.querySelector(".dx")&&e.detail))d.close()});
/* giữ ngón tay lâu không được bôi đen chữ hay hiện kính lúp, trừ ô gõ, ảnh kết quả và trang giáo viên. Đi kèm user-select:none trong CSS. */
const GO=e=>e.target&&e.target.closest&&e.target.closest("input,textarea,#tea,#shot");
["selectstart","contextmenu","dragstart"].forEach(t=>document.addEventListener(t,e=>{if(!GO(e))e.preventDefault()}));
/* rung máy: Android. iPhone không cho trang web tự rung (Safari không có navigator.vibrate) */
const rung=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function show(id){document.querySelectorAll("main").forEach(m=>m.hidden=m.id!==id);scrollTo(0,0);if(id!=="res"&&id!=="tea")fitAll()}

