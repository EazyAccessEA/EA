"""Same instruments for every site: axe, primary action position, small tap targets, screenshots, page facts.
Usage: python3 probe.py urls.txt out.jsonl   (urls.txt lines: label url)"""
import asyncio, json, sys, pathlib
from playwright.async_api import async_playwright

AXE = "https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js"
SHOTS = pathlib.Path(__file__).parent / "shots"; SHOTS.mkdir(exist_ok=True)
JS = r"""()=>{
const vis=e=>{const s=getComputedStyle(e);const b=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0&&b.width>0&&b.height>0&&!e.closest('[hidden],[aria-hidden=true]')};
const fixed=e=>{for(let n=e;n&&n!==document.body;n=n.parentElement){const p=getComputedStyle(n).position;if(p==='fixed'||p==='sticky')return true}return false};
const box=e=>{const b=e.getBoundingClientRect();return {x:Math.round(b.x),y:Math.round(b.y+scrollY),w:Math.round(b.width),h:Math.round(b.height)}};
const inline=e=>e.tagName==='A'&&!!e.closest('p,li p,dd')&&e.parentElement.innerText.trim().length>e.innerText.trim().length+3;
const tgt=[...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button]')].filter(vis).filter(e=>!inline(e));
const small=tgt.map(e=>({t:(e.innerText||e.getAttribute('aria-label')||e.name||e.tagName).trim().slice(0,30),...box(e)})).filter(o=>o.w<24||o.h<24);
const RX=/(contact|let.?s talk|talk|get in touch|enquir|start a project|start|book|quote|hire|work with|audit|say hello|hello|call)/i;
const ctas=tgt.filter(e=>RX.test((e.innerText||e.getAttribute('aria-label')||'').replace(/\s+/g,' '))||/\/(contact|enquir|quote|book|start)/i.test(e.getAttribute('href')||''));
const firstCta=ctas.map(e=>({t:(e.innerText||e.getAttribute('aria-label')||'').trim().slice(0,40),fixed:fixed(e),...box(e)}))
  .sort((a,b)=>(a.fixed?0:a.y)-(b.fixed?0:b.y))[0]||null;
const txt=document.body.innerText;
return {title:document.title,h1:(document.querySelector('h1')?.innerText||'').trim().slice(0,120),
 metaDesc:document.querySelector('meta[name=description]')?.content||'',
 pageH:document.documentElement.scrollHeight,vh:innerHeight,overflowX:document.documentElement.scrollWidth>innerWidth+1,
 words:txt.split(/\s+/).filter(Boolean).length,navLinks:[...document.querySelectorAll('header a[href],nav a[href]')].filter(vis).length,
 firstCta,ctaScreens:firstCta?(firstCta.fixed?0:+(firstCta.y/innerHeight).toFixed(2)):null,
 smallTargets:small.length,smallSample:small.slice(0,6),
 hasPrice:/£\s?\d|\$\s?\d|€\s?\d/.test(txt),testimonial:/testimonial|“[^”]{40,}”\s*[—–-]/i.test(txt)||!!document.querySelector('blockquote'),
 caseStudies:[...document.querySelectorAll('a[href]')].filter(a=>/(work|case|project|portfolio)\//i.test(a.getAttribute('href'))).length,
 imgs:document.images.length,forms:document.forms.length}}"""

async def run(urls, out):
    async with async_playwright() as p:
        b = await p.chromium.launch(channel="chrome", headless=True)
        with open(out, "a") as f:
            for label, url in urls:
                for w, h, tag in [(375, 812, "m"), (1440, 900, "d")]:
                    rec = {"label": label, "url": url, "vp": tag}
                    try:
                        ctx = await b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if tag == "m" else 1,
                                                  bypass_csp=True, user_agent=None)
                        pg = await ctx.new_page()
                        await pg.goto(url, wait_until="load", timeout=60000); await pg.wait_for_timeout(3000)
                        await pg.screenshot(path=str(SHOTS / f"{label}-{tag}-first.png"))
                        rec.update(await pg.evaluate(JS))
                        await pg.screenshot(path=str(SHOTS / f"{label}-{tag}-full.png"), full_page=True, timeout=60000)
                        await pg.add_script_tag(url=AXE)
                        r = await pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})")
                        rec["axe"] = [[x["impact"], x["id"], len(x["nodes"])] for x in r["violations"]]
                        await ctx.close()
                    except Exception as e:
                        rec["error"] = str(e)[:200]
                    f.write(json.dumps(rec) + "\n"); f.flush(); print(label, tag, "err" if "error" in rec else "ok", flush=True)
        await b.close()

urls = [l.split(None, 1) for l in open(sys.argv[1]) if l.strip()]
asyncio.run(run([(a, u.strip()) for a, u in urls], sys.argv[2]))
