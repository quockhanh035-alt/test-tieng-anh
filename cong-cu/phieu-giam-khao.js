/* Phiếu chấm kín cho hội đồng giám khảo, không cần dữ liệu học sinh.
   node cong-cu/phieu-giam-khao.js tao <thư mục> [khoảng câu, ví dụ 340-352] [số giám khảo, mặc định 4]
   node cong-cu/phieu-giam-khao.js gop <thư mục>
   Câu được xáo và đổi sang mã K001... vì số câu trong ngân hàng xếp theo bậc, nhìn số là đoán được. Mỗi câu hai giám khảo. */
const fs=require('fs'),path=require('path');process.chdir(__dirname+'/..');
const B=new Function(fs.readFileSync('nguon/ngan-hang-cau-hoi.js','utf8')+';return BANK')();
const [viec,dir,...con]=process.argv.slice(2),LV=['A0','A1','A2','B1','B2','C1'];
if(!['tao','gop'].includes(viec)||!dir){console.log(fs.readFileSync(__filename,'utf8').split('*/')[0]);process.exit(1)}
let s=20261218;const R=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const tron=L=>L.map(x=>[R(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const TEN={gap:'Điền chỗ trống',pic:'Chọn hình',q:'Đọc hoặc nghe rồi chọn',ord:'Sắp xếp thành câu (có từ thừa)',dic:'Nghe rồi sắp xếp (có từ thừa)',drag:'Kéo từ vào chỗ trống (có từ thừa)',mat:'Ghép cặp',err:'Tìm từ sai và sửa'};
if(viec==='tao'){
  const kh=con.filter(x=>/-|,/.test(x)).flatMap(x=>x.split(',')).flatMap(x=>{const [p,q=p]=x.split('-').map(Number);return Array.from({length:q-p+1},(_,i)=>p+i)}).filter(i=>B[i]);
  const n=Math.max(2,Number(con.find(x=>/^\d+$/.test(x))||4)),ds=tron(kh.length?kh:B.map((_,i)=>i)),cap=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)cap.push([a,b]);
  const phieu=Array.from({length:n},()=>[]),khoa={};
  ds.forEach((i,k)=>{const q=B[i],[sk,,,,d,de,L]=q,ma='K'+String(k+1).padStart(3,'0');khoa[ma]={cau:i,gk:cap[k%cap.length].map(x=>x+1)};
    let t=`[${ma}] ${TEN[d]}${sk==='l'?' (câu nghe, dưới đây là lời thoại, người làm chỉ nghe)':''}\n`;
    if(q[7]&&d!=='err')t+='  Bài: '+q[7].replace(/\n/g,'\n       ')+'\n';if(de)t+='  Đề: '+(d==='err'?de.replace(/[\[\]]/g,''):de)+'\n';
    if(['gap','pic','q'].includes(d))t+='  Chọn: '+tron(L).join('  |  ')+'\n';
    else if(d==='mat')t+='  Trái: '+tron(L.map(x=>x[0])).join(' | ')+'\n  Phải: '+tron(L.map(x=>x[1])).join(' | ')+'\n';
    else if(d!=='err')t+='  Từ: '+tron([...L[0],...(L[1]||[])]).join(' | ')+'\n';
    cap[k%cap.length].forEach(g=>phieu[g].push([R(),t]))});
  fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'khoa.json'),JSON.stringify(khoa));
  phieu.forEach((p,g)=>{p.sort((a,b)=>a[0]-b[0]);fs.writeFileSync(path.join(dir,`phieu-${g+1}.txt`),p.map(x=>x[1]).join('\n'));console.log(`phieu-${g+1}.txt: ${p.length} câu`)});
}else{
  const khoa=JSON.parse(fs.readFileSync(path.join(dir,'khoa.json'))),by={};
  for(const f of fs.readdirSync(dir).filter(f=>/^ket-qua-\d+\.jsonl$/.test(f))){const g=+f.match(/\d+/)[0];fs.readFileSync(path.join(dir,f),'utf8').split('\n').filter(Boolean).forEach((l,n)=>{let o;try{o=JSON.parse(l)}catch(e){console.log(`${f} dòng ${n+1} hỏng`);return}if(!khoa[o.ma])return console.log('mã lạ',o.ma);(by[o.ma]=by[o.ma]||[]).push({...o,g})})}
  const ch=x=>String(x).toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:"“”]/g,' ').replace(/\s+/g,' ').trim(),out=[];let dap=0,sai=0,thieu=0,cs=[],lech=[],gk={};
  for(const ma in khoa){const i=khoa[ma].cau,q=B[i],L=q[6],d=q[4],r=by[ma]||[];if(r.length<khoa[ma].gk.length)thieu++;
    const dung=d==='mat'?null:d==='err'?[L[0]]:['ord','dic'].includes(d)?[L[0].join(' '),...(L[2]||[])]:d==='drag'?[L[0].join(' / ')]:[L[0]];
    const b=q[1]+q[2],x=r.map(o=>+o.bac).filter(Number.isFinite),sd=[];
    r.forEach(o=>{if(dung){dap++;const a=ch(o.dap).replace(/^.*->\s*/,'');if(!dung.some(y=>ch(y)===a)){sai++;sd.push(`GK${o.g} đáp: ${o.dap}`)}}(gk[o.g]=gk[o.g]||[]).push(+o.bac-b)});
    if(x.length===2)cs.push([x[0],x[1]]);const tb=x.reduce((a,c)=>a+c,0)/(x.length||1);if(x.length)lech.push([b,tb,q[0],d]);
    const khac=r.flatMap(o=>(o.khac||[]).map(y=>`GK${o.g} đáp án thứ hai: ${y}`)),loi=r.flatMap(o=>(o.loi||[]).map(y=>`GK${o.g}: ${y}`));
    const cung=x.length===2&&x.every(v=>v-b>=.7)||x.length===2&&x.every(v=>b-v>=.7),xa=x.length===2&&Math.abs(x[0]-x[1])>=1;
    out.push({cau:i,ma,ghi:b,x,tb,cung,xa,sd,khac,loi})}
  const m=a=>a.reduce((p,c)=>p+c,0)/a.length,r=(a,b)=>{const p=m(a),q=m(b);return a.reduce((t,x,i)=>t+(x-p)*(b[i]-q),0)/Math.sqrt(a.reduce((t,x)=>t+(x-p)**2,0)*b.reduce((t,x)=>t+(x-q)**2,0))},f=x=>(x>=0?'+':'')+x.toFixed(2);
  console.log(`Câu: ${Object.keys(khoa).length}, thiếu phiếu: ${thieu}. Khớp đáp án: ${dap-sai}/${dap}`);
  if(cs.length>2)console.log(`Hai giám khảo: tương quan ${r(cs.map(x=>x[0]),cs.map(x=>x[1])).toFixed(2)}, lệch trung bình ${m(cs.map(x=>Math.abs(x[0]-x[1]))).toFixed(2)} bậc`);
  if(lech.length>2){console.log(`So với độ khó đang ghi: tương quan ${r(lech.map(x=>x[0]),lech.map(x=>x[1])).toFixed(2)}, cả bộ lệch ${f(m(lech.map(x=>x[1]-x[0])))} bậc (dương: khó hơn đang ghi)`);
    for(const [ten,k] of [['theo bậc',x=>LV[Math.round(x[0])]],['theo kỹ năng',x=>x[2]],['theo dạng',x=>x[3]]]){const o={};lech.forEach(x=>(o[k(x)]=o[k(x)]||[]).push(x[1]-x[0]));console.log('  '+ten+': '+Object.keys(o).sort().map(z=>`${z} ${f(m(o[z]))} (${o[z].length})`).join(', '))}
    console.log('  từng giám khảo: '+Object.keys(gk).map(g=>`GK${g} ${f(m(gk[g]))}`).join(', '))}
  const in_=(t,L)=>{console.log(`\n${t}: ${L.length}`);L.sort((a,b)=>a.cau-b.cau).forEach(o=>{const q=B[o.cau];console.log(`  câu ${o.cau} ${LV[q[1]]} ${q[0]} ${q[4]} ghi ${o.ghi.toFixed(1)}, chấm ${o.x.join(' và ')} | ${q[5]||q[7]} | ${JSON.stringify(q[6]).slice(0,110)}`);[...o.sd,...o.khac,...o.loi].forEach(z=>console.log('      '+z))})};
  in_('TRẢ LỜI KHÁC ĐÁP ÁN',out.filter(o=>o.sd.length));in_('CÓ ĐÁP ÁN THỨ HAI',out.filter(o=>!o.sd.length&&o.khac.length));in_('CÓ GHI CHÚ LỖI',out.filter(o=>!o.sd.length&&!o.khac.length&&o.loi.length));
  in_('CẢ HAI THẤY LỆCH BẬC',out.filter(o=>o.cung));in_('HAI GIÁM KHẢO CHẤM XA NHAU',out.filter(o=>o.xa));
  fs.writeFileSync(path.join(dir,'gop.json'),JSON.stringify(out));
}
