/* ---------- màn xin mở Safari hoặc Chrome (thầy dặn 23/12) ----------
   Link bấm trong Zalo, Messenger mở ra trình duyệt riêng của app đó. Màn này hiện TRƯỚC màn chào, xin một cú chạm để chuyển sang trình duyệt của máy.
   Nút chính phải là thẻ a để cú chạm đi thẳng tới app; tự chuyển bằng mã thì Messenger trên iPhone bỏ qua hoặc treo.
   App chặn thì sau 1,6 giây màn đổi sang chỉ đường bằng menu của app, có nút Chép link và Thử lại. "Thử lại" trên iPhone đi đường khác: gọi một phím tắt không tồn tại, báo lỗi của nó mở link bằng trình duyệt của máy.
   Nhận ra app: theo tên, và trên iPhone thì trang nào không khai "Safari/" đều là trình duyệt của app. */
const TRONGAPP=(()=>{const u=navigator.userAgent;try{if(self!==top)return false}catch(e){return false}
 return!navigator.standalone&&(/Zalo|FBAN|FBAV|FB_IAB|Messenger|Orca|Instagram|Barcelona|Line\/|TikTok|musical_ly|Bytedance|; wv\)/i.test(u)||IOS&&!/Safari\//.test(u))})();
function xinRa(){return new Promise(xong=>{
 let bo=false;try{bo=sessionStorage.getItem("kb_olai")==="1"||!!sessionStorage.getItem("kb_res")}catch(e){}
 if(!TRONGAPP||bo||location.hash)return xong();
 const u=location.href.split("#")[0],ten=IOS?"Safari":"trình duyệt",w=$("#xin .bw"),a=$("#mora"),coBai=!$("#resume").hidden||!$("#xemkq").hidden;let lan=0;
 const noi=(t,m,tay)=>{board(w,m,tay,'<div class="tx"></div>',w.dataset.f);lay(w,words(t),1.4,600);fit(w)};
 a.href=IOS?u.replace(/^http/,"x-safari-http"):"intent://"+u.replace(/^https?:\/\//,"")+"#Intent;scheme="+location.protocol.slice(0,-1)+";action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end";
 a.textContent=`Mở ${ten}`;$("#olai").textContent=coBai?"Ở lại xem bài cũ":"Không, làm ở đây";
 $("#bmenu").textContent=/Zalo/i.test(navigator.userAgent)?"Bấm ⋯ ở góc trên":"Bấm ⋯ hoặc nút chia sẻ";$("#bchon").textContent=IOS&&!/Zalo/i.test(navigator.userAgent)?"Chọn Mở bằng Safari":"Chọn Mở bằng trình duyệt";
 const chiTay=()=>{if(document.hidden||$("#xin").hidden||!$("#duong").hidden)return;$("#duong").hidden=$("#chepl").hidden=false;a.textContent="Thử lại";if(IOS)a.href="shortcuts://x-callback-url/run-shortcut?name=mo-link-"+Date.now()+"&x-error="+encodeURIComponent(u);noi("App này chặn, bạn làm 2 bước nhé","hi","one")};
 a.onclick=()=>{keu("bam");if(++lan>1)setTimeout(chiTay,300);else setTimeout(chiTay,1600)};
 $("#chepl").onclick=()=>{const ok=copyOld(u);if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).catch(()=>{});toast(ok?`Đã chép, mở ${IOS?"Safari":"Chrome"} rồi dán`:"Chưa chép được, bạn thử lại nhé")};
 $("#olai").onclick=()=>{keu("bam");try{sessionStorage.setItem("kb_olai","1")}catch(e){}show("start");xong()};
 noi(`Sang ${ten} để khỏi mất bài nhé!`,"hi","one");show("xin")})}
