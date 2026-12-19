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
/* CÁCH RA CÂU (luật thầy Khánh, chiều 19/12)
   - Khởi động (10 câu đầu, bài 40 câu là 12): bắt đầu dưới mức tự khai 1,5 bậc, cứ 2 câu đúng mới khó thêm 1/4 bậc, để giữ mạch tới combo x10.
   - Đã có combo x10: mỗi câu đúng tiếp theo lên nửa bậc. Bài 40 câu lên 0,3 bậc, vì sau combo còn gần 30 câu chứ không phải 15.
   - Sai 2 câu liên tiếp: xuống nửa bậc, sai tiếp thì xuống tiếp. Sai một câu thì giữ nguyên.
   - Còn lại (hết khởi động mà chưa có combo x10): câu đúng kéo dần về trình độ ước tính, mỗi 2 câu tối đa nửa bậc, không cao hơn câu khó nhất đã làm đúng quá 0,6 bậc.
   Mô phỏng 4.800 bài mỗi loại, luật cũ -> luật mới: đúng bậc 25 câu 69% -> 71%, 40 câu 76% -> 76%; bị sai 4 câu liền trở lên 18% -> 14% và 33% -> 18%; số em đạt combo x10 gần như không đổi (55% và 57%). */
function mucKho(ans,start,N){
  const dai=N>=40,W=dai?12:10,LEN=dai?.3:.5;let L=start-1.5,combo=0,sai=0,dung=0,kho=-9;
  ans.forEach((x,k)=>{const n=k+1;
    if(!LADUNG(x[1])){combo=0;if(++sai>=2)L-=.5;return}
    combo++;dung++;sai=0;kho=Math.max(kho,diff(BANK[x[0]]));
    if(combo>=10)L+=LEN;
    else if(n%2===0){const e=estimate(ans.slice(0,n),start-.3,1.2).t,t=n<W&&n-dung<2?Math.min(start-1.5+.25*Math.floor(dung/2),e-1.3):e+.05;L=Math.max(L,Math.min(L+.5,t,kho+.6))}});
  return Math.max(-.2,Math.min(5.9,L));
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
