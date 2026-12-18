/* ---------- năm thang đo: mỗi chứng chỉ một kiểu biểu đồ và một bảng màu ----------
   nen: hai màu nền. nut: màu nút, chu: chữ trên nút, day: chân nút. ve(g): hình vẽ trong khung rộng 320, cao CK (CK lấy theo chỗ trống trên máy, nên máy dài thì biểu đồ cao lên, không để trống).
   buoc(g): các điểm đặt chân của nhân vật [x, y]; tới bước thứ i thì mọi phần có data-b <= i sáng lên, bước cuối bật thêm lớp "cuoi". */
const RUOT=(nen,vien)=>`<rect x="3" y="3" width="36" height="29" rx="7" fill="${nen}" stroke="${vien}" stroke-width="4"/><path d="M12 15q3-5 6 0M24 15q3-5 6 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M16.5 20h9q-1 5-4.5 5T16.5 20z" fill="#fff"/>`;
const NHO=(nen,vien,lop)=>`<svg class="${lop}" viewBox="0 0 42 36" aria-hidden="true">${RUOT(nen,vien)}</svg>`;
let CK=260;
const THANGDO=(()=>{
 const chu=(x,y,t,z,o)=>`<text x="${x}" y="${y}" font-size="${z}" ${o||""}>${t}</text>`;
 const cotX=k=>10+k*51,cotH=k=>36+k*(CK-96)/6.1;
 /* IELTS: đồng hồ nửa vòng 0 đến 9 */
 const gy=()=>CK<330?222:198+(CK-330)/2,KI=[[0,3.5],[0,3.5],[0,3.5],[4,5],[5.5,6.5],[7,9]],go=(b,R)=>{const a=Math.PI*(1-b/9);return[160+R*Math.cos(a),gy()-R*Math.sin(a)]},cung=(a,b)=>{const p=go(a,134),q=go(b,134);return`M${p.map(v=>v.toFixed(1)).join(" ")}A134 134 0 0 1 ${q.map(v=>v.toFixed(1)).join(" ")}`};
 /* TOEIC: tháp điểm 10 đến 990, năm tầng theo màu chứng chỉ TOEIC */
 const KT=[[10,115],[120,220],[225,545],[550,780],[785,940],[945,990]],TT=[[10,"#F58220"],[220,"#9A6233"],[470,"#2FB45A"],[730,"#2F9BF0"],[860,"#FFC72C"],[990]],ty=s=>CK-14-(s-10)/980*(CK-44),giua=k=>(KT[k][0]+KT[k][1])/2;
 /* APTIS: cột từng kỹ năng trên lưới bậc, như phiếu điểm Aptis */
 const ab=()=>(CK-112)/5,ay=l=>CK-44-l*ab(),AM=["#22D3E6","#FF5FB0","#FFC93C","#B79BFF"];
 /* VSTEP: con đường sáu ngôi sao, mỗi sao một bậc của khung 6 bậc Việt Nam */
 const dv=()=>[[24,240],[72,212],[128,220],[182,188],[228,146],[262,98],[288,48]].map(([x,y])=>[x,CK-20-(240-y)*(CK-70)/190]),sao=(x,y,R)=>[...Array(10)].map((_,k)=>{const r=k%2?R*.46:R,a=k*.62832;return(x+Math.sin(a)*r).toFixed(1)+","+(y-Math.cos(a)*r).toFixed(1)}).join(" ");
 const uon=P=>{let o="M"+P[0];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];o+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(d[0]-b[0])/6} ${c[1]-(d[1]-b[1])/6} ${c[0]} ${c[1]}`}return o};
 return{
 CEFR:{nen:["#2F8A90","#0E363B"],nut:"#0B3338",chu:"#fff",day:"#041b1e",
  ve:g=>LV.map((l,k)=>{const x=cotX(k),h=cotH(k),y=CK-10-h;return`<g data-b="${k}" class="${k===g.lv?"dich":""}"><rect x="${x}" y="${y}" width="44" height="${h}" rx="11" fill="#fff" opacity=".12"/><g class="dang0"><rect x="${x}" y="${y}" width="44" height="${h}" rx="11" fill="${LC[k]}"/><rect x="${x}" y="${y}" width="44" height="${h}" rx="11" fill="url(#bong)"/></g><rect class="vien" x="${x}" y="${y}" width="44" height="${h}" rx="11"/>${chu(x+22,CK-20,l,15,`class="nhan" text-anchor="middle" style="--nh:${k>3?"#fff":"#0B3338"}"`)}</g>`}).join("")+`<g class="gia">${chu(14,30,"CEFR ước tính",14,'fill="#fff" font-weight="600"')}${chu(12,CK<330?76:92,LV[g.lv],CK<330?48:66,'fill="#FFD978"')}</g>`,
  buoc:g=>[...Array(g.lv+1).keys()].map(k=>[cotX(k)+22,CK-10-cotH(k)])},
 IELTS:{nen:["#F2284A","#8E0620"],nut:"#D9112F",chu:"#fff",day:"#8E0620",
  ve:g=>{const [a,b]=KI[g.lv],n=Math.floor(a);let o="";for(let k=0;k<9;k++)o+=`<path class="c0" d="${cung(k+.035,k+.965)}"/><path class="c1" data-b="${k<n?k:99}" d="${cung(k+.035,k+.965)}" style="stroke:rgb(255,${Math.round(150+k*12)},${Math.round(160+k*11)})"/>`;
   if(a>n)o+=`<path class="c1 cu" d="${cung(n+.035,a)}" style="stroke:#FFD9DE"/>`;o+=`<path class="c2 cu" d="${cung(a+.03,b-.03)}"/>`;
   for(let k=0;k<=9;k++){const p=go(k,103);o+=chu(p[0],p[1]+5,k,14,`text-anchor="middle" fill="#fff" opacity=".85"`)}
   return o+`<g class="gia">${CK<330?chu(160,168,"IELTS ước tính",13,'text-anchor="middle" fill="#fff" font-weight="600"')+chu(160,206,QUYDOI.IELTS[g.lv],31,'text-anchor="middle" fill="#FFE27A"'):chu(160,gy()+38,"IELTS ước tính",16,'text-anchor="middle" fill="#fff" font-weight="600"')+chu(160,gy()+92,QUYDOI.IELTS[g.lv],56,'text-anchor="middle" fill="#FFE27A"')}</g>`},
  buoc:g=>{const [a,b]=KI[g.lv],n=Math.floor(a);return(n?[...Array(n).keys()].map(k=>k+.5):[.5,1.2]).concat((a+b)/2).map(v=>go(v,151))}},
 TOEIC:{nen:["#2667D8","#0A1F5C"],nut:"#1450B8",chu:"#fff",day:"#0A1F5C",
  ve:g=>{const [a,b]=KT[g.lv],m=giua(g.lv),yt=Math.max(52,Math.min(CK-32,ty(m)));let o=`<clipPath id="thap"><rect x="52" y="30" width="58" height="${CK-44}" rx="15"/></clipPath><g clip-path="url(#thap)">`;
   for(let k=0;k<5;k++){const y=ty(TT[k+1][0]),h=ty(TT[k][0])-y;o+=`<rect x="52" y="${y}" width="58" height="${h}" fill="${TT[k][1]}" opacity=".26"/><g data-b="${TT[k][0]<=m?k:99}"><g class="dang0"><rect x="52" y="${y}" width="58" height="${h}" fill="${TT[k][1]}"/><rect x="52" y="${y}" width="22" height="${h}" fill="#fff" opacity=".28"/></g></g>`}
   o+='</g>';[10,220,470,730,860,990].forEach(s=>o+=chu(44,ty(s)+5,s,13,'text-anchor="end" fill="#fff" opacity=".85"'));
   return o+`<rect class="khoang cu" x="47" y="${ty(b)-2}" width="68" height="${Math.max(12,ty(a)-ty(b)+4)}" rx="9"/><g class="gia">${chu(168,yt-16,"TOEIC ước tính",13,'fill="#fff" font-weight="600"')}${chu(168,yt+14,QUYDOI.TOEIC[g.lv],27,'fill="#FFD84D"')}</g>`},
  buoc:g=>{const m=giua(g.lv),o=[];for(let k=0;k<5;k++)if(TT[k][0]<=m)o.push([138,TT[k+1][0]<=m?ty(TT[k+1][0])+12:Math.max(46,ty(m)+16)]);return o}},
 APTIS:{nen:["#6C35D0","#23085A"],nut:"#5B2BB5",chu:"#fff",day:"#23085A",
  ve:g=>{let o="";QUYDOI.APTIS.forEach((l,k)=>o+=`<path d="M40 ${ay(k)}H310" stroke="#fff" stroke-opacity="${k===g.lv?.75:.2}" stroke-width="${k===g.lv?2.5:1.5}" ${k===g.lv?'stroke-dasharray="2 7" stroke-linecap="round"':""}/>`+chu(32,ay(k)+5,l,14,`text-anchor="end" fill="${k===g.lv?"#FFE27A":"#fff"}"`));
   SKILLS.forEach((s,i)=>{const x=50+i*66,q=g.skills[s],h=Math.max(8,(q?q.lv:0)*ab()+6);o+=`<g data-b="${i}"><g class="dang0"><rect x="${x}" y="${CK-38-h}" width="48" height="${h}" rx="10" fill="${AM[i]}"/><rect x="${x}" y="${CK-38-h}" width="48" height="${h}" rx="10" fill="url(#bong)"/></g></g>`+chu(x+24,CK-16,SN[s],12.5,'text-anchor="middle" fill="#fff"')});
   return o+`<g class="gia">${chu(16,30,"APTIS ước tính",14,'fill="#fff" font-weight="600"')}${chu(306,38,QUYDOI.APTIS[g.lv],36,'text-anchor="end" fill="#FFE27A"')}</g>`},
  buoc:g=>SKILLS.map((s,i)=>[74+i*66,CK-38-Math.max(8,(g.skills[s]?g.skills[s].lv:0)*ab()+6)])},
 VSTEP:{nen:["#FFD94A","#F49A00"],nut:"#FFC21A",chu:"#7A0A0F",day:"#C77800",
  ve:g=>{const DV=dv();let o=`<path d="${uon(DV)}" fill="none" stroke="#8A3B00" stroke-opacity=".35" stroke-width="20" stroke-linecap="round"/><path d="${uon(DV)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 11" stroke-linecap="round"/>`;
   for(let k=1;k<7;k++){const [x,y]=DV[k];o+=`<polygon points="${sao(x,y,21)}" fill="#8A3B00" opacity=".3"/><g data-b="${k<=g.lv?k:99}" class="${k===g.lv?"dich":""}"><polygon class="dang1" points="${sao(x,y,21)}" fill="#D7141A" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>`+chu(x,y+5.5,k,14,'text-anchor="middle" fill="#fff"')}
   [[3,"4.0"],[4,"6.0"],[5,"8.5"]].forEach(([k,t])=>o+=chu(DV[k][0]+23,DV[k][1]+24,t,13,'fill="#7A0A0F"'));
   return o+`<g class="gia">${chu(18,30,"VSTEP ước tính",14,'fill="#7A0A0F" font-weight="600"')}${chu(17,68,QUYDOI.VSTEP[g.lv],g.lv?38:26,'fill="#B30D14"')}${chu(18,94,["","","","4.0 – 5.5 điểm","6.0 – 8.0 điểm","8.5 – 10 điểm"][g.lv],17,'fill="#7A0A0F"')}</g>`},
  buoc:g=>dv().slice(0,g.lv+1).map(([x,y],k)=>[x,y-(k?15:2)])}}})();
const KHUNG=(k,g)=>`<svg class="thang" viewBox="0 0 320 ${CK}" role="img" aria-label="${k==="CEFR"?"Bậc "+LV[g.lv]:k+" ước tính "+QUYDOI[k][g.lv]}"><defs><linearGradient id="bong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>${THANGDO[k].ve(g)}<g class="leo"><g class="leo1"><g transform="translate(-23.1,-38) scale(1.1)">${RUOT("#17474C",k==="VSTEP"?"#fff":"#F4BE66")}</g></g></g></svg>`;

/* biểu tượng cho từng chủ điểm: khớp từ đầu tiên trong danh sách, không khớp thì theo kỹ năng */
const EMO=[["gọi món|thực đơn|đồ ăn","🍜"],["giá|mua sắm","🛍️"],["du lịch|chuyến đi|khách sạn|máy bay","✈️"],["đi lại|nhà ga|vé","🚌"],["gia đình","👨‍👩‍👧"],["cảm xúc|cảm giác|thái độ|-ed","😊"],["thời tiết","⛅"],["sức khỏe","💪"],["tuyển dụng|công việc|nghề|kinh doanh","💼"],["môi trường","🌱"],["số liệu|xu hướng","📈"],["con vật","🐶"],["nhà cửa|việc nhà|trong nhà","🏠"],["tiền bạc","💰"],["khoa học","🔬"],["phim","🎬"],["sách|văn","📚"],["mỉa mai|chê|hàm ý|gián tiếp|nói giảm|khéo","🤫"],["điện thoại|tổng đài|tin nhắn","📱"],["email","📧"],["biển báo|quy định|thông báo|giấy tờ","🪧"],["chỉ đường|vị trí","🗺️"],["màu sắc","🎨"],["bài giảng","🎓"],["tranh luận|lập luận|luận điểm|nghị luận|quan điểm|ý kiến|tường thuật","🗣️"],["lý do|nguyên nhân|suy luận|suy đoán|điều tra|chi tiết","🔍"],["điều kiện|câu ước|suggest","🤔"],["quá khứ|hoàn thành|used to|xưa|hôm qua|regret","⏳"],["tương lai|look forward|going to","🚀"],["so sánh","⚖️"],["đảo ngữ|nhấn mạnh","🔄"],["bị động|nhờ, thuê","🛠️"],["câu hỏi|từ để hỏi","❓"],["nối|liên kết","🔗"],["nhầm|trái nghĩa|đồng nghĩa|phân biệt","👯"],["giờ|ngày|thời gian","⏰"],["học thuật|nâng cao","🧠"],["cụm|kết hợp|tiền tố","🧩"],["miêu tả","✍️"],["dạng từ|sắc thái|tính từ","🎭"],["tính cách|con người","🙂"],["hoạt động|thói quen","🏃"],["quảng cáo|nhận xét|đánh giá","⭐"]].map(([a,b])=>[new RegExp(a,"i"),b]);
const emo=(t,s)=>(EMO.find(x=>x[0].test(t))||[0,{g:"✏️",v:"🔤",l:"🎧",r:"📖"}[s]])[1];
