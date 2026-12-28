#!/usr/bin/env python3
"""Build one standalone HTML lesson. No network access or external Python modules."""
import argparse
import hashlib
import html
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
def read(path):
    return Path(path).read_text(encoding="utf-8-sig")
def load(path):
    return json.loads(read(path))

COURSE = load(ROOT / "references/course.json")
UNITS = COURSE["units"]
FILES = COURSE["sources"]
EXAMS = COURSE["questions"]
def check(condition, reason):
    if not condition:
        raise ValueError(reason)

def key(value):
    match = re.fullmatch(r"(?:cs)?0*([1-9]|1[0-6])", value.lower())
    check(match, "Choose CS1 through CS16")
    return f"cs{int(match[1]):02d}"

def outline(value):
    code = key(value)
    u = UNITS[code]
    return dict(code=code, **u, papers={k:q for k,q in EXAMS.items() if code in q["sessions"]})

def inputs(p):
    return list(dict.fromkeys([p["source"], p.get("pages",p["source"])] +
         (["nums.pdf","scope.txt"] if p["exercises"] else []) + [q["paper"] for q in p["papers"].values()]))

def selected_links(source_index, sessions):
    # The separate offline index contains a data block. Never execute its HTML.
    match=re.search(r'<script type="application/json" id="source-list">(.+?)</script>',
                    read(source_index),re.S)
    check(match,'Cannot find the source-list block')
    links=json.loads(match[1])
    chosen=dict.fromkeys(item for session in sessions for item in inputs(outline(session)))
    for alias in chosen:
        rec=links.get(alias,{})
        check(rec.get('file')==FILES[alias]['file'], 'Unmatched file '+alias)
        ref=rec.get('url','')
        u=urlsplit(ref)
        check(u.scheme=='https' and u.netloc in {'drive.google.com','docs.google.com'}
              and '/d/' in u.path and not any(x.isspace() for x in ref), 'Unexpected file link for '+alias)
        chosen[alias]=ref
    return chosen

def report(p):
    rows = [p["code"].upper() + " / " + p["title"],p["status"].upper(),"\nSources"]
    rows.extend("  "+i+"   "+FILES[i]["file"] for i in inputs(p))
    rows.extend(["","\nRead every page in these ranges"])
    if not p["blocks"]:
        rows.append("  Outline only. Obtain the actual deck before generating a complete lesson.")
    for b in p["blocks"]:
        rows.append("  %02d–%02d  %s" % (*b["pages"], b["focus"]))
    if p["exercises"]:
        rows.append("\nNumerical practice index")
        for q in p["exercises"]:
            rows.append("  %s   bank p.%d   slides %s" % (q["id"],q["bank_page"],",".join(map(str,q["slides"]))))
    rows.append("\nPaper links by file and question ID")
    for qid,x in p["papers"].items():
        rows.append("  %s   %s pp.%s   %s" % (qid,x["paper"],",".join(map(str,x["pages"])),x["focus"]))
    return "\n".join(rows)

def verify(path):
    path=Path(path)
    check(path.is_dir(),"Missing input directory")
    found=0
    for id,record in FILES.items():
        f=path / id
        if not f.is_file():
            f=path / record["file"]
        if not f.is_file():
            continue
        found+=1
        if record.get("sha256"):
            check(hashlib.sha256(f.read_bytes()).hexdigest()==record["sha256"],
                  id+" has changed. Inspect its contents and update the map before using the old page numbers.")
        print(id,"matched" if record.get("sha256") else "found, confirm wording")
    check(found, "No matching materials in this folder")
    print(f"Recognised {found} of {len(FILES)} files. Use plan to check which ones your session needs.")

def audit():
    check(set(UNITS)=={f'cs{n:02}' for n in range(1,17)},'Session list is incomplete')
    for code,u in UNITS.items():
        p=outline(code)
        for src in inputs(p):
            check(src in FILES,"Missing source "+src)
        if not u["blocks"]:
            check(u["status"]=="outline only",code+" incomplete")
            continue
        pages=FILES[u["pages"]]["pages"]
        check(pages==FILES[u["source"]]["pages"],code+" page mismatch")
        covered=[n for b in u["blocks"] for n in range(b["pages"][0],b["pages"][1]+1)]
        check(covered==list(range(1,pages+1)),code+" has a missing or repeated slide")
        for i,q in enumerate(u["exercises"],1):
            check(q["id"]==f"Q{i:02}" and q["slides"] and set(q["slides"])<=set(covered),code+" bad exercise")
            check(1<=q["bank_page"]<=FILES["nums.pdf"]["pages"],code+" bad practice page")
    for qid,q in EXAMS.items():
        check(q["sessions"] and set(q["sessions"])<=set(UNITS),qid+" unknown session")
        check(all(1<=n<=FILES[q["paper"]]["pages"] for n in q["pages"]),qid+" bad page")
    return sum(len(v["exercises"]) for v in UNITS.values()),len(EXAMS)

def privacy(text):
    for pattern in (r"https?://", r"\b(?:[A-Za-z0-9.+_-]+)@[\w.-]+\.\w+", r"(?i)(?:libfile_|/mnt/data/|[A-Z]:\\Users\\|/home/|drive\.google|file://|Bearer\s+[A-Za-z0-9])",
                    r"(?i)\b(?:fetch|XMLHttpRequest|WebSocket|sendBeacon|eval)\s*\(",r"(?i)\b(?:src|href)\s*=\s*['\"]\s*//"):
        check(not re.search(pattern,text,re.I), "Remove external links, personal paths, credentials or network calls from reader material")

def validate(doc, js):
    check(doc.get('title') and doc.get('tracks'),"Missing title or tracks")
    check('</script' not in js.lower(),'Scene code closes script tag')
    privacy(js + json.dumps(doc,ensure_ascii=False))
    for t in doc["tracks"]:
        check(t.get("label") and t.get("steps"),"Empty track")
        for j,s in enumerate(t["steps"]):
            for required in ["title","kicker","body","source","scene"]:
                check(str(s.get(required,"")).strip(),f"Step {j+1} needs {required}")
            if j<len(t["steps"])-1:
                check(s.get("next"),f"Missing next label after {s['title']}")
            check(re.match(r'^[A-Za-z]\w*$',s["scene"]) and re.search(r'\bscenes\.'+s["scene"]+r'\s*=',js),"Missing scene "+s["scene"])
            if "quiz" in s:
                q=s["quiz"]
                n=len(q["options"])
                check(2<=n<=5 and len(q["why"])==n and len(set(q["options"]))==n and
                      type(q["correct"]) is int and 0<=q["correct"]<n and all(x.strip() for x in [q["ask"],q["hint"],*q["options"],*q["why"]]),"Incomplete feedback on "+s["title"])

def coverage(doc,code):
    p=outline(code)
    check(p['blocks'],"No verified deck. Plan only.")
    expected={'slides':set(range(1,FILES[p['pages']]['pages']+1)),
              'practice':set(q['id'] for q in p['exercises']),'papers':set(p['papers'])}
    seen={k:{} for k in expected}
    for t in doc['tracks']:
        for s in t['steps']:
            for kind,ids in s.get('covers',{}).items():
                check(kind in seen,'Unknown coverage type '+kind)
                check(isinstance(ids,list),'Pass a list for '+kind)
                for x in ids:
                    check(x in expected[kind],f'Unknown {kind} ID {x}')
                    seen[kind].setdefault(x,[]).append(t['label']+' / '+s['title'])
    for k in expected:
        missing=expected[k]-set(seen[k])
        check(not missing,f"Unmapped {k} in {p['code']}: "+', '.join(map(str,sorted(missing))))
    return seen

def build(doc,js,session=None):
    validate(doc,js)
    if session:
        coverage(doc,session)
    parts=dict(TITLE=html.escape(doc['title']),STYLE=read(ROOT/'assets/base.css'),
               SCENES=js,DATA=json.dumps(doc,ensure_ascii=False).replace('<',r'\u003c'),
               PLAYER=read(ROOT/'assets/player.js'))
    result=re.sub('@@([A-Z]+)@@',lambda m:parts[m[1]],read(ROOT/'assets/frame.html'))
    privacy(result)
    return result

def main():
    if hasattr(sys.stdout,"reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    a=argparse.ArgumentParser(description=__doc__)
    sub=a.add_subparsers(dest='task',required=True)
    p=sub.add_parser('plan');p.add_argument('sessions',nargs='+')
    p=sub.add_parser('verify');p.add_argument('folder')
    p=sub.add_parser('sources',help='Show only relevant links from a private author index')
    p.add_argument('sessions',nargs='+')
    p.add_argument('--index',default='private/MLSO_Source_Index.html')
    sub.add_parser('audit')
    p=sub.add_parser('build')
    p.add_argument('material');p.add_argument('scenes');p.add_argument('output')
    mode=p.add_mutually_exclusive_group(required=True)
    mode.add_argument('--session');mode.add_argument('--example', action='store_true')
    args=a.parse_args()
    x,y=audit()
    if args.task=='plan':
        print('\n\n'.join(report(outline(s)) for s in args.sessions))
    elif args.task=='sources':
        for name, link in selected_links(args.index,args.sessions).items():
            print(name,link)
    elif args.task=='verify':verify(args.folder)
    elif args.task=='audit':print(x,'practice locators and',y,'exam entries checked')
    elif args.task=='build':
        doc=load(args.material)
        out=Path(args.output)
        check(out.suffix.lower()=='.html','Output must be HTML')
        if args.example:
            check(not re.fullmatch(r'cs0?\d+\.html',out.name.lower()),'Use --session for full sessions')
        result=build(doc,read(args.scenes),args.session)
        out.parent.mkdir(exist_ok=True,parents=True)
        out.write_bytes(result.encode('utf-8'))
        if args.session:
            out.with_suffix('.coverage.json').write_text(json.dumps(coverage(doc,args.session),indent=2,ensure_ascii=False),encoding='utf8')
        print('Built',out)

if __name__=='__main__':
    try:main()
    except (OSError, ValueError, KeyError, TypeError, AttributeError) as exc:
        sys.exit('Cannot finish: '+str(exc))
