import asyncio,json
from playwright.async_api import async_playwright
from chung import *
DAT="""([i,dung])=>{LAY='a';size();S={name:'x',total:25,start:1,active:SKILLS.slice(),ans:[[0,0]],ms:0,st:1};show('quiz');const q=BANK[i],N=q[6][0].length+(q[6][1]?q[6][1].length:0),m=q[6][0].length;phase='ask';S.ans=[[0,0]];S.st=6;cur={i,plays:1,v:2,p:[...Array(N).keys()]};render();if(dung)for(let j=0;j<m;j++)Q.tap(j);else for(let j=m-1;j>=0;j--)Q.tap(j);check()}"""
DO="""()=>{const x=document.querySelector('#qb .in'),r=x.getBoundingClientRect();return {sh:x.scrollHeight,ch:x.clientHeight,sw:x.scrollWidth,cw:x.clientWidth,html:x.innerHTML.slice(0,900),con:[...x.querySelectorAll('*')].map(e=>{const b=e.getBoundingClientRect();return [e.tagName,e.className&&e.className.baseVal===undefined?e.className:'svg',Math.round(b.top-r.top),Math.round(b.bottom-r.top),Math.round(b.left-r.left),Math.round(b.right-r.left),getComputedStyle(e).position]}).filter(a=>a[3]>r.height+2||a[5]>r.width+2).slice(0,12)}}"""
async def main():
    async with async_playwright() as pw:
        b=await trinh_duyet(pw)
        for ten in('iphone-max','may-rat-nho'):
            for i,d in((280,True),(280,False),(281,True)):
                p=await mo(b,*MAY[ten]);await p.evaluate(DAT,[i,d]);
                await p.evaluate("()=>document.getAnimations().forEach(a=>a.cancel())");k0=await p.evaluate(DO);await p.wait_for_timeout(1800);k=await p.evaluate(DO)
                await p.screenshot(path=f'ra/wk-{ten}-{i}-{d}.png');print(ten,i,d,'ngay:',k0['sh'],k0['ch'],'| sau 1,8 giây:',k['sh'],k['ch'],k['sw'],k['cw']);print('   ngay',json.dumps(k0['con']));print('   sau',json.dumps(k['con']));print('   ',k['html'][:700]);await p.context.close()
        await b.close()
asyncio.run(main())
