const fs=require('fs');const src=fs.readFileSync(__dirname+'/../nguon/ngan-hang-cau-hoi.js','utf8')+fs.readFileSync(__dirname+'/../nguon/cham-diem.js','utf8');
new Function('fs',src+`
const N=700;const gauss=()=>Math.sqrt(-2*Math.log(Math.random()))*Math.cos(6.283*Math.random());
function run(noise,retest,active,label,startErr=true){
 let ex=0,adj=0,tot=0,err=0;const by=[0,0,0,0,0,0],byn=[0,0,0,0,0,0];let same=0;
 const off=BANK.map(()=>gauss()*noise);
 for(let n=0;n<N;n++){const t=.2+Math.random()*5.7,sk={};SKILLS.forEach(s=>sk[s]=t+gauss()*.3);
  const start=startErr?[1,2,3,4][Math.floor(Math.random()*4)]:Math.max(1,Math.min(4,Math.round(t)));
  let seen=new Set(),g;for(let r=0;r<(retest?2:1);r++){const a=[];while(a.length<(globalThis.LEN||25)){const i=nextItem(a,start,active,seen,Math.random,globalThis.LEN||25);const p=pOK(sk[BANK[i][0]],diff(BANK[i])+off[i]);a.push([i,Math.random()<p?0:1])}
   g=grade(a);a.forEach(x=>seen.add(x[0]))}
  const L=lvOf(t);tot++;byn[L]++;if(g.lv===L){ex++;by[L]++}if(Math.abs(g.lv-L)<=1)adj++;err+=Math.abs(g.t-t)}
 console.log(label,'dung bac',(ex/tot*100).toFixed(0)+'%','lech<=1',(adj/tot*100).toFixed(1)+'%','sai so TB',(err/tot).toFixed(2),'theo bac',by.map((x,k)=>LV[k]+':'+(x/byn[k]*100).toFixed(0)).join(' '))}
run(0,0,SKILLS,'ly tuong      ');run(.4,0,SKILLS,'do kho lech .4');run(.4,1,SKILLS,'lam lai lan 2 ');run(.4,0,['g','v','r'],'khong nghe    ');
const all=(f)=>{const a=[];while(a.length<(globalThis.LEN||25))a.push((i=>[i,f(i)])(nextItem(a,2,SKILLS,new Set(),Math.random,globalThis.LEN||25)));return grade(a)};
console.log('dung het',JSON.stringify(all(()=>0)));console.log('khong biet het',JSON.stringify(all(()=>4)));
const h=[0,0,0,0,0,0];for(let i=0;i<1000;i++)h[all(()=>Math.floor(Math.random()*4)).lv]++;console.log('bam bua',h.map((x,k)=>LV[k]+':'+x/10+'%').join(' '));
globalThis.LEN=40;run(.4,0,SKILLS,"40 cau         ");`)(fs);
