/* ---------- tiện ích ---------- */
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const key=n=>n.trim().toLowerCase().replace(/\s+/g," ");
const dstr=ms=>{const d=new Date(ms),p=x=>String(x).padStart(2,"0");return p(d.getDate())+"/"+p(d.getMonth()+1)+"/"+d.getFullYear()};
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove("on"),2600)}
/* mở cửa sổ: không để viền chọn sẵn trên nút đầu tiên; đóng bằng dấu X hoặc chạm ra ngoài */
function moHop(d){d.showModal();const h=d.querySelector("h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}
document.addEventListener("click",e=>{const d=e.target.closest("dialog");if(d&&(e.target.closest(".dx")||e.target===d&&d.querySelector(".dx")&&e.detail))d.close()});
/* rung máy: Android. iPhone không cho trang web tự rung (Safari không có navigator.vibrate) */
const rung=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
function show(id){document.querySelectorAll("main").forEach(m=>m.hidden=m.id!==id);scrollTo(0,0);if(id!=="res"&&id!=="tea")fitAll()}

