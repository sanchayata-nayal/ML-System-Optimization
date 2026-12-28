"""Regenerate course/COURSE_MAP.md after checking and changing references/course.json."""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / '.agents/skills/teach-mlso/references/course.json').read_text(encoding='utf-8'))
units=data['units']
papers=data['questions']
sources=data['sources']

def name(key):
    return 'CS'+str(int(key[2:]))

def render():
    out=['# Session and exam map','',
         'The original presentations set the order for CS1–6. CS7–8 use additional session PDFs. CS9–16 follow an earlier handout and need current decks. Question links describe useful connections, including topics needed in more than one session.','',
         'For each source, the project stores a filename and a local alias. The author index resolves them to private file links. The numbers below count mapped items. A map by itself does not establish that the material has been taught.','',
         '| Session | Guiding question or topic | Evidence | Slides | Practice |',
         '| --- | --- | --- | ---: | ---: |']
    for k,u in units.items():
        count=sources[u['pages']]['pages'] if u.get('pages') else '—'
        out.append(f"| {name(k)} | {u['title']} | {u['status']} | {count} | {len(u['exercises']) or '—'} |")
    out+=['','## Session details','']
    for k,u in units.items():
        if not u.get('blocks'):
            continue
        out.extend([f"### {name(k)} · {u['title']}",'',
                    'Use '+ ' and '.join('`'+sources[x]['file']+'`' for x in dict.fromkeys([u['source'],u['pages']])) +'.','',
                    '| Slides | Ideas and worked cases |','| --- | --- |'])
        for b in u['blocks']:
            x,y=b['pages']
            out.append(f"| {x}–{y} | {b['focus']} |")
        out+=['','**Numerical practice**','','| Exercise | Practice PDF page | Session slides |','| --- | ---: | --- |']
        for x in u['exercises']:
            out.append(f"| {x['id']} | {x['bank_page']} | {', '.join(map(str,x['slides']))} |")
        out+=['','**Related questions**','',', '.join(q for q,d in papers.items() if k in d['sessions'])+'.','']
    out+=['## Exam connections','','Start with a decision or prediction. Use the question as a test after the underlying idea is clear. Use the printed paper for the wording, assumptions and marks.','']
    for a in dict.fromkeys(x['paper'] for x in papers.values()):
        out.extend(['### '+sources[a]['file'].removesuffix('.pdf'),'',
                    '| ID | Page | What to practise | Sessions |','| --- | --- | --- | --- |'])
        for q,x in papers.items():
            if x['paper']!=a: continue
            out.append(f"| {q} | {', '.join(map(str,x['pages']))} | {x['focus']} | {', '.join(map(name,x['sessions']))} |")
        out.append('')
    return '\n'.join(out)

if __name__=='__main__':
    (ROOT/'course/COURSE_MAP.md').write_bytes(render().encode('utf-8'))

