/* BỘ CHẤM: mô hình đáp ứng câu hỏi (IRT). Trình độ t chạy liên tục: 1=A1, 2=A2, 3=B1, 4=B2, 5=C1 */
const LV=["A0","A1","A2","B1","B2","C1"], CUT=.15, SKILLS=["g","v","l","r"];
const GRID=[];for(let t=-.6;t<=6.8;t+=.05)GRID.push(t);
const diff=q=>q[1]+q[2];
/* CHAT: trừ nhẹ 0,1 bậc vì không còn nút "Tôi không chắc", học sinh sẽ đoán mò. Mô phỏng: số em bị báo cao bậc giảm từ khoảng 15% còn 9% (25 câu), 13% còn 6% (40 câu). */
const CHAT=.1;
const GUESS={gap:.25,pic:.25,q:.25,ord:.04,dic:.04,drag:.06,mat:.06,err:.14};      // khả năng đoán mò theo dạng bài
const pOK=(t,b,c=.2)=>c+(.97-c)/(1+Math.exp(-1.9*(t-b)));                        // .97: vẫn có thể bấm nhầm
/* lựa chọn: 0 = đúng, 1 đến 3 = sai, 4 = bỏ qua, 5 = câu sắp xếp đúng ở lượt xem lại. Số 5 vẫn là đúng với học sinh, nhưng bộ chấm tính nửa đúng nửa sai để bậc không bị đẩy cao. */
const LADUNG=c=>c===0||c===5;
function estimate(ans,mean,sd){                              // ans: [[số câu, lựa chọn]]
  let w=GRID.map(t=>-((t-mean)**2)/(2*sd*sd));
  for(const [i,c] of ans){const b=diff(BANK[i]),g=GUESS[BANK[i][4]];w=w.map((x,k)=>{const p=pOK(GRID[k],b,g);return x+(c===5?(Math.log(p)+Math.log(1-p))/2:Math.log(c===0?p:1-p))})}
  const m=Math.max(...w);w=w.map(x=>Math.exp(x-m));const s=w.reduce((a,b)=>a+b,0);w=w.map(x=>x/s);
  const t=w.reduce((a,x,k)=>a+x*GRID[k],0), pl=[0,0,0,0,0,0];
  w.forEach((x,k)=>pl[lvOf(GRID[k])]+=x);
  return {t,pl,sd:Math.sqrt(w.reduce((a,x,k)=>a+x*(GRID[k]-t)**2,0))};
}
const lvOf=t=>Math.max(0,Math.min(5,Math.floor(t-CUT)));
function grade(ans){
  const e=estimate(ans,2.8,2), t=e.t-CHAT, lv=lvOf(t), skills={};
  for(const s of SKILLS){const a=ans.filter(x=>BANK[x[0]][0]===s);if(a.length>=3){const x=estimate(a,e.t,.6);skills[s]={t:x.t-CHAT,lv:lvOf(x.t-CHAT),n:a.length,ok:a.filter(y=>LADUNG(y[1])).length}}}
  let near=null;e.pl.forEach((p,k)=>{if(k!==lv&&p>=.25&&(near===null||p>e.pl[near]))near=k});
  return {t,lv,near,skills};
}
/* CÁCH RA CÂU (thầy Khánh duyệt 19/12): ưu tiên giữ mạch đúng để học sinh có combo x10.
   Chặng 1 (10 câu đầu, bài 40 câu là 12): bắt đầu dưới mức tự khai 1,5 bậc, cứ 2 câu đúng mới khó thêm 1/4 bậc, luôn dễ hơn trình độ ước tính 1,3 bậc; sai 2 câu thì sang chặng 2 sớm.
   Chặng 2: ra câu sát trình độ ước tính. Bài 40 câu, 8 câu cuối: nếu đúng từ 75% trở lên thì thử câu khó hơn nửa bậc để phân biệt người giỏi.
   Mức độ khó L chỉ đổi ở câu chẵn và mỗi lần tối đa nửa bậc (giảm thì được giảm ngay), không cao hơn câu khó nhất đã làm đúng quá 0,6 bậc, nên không có cú nhảy từ A1 lên B2.
   Mô phỏng 250 bài mỗi trình độ: 25 câu combo x10 đạt A2 .53, B1 .66, B2 .63; 40 câu .59, .70, .73. */
const MUC=new WeakMap();                                     // nhớ L theo từng bài, không ghi vào S.ans vì S.ans được lưu lại
function mucKho(ans,start,N){
  const W=N>=40?12:10;let m=MUC.get(ans);
  if(!m||m.start!==start||m.N!==N||m.ids.length>ans.length||m.ids.some((x,k)=>x!==ans[k][0]+":"+ans[k][1]))m={start,N,ids:[],L:[start-1.5]};
  for(let n=m.ids.length;n<ans.length;n++){m.ids.push(ans[n][0]+":"+ans[n][1])}
  /* L[n] = mức độ khó khi ra câu thứ n+1, tính từ n câu đầu */
  for(let n=m.done||0;n<=ans.length;n++){
    const a=ans.slice(0,n),dung=a.filter(x=>LADUNG(x[1])).length,sai=n-dung,e=estimate(a,start-.3,1.2).t;
    let t=n<W&&sai<2?Math.min(start-1.5+.25*Math.floor(dung/2),e-1.3):e+.05;
    if(N>=40&&n>=N-8&&dung/n>=.75)t=e+.45;
    const L0=n?m.L[n-1]:start-1.5;let L=L0;
    if(n%2===0)L=Math.max(L0-.5,Math.min(L0+.5,t));else if(t<L0-.25)L=Math.max(L0-.5,t);
    const hc=a.filter(x=>LADUNG(x[1])).map(x=>diff(BANK[x[0]]));if(hc.length)L=Math.min(L,Math.max(...hc)+.6);
    m.L[n]=L}
  m.done=ans.length;MUC.set(ans,m);return m.L[ans.length];
}
function nextItem(ans,start,active,seen,rnd=Math.random,N=typeof S!=="undefined"&&S&&S.total||25){
  const cnt=s=>ans.filter(a=>BANK[a[0]][0]===s).length;
  const sk=active.reduce((a,b)=>cnt(b)<cnt(a)?b:a);
  const L=mucKho(ans,start,N), used=new Set(ans.map(a=>a[0])), use={};
  ans.forEach(([i])=>{const q=BANK[i];if(q[0]===sk)use[q[4]]=(use[q[4]]||0)+1});
  const last=ans.length?BANK[ans[ans.length-1][0]][4]:"";                        // đổi dạng bài cho đỡ nhàm
  const c=BANK.map((q,i)=>i).filter(i=>BANK[i][0]===sk&&!used.has(i)).map(i=>{const q=BANK[i],dd=diff(q)-L;   // khó hơn L bị phạt gấp đôi: thà dễ hơn một chút
    return [(dd>0?dd*2:-dd)+(seen.has(i)?.9:0)+.28*(use[q[4]]||0)+(q[4]===last?.2:0)+rnd()*.2,i]}).sort((a,b)=>a[0]-b[0]);
  return c[0][1];
}
