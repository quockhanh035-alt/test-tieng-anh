/* Đọc mã kết quả học sinh gửi, tìm câu quá khó, quá dễ hoặc đáp án nhiễu không ai chọn. Không in tên học sinh.
   Dán mọi mã (kể cả nguyên tin nhắn) vào file .txt trong thư mục ma-hoc-sinh/ rồi chạy: node cong-cu/doc-ket-qua.js */
const fs=require('fs'),G=__dirname+'/../',R=f=>fs.readFileSync(G+f,'utf8'),M=G+'ma-hoc-sinh';
const kq=R('nguon/ung-dung/08-ket-qua.js'),giai=kq.slice(0,kq.indexOf('/* ---------- kết quả'));
if(!fs.existsSync(M))fs.mkdirSync(M);
const van=fs.readdirSync(M).filter(f=>f.endsWith('.txt')).map(f=>fs.readFileSync(M+'/'+f,'utf8')).join('\n'),ma=[...new Set(van.match(/KB[123]-[\w-]+/g)||[])];
new Function('ma',R('nguon/ngan-hang-cau-hoi.js')+R('nguon/cham-diem.js')+giai+`
const bai=ma.map(unpack).filter(Boolean);console.log(ma.length+' mã, đọc được '+bai.length+' bài');if(!bai.length)return console.log('Chưa có dữ liệu. Dán mã vào ma-hoc-sinh/*.txt');
const C={};bai.forEach(r=>{const g=grade(r.ans);C['lv'+g.lv]=(C['lv'+g.lv]||0)+1});console.log('Phân bố bậc:',LV.map((l,i)=>l+' '+(C['lv'+i]||0)).join(', '));
const Q={};bai.forEach(r=>r.ans.forEach(([i,c],k)=>{const t=estimate(r.ans.filter((_,j)=>j!==k),2.8,2).t;(Q[i]=Q[i]||[]).push([t,c])}));   // trình độ tính từ các câu KHÁC, để câu đang xét không tự chấm mình
const hang=Object.entries(Q).map(([i,a])=>{const q=BANK[i],g=GUESS[q[4]],L=b=>a.reduce((s,[t,c])=>{const p=pOK(t,b,g);return s+(c===5?(Math.log(p)+Math.log(1-p))/2:Math.log(c===0?p:1-p))},-((b-diff(q))**2)/(2*.6*.6));let best=-9e9,b0=0;for(let b=0;b<=6.5;b+=.05){const v=L(b);if(v>best){best=v;b0=b}}
 const ch=[0,0,0,0,0,0];a.forEach(x=>ch[x[1]]++);return{i:+i,n:a.length,dung:ch[0]/a.length,lech:b0-diff(q),ch,q}}).sort((a,b)=>Math.abs(b.lech)-Math.abs(a.lech));
const it=hang.filter(h=>h.n<30).length;console.log('Số câu đã gặp: '+hang.length+'/'+BANK.length+', trong đó '+it+' câu có dưới 30 lượt (chưa đủ để kết luận)');
console.log('\\nCâu lệch độ khó (dương = khó hơn dự tính):');hang.filter(h=>h.n>=15&&Math.abs(h.lech)>=.4).slice(0,30).forEach(h=>console.log('  câu '+h.i+' ['+h.q[0]+' '+LV[h.q[1]]+' '+h.q[4]+'] '+h.n+' lượt'+(h.n<30?' (ít)':'')+', đúng '+Math.round(h.dung*100)+'%, lệch '+(h.lech>0?'+':'')+h.lech.toFixed(2)+', đang đặt '+h.q[2]+' | '+h.q[5]));
console.log('\\nĐáp án sai không ai chọn (từ 30 lượt, đúng dưới 85%):');hang.filter(h=>h.n>=30&&h.dung<.85&&['gap','pic','q'].includes(h.q[4])).forEach(h=>{const z=[1,2,3].filter(k=>!h.ch[k]).map(k=>h.q[6][k]);if(z.length)console.log('  câu '+h.i+': '+z.join(' / ')+' | '+h.q[5])});`)(ma);
