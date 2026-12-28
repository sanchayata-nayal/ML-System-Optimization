// Run the built lesson's actual JavaScript, with a minimal DOM for this player.
// This checks state, results and event handlers. It does not test browser layout.
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const assert = require('node:assert/strict');
const file = process.argv[2] || path.join(__dirname,'..','lessons','MLSO_Coffee_Labs.html');
const html = fs.readFileSync(file, 'utf8');
class Element {
  constructor(tag,attrs={}) {
    this.tag=tag; this.attrs=attrs; this.nodes=[]; this.dataset={};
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
  querySelectorAll(s){
    const matches=n=>s.startsWith('#')?n.attrs.id===s.slice(1):s.startsWith('.')?n.className.split(' ').includes(s.slice(1)):s.startsWith('[')?s.slice(1,-1) in n.attrs:n.tag===s;
    return this.children.flatMap(x=>[...(matches(x)?[x]:[]),...x.querySelectorAll(s)]);
  }
  querySelector(s){return this.querySelectorAll(s)[0]}
  getBoundingClientRect(){return {top:0,bottom:20}}
  scrollIntoView(){}
  focus(){}
  click(){assert(!this.disabled&&!this.hidden);assert.equal(typeof this.onclick,'function');this.onclick()}
}
const document=new Element('html');
document.documentElement=document;
document.getElementById=s=>document.querySelector('#'+s);
document.dataset.theme=html.match(/data-theme="(.+?)"/)[1];
document.innerHTML=html.split('<body>')[1].split('<script')[0]+'<script id="material"></script>';
const get=s=>document.getElementById(s);
const data=html.split('type="application/json">')[1].split('</script>')[0];
get('material').textContent=data;
const doc=JSON.parse(data);
const localStorage={getItem(k){return this[k]},setItem(k,v){this[k]=v}};
const ctx={document,innerHeight:740,window:{scrollTo(){}},localStorage};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],ctx,{timeout:3000});
const click=id=>get(id).click(), choice=i=>document.querySelectorAll('.answer')[i].click();
const pick=i=>document.querySelectorAll('[data-pick]')[i].click();
const go=(t,i)=>{get('tracks').children[t].click();get('dots').children[i].click()};
const input=(id,n)=>{get(id).value=String(n);get(id).oninput()};
const msg=()=>get('response').textContent;
const image=()=>get('image').textContent;
assert.equal(document.dataset.theme,'dark'); click('theme');assert.equal(document.dataset.theme,'light');
click('theme');assert.equal(localStorage['mlso.theme'],'dark');
assert(get('next').disabled);assert(get('back').disabled);
choice(0);assert.match(msg(),/Incorrect.*four people/);assert.match(image(),/1 person/);
assert.match(get('next').textContent,/Show the answer/);
choice(1);assert.match(msg(),/Correct.*220/);assert.match(get('next').textContent,/Split the bill/);
click('next');pick(0);assert.match(image(),/4 × ₹55/);
click('back');assert.match(msg(),/Correct/);
click('reset');choice(0);click('next');assert.match(msg(),/^Answer · ₹55/);assert.doesNotMatch(msg(),/Correct/);
click('next');click('next');pick(1);assert.match(image(),/Both answers agree/);
pick(2);assert.match(image(),/counter₹50/);
go(0,4);pick(1);assert.match(image(),/60 − 5 = 55/);
go(1,1);input('people',3);assert.match(image(),/15 min/);
input('people',12);assert.match(image(),/13 min/);assert(get('fixed'));
go(1,4);assert.equal(get('speed').textContent,'5.19×');assert.match(image(),/3.471 h/);
pick(1);assert.equal(get('nodesOut').textContent,'256');assert.match(image(),/Below/);
pick(2);assert.match(image(),/Goal reached/);assert(get('fixed'));
input('share',5.2);assert.match(image(),/Below/);input('share',5.1);assert.match(image(),/Goal reached/);
input('share',0);assert.equal(get('speed').textContent,'64.00×');
input('share',100);assert.equal(get('speed').textContent,'1.00×');pick(0);
go(2,0);pick(0);assert.match(image(),/45 to 65/);
go(2,1);for(let i=0;i<3;i++)pick(0);assert.match(image(),/Memory now holds/);
go(2,2);pick(1);for(let i=0;i<3;i++)pick(3);assert.match(image(),/12 of 12 done/);
go(2,3);for(let i=0;i<3;i++)pick(0);assert.match(image(),/10 → 30 → 50 → 70/);
let frames=[],tested=0,quizzes=0,answers=0;
for(let t=0;t<doc.tracks.length;t++){
  get('tracks').children[t].click();click('reset');
  for(const [i,step] of doc.tracks[t].steps.entries()){
    assert.equal(get('heading').textContent,step.title);
    assert.match(get('position').textContent,new RegExp('Step '+(i+1)+' of'));
    const svg=get('image').querySelector('svg');assert(svg.attrs['aria-label']);
    assert(!/NaN|Infinity|undefined/.test(image()));tested++;
    const figure=get('image').raw.match(/<svg[^]*?<\/svg>/)[0];
    const g=svg.querySelector('.drawing');
    frames.push([step.scene,g?.raw?figure.replace('<g class="drawing"></g>','<g>'+g.raw+'</g>'):figure]);
    if(step.quiz){
      quizzes++;click('hint');assert.match(msg(),/^Hint/);
      for(let j=0;j<step.quiz.options.length;j++){
        choice(j);answers++;
        const correct=j===step.quiz.correct;
        assert(msg().includes(step.quiz.why[j]));assert(msg().includes(correct?'Correct':'Incorrect'));
        assert.equal(get('show').hidden,correct);
        assert.equal(document.querySelectorAll('.answer')[j].attrs['aria-pressed'],'true');
      }
      choice(step.quiz.correct);
    }
    assert(!get('next').disabled);click('next');
  }
}
assert.equal(get('heading').textContent,doc.tracks[0].steps[0].title);
if(process.env.SVG_CHECKS)fs.writeFileSync(process.env.SVG_CHECKS,JSON.stringify(frames));
console.log('Player checks passed.',tested,'steps,',quizzes,'quizzes,',answers,'answer choices.');

