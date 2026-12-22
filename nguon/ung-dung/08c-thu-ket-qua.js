/* ---------- kết quả ẩn danh gửi về Google Sheet của thầy ----------
   Chỉ có: câu nào, chọn gì, bao lâu, bậc. KHÔNG có tên, số điện thoại, loại máy. Mã bài là số ngẫu nhiên, mỗi lần làm một mã.
   Gửi khi làm xong, và khi học sinh rời trang giữa chừng (để biết hay bỏ dở ở câu nào). Một bài có thể có nhiều dòng cùng mã: lấy dòng dài nhất.
   Bản thử, link ?chon và câu mẫu không gửi. Lỗi mạng thì bỏ qua, học sinh không thấy gì. */
function thuKetQua(g){try{if(!THU_KET_QUA||ONEFILE||SAMPLE||DEMO||location.protocol!=="https:")return;
 S.ma=S.ma||Math.random().toString(36).slice(2,10)||"0";S.dagui=S.ans.length;
 const d={v:THANG,id:S.ma,n:S.total,bd:S.start,ms:Math.min(Math.round(S.ms),36e5),t:Math.round(g.t*100)/100,lv:g.lv,lan:0,a:S.ans.map(x=>x[0]+"."+x[1]).join(",")};
 fetch(THU_KET_QUA,{method:"POST",mode:"no-cors",keepalive:true,headers:{"Content-Type":"text/plain"},body:JSON.stringify(d)}).catch(()=>{})}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="hidden"||!S||SAMPLE||!S.ans.length||S.ans.length>=N()||S.ans.length<=(S.dagui||0))return;
 try{thuKetQua(grade(S.ans));if(store.get("kb_cur",null))store.set("kb_cur",S)}catch(e){}});
