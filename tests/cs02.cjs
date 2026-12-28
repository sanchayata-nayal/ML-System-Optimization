// Run the built lesson's actual JavaScript, with a minimal DOM for this player.
// This checks state, results and event handlers. It does not test browser layout.
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const assert = require('node:assert/strict');
const file = process.argv[2] || path.join(__dirname,'..','lessons','CS02.html');
const html = fs.readFileSync(file, 'utf8');
class Element {
  constructor(tag,attrs={}) {
    this.style={};this.tag=tag; this.attrs=attrs; this.nodes=[]; this.dataset=Object.fromEntries(Object.entries(attrs).filter(([k])=>k.startsWith('data-')).map(([k,v])=>[k.slice(5),v]));
    this.value=attrs.value; this.disabled='disabled' in attrs; this.hidden='hidden' in attrs;
    this.classList={
      add:(...xs)=>this.className=[...new Set([this.className,...xs])].join(' ').trim(),
      remove:(...xs)=>this.className=this.className.split(' ').filter(n=>!xs.includes(n)).join(' ')
    };
  }
  get children(){ return this.nodes.filter(x=>typeof x!=='string'); }
  set className(c){this.attrs.class=c}
  get className(){return this.attrs.class||''}
  setAttribute(k,v){this.attrs[k]=v}
  get textContent(){return this.nodes.map(x=>typeof x==='string'?x:x.textContent).join('')}
  set textContent(v){this.nodes=[String(v)]}
  set innerHTML(src) {
    this.raw=src;this.nodes=[];
    let stack=[this];
    for (const token of src.match(/<[^>]+>|[^<]+/g)||[]) {
      const focus=stack.at(-1);
      if(token[0]!=='<'){focus.nodes.push(token);continue}
      if(token.startsWith('</')){assert.equal(stack.pop().tag,token.slice(2,-1));continue}
      const [,tag,attrs]=token.match(/^<([a-zA-Z0-9]+)([^>]*)>/);
      const data=Object.fromEntries([...attrs.matchAll(/([\w-]+)(?:="([^"]*)")?/g)].map(m=>[m[1],m[2]||'']));
      const node=new Element(tag,data);focus.nodes.push(node);
      if(!/\/>$/.test(token)&&!['input','br','hr','img'].includes(tag))stack.push(node);
    }
    assert.equal(stack.length,1);
  }
  showModal(){this.open=true}
  close(){this.open=false}
  querySelectorAll(s){
    if(s.includes(' ')){const [a,b]=s.split(' ');return this.querySelectorAll(a).flatMap(n=>n.querySelectorAll(b))}
    const matches=n=>s.startsWith('#')?n.attrs.id===s.slice(1):s.startsWith('.')?n.className.split(' ').includes(s.slice(1)):s.startsWith('[')?s.slice(1,-1) in n.attrs:n.tag===s;
    return this.children.flatMap(x=>[...(matches(x)?[x]:[]),...x.querySelectorAll(s)]);
  }
  querySelector(s){return this.querySelectorAll(s)[0]}
  getBoundingClientRect(){return {top:0,bottom:20}}
  scrollIntoView(){}
  focus(){}
  click(){assert(!this.disabled&&!this.hidden);assert.equal(typeof this.onclick,'function');this.onclick()}
}
const localStorage={getItem(k){return this[k]},setItem(k,v){this[k]=v}};
const config=html.split('type="application/json">')[1].split('</script>')[0];
const doc=JSON.parse(config);const flat=doc.tracks.flatMap(t=>t.steps);
let document,ctx;
const get=s=>document.getElementById(s),qsa=s=>document.querySelectorAll(s),text=id=>get(id).textContent;
function init(size=820){
 document=new Element('html');document.documentElement=document;document.getElementById=s=>document.querySelector('#'+s);
 document.innerHTML=html.split('<body>')[1].split('<script')[0]+'<script id="material"></script>';
 get('material').textContent=config;
 ctx={document,innerHeight:size,window:{scrollTo(){}},history:{replaceState(){}},location:{hash:''},localStorage,confirm:()=>true};
 vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],ctx,{timeout:3000});
}
const click=id=>get(id).click(), pick=i=>qsa('[data-action]')[i].click(),choice=i=>qsa('.ans')[i].click();
const run=code=>vm.runInNewContext(code,ctx), go=i=>run('jump('+i+')'), move=id=>go(flat.findIndex(x=>x.scene===id)), held=()=>JSON.parse(localStorage['mlso.cs2.bell.1']);
const sub=key=>qsa('[data-tab]').find(b=>b.dataset.tab===key).click();
function act(label){let b=qsa('[data-action]').find(el=>el.textContent===label);assert(b,label);b.click()}
const input=(id,v)=>{const b=get('range-'+id);b.value=String(v);b.oninput()};
const fig=()=>text('image');
let gallery=[],states=0,correctChecks=0,exercises=0,interactions=0;
function checkFig(){
 const svg=(get('plot').raw||get('image').raw.match(/<svg[^]*?<\/svg>/)[0]),desc=get('plot').querySelector('svg').attrs['aria-label'];
 assert(desc.length>12);assert(!/NaN|Infinity|undefined/.test(fig()),fig());
 assert(!/NaN|Infinity|undefined/.test(svg),text('heading'));
 assert.equal((svg.match(/<svg/g)||[]).length,1);
 const ids=qsa('[id]').map(x=>x.attrs.id);assert.equal(ids.length,new Set(ids).size,'duplicate ID on '+text('heading'));
 states++;
}
init();
assert.equal(text('pct'),'CS2 · 0%');assert.equal(text('left'),'0/41 done · 41 left');
click('journey');assert.equal(qsa('.chapterEntry').length,9);assert(get('drawer').open);
sub('all');assert.equal(qsa('[data-go]').length,41);
sub('exam');assert.equal(qsa('[data-go]').length,6);
sub('practice');assert.equal(new Set(qsa('[data-go]').map(b=>flat[+b.dataset.go].covers.practice[0])).size,14);
sub('formula');assert(qsa('[data-go]').length>14);
qsa('[data-go]')[1].click();assert(get('rule').open);assert(!get('drawer').open);click('journey');click('resume');
assert.equal(text('heading'),flat[0].title);
choice(0);assert(text('answer').includes('Incorrect'));assert.equal(text('pct'),'CS2 · 0%');choice(1);assert.equal(text('pct'),'CS2 · 2.4%');
assert.equal(text('topicCount'),'20% · 4 of 5 left');
click('next');pick(0);click('theme');assert.equal(document.dataset.theme,'light');init(750);assert.equal(held().idx,1);assert.equal(document.dataset.theme,'light');assert.match(fig(),/core has a copy/);click('next');assert.equal(text('pct'),'CS2 · 4.9%');click('reset');click('again');click('theme');
assert.equal(text('pct'),'CS2 · 0%');
for(const [i,s] of flat.entries()){
 try{
 assert.equal(text('heading'),s.title);
 checkFig();gallery.push([s.scene,(get('plot').raw||get('image').raw.match(/<svg[^]*?<\/svg>/)[0])]);
 const options=qsa('[data-action]').map(b=>b.textContent);
 for(const label of options){
   const button=qsa('[data-action]').find(b=>b.textContent===label);if(button&&!button.disabled){button.click();checkFig();interactions++;click('reset')}
 }
 for(const b of qsa('input').filter(b=>b.attrs.type==='range')){
   const id=b.attrs.id.slice(6);
   for(let v of [b.attrs.min,Math.round((+b.attrs.min+(+b.attrs.max))/2),b.attrs.max]){input(id,v);checkFig();interactions++}
 }
 if(s.exercise){
    const x=s.exercise;get('value').value=String(x.target+1);click('checkNum');assert.match(text('vmsg'),/Try again/);
    get('value').value=String(x.target);click('checkNum');assert.match(text('vmsg'),/Correct/);click('seeNum');assert.match(text('vmsg'),/Worked answer/);exercises++;
 }
 if(s.quiz){
  assert(get('next').disabled);click('hint');assert(text('answer').includes('Hint'));
  click('reveal');assert(text('answer').includes('Answer shown'));assert(!get('next').disabled);assert(!held().answers[i].earned);
  click('reset');
  for(let j=0;j<s.quiz.options.length;j++){
    choice(j);assert(text('answer').includes(s.quiz.why[j]));assert(text('answer').includes(j===s.quiz.correct?'Correct':'Incorrect'));correctChecks++;
    assert.equal(held().answers[i].done,j===s.quiz.correct);
  }
  choice(s.quiz.correct);assert(held().answers[i].earned);
 }
 if(s.worked||s.math){click('openwork');assert(get('solve').open)}
 assert(!get('next').disabled);click('next');assert.equal(text('left'),(i+1)+'/41 done · '+(40-i)+' left');
 }catch(e){console.log('Failed at',i,s.scene);throw e}
}
assert.equal(text('pct'),'CS2 · 100%');assert.equal(run('count()'),41);
click('close');init(860);assert.equal(text('pct'),'CS2 · 100%');assert.equal(held().idx,40);
click('journey');assert(qsa('.chapterEntry').every(el=>el.textContent.includes('100%')));click('close');
move('gpu');input('n',3);assert(fig().includes('114 ms'));
move('optimum');act('4× the work');input('n',24);assert(fig().includes('Best at 24'));
move('tree');for(let j=0;j<5;j++)pick(0);assert(fig().includes('136'));assert(fig().includes('15 / 15'));
move('schedule');act('Round-robin');assert(fig().includes('7 / 6 / 3'));act('LPT');assert(fig().includes('6 / 4 / 6'));act('Clear');for(let j of [0,1,2,2,0])pick(j);assert(fig().includes('6 / 4 / 6'));
move('merge');pick(1);assert.match(fig(),/larger/);for(let j=0;j<8;j++)pick(2);assert.match(fig(),/All eight/);pick(3);assert(!fig().includes('All eight'));
move('mail');input('tick',16);assert.match(fig(),/46.384 µs/);pick(1);assert(fig().includes('46 µs'));move('march');assert(fig().includes('66.384 µs'));
move('bell');click('reset');assert.equal(text('pct'),'CS2 · 97.6%');click('map');click('resume');assert.equal(held().idx,40);
click('again');assert.equal(text('pct'),'CS2 · 0%');
if(process.env.FIGURES)fs.writeFileSync(process.env.FIGURES,JSON.stringify(gallery));
console.log({chapters:doc.tracks.length,steps:flat.length,primaryQuizzes:flat.filter(x=>x.quiz).length,correctChecks,exercises,interactions,states,progress:'0 to 100%, persistence, reveal, rollover, reset, missing step, all passed'});

for(let t=0;t<4;t++){click('map');sub('exam');assert.equal(qsa('[data-extra]').length,4);qsa('[data-extra]')[t].click();assert(get('case0').open);assert(!get('drawer').open)}
console.log('Four optional worked examples passed');

// The essential working precedes any answer, without requiring a correct guess.
click('again');
for (let i=0;i<flat.length;i++){
 go(i);
 const html=get('lesson').raw, keys=['class="prose"','class="facts"','id="image"','id="ask"','class="guidebox"','id="smallSteps"'];
 if(flat[i].quiz)keys.push('class="answers"');
 const ix=keys.map(k=>html.indexOf(k));
 assert(ix.every((v,j)=>v>=0&&(!j||v>ix[j-1])),'reading order '+flat[i].scene);
 const guide=get('lesson').querySelector('.guidebox');
 const initial=html.slice(ix[4]).split('<details')[0];
 assert(!initial.includes('hidden'));
 for(const [,expr] of flat[i].route)assert(initial.includes(run('esc('+JSON.stringify(expr)+')')),'Missing '+expr);
 get('smallSteps').open=true;
 const b=qsa('[data-term]')[0];
 b.click();assert(get('lex').open);
 assert(text('entries').includes(doc.glossary[b.dataset.term]));
 click('exitLex');assert(get('smallSteps').open);
 assert.equal(held().idx,i);assert.equal(run('count()'),0);
}
move('lunch');const table=qsa('.twoteams')[0];assert.equal(table.querySelectorAll('tr').length,5);
assert(table.textContent.includes('24 ÷ 5 = 4.8 min'));assert(table.textContent.includes('6 + 6 = 12 min'));
for (const [m,r] of [[0,12.8],[6,6.8],[8,4.8],[12,.8],[12.8,0]]){
 input('minute',m);assert(fig().includes('Five people · 12.8 − '+m+' = '+r+' min left.'),fig());
}
act('6 min');assert(fig().includes('The smaller team can start packing.'));
act('12 min');assert(fig().includes('Four people have finished.'));
click('words');assert(get('lex').open);get('findWord').value='gPu';get('findWord').oninput();assert(text('entries').includes('Graphics processing unit'));
get('findWord').value='absentword';get('findWord').oninput();assert(text('entries').includes('shorter word'));
click('allWords');assert.equal(qsa('dt').length,Object.keys(doc.glossary).length);
click('exitLex');assert(!get('lex').open);assert(fig().includes('Four people have finished.'));
click('mathpad');
const calc=(...values)=>{for(const v of values)qsa('[data-key]').find(b=>b.dataset.key===v).click();return text('total')};
assert.equal(calc('2','4','÷','5','='),'4.8');
assert.equal(calc('+','8','='),'12.8');
assert.equal(calc('−','1','2','='),'0.8');
assert.equal(calc('×','6','0','='),'48');
assert.equal(calc('C','2','xʸ','1','0','='),'1024');
assert.equal(calc('log₂'),'10');assert.equal(calc('C','1','4','4','√'),'12');
assert.equal(calc('C','1','÷','0','='),'0');assert(text('calcTrail').includes('undefined'));
assert.equal(calc('C','5','±','+','8','='),'3');
click('exitCalc');assert(!get('calculator').open);assert.equal(run('count()'),0);assert(fig().includes('Four people have finished.'));
move('rounds');input('n',12);assert(fig().includes('12 ÷ 12 × 100 ≈ 100%'));
move('scale');act('64 workers');assert(fig().includes('1,023 ÷ 1,344 × 100 ≈ 76.12%'));
move('balance');input('shift',50);assert(fig().includes('0 + 0 + 0 = 0 GPU-ms'));
move('mail');act('1 KB = 1,000 B');assert(fig().includes('30 + 16 = 46 µs'));
move('returning');act('Separate briefings');assert(fig().includes('12.8 − 12 = 0.8 min later.'));
act('One briefing');assert(fig().includes('8 − 6.8 = 1.2 min saved.'));
console.log('Visible steps, glossary, comparison table, clock, calculator, case changes and progress isolation passed.');

// Continuity, index jumps and reading mode must leave attempts intact.
click('again');
act('6 min');choice(0);
assert(get('handoff').hidden);
click('openBook');assert(get('book').open);
assert.equal(qsa('[data-read]').length,flat.length);
assert.equal(qsa('.strip').length,flat.length);
assert.equal(qsa('.part').length,doc.tracks.length);
assert(text('bookList').includes(doc.thread.goal));
click('bookCurrent');click('bookStart');click('exitBook');assert(!get('book').open);
assert(fig().includes('The smaller team can start packing.'));
assert(text('answer').includes('Incorrect'));assert.equal(run('count()'),0);
click('openBook');qsa('[data-read]')[2].click();assert(!get('book').open);assert.equal(held().idx,2);
click('lookBack');assert(get('book').open);click('exitBook');assert.equal(held().idx,2);
click('again');
const art=[];
for(const [i,s] of flat.entries()){
 assert.equal(held().idx,i);
 assert.equal(text('carry'),i?flat[i-1].story.hook:doc.thread.goal);
 const pic=run('drawStory(flat[idx])');
 assert(pic.includes('class="sceneArt"')&&pic.includes('role="img"')&&pic.length>600);
 assert(!/NaN|undefined|Infinity|The school fair<| id="/.test(pic),s.scene);
 art.push([s.scene,pic]);
 if(s.quiz)choice(s.quiz.correct);
 assert(!get('handoff').hidden);
 assert(text('take').includes(s.story.move));
 assert.equal(text('outgoing'),s.story.hook);
 assert.equal(s.story.nextScene,flat[i+1]?.scene||'');
 click('next');
}
assert.equal(run('chapterCount()'),9);
click('close');click('openBook');assert(text('bookCount').includes('9 of 9'));click('exitBook');
if(process.env.STORYART)fs.writeFileSync(process.env.STORYART,JSON.stringify(art));
click('again');move('bell');
const actions=[['Teach one by one','Teach together'],['Piles of 10, 2, 2, 2','Four equal piles'],['Take turns','Start together']];
let winners=0;
for(let k=0;k<8;k++){
 const bits=[k&1,(k>>1)&1,(k>>2)&1];
 actions.forEach((pair,j)=>act(pair[bits[j]]));
 const plan=run('orderTime(data())');
 const p=(bits[0]?2:4*2)+24/5, desk=Math.max(...(bits[1]?[4,4,4,4]:[10,2,2,2]))-1+Math.log2(4);
 const total=(bits[2]?Math.max(p,desk):p+desk)+2;
 assert(Math.abs(plan.end-total)<1e-8);
 assert(fig().includes('= '+Number(total.toFixed(1))+' min.'),fig());
 assert.equal(plan.win,total<=12);
 winners+=Number(plan.win);
}
assert.equal(winners,1);
assert(fig().includes('8.8 min'));assert.equal(run('count()'),0);
move('compass');
for(const b of qsa('[data-action]')){
 act(b.textContent);assert(get('image').querySelector('.equation').textContent.includes('=')||get('image').querySelector('.equation').textContent.includes('2.5 trips'));
}
console.log('Reading view, topic powers, all transitions, formula examples and 8 final plans passed.');
