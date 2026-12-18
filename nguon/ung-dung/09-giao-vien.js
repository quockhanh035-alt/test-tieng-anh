/* ---------- trang giáo viên: thêm #giaovien vào cuối địa chỉ ---------- */
function teacher(){show("tea");$("#tc").oninput=()=>{const m=$("#tc").value.match(/KB[12]-[A-Za-z0-9_-]+/g)||[],o=$("#to");
 if(!m.length){o.innerHTML=$("#tc").value.trim()?'<p class="note">Không thấy mã nào. Mã bắt đầu bằng KB2-.</p>':"";return}
 o.innerHTML=[...new Set(m)].map(c=>{const r=unpack(c);if(!r)return'<details><summary>Mã này bị thiếu hoặc đã bị sửa. Nhờ học viên gửi lại.</summary></details>';const g=grade(r.ans),ok=r.ans.filter(a=>a[1]===0).length;
 return`<details ${m.length===1?"open":""}><summary><b>${LV[g.lv]}</b><span>${esc(r.name)}</span><span>${dstr(r.date)}</span><span>${Math.max(1,Math.round(r.ms/6e4))} phút</span><span>Đúng ${ok}/${r.ans.length}</span></summary>
 <p>Chi tiết: ${fullLv(g)}. IELTS ước tính: ${IELTS[g.lv]}.${g.near!==null?` Gần ranh giới với ${LV[g.near]}.`:""}</p>${skillRows(g)}
 <div class="tw"><table><tr><th>Câu</th><th>Kỹ năng</th><th>Bậc</th><th>Đề</th><th>Học viên chọn</th><th>Đáp án</th></tr>${r.ans.map(([i,a],k)=>{const q=BANK[i];return`<tr><td>${k+1}</td><td>${SN[q[0]]}<small>${esc(TITLE[q[4]==="q"?q[0]:q[4]])}: ${esc(q[3])}</small></td><td>${LV[q[1]]}</td><td>${esc(q[4]==="ord"?vnOf(q):q[4]==="dic"?"(nghe và sắp xếp)":q[5].replace(/[\[\]]/g,""))}${q[7]&&(q[0]==="r"||q[0]==="l")?`<small>${esc(q[7])}</small>`:""}</td><td class="${a===0?"ok":"no"}">${a===4?"Không chắc":CHOICE[q[4]]?esc(q[6][a]):a===0?"Đúng":"Sai"}</td><td>${a===0&&CHOICE[q[4]]?"Đúng":esc(CHOICE[q[4]]?q[6][0]:answerText(q))}</td></tr>`}).join("")}</table></div></details>`}).join("")}}
function route(){if(location.hash==="#giaovien")teacher()}
addEventListener("hashchange",route);route();
