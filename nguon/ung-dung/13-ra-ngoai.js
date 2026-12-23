/* ---------- mở bằng trình duyệt của máy khi link bị mở trong Zalo, Messenger ----------
   CHỈ chạy ở bản thử (ONEFILE), chờ thầy thử trên máy thật: các app này có thể chặn, và không có cách thử trên máy tính.
   Phải là thẻ a để cú chạm của học sinh đi thẳng tới app; tự chuyển bằng mã thì Messenger trên iPhone bỏ qua hoặc treo. */
const TRONGAPP=/Zalo|FBAN|FBAV|FB_IAB|Messenger|Orca|Instagram|Barcelona|Line\/|TikTok|musical_ly|Bytedance|; wv\)/i.test(navigator.userAgent);
/* đang có bài dở hoặc kết quả nằm trong app này thì không mời ra ngoài: sang Safari là không thấy nữa */
if(ONEFILE&&TRONGAPP&&$("#resume").hidden&&$("#xemkq").hidden){const a=$("#rango"),u=location.href.split("#")[0];a.hidden=false;a.textContent=IOS?"Mở bằng Safari ↗":"Mở bằng trình duyệt ↗";
 a.href=IOS?u.replace(/^http/,"x-safari-http"):"intent://"+u.replace(/^https?:\/\//,"")+"#Intent;scheme="+location.protocol.slice(0,-1)+";action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end";
 a.onclick=()=>{let di=false;const x=()=>{di=true};["pagehide","blur"].forEach(t=>addEventListener(t,x,{once:true}));document.addEventListener("visibilitychange",x,{once:true});setTimeout(()=>{if(!di&&!document.hidden)toast("Bấm ⋯ ở góc màn hình, chọn Mở bằng trình duyệt")},2000)}}
