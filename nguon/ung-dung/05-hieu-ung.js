/* ---------- hiệu ứng nổ: dưới 0,6 giây, không chặn thao tác ---------- */
const PT=[];let fxOn=false;
const TIER=s=>s>=15?3:s>=10?2:s>=5?1:0;
/* cùng bảng màu với thanh combo: kem, vàng nắng, mật ong, từ x15 là đỏ tím */
const PAL=[["#FFD978","#fff","#F59CA6","#FFB84D","#BFEFEA"],["#FFC83D","#FFEDB0","#fff","#FFB020"],["#FFA63D","#FFE08A","#FF7E5F","#fff"],["#FF3F6C","#B65CFF","#fff","#FF9AD5","#FFC83D"]];
/* tỏa hạt từ một điểm. a0..a1: góc, v: quãng bay, T: thời gian ms, star: toàn sao */
function emit(x,y,n,o){if(CALM)return;const t=performance.now()+(o.wait||0);for(let i=0;i<n;i++){const py=y+(Math.random()-.5)*(o.h||0);let a=o.a0+(o.a1-o.a0)*Math.random(),v=o.v*(.35+Math.random()*.75);
  /* sắp bay qua mép trên thì đổi hướng xuống, phần còn lại bay ngắn lại, để sao không bị cắt */
  const len=-Math.sin(a)*v,cho=Math.max(4,py-20);if(len>cho){if(Math.random()<.75)a=-a;else v*=cho/len}
  PT.push({x:x+(Math.random()-.5)*(o.w||0),y:py,a,v,s:(o.s||9)*(.6+Math.random()*.8),q:o.star?2:i%3,c:o.c[i%o.c.length],w:Math.random()*9-4.5,g:o.g===undefined?70:o.g,t,T:o.T*(.75+Math.random()*.35)})}if(!fxOn)run()}
/* mỗi hình hạt (tròn, vạch, sao) mỗi màu chỉ vẽ một lần ra ảnh nhỏ, sau đó dán ảnh. Mỗi khung hình chỉ xóa đúng vùng vừa có hạt, không xóa cả màn. */
const HAT={};
const hat=(q,c)=>HAT[q+c]||(HAT[q+c]=(()=>{const e=document.createElement("canvas"),x=e.getContext("2d");e.width=e.height=64;x.translate(32,32);x.fillStyle=c;if(q===0){x.beginPath();x.arc(0,0,14,0,7);x.fill()}else if(q===1)x.fillRect(-22.4,-6.2,44.8,12.4);else saoVe(x,26.6);return e})());   // 28 điểm ảnh = một cỡ hạt
function run(){fxOn=true;const c=$("#fx"),d=Math.min(devicePixelRatio||1,$("#quiz").hidden?2:1.5),x=c.getContext("2d");const W=Math.round(innerWidth*d),H=Math.round(innerHeight*d);if(c.width!==W||c.height!==H){c.width=W;c.height=H}else{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H)};c.classList.add("on");
 let v=null;(function f(){const now=performance.now();x.setTransform(d,0,0,d,0,0);if(v)x.clearRect(v[0],v[1],v[2]-v[0],v[3]-v[1]);v=null;for(let i=PT.length-1;i>=0;i--){const o=PT[i],p=(now-o.t)/o.T;if(p>=1){PT.splice(i,1);continue}if(p<0)continue;const e=1-(1-p)**3,X=o.x+Math.cos(o.a)*o.v*e,Y=o.y+Math.sin(o.a)*o.v*e+o.g*p*p,k=o.s*d/28,cs=Math.cos(o.w*p)*k,sn=Math.sin(o.w*p)*k,r=o.s*1.7;
   x.globalAlpha=p<.6?1:(1-p)/.4;x.setTransform(cs,sn,-sn,cs,X*d,Y*d);x.drawImage(hat(o.q,o.c),-32,-32);
   v=v?[Math.min(v[0],X-r),Math.min(v[1],Y-r),Math.max(v[2],X+r),Math.max(v[3],Y+r)]:[X-r,Y-r,X+r,Y+r]}
  if(PT.length)requestAnimationFrame(f);else{fxOn=false;c.classList.remove("on")}})()}
const C2=6.283;
function saoVe(x,r){x.beginPath();for(let k=0;k<10;k++){const R=k%2?r*.44:r,b=k*.6283;x.lineTo(Math.sin(b)*R,-Math.cos(b)*R)}x.closePath();x.fill()}
function burst(big,t){const r=$("#qb").getBoundingClientRect(),c=PAL[t||0],n=big?26:12,T=big?620:430,v=big?230:140;
 emit(r.left,r.top+r.height/2,n,{a0:2.2,a1:4.1,v,h:r.height*.8,T,c});emit(r.right,r.top+r.height/2,n,{a0:-.95,a1:.95,v,h:r.height*.8,T,c});emit(r.left+r.width/2,r.top,n,{a0:3.5,a1:5.9,v,w:r.width*.8,T,c})}
/* sao tỏa ra từ đầu thanh combo */
function barStars(s){const b=$(".bar"),r=b.getBoundingClientRect(),w=b.firstElementChild.getBoundingClientRect(),t=TIER(s),c=PAL[t],y=r.top+r.height/2,mile=s>=5&&s%5===0,x=Math.max(w.left+14,r.left+r.width*Math.min(1,S.ans.length/N()));
 emit(x,y,mile?30:9+t*4,{a0:0,a1:C2,v:mile?170:70+t*20,T:mile?700:480,c,s:mile?13:10,star:true,wait:90});
 if(s>1)emit((r.left+x)/2,y,mile?34:6+t*6,{a0:mile?0:3.3,a1:mile?C2:6.1,v:mile?120:60,w:x-r.left,h:8,T:mile?650:440,c,s:mile?11:8,star:true,wait:60})}
/* HIỆU ỨNG CHẠY MÃI: mỗi hiệu ứng là một miếng riêng, vẽ đúng một lần, sau đó chỉ di chuyển, xoay, phóng to hoặc đổi độ trong.
   Card đồ họa tự làm được bốn việc đó nên máy không phải vẽ lại màn hình. Không làm chuyển động cho phần nằm bên trong một hình SVG, bóng đổ, nền hay màu. kiem-tra/nhe-may.py canh luật này. */
/* sao lấp lánh trên thanh combo: mỗi màu combo có MỘT dải sao vẽ sẵn thành ảnh (làm một lần rồi nhớ), 3 đến 5 lớp dải đó bay lên lặp mãi, lệch nhịp nhau.
   Mỗi lần chấm: gỡ hẳn dải cũ, mạch còn thì đặt dải mới đúng bề ngang. Không có chuyển động nào khi chưa tới combo x5. */
const DAI={},SAO3=[[12,11,7.5,.2],[45,9,5.5,.7],[76,11,6.8,-.25]];   // mỗi 96px có 3 ngôi sao: tâm ngang, tâm dọc, cỡ, góc xoay
const daiSao=t=>DAI[t]||(DAI[t]=(()=>{const c=document.createElement("canvas"),x=c.getContext("2d"),k=3,M=[["#FFC83D","#FFEDB0","#fff"],["#FFA63D","#FFE08A","#fff"],["#FF6E96","#D9A6FF","#fff"]][t-1];c.width=96*k;c.height=20*k;x.scale(k,k);
 SAO3.forEach(([a,b,r,g],i)=>{x.save();x.translate(a,b);x.rotate(g);x.fillStyle=M[i];saoVe(x,r);x.restore()});return`url(${c.toDataURL()})`})());
/* chỉ hiện ngôi sao nằm trọn trong thanh: dải bắt đầu ở mép ngôi sao trọn đầu tiên, dừng ở mép ngôi sao trọn cuối cùng. Thanh quá ngắn thì mỗi dải còn đúng một ngôi. */
function khungSao(x,W,k){const L=[];for(let m=-1;m*96<W;m++)SAO3.forEach(([a,,r])=>{const c=a+x+m*96;if(c-r>=0&&c+r<=W)L.push([c-r-1,c+r+1])});
 if(L.length)return[L[0][0],L[L.length-1][1],x];const [a,,r]=SAO3[k%3],c=r+Math.max(0,W-2*r)*(k*.37+.2)%1;return[c-r-1,c+r+1,c-a]}
function saoThanh(s){const b=$(".bar"),t=TIER(s);b.querySelectorAll(".saot").forEach(e=>e.remove());if(!t||CALM)return;const e=document.createElement("span"),w=b.firstElementChild.style.width,W=Math.max(20,(b.clientWidth-1)*parseFloat(w)/100);e.className="saot";e.setAttribute("aria-hidden","true");e.style.width=w;
 e.innerHTML=[0,37,71,18,55].slice(0,t+2).map((x,k)=>{const [l,r,x0]=khungSao(x,W,k);return`<i style="left:${l}px;width:${r-l}px;background-image:${daiSao(t)};background-position-x:${x0-l}px;animation-duration:${900+k*130}ms;animation-delay:-${k*310}ms"></i>`}).join("");b.append(e)}
addEventListener("resize",()=>{if($(".saot"))saoThanh(S.st||0)});
/* tia nắng xoay (nền màn đầu, hộp quà, cúp, thẻ rủ bạn): vẽ sẵn thành ảnh nhỏ rồi chỉ xoay ảnh */
const tiaAnh=(ten,n,ti,mau,trong,ngoai)=>{const c=document.createElement("canvas"),x=c.getContext("2d"),R=320;c.width=c.height=R*2;x.translate(R,R);x.fillStyle=mau;for(let k=0;k<n;k++){const a=k*C2/n;x.beginPath();x.moveTo(0,0);x.arc(0,0,R,a,a+C2/n*ti);x.fill()}
 x.globalCompositeOperation="destination-in";const g=x.createRadialGradient(0,0,R*trong,0,0,R*ngoai);g.addColorStop(0,"#000");g.addColorStop(1,"transparent");x.fillStyle=g;x.fillRect(-R,-R,R*2,R*2);document.documentElement.style.setProperty(ten,`url(${c.toDataURL()})`)};
tiaAnh("--tia-trang",18,.5,"#fff",.1,.62);tiaAnh("--tia-day",18,.5,"#fff",.9,1);tiaAnh("--tia-vang",15,.42,"#FFEE9E",.18,.8);
/* bảng nhảy mừng: tách miệng và hai chân thành miếng riêng để nhún liên tục mà không vẽ lại */
function tachMat(w){const f=w.querySelector(".face"),m=f&&f.querySelector(".lam"),l=w.querySelector(".legs");if(m&&!w.querySelector(".mieng")){const e=f.cloneNode(false);e.classList.add("mieng");e.append(m);f.after(e)}
 if(l&&!w.querySelector(".l2")){const e=l.cloneNode(true);l.classList.add("l1");e.classList.add("l2");l.querySelector(".c2").remove();e.querySelector(".c1").remove();l.after(e)}}
/* chữ combo to: hiện 1,45 giây. Trong lúc đó lớp phủ chặn mọi cú chạm, hết hình mới đi tiếp được (xem MOC trong 07-lam-bai.js) */
const MOC=1450;
function bigText(t,c){if(CALM)return;const b=$("#big");b.textContent=t;b.dataset.t=t;b.style.setProperty("--bc",c);[b,$("#veil")].forEach(e=>{e.classList.remove("go");void e.offsetWidth;e.classList.add("go")});const v=$("#veil");v.classList.add("chan");clearTimeout(bigText.t);bigText.t=setTimeout(()=>v.classList.remove("chan"),MOC)}

