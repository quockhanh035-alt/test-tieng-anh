/* ---------- khám tiếng: thêm #tieng vào cuối link ---------- */
if(location.hash==="#tieng"){const d=document.createElement("dialog");d.id="kt";
 d.innerHTML=$("#dn .dx").outerHTML+`<h2>Khám tiếng</h2><p>Bấm từng nút xem nút nào kêu.</p><div class="drow"><button class="btn" data-d="the">Cách 1</button><button class="btn" data-d="web">Cách 2</button><button class="btn sec" data-d="hu">Hiệu ứng</button><label class="btn sec thr">Rung<input type="checkbox" switch aria-label="Rung"></label></div><p class="note" style="white-space:pre-line;text-align:left"></p>`;
 document.body.append(d);const o=d.querySelector(".note"),L=[],ghi=t=>{L.push(t);const v=(navigator.userAgent.match(/(?:OS|Android|Version\/)[ ]?[\d_.]+/g)||[]).join(", ");o.textContent=v+"\nWeb Audio: "+(ac?ac.state:"chưa có")+", "+((navigator.audioSession||{}).type||"máy không cho chọn loại tiếng")+"\n"+L.slice(-5).join("\n")};
 d.querySelector(".thr input").onchange=()=>{rung([60,50,120]);ghi(navigator.vibrate?"Rung: đã gửi":"Rung: máy này chỉ cho một cú tích nhẹ")};
 d.onclick=async e=>{const b=e.target.closest("[data-d]");if(!b)return;const k=b.dataset.d;if(k==="hu"){tone([[660,0,.15,.12],[990,.12,.25,.12]]);ghi("Hiệu ứng: đã gửi");return}
  stopAudio();const me=turn,t=Date.now();try{await PHAT[k]("check",me,()=>{});ghi((k==="the"?"Cách 1":"Cách 2")+": máy báo đang phát ("+(Date.now()-t)+" ms)")}catch(x){ghi((k==="the"?"Cách 1":"Cách 2")+": hỏng, "+x.name+" "+x.message)}};
 ghi("Sẵn sàng");moHop(d)}
