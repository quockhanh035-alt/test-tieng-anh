/* ---------- năm thang đo: mỗi chứng chỉ một kiểu biểu đồ và một bảng màu ----------
   nen: hai màu nền. nut: màu nút, chu: chữ trên nút, day: chân nút. ve(g): hình vẽ trong khung rộng 320, cao CK (CK lấy theo chỗ trống trên máy, nên máy dài thì biểu đồ cao lên, không để trống).
   buoc(g): các điểm đặt chân của nhân vật [x, y]; tới bước thứ i thì mọi phần có data-b <= i sáng lên, bước cuối bật thêm lớp "cuoi". */
const RUOT=(nen,vien)=>`<rect x="3" y="3" width="36" height="29" rx="7" fill="${nen}" stroke="${vien}" stroke-width="4"/><path d="M12 15q3-5 6 0M24 15q3-5 6 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M16.5 20h9q-1 5-4.5 5T16.5 20z" fill="#fff"/>`;
const NHO=(nen,vien,lop)=>`<svg class="${lop}" viewBox="0 0 42 36" aria-hidden="true">${RUOT(nen,vien)}</svg>`;
let CK=260;
const cotCao=k=>36+k*(CK-96)/6.1;
const THANGDO=(()=>{
 const chu=(x,y,t,z,o)=>`<text x="${x}" y="${y}" font-size="${z}" ${o||""}>${t}</text>`;
 const cotX=k=>10+k*51,cotH=cotCao;
 /* chữ số nổi khối: năm lớp chân tối màu, lớp mặt có viền sáng MỎNG (thầy dặn 20/12) và vệt bóng ở nửa trên */
 const toi=h=>{const n=parseInt(h.slice(1),16);return"rgb("+[n>>16,n>>8&255,n&255].map(v=>Math.round(v*.5)).join()+")"};
 const so3=(x,y,t,z,m,neo,vien,bong)=>{const o=`font-size="${z}" text-anchor="${neo||"start"}" stroke-linejoin="round" stroke-width="${(z*(z<34?.06:.068)).toFixed(1)}"`,d=bong||toi(m);return`<g class="so3">${[5,4,3,2,1].map(i=>`<text x="${x}" y="${(y+i*z/20).toFixed(1)}" ${o} fill="${d}" stroke="${d}">${t}</text>`).join("")}<text x="${x}" y="${y}" ${o} fill="${m}" stroke="${vien||"#fff"}" paint-order="stroke">${t}</text><text x="${x}" y="${y}" font-size="${z}" text-anchor="${neo||"start"}" fill="url(#bongso)">${t}</text></g>`};
 const lap=(L)=>L.map(([x,y,r],i)=>`<path class="lap" style="animation-delay:${(i*.37).toFixed(2)}s" d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}z" fill="#fff"/>`).join("");
 /* IELTS: đồng hồ 240 độ. Từ 0 đến 4 chỉ chia số nguyên và chiếm ít chỗ; từ 4 đến 9 chia từng nửa điểm như thang điểm thật. */
 const IS=[[0,1],[1,2],[2,3],[3,4],...[...Array(10).keys()].map(k=>[4+k/2,4.5+k/2])],
  IF=b=>b<=4?b/4*.22:.22+(b-4)/5*.78,IV=()=>Math.min(1,CK/388),IR=()=>CK<330?80:106*IV(),IC=()=>CK<330?150:184*IV(),/* IV: khung cao từ 330 đến 388 thì thu nhỏ đều, để số điểm không bị cắt ở đáy */go=(b,r)=>{const a=(210-IF(b)*240)*Math.PI/180;return[160+r*Math.cos(a),IC()-r*Math.sin(a)]},
  cung=(a,b,r,ho=0)=>{const A=go(a,r),B=go(b,r),d=1.5*ho;return`M${A.map(v=>v.toFixed(1)).join(" ")}A${r} ${r} 0 ${(IF(b)-IF(a))*240>180?1:0} 1 ${B.map(v=>v.toFixed(1)).join(" ")}`};
 /* TOEIC: tháp điểm 10 đến 990, năm tầng theo màu chứng chỉ TOEIC */
 const KT=[[10,115],[120,220],[225,545],[550,780],[785,940],[945,990]],TT=[[10,"#FF9F45"],[220,"#F7B884"],[470,"#4FE08C"],[730,"#5CC8FF"],[860,"#FFD93D"],[990]],ty=s=>CK-14-(s-10)/980*(CK-44),giua=k=>(KT[k][0]+KT[k][1])/2;
 /* APTIS: cột từng kỹ năng trên lưới bậc, như phiếu điểm Aptis */
 const ab=()=>(CK-112)/5,ay=l=>CK-44-l*ab(),AM=["#22D3E6","#FF5FB0","#FFC93C","#B79BFF"];
 /* VSTEP: con đường sáu ngôi sao, mỗi sao một bậc của khung 6 bậc Việt Nam */
 const dv=()=>[[24,240],[72,212],[128,220],[182,188],[228,146],[262,98],[288,48]].map(([x,y])=>[x,CK-20-(240-y)*(CK-70)/190]),sao=(x,y,R)=>[...Array(10)].map((_,k)=>{const r=k%2?R*.46:R,a=k*.62832;return(x+Math.sin(a)*r).toFixed(1)+","+(y-Math.cos(a)*r).toFixed(1)}).join(" ");
 const uon=P=>{let o="M"+P[0];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];o+=`C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(d[0]-b[0])/6} ${c[1]-(d[1]-b[1])/6} ${c[0]} ${c[1]}`}return o};
 return{
 CEFR:{nen:["#2BB3BA","#0E7480"],nut:"#0B5C66",chu:"#fff",day:"#07424A",
  ve:g=>LV.map((l,k)=>{const x=cotX(k),h=cotH(k),y=CK-10-h;return`<g data-b="${k}" class="${k===g.lv?"dich":""}"><rect x="${x}" y="${y}" width="44" height="${h}" rx="11" fill="#fff" opacity=".12"/><g class="dang0"><rect x="${x}" y="${y}" width="44" height="${h}" rx="11" fill="${LC[k]}"/><rect x="${x}" y="${y}" width="44" height="${h}" rx="11" fill="url(#bong)"/></g></g>`}).join("")+`<g class="gia">${chu(14,30,"CEFR ước tính",14,'fill="#fff" font-weight="600"')}${so3(17,CK<330?82:110,LV[g.lv],CK<330?56:84,LC[g.lv])}${CK<330?lap([[112,44,8],[104,84,5]]):lap([[150,52,11],[138,112,7],[10,62,6]])}</g>`,
  tren:()=>LV.map((l,k)=>`<g data-b="${k}">${chu(cotX(k)+22,CK-20,l,15,`class="nhan" text-anchor="middle" style="--nh:${k>3?"#fff":"#0B3338"}"`)}</g>`).join(""),
  buoc:g=>[...Array(g.lv+1).keys()].map(k=>[cotX(k)+22,CK-10-cotH(k)])},
 IELTS:{nen:["#F8385A","#7C0419"],nut:"#D9112F",chu:"#fff",day:"#8E0620",
  /* một điểm chính xác: kim chỉ đúng điểm đó, cung tô tới đó, đoạn cuối sáng vàng. Không còn tia hào quang phía sau. Chữ "IELTS ước tính" và điểm đặt thấp xuống đáy khung cho kín chỗ trống. */
  ve:g=>{const d=diemIELTS(g),C=g.lv===5,/* 7.0+: tô kín tới 7, cả đoạn 7 đến 9 sáng vàng */R=IR(),y=IC(),w=R>100?30:24,nho=CK<330;let o=`<path d="${cung(0,9,R)}" fill="none" stroke="#4A0210" stroke-opacity=".45" stroke-width="${w+12}" stroke-linecap="round"/>`,m=0;
   IS.forEach(([p,q],k)=>{const e=p<4?.095:.028;o+=`<path class="gc0" stroke-width="${w}" d="${cung(p+(p<4?.095:.0275),q-(p<4?.095:.0275),R)}"/>`;
    if(q<d-.01||C&&q<=d){m=k+1;o+=`<path class="gc1" data-b="${k}" stroke-width="${w}" d="${cung(p+e,q-e,R)}" style="stroke:rgb(255,${Math.round(168+k*7)},${Math.round(178+k*6)})"/>`}
    else if(p<d-.01||C)o+=`<path class="gc2 cu" stroke-width="${w+7}" style="--i:0" d="${cung(p+(p<4?.06:.012),(C?q:Math.min(q,d))-(p<4?.06:.012),R)}"/>`});
   o+=`<path d="${cung(.08,8.92,R+w/2-5)}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="4" stroke-linecap="round"/>`;
   for(let k=0;k<=9;k+=k<4?1:.5){const n=k%1===0,p=go(k,R-w/2-(R>100?17:14)),tr=Math.abs(k-d)<.01;o+=chu(p[0].toFixed(1),(p[1]+(n?5.5:4)).toFixed(1),n?k:k.toFixed(1),(n?(R>100?17:14):(R>100?11.5:9.5))*(tr?1.25:1),`text-anchor="middle" fill="${tr?"#FFE27A":"#fff"}" ${n||tr?"":'opacity=".9"'}`)}
   const L=R-(R>100?56:44);o+=`<g class="kim" data-l="${L}" data-y="${y}"><path d="M${160-7} ${y}L160 ${y-L}L${160+7} ${y}z" fill="#4A0210" opacity=".35" transform="translate(3,5)"/><path d="M153 ${y}L160 ${y-L}L167 ${y}z" fill="url(#vang)"/></g>`;
   const v=ielts(g),z=nho?58:86*IV(),day=CK-8-z*.27,vy=Math.max(y+R*.5+(nho?30:44*IV())+z,day),ny=vy-z*.86-(nho?7:12);
   return o+`<g class="gia">${chu(160,ny.toFixed(1),"IELTS ước tính",nho?14:18,'text-anchor="middle" fill="#fff" font-weight="700"')}${so3(160,+vy.toFixed(1),v,z,"#FFD23F","middle","#FFF7D6","#A8480C")}${lap([[84,vy-z*.6,11],[238,vy-z*.75,9],[66,vy-z*.05,7],[256,vy-z*.1,10]])}</g>`},
  tren:()=>{const y=IC();return`<circle cx="160" cy="${y+3}" r="17" fill="#4A0210" opacity=".4"/><circle cx="160" cy="${y}" r="16" fill="url(#vang)"/><circle cx="160" cy="${y}" r="7" fill="#B00C2A"/>`},
  goc:g=>IF(diemIELTS(g))*240-120,
  buoc:g=>{const d=diemIELTS(g),r=IR()+(IR()>100?19:16),B=IS.filter(x=>x[1]<d-.01).map(x=>(x[0]+x[1])/2).concat(d);return(B.length<2?[d/2,d]:B).map(v=>go(v,r))}},
 TOEIC:{tenMax:160,nen:["#4C9BFF","#1746B8"],nut:"#1450B8",chu:"#fff",day:"#0B3582",
  ve:g=>{const [a,b]=KT[g.lv],m=giua(g.lv),yt=Math.max(52,Math.min(CK-32,ty(m)));let o=`<rect x="46" y="24" width="70" height="${CK-32}" rx="20" fill="#0B2E86" opacity=".35"/>`;
   for(let k=0;k<5;k++){const y=ty(TT[k+1][0])+1.5,h=ty(TT[k][0])-y-1.5,r=(n,f,e="")=>`<rect x="52" y="${y}" width="58" height="${h}" rx="9" fill="${f}" ${e}/>`;o+=r(0,"#fff",'opacity=".2"')+`<g data-b="${TT[k][0]<=m?k:99}"><g class="dang0">${r(0,TT[k][1])}<rect x="57" y="${y+4}" width="12" height="${Math.max(2,h-8)}" rx="6" fill="#fff" opacity=".5"/></g></g>`}
   [10,220,470,730,860,990].forEach(s=>o+=chu(40,ty(s)+5,s,13.5,'text-anchor="end" fill="#fff"'));
   return o+`<rect class="khoang cu" x="47" y="${ty(b)-2}" width="68" height="${Math.max(12,ty(a)-ty(b)+4)}" rx="9"/><g class="gia">${chu(166,yt-(g.lv===5||!g.lv?28:18),"TOEIC ước tính",14,'fill="#fff" font-weight="600"')}${so3(166,yt+16,QUYDOI.TOEIC[g.lv],g.lv===5||!g.lv?38:27,"#FFE04D","start","#FFFBE8","#0B2F86")}</g>`},
  buoc:g=>{const m=giua(g.lv),o=[];for(let k=0;k<5;k++)if(TT[k][0]<=m)o.push([138,TT[k+1][0]<=m?ty(TT[k+1][0])+12:Math.max(46,ty(m)+16)]);return o}},
 APTIS:{nen:["#6C35D0","#23085A"],nut:"#5B2BB5",chu:"#fff",day:"#3B1782",
  ve:g=>{let o="";QUYDOI.APTIS.forEach((l,k)=>o+=`<path d="M40 ${ay(k)}H310" stroke="#fff" stroke-opacity="${k===g.lv?.75:.2}" stroke-width="${k===g.lv?2.5:1.5}" ${k===g.lv?'stroke-dasharray="2 7" stroke-linecap="round"':""}/>`+chu(32,ay(k)+5,l,14,`text-anchor="end" fill="${k===g.lv?"#FFE27A":"#fff"}"`));
   SKILLS.forEach((s,i)=>{const x=50+i*66,q=g.skills[s],h=Math.max(8,(q?q.lv:0)*ab()+6);o+=`<g data-b="${i}"><g class="dang0"><rect x="${x}" y="${CK-38-h}" width="48" height="${h}" rx="10" fill="${AM[i]}"/><rect x="${x}" y="${CK-38-h}" width="48" height="${h}" rx="10" fill="url(#bong)"/></g></g>`+chu(x+24,CK-16,SN[s],12.5,'text-anchor="middle" fill="#fff"')});
   return o+`<g class="gia">${chu(16,30,"APTIS ước tính",14,'fill="#fff" font-weight="600"')}${so3(134,39,QUYDOI.APTIS[g.lv],38,"#FFD23F","start","#FFF7D6","#A8480C")}</g>`},
  buoc:g=>SKILLS.map((s,i)=>[74+i*66,CK-38-Math.max(8,(g.skills[s]?g.skills[s].lv:0)*ab()+6)])},
 VSTEP:{nen:["#FFD94A","#F49A00"],nut:"#FFC21A",chu:"#7A0A0F",day:"#C77800",
  ve:g=>{const DV=dv();let o=`<path d="${uon(DV)}" fill="none" stroke="#8A3B00" stroke-opacity=".28" stroke-width="22" stroke-linecap="round"/><path d="${uon(DV)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 11" stroke-linecap="round"/>`;
   for(let k=1;k<7;k++){const [x,y]=DV[k];o+=`<polygon points="${sao(x,y,22)}" fill="#FFF8E3" stroke="#B86A00" stroke-width="3" stroke-linejoin="round"/>`+chu(x,y+5.5,k,14,'text-anchor="middle" fill="#B86A00"')+`<g data-b="${k<=g.lv?k:99}" class="${k===g.lv?"dich":""}"><g class="dang1"><polygon points="${sao(x,y,23)}" fill="#E0151C" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>${chu(x,y+5.5,k,15,'text-anchor="middle" fill="#fff"')}</g></g>`}
   return o+`<g class="gia">${chu(18,30,"VSTEP ước tính",14,'fill="#7A0A0F" font-weight="600"')}${so3(20,g.lv?76:66,QUYDOI.VSTEP[g.lv],g.lv?44:26,"#E0151C")}${chu(20,116,["","","","4.0 – 5.5 điểm","6.0 – 8.0 điểm","8.5 – 10 điểm"][g.lv],17,'fill="#7A0A0F"')}</g>`},
  buoc:g=>dv().slice(0,g.lv+1).map(([x,y],k)=>[x,y-(k?15:2)])}}})();
const KHUNG=(k,g)=>`<svg class="thang" viewBox="0 0 320 ${CK}" role="img" aria-label="${k==="CEFR"?"Bậc "+LV[g.lv]:k+" ước tính "+quyDoi(k,g)}"><defs><linearGradient id="bong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".65" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="bongso" x1="0" y1="0" x2="0" y2="1"><stop offset=".15" stop-color="#fff" stop-opacity=".75"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="vang" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF6C9"/><stop offset=".5" stop-color="#FFD23F"/><stop offset="1" stop-color="#E79A00"/></linearGradient></defs>${THANGDO[k].ve(g)}</svg>`;

/* Mọi thứ CHUYỂN ĐỘNG trên thang đo đều là miếng riêng đè đúng chỗ cũ trên hình (cột, sao, kim, nhân vật, số điểm), không chạy bên trong SVG: iPhone phải vẽ lại cả hình mỗi khung nên giật và mất nét ở mép. */
const oThang=hopt=>{const W=hopt.clientWidth,H=hopt.clientHeight,s=Math.min(W/320,H/CK);return{W,H,s,ox:(W-320*s)/2,oy:(H-CK*s)/2}},px1=n=>n.toFixed(1)+"px";
const veMieng=(hopt,lop,x,y,w,h,ruot,css="",d="")=>{const o=oThang(hopt);return`<svg class="lop ${lop}" viewBox="${x} ${y} ${w} ${h}" style="left:${px1(o.ox+x*o.s)};top:${px1(o.oy+y*o.s)};width:${px1(w*o.s)};height:${px1(h*o.s)};${css}" ${d} aria-hidden="true">${ruot}</svg>`};
/* nhân vật: lớp ngoài đi tới từng chặng, lớp giữa nảy, bảng tên gắn trên đầu. Dùng chung cho thang đo và lộ trình */
const NV=(vien,ten)=>`<div class="nv1"><b class="ten">${esc(ten)}</b>${NHO("#17474C",vien,"nvh")}</div>`;
/* bước 1: tách các phần sẽ sáng lên dần. Hình gốc của chúng ẩn đi bằng lớp "tach" */
function tachNac(hopt,v,k,g){hopt.querySelectorAll(".lop:not(.nv)").forEach(e=>e.remove());const nv=hopt.querySelector(".nv"),them=t=>nv.insertAdjacentHTML("beforebegin",t);v.classList.remove("tach");
 v.querySelectorAll("[data-b] .dang0,[data-b] .dang1").forEach(e=>{const b=e.getBBox(),d=e.matches(".dang1")?3:0;them(veMieng(hopt,(d?"nacs":"nac")+(e.closest(".dich")?" dich":""),b.x-d,b.y-d,b.width+2*d,b.height+2*d,e.innerHTML,"",`data-b="${e.closest("[data-b]").dataset.b}"`))});
 const kim=v.querySelector(".kim");if(kim){const L=+kim.dataset.l,y=+kim.dataset.y;them(veMieng(hopt,"kiml",160-L,y-L,2*L,2*L,kim.innerHTML))}
 if(THANGDO[k].tren)them(veMieng(hopt,"tren",0,0,320,CK,THANGDO[k].tren(g)));v.classList.add("tach")}
/* bước 2, tới đích: số điểm nhịp đập, sao lấp lánh, quầng sáng ở bậc đạt được */
function tachLop(hopt,v,k,g){const nv=hopt.querySelector(".nv"),o=oThang(hopt),them=t=>nv.insertAdjacentHTML("beforebegin",t),
  theo=(e,d,lop,ruot,css)=>{const b=e.getBBox();them(veMieng(hopt,lop,b.x-d,b.y-d,b.width+2*d,b.height+2*d,ruot||e.outerHTML,css))};
 if(k==="CEFR"){const h=cotCao(g.lv),t=hopt.querySelector(".nac");t.insertAdjacentHTML("beforebegin",`<i class="lop quang" style="left:${px1(o.ox+(10+g.lv*51)*o.s)};top:${px1(o.oy+(CK-10-h)*o.s)};width:${px1(44*o.s)};height:${px1(h*o.s)};--lc:${LC[g.lv]};border-radius:${px1(11*o.s)}"></i>`)}
 v.querySelectorAll(".gc2").forEach(e=>theo(e,+e.getAttribute("stroke-width")/2+2,"tvang",`<path d="${e.getAttribute("d")}" fill="none" stroke="#FFF8D8" stroke-width="${e.getAttribute("stroke-width")}"/>`));
 v.querySelectorAll(".khoang").forEach(e=>{const q=n=>e.getAttribute(n);const khung=n=>`<rect x="${q("x")}" y="${q("y")}" width="${q("width")}" height="${q("height")}" rx="9" fill="none" stroke="#fff" stroke-width="${n}"/>`;/* khung và quầng sáng nằm TRƯỚC các tầng màu */theo(e,5,"khoangl",khung(5));theo(e,7,"tho",khung(9));});
 const sao=v.querySelector(".dich .dang1");if(sao)theo(sao,4,"saol",sao.innerHTML);
 theo(v.querySelector(".so3"),9,"so3l");v.querySelectorAll(".lap").forEach(e=>theo(e,1,"lapl",`<path d="${e.getAttribute("d")}" fill="#fff"/>`,e.getAttribute("style")))}

/* biểu tượng cho từng chủ điểm: khớp từ đầu tiên trong danh sách, không khớp thì theo kỹ năng */
const EMO=[["gọi món|thực đơn|đồ ăn","🍜"],["giá|mua sắm","🛍️"],["du lịch|chuyến đi|khách sạn|máy bay","✈️"],["đi lại|nhà ga|vé","🚌"],["gia đình","👨‍👩‍👧"],["cảm xúc|cảm giác|thái độ|-ed","😊"],["thời tiết","⛅"],["sức khỏe","💪"],["tuyển dụng|công việc|nghề|kinh doanh","💼"],["môi trường","🌱"],["số liệu|xu hướng","📈"],["con vật","🐶"],["nhà cửa|việc nhà|trong nhà","🏠"],["tiền bạc","💰"],["khoa học","🔬"],["phim","🎬"],["sách|văn","📚"],["mỉa mai|chê|hàm ý|gián tiếp|nói giảm|khéo","🤫"],["điện thoại|tổng đài|tin nhắn","📱"],["email","📧"],["biển báo|quy định|thông báo|giấy tờ","🪧"],["chỉ đường|vị trí","🗺️"],["màu sắc","🎨"],["bài giảng","🎓"],["tranh luận|lập luận|luận điểm|nghị luận|quan điểm|ý kiến|tường thuật","🗣️"],["lý do|nguyên nhân|suy luận|suy đoán|điều tra|chi tiết","🔍"],["điều kiện|câu ước|suggest","🤔"],["quá khứ|hoàn thành|used to|xưa|hôm qua|regret","⏳"],["tương lai|look forward|going to","🚀"],["so sánh","⚖️"],["đảo ngữ|nhấn mạnh","🔄"],["bị động|nhờ, thuê","🛠️"],["câu hỏi|từ để hỏi","❓"],["nối|liên kết","🔗"],["nhầm|trái nghĩa|đồng nghĩa|phân biệt","👯"],["giờ|ngày|thời gian","⏰"],["học thuật|nâng cao","🧠"],["cụm|kết hợp|tiền tố","🧩"],["miêu tả","✍️"],["dạng từ|sắc thái|tính từ","🎭"],["tính cách|con người","🙂"],["hoạt động|thói quen","🏃"],["quảng cáo|nhận xét|đánh giá","⭐"]].map(([a,b])=>[new RegExp(a,"i"),b]);
const emo=(t,s)=>(EMO.find(x=>x[0].test(t))||[0,{g:"✏️",v:"🔤",l:"🎧",r:"📖"}[s]])[1];
