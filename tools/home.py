"""Build the learner home page from the map and only the lessons present on disk."""
import html
import json
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
src=ROOT/'.agents/skills/teach-mlso/references/course.json'
e=html.escape

def section(data,k,u):
    number=int(k[2:])
    lesson=ROOT/'lessons'/(k.upper()+'.html')
    has_lesson=lesson.is_file() and lesson.with_suffix('.coverage.json').is_file() and u['blocks']
    n=len(u['exercises'])
    status='Lesson ready' if has_lesson else (f'{n} practice items mapped' if n else 'Provisional topic')
    out=[f'<details id="{k}"><summary><b>CS{number}</b><span>{e(u["title"])}</span><small>{status}</small></summary><div class="inside">']
    if has_lesson:
        out.append(f'<a class="start" href="lessons/{lesson.name}">Open CS{number} →</a>')
    if n:
        out.append('<h3>What the session covers</h3>')
        for b in u['blocks']:
            out.append(f'<div class="row"><b>Slides {b["pages"][0]}–{b["pages"][1]}</b><span>{e(b["focus"])}</span></div>')
        out.append('<details class="sub"><summary>Find a practice question</summary>')
        for x in u['exercises']:
            out.append(f'<div class="row"><b>{e(x["id"])}</b><span>Practice bank page {x["bank_page"]} · Session slides {", ".join(map(str,x["slides"]))}</span></div>')
        out.append('</details>')
    else:
        out.append('<p>This topic comes from an earlier outline. The current slide order still needs confirmation.</p>')
    qs=[x for x in data['questions'].values() if k in x['sessions']]
    if qs:
        out.append('<h3>Related exam questions</h3>')
        for x in qs:
            title=data['sources'][x['paper']]['file'].removeprefix('MLSO - ').removesuffix('.pdf').replace(' - ',' · ')
            out.append(f'<div class="row"><b>{e(x["question"])} · p. {", ".join(map(str,x["pages"]))}</b><span>{e(x["focus"])}<small>{e(title)}</small></span></div>')
    out.append('</div></details>')
    return ''.join(out)

def render():
    data=json.loads(src.read_text(encoding='utf8'))
    start="""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';base-uri 'none'">
<title>ML System Optimization · Course map</title><style>
*{box-sizing:border-box}body{margin:0;background:#0b111c;color:#f2f6fc;font:16px/1.55 system-ui,sans-serif;color-scheme:dark}
main{width:min(1020px,92%);margin:38px auto}header{display:flex;align-items:center;justify-content:space-between;gap:34px;border-bottom:1px solid #334357;padding:16px 0 35px}header div{flex:1}svg{width:min(35%,340px)}h1,h2{font:normal clamp(35px,5vw,59px)/1.07 Georgia,serif;letter-spacing:-1px;margin:17px 0 14px}h2{font-size:32px;margin-top:36px}
p,small{color:#b9ccdf}p{max-width:70ch}small{display:block;font-size:14px}b,header small{color:#66e4c3}header small{font-weight:720;letter-spacing:1.85px;font-size:12px}
.start{background:#66e4c3;color:#092520;border-radius:11px;text-decoration:none;font-weight:700;display:inline-block;padding:13px 18px;margin:6px 0}
details{background:#131e2d;border:1px solid #2a3b50;border-radius:14px;margin:10px 0}details[open]{border-color:#578579}
summary{display:grid;grid-template-columns:58px 1fr auto 26px;align-items:center;gap:12px;font-weight:630;padding:20px;cursor:pointer;list-style:none}summary::-webkit-details-marker{display:none}summary:after{content:'+';font-size:23px;color:#66e4c3;line-height:1;text-align:right}details[open]>summary:after{content:'−'}summary small{font-weight:400}
summary:hover{background:#1b293a;border-radius:13px}summary:focus-visible,a:focus-visible{outline:3px solid #ffca70;outline-offset:3px}
.inside{padding:0 22px 18px}h3{font-size:17px;color:#ffca70;margin:19px 0 11px}.row{border-top:1px solid #2a3a4b;display:grid;grid-template-columns:125px 1fr;gap:16px;padding:12px 0;font-size:15px}.row b{color:#9dc1ff}.sub{background:#0b1522;padding:0 15px;margin-top:12px}.sub summary{grid-template-columns:1fr auto;padding:13px 0;font-size:15px;color:#b9ccdf}.row small{margin-top:4px}
footer{margin:32px 0;color:#a9bdd4;font-size:14px}
@media(max-width:670px){main{margin:16px auto}header{display:block;position:relative}header svg{display:none}header small{font-size:11px}summary{grid-template-columns:47px 1fr 20px;gap:5px 10px;padding:15px}summary small{grid-row:2;grid-column:2}summary:after{grid-column:3;grid-row:1}.sub summary:after{grid-column:2}.row{grid-template-columns:1fr;gap:4px}.inside{padding:0 15px 15px}}
</style></head><body><main>
<header><div><small>ML SYSTEM OPTIMIZATION &nbsp; / &nbsp; VISUAL LESSONS</small>
<h1>What makes a computer faster?</h1>
<p>Split four coffee bills. Race a rice cooker. Follow one pixel through a chip. Make a guess in each lab, then see what changes.</p>
<a class="start" href="lessons/MLSO_Coffee_Labs.html">Open the three labs →</a>
<p>New to computers? Choose <b>Inside a chip</b> in the lab menu first.</p></div>
<svg viewBox="0 0 306 232" role="img" aria-label="A fixed part of a job stays the same when four workers share the rest."><rect width="306" height="232" fill="#141f2e" rx="22"/>
<g fill="#cddbeb" font-family="system-ui" font-size="15" font-weight="600"><text x="22" y="39">One worker</text><text x="22" y="109">Four workers</text></g>
<path stroke="#ffca70" stroke-width="22" d="M22 67h52M22 139h52"/><path stroke="#66e4c3" stroke-width="22" d="M77 67h208M77 139h52"/>
<path stroke="#778ca4" d="M75 49v120" stroke-dasharray="4 5"/><path stroke="#ffca70" fill="none" stroke-width="2" d="M47 157v31h27"/><text x="84" y="193" fill="#ffca70" font-family="system-ui" font-size="14">This part stays fixed.</text></svg></header>
<h2>Explore the sessions</h2>
<p>Open a row to find the slides, exercises and related exam questions. A mapped session is a study guide. Complete lessons get their own button when they are ready.</p>
"""
    if all((ROOT/'lessons'/('CS02.'+ext)).is_file() for ext in ('html','coverage.json')):
        total=json.loads((ROOT/'lessons/CS02.coverage.json').read_text(encoding='utf8'))['session']['steps']
        start=start.replace('<h2>Explore the sessions</h2>',f"""<section>
<h2>CS2 · The lunch bell</h2>
<p>Lunch is due in twelve minutes. Can a fifth helper make it late? Follow one order through the kitchen and its app. Read the illustrated story or explore {total} steps with worked calculations. Then race the bell.</p>
<a class="start" href="lessons/CS02.html">Open CS2 →</a>
</section><h2>Explore the sessions</h2>""")
    sections=''.join(section(data,k,u) for k,u in data['units'].items())
    return start+sections+'<footer>Independent study map · CS1–6 use the original decks and PDFs. CS7–8 use additional session PDFs. CS9–16 await confirmation.</footer></main></body></html>\n'

if __name__=='__main__':
    (ROOT/'index.html').write_bytes(render().encode('utf-8'))

