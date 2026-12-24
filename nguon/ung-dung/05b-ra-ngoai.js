/* ---------- màn xin mở Safari hoặc Chrome (thầy dặn 23/12) ----------
   Link bấm trong Zalo, Messenger mở ra trình duyệt riêng của app đó. Màn này hiện TRƯỚC màn chào: nền trắng, một câu, một nút, chạm chỗ nào cũng sang trình duyệt của máy (thầy dặn 24/12: tối giản, gần như bắt buộc).
   Đã thử trên iPhone của thầy: ra được Safari. Nút phải là thẻ a để cú chạm đi thẳng tới app; tự chuyển bằng mã thì Messenger trên iPhone bỏ qua hoặc treo.
   Không có nút từ chối. Chỉ khi app chặn (2,5 giây sau cú chạm trang vẫn còn đó) mới hiện mũi tên trỏ vào dấu ba chấm của app, Chép link và Làm ở đây, để không ai bị kẹt. Đã có bài ở đây thì luôn có đường xem bài cũ. Lần chạm sau trên iPhone đi đường khác: gọi một phím tắt không tồn tại, báo lỗi của nó mở link bằng trình duyệt của máy.
   Nhận ra app: theo tên, và trên iPhone thì trang nào không khai "Safari/" đều là trình duyệt của app. */
const TRONGAPP=(()=>{const u=navigator.userAgent;try{if(self!==top)return false}catch(e){return false}
 return!navigator.standalone&&(/Zalo|FBAN|FBAV|FB_IAB|Messenger|Orca|Instagram|Barcelona|Line\/|TikTok|musical_ly|Bytedance|; wv\)/i.test(u)||IOS&&!/Safari\//.test(u))})();
function xinRa(){return new Promise(xong=>{
 let bo=false;try{bo=sessionStorage.getItem("kb_olai")==="1"||!!sessionStorage.getItem("kb_res")}catch(e){}
 if(!TRONGAPP||bo||location.hash)return xong();
 const u=location.href.split("#")[0],ua=navigator.userAgent,a=$("#mora"),o=$("#olai"),coBai=!$("#resume").hidden||!$("#xemkq").hidden;
 a.href=IOS?u.replace(/^http/,"x-safari-http"):"intent://"+u.replace(/^https?:\/\//,"")+"#Intent;scheme="+location.protocol.slice(0,-1)+";action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end";
 o.hidden=!coBai;o.textContent=coBai?"Xem bài cũ":"Làm ở đây";
 /* mũi tên trỏ vào dấu ba chấm của app. Góc trên bên phải: Zalo (ảnh iPhone của thầy, 24/12), mọi app trên Android, Instagram, Threads. Góc dưới bên phải: Messenger trên iPhone (theo bài hướng dẫn 2024 đến 2026, chưa thấy máy thật). App khác trên iPhone: các nguồn nói trái nhau, nên trỏ cả hai góc và nói rõ */
 const goc=!IOS||/Zalo|Instagram|Barcelona/i.test(ua)?"tren":/Messenger/i.test(ua)?"duoi":"hai";
 $("#xin").classList.toggle("duoi",goc==="duoi");$("#dgoc").textContent=goc==="hai"?" ở góc trên hoặc góc dưới":"";
 let di=false;document.addEventListener("visibilitychange",()=>{if(document.hidden)di=true});   // đã sang được trình duyệt rồi quay lại thì đừng báo "Chưa mở được"
 const chiTay=()=>{if(di||document.hidden||$("#xin").hidden)return;$("#duong").hidden=$("#chepl").hidden=o.hidden=false;$("#mtd").toggleAttribute("hidden",goc!=="hai");if(IOS)a.href="shortcuts://x-callback-url/run-shortcut?name=mo-link-"+Date.now()+"&x-error="+encodeURIComponent(u)};
 a.onclick=()=>{di=false;try{sessionStorage.setItem("kb_mora","1")}catch(e){}setTimeout(chiTay,2500)};
 $("#chepl").onclick=()=>{const ok=copyOld(u);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).catch(()=>{});toast(ok?"Đã chép, mở trình duyệt rồi dán":"Chưa chép được, bạn thử lại nhé")};
 o.onclick=()=>{try{sessionStorage.setItem("kb_olai","1")}catch(e){}show("start");setTimeout(xong)};   // chờ cú bấm này xong hẳn, không thì màn chào tưởng là cú chạm TAP
 show("xin");
 /* Android: app không hiểu lệnh mở thì ra trang lỗi, học sinh bấm quay lại là trang tải lại: hiện luôn đường ở lại, không thì vòng mãi */
 try{if(!IOS&&sessionStorage.getItem("kb_mora"))chiTay()}catch(e){}})}
