/* In câu hỏi dạng "đề kín": đáp án xáo trộn, không cho biết đáp án đúng, để người duyệt tự làm trước.
   node cong-cu/de-kin.js 340-352 101        in đề
   node cong-cu/de-kin.js --dap-an 340-352   in đáp án, bậc và chủ điểm để đối chiếu */
const fs=require('fs'),B=new Function(fs.readFileSync(__dirname+'/../nguon/ngan-hang-cau-hoi.js','utf8')+';return BANK')();
const a=process.argv.slice(2),K=a.includes('--dap-an'),ds=a.filter(x=>/^\d/.test(x)).flatMap(x=>{const [p,q=p]=x.split('-').map(Number);return Array.from({length:q-p+1},(_,i)=>p+i)}).filter(i=>B[i]);
if(!ds.length){console.log('node cong-cu/de-kin.js [--dap-an] 340-352 101');process.exit(1)}
const LV=['','A1','A2','B1','B2','C1'],TEN={gap:'Điền chỗ trống',pic:'Chọn hình',q:'Đọc/nghe rồi chọn',ord:'Sắp xếp thành câu',dic:'Nghe rồi sắp xếp',drag:'Kéo từ vào chỗ trống',mat:'Ghép cặp',err:'Tìm từ sai'};
const tron=(L,i)=>L.map((x,j)=>[((j+1)*7919+i*104729)%1009,x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);          // cố định theo số câu, in lại vẫn y hệt
for(const i of ds){const q=B[i],[s,lv,d,cd,k,de,L]=q;
 if(K){console.log(`${i}  ${LV[lv]} (${d>=0?'+':''}${d})  ${cd}  |  ${k==='err'?de+' -> '+L[0]:k==='mat'?L.map(x=>x.join(' = ')).join('; '):['ord','dic','drag'].includes(k)?L[0].join(' / '):L[0]}`);continue}
 console.log(`\n[${i}] ${TEN[k]}${s==='l'?' (nghe)':''}`);if(q[7]&&k!=='err')console.log('  '+q[7].replace(/\n/g,'\n  '));if(de)console.log('  Đề: '+(k==='err'?de.replace(/[\[\]]/g,''):de));
 if(['gap','pic','q'].includes(k))tron(L,i).forEach((x,j)=>console.log('   '+'ABCD'[j]+'. '+x));
 else if(k==='mat'){console.log('   Trái: '+tron(L.map(x=>x[0]),i).join(' | '));console.log('   Phải: '+tron(L.map(x=>x[1]),i+3).join(' | '))}
 else if(k!=='err')console.log('   Từ: '+tron([...L[0],...(L[1]||[])],i).join(' | ')+(L[2]&&L[2].length?'   (từ cho sẵn ở đầu: '+L[2].join(' ')+')':''))}
