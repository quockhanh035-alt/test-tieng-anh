/* ---------- nút "Bỏ qua tới kết quả B2": chỉ có ở bản xem thử (kiem-tra/test.html), bản học sinh không có ----------
   Hiện ở góc trên các màn trước khi làm bài. Chạm vào là vào thẳng màn kết quả với một bài làm giả ở bậc B2, để thầy xem nhanh các màn cuối. */
if(ONEFILE&&!window.__khongBoQua){const b=document.createElement("button");b.id="boqua";b.type="button";b.textContent="Bỏ qua tới kết quả B2 ⏭";document.body.append(b);
 b.onclick=()=>{try{stopAudio()}catch(_){}const D=BANK.map((q,i)=>i).filter(i=>BANK[i][1]===4).slice(0,60),a=[];for(let i=0;i<25;i++)a.push([D[(i*7)%D.length],i%5?0:1]);
  const ten=(($("#nm")&&$("#nm").value)||"").trim()||store.get("kb_name","")||"Khánh";S={name:ten,total:25,start:3,active:SKILLS.slice(),ans:[...new Map(a)],ms:7.2e5,st:0,at:Date.now()};keu("bam");finish()}}
