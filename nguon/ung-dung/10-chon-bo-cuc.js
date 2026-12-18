/* ---------- ?chon: thanh so sánh các phương án bố cục ----------
   Mở ra vẫn là trang đầu như học sinh thấy. Thanh dưới cùng đổi bố cục; "Câu mẫu" lướt qua từng dạng bài. */
if(DEMO){document.documentElement.style.setProperty("--sw","52px");document.body.style.paddingBottom="52px";const s=document.createElement("div");s.id="sw";s.innerHTML='<button data-l="a">A</button><button data-l="b">B</button><button data-l="c">C</button><button class="nx">Câu mẫu</button>';document.body.append(s);
 const pick=f=>BANK.findIndex(f),K=[pick(q=>q[0]==="r"&&q[4]==="q"&&q[7].length>150),pick(q=>q[4]==="dic"&&q[1]===3),pick(q=>q[4]==="gap"&&q[1]===2),pick(q=>q[0]==="l"&&q[4]==="q"&&q[1]===3),pick(q=>q[4]==="drag"&&q[1]===3),pick(q=>q[4]==="mat"),pick(q=>q[4]==="ord"&&q[1]===3),pick(q=>q[4]==="err"),pick(q=>q[4]==="pic")],draw0=draw;let n=-1;
 const card=()=>{const i=K[n],q=BANK[i],k=q[4];return cur=S.cur={i,p:CHOICE[k]?shuf(4):k==="mat"?[shuf(5),shuf(5)]:k==="err"?0:shuf(q[6][0].length+q[6][1].length),plays:0,v:2}};
 const go=()=>{stopAudio();n=(n+1)%K.length;if(!SAMPLE){if(S&&phase&&!$("#quiz").hidden)keep();SAMPLE=true;S={name:"Xem thử",total:25,start:3,active:SKILLS.slice(),ans:[[0,0],[1,0],[2,0],[3,0]],ms:0,st:4,at:Date.now()};t0=Date.now();show("quiz")}card();render()};
 draw=(...a)=>{if(!SAMPLE)return draw0(...a);n=(n+1)%K.length;card()};
 const lay=l=>{LAY=l;store.set("kb_lay",l);s.querySelectorAll("[data-l]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));size();fitAll();if(!$("#quiz").hidden&&cur&&phase!=="done")render();else fitWork()};
 s.onclick=e=>{const b=e.target.closest("button");if(!b||phase==="intro"||document.querySelector("dialog[open]"))return;wake();b.dataset.l?lay(b.dataset.l):go()};
 lay(LAY)}
