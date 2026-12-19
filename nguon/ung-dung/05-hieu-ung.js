/* ---------- hiệu ứng nổ: dưới 0,6 giây, không chặn thao tác ---------- */
const PT=[];let fxOn=false;
const TIER=s=>s>=20?3:s>=10?2:s>=5?1:0;
/* cùng bảng màu với thanh combo: kem, vàng nắng, mật ong, san hô */
const PAL=[["#FFD978","#fff","#F59CA6","#FFB84D","#BFEFEA"],["#FFC83D","#FFEDB0","#fff","#FFB020"],["#FFA63D","#FFE08A","#FF7E5F","#fff"],["#FF7E5F","#FFC83D","#fff","#FFA9B5","#2FB6B0"]];
/* tỏa hạt từ một điểm. a0..a1: góc, v: quãng bay, T: thời gian ms, star: toàn sao */
function emit(x,y,n,o){if(CALM)return;const t=performance.now()+(o.wait||0);for(let i=0;i<n;i++){const py=y+(Math.random()-.5)*(o.h||0);let a=o.a0+(o.a1-o.a0)*Math.random(),v=o.v*(.35+Math.random()*.75);
  /* sắp bay qua mép trên thì đổi hướng xuống, phần còn lại bay ngắn lại, để sao không bị cắt */
  const len=-Math.sin(a)*v,cho=Math.max(4,py-20);if(len>cho){if(Math.random()<.75)a=-a;else v*=cho/len}
  PT.push({x:x+(Math.random()-.5)*(o.w||0),y:py,a,v,s:(o.s||9)*(.6+Math.random()*.8),q:o.star?2:i%3,c:o.c[i%o.c.length],w:Math.random()*9-4.5,g:o.g===undefined?70:o.g,t,T:o.T*(.75+Math.random()*.35)})}if(!fxOn)run()}
function run(){fxOn=true;const c=$("#fx"),d=Math.min(devicePixelRatio||1,2),x=c.getContext("2d");const W=Math.round(innerWidth*d),H=Math.round(innerHeight*d);if(c.width!==W||c.height!==H){c.width=W;c.height=H};c.classList.add("on");
 (function f(){const now=performance.now();x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,innerWidth,innerHeight);for(let i=PT.length-1;i>=0;i--){const o=PT[i],p=(now-o.t)/o.T;if(p>=1){PT.splice(i,1);continue}if(p<0)continue;const e=1-(1-p)**3;
   x.globalAlpha=p<.6?1:(1-p)/.4;x.save();x.translate(o.x+Math.cos(o.a)*o.v*e,o.y+Math.sin(o.a)*o.v*e+o.g*p*p);x.rotate(o.w*p);x.fillStyle=o.c;
   if(o.q===0){x.beginPath();x.arc(0,0,o.s/2,0,7);x.fill()}else if(o.q===1)x.fillRect(-o.s*.8,-o.s*.22,o.s*1.6,o.s*.44);else{x.beginPath();for(let k=0;k<10;k++){const R=k%2?o.s*.42:o.s*.95,b=k*.6283;x.lineTo(Math.sin(b)*R,-Math.cos(b)*R)}x.closePath();x.fill()}x.restore()}
  if(PT.length)requestAnimationFrame(f);else{fxOn=false;c.classList.remove("on")}})()}
const C2=6.283;
function burst(big,t){const r=$("#qb").getBoundingClientRect(),c=PAL[t||0],n=big?26:12,T=big?620:430,v=big?230:140;
 emit(r.left,r.top+r.height/2,n,{a0:2.2,a1:4.1,v,h:r.height*.8,T,c});emit(r.right,r.top+r.height/2,n,{a0:-.95,a1:.95,v,h:r.height*.8,T,c});emit(r.left+r.width/2,r.top,n,{a0:3.5,a1:5.9,v,w:r.width*.8,T,c})}
/* sao tỏa ra từ đầu thanh combo */
function barStars(s){const b=$(".bar"),r=b.getBoundingClientRect(),w=b.firstElementChild.getBoundingClientRect(),t=TIER(s),c=PAL[t],y=r.top+r.height/2,mile=s>=5&&s%5===0,x=Math.max(w.left+14,r.left+r.width*Math.min(1,S.ans.length/N()));
 emit(x,y,mile?30:9+t*4,{a0:0,a1:C2,v:mile?170:70+t*20,T:mile?700:480,c,s:mile?13:10,star:true,wait:90});
 if(s>1)emit((r.left+x)/2,y,mile?34:6+t*6,{a0:mile?0:3.3,a1:mile?C2:6.1,v:mile?120:60,w:x-r.left,h:8,T:mile?650:440,c,s:mile?11:8,star:true,wait:60})}
/* HIỆU ỨNG CHẠY MÃI: mỗi hiệu ứng là một miếng riêng, vẽ đúng một lần, sau đó chỉ di chuyển, xoay, phóng to hoặc đổi độ trong.
   Card đồ họa tự làm được bốn việc đó nên máy không phải vẽ lại màn hình. Không làm chuyển động cho phần nằm bên trong một hình SVG, bóng đổ, nền hay màu. kiem-tra/nhe-may.py canh luật này. */
/* sao lấp lánh trên thanh combo: bay lên liên tục suốt chuỗi, càng cao càng nhiều sao */
{const e=document.createElement("span");e.className="saot";e.setAttribute("aria-hidden","true");e.innerHTML=[...Array(12).keys()].map(k=>`<svg viewBox="0 0 20 20" style="left:${(k*37+9)%97}%;--x:${k%2?7:-7}px;animation-duration:${820+k*137%460}ms;animation-delay:-${k*211%1200}ms"><path d="M10 1l2.700 5.800 6.300.800-4.600 4.400 1.200 6.300L10 15.200l-5.600 3.100 1.200-6.300L1 7.600l6.300-.8z"/></svg>`).join("");$(".bar").append(e)}
/* tia nắng xoay (nền màn đầu, hộp quà, cúp, thẻ rủ bạn): vẽ sẵn thành ảnh nhỏ rồi chỉ xoay ảnh */
const tiaAnh=(ten,n,ti,mau,trong,ngoai)=>{const c=document.createElement("canvas"),x=c.getContext("2d"),R=320;c.width=c.height=R*2;x.translate(R,R);x.fillStyle=mau;for(let k=0;k<n;k++){const a=k*C2/n;x.beginPath();x.moveTo(0,0);x.arc(0,0,R,a,a+C2/n*ti);x.fill()}
 x.globalCompositeOperation="destination-in";const g=x.createRadialGradient(0,0,R*trong,0,0,R*ngoai);g.addColorStop(0,"#000");g.addColorStop(1,"transparent");x.fillStyle=g;x.fillRect(-R,-R,R*2,R*2);document.documentElement.style.setProperty(ten,`url(${c.toDataURL()})`)};
tiaAnh("--tia-trang",18,.5,"#fff",.1,.62);tiaAnh("--tia-day",18,.5,"#fff",.9,1);tiaAnh("--tia-vang",15,.42,"#FFEE9E",.18,.8);
/* bảng nhảy mừng: tách miệng và hai chân thành miếng riêng để nhún liên tục mà không vẽ lại */
function tachMat(w){const f=w.querySelector(".face"),m=f&&f.querySelector(".mom"),l=w.querySelector(".legs");if(m&&!w.querySelector(".mieng")){const e=f.cloneNode(false);e.classList.add("mieng");e.append(m);f.after(e)}
 if(l&&!w.querySelector(".l2")){const e=l.cloneNode(true);l.classList.add("l1");e.classList.add("l2");l.querySelector(".c2").remove();e.querySelector(".c1").remove();l.after(e)}}
function bigText(t,c){if(CALM)return;const b=$("#big");b.textContent=t;b.dataset.t=t;b.style.setProperty("--bc",c);[b,$("#veil")].forEach(e=>{e.classList.remove("go");void e.offsetWidth;e.classList.add("go")})}

