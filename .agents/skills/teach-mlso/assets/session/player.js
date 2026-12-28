const byId=id=>document.getElementById(id), many=(s,el=document)=>[...el.querySelectorAll(s)];
const flat=lessons.tracks.flatMap((t,k)=>t.steps.map((s,j)=>({...s,k,j})));
const num=n=>String(n).padStart(2,'0'), place=(k,j=0)=>flat.findIndex(s=>s.k===k&&s.j===j);
const label=lessons.code, practiceIds=[...new Set(flat.flatMap(x=>x.covers?.practice||[]))].sort();
const memoryKey='mlso.'+label.toLowerCase()+'.'+lessons.revision;let memo={idx:0,answers:{},mode:'dark'};
try{const m=JSON.parse(localStorage.getItem(memoryKey));if(m&&flat[m.idx]&&m.answers)memo=m}catch{}
let idx=flat.findIndex(x=>x.scene===location.hash.slice(1));if(idx<0)idx=memo.idx;
let stored=false;const save=()=>{memo.idx=idx;try{localStorage.setItem(memoryKey,JSON.stringify(memo));stored=true}catch{stored=false}};
function theme(){let light=memo.mode==='light';document.documentElement.dataset.theme=light?'light':'dark';byId('theme').textContent=light?'☾ Dark':'☀ Light';byId('theme').setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode')}
theme();byId('theme').onclick=()=>{memo.mode=memo.mode==='light'?'dark':'light';theme();save()};
const data=()=>memo.answers[idx]||(memo.answers[idx]={});
const jump=i=>{if(!flat[i])return;idx=i;try{history.replaceState(null,'','#'+flat[i].scene)}catch{}save();paint(true)};
const completed=i=>memo.answers[i]?.done;
const count=()=>flat.filter((_,i)=>completed(i)).length;
const topicInfo=k=>{const t=lessons.tracks[k],n=t.steps.filter((_,j)=>completed(place(k,j))).length;return {n,total:t.steps.length,pct:Math.round(100*n/t.steps.length),left:t.steps.length-n}};
const percent=()=>count()===flat.length?'100%':fmt(Math.min(99.9,100*count()/flat.length),1)+'%';
function showBar(){
 const s=flat[idx],n=count(),info=topicInfo(s.k);
 byId('pct').textContent=label+' · '+percent();
 byId('left').textContent=n+'/'+flat.length+' done · '+(flat.length-n)+' left';
 byId('here').textContent=(s.k+1)+'/'+lessons.tracks.length+' · '+lessons.tracks[s.k].label;
 byId('topicCount').textContent=info.pct+'% · '+info.left+' of '+info.total+' left';
 byId('bar').setAttribute('aria-valuenow',n);byId('level').style.width=percent();
 byId('journey').setAttribute('aria-label',byId('pct').textContent+', '+byId('left').textContent+', '+byId('here').textContent+', '+byId('topicCount').textContent+'. Open index.');
}

function chapterCount(){return lessons.tracks.filter((_,k)=>!topicInfo(k).left).length}
function progress(){
 showBar();
 const s=flat[idx],t=lessons.tracks[s.k];
 byId('tracks').innerHTML=lessons.tracks.map((t,k)=>{const full=t.steps.every((_,j)=>completed(place(k,j)));return `<button class="${full?'past':''}" aria-current="${s.k===k}" title="${esc(t.sub||t.label)}" data-track="${k}"><span>${full&&s.k!==k?'✓':num(k+1)}</span>${esc(t.label)}</button>`}).join('');
 many('[data-track]').forEach((b,k)=>b.onclick=()=>{const first=flat.findIndex((x,i)=>x.k===k&&!completed(i));jump(first<0?place(k):first)});
 const n=flat.filter((_,i)=>completed(i)).length,earned=flat.filter((x,i)=>x.quiz&&memo.answers[i]?.earned).length;
 byId('overall').innerHTML=`<div class="rail"><i style="width:${100*n/flat.length}%"></i></div>${n} of ${flat.length} steps explored<br>${chapterCount()} of ${lessons.tracks.length} topics covered<br>${earned} solved without reveal`;
 byId('chapter').textContent=num(s.k+1)+' · '+t.label+'  ⌄';
 byId('position').textContent='Step '+(s.j+1)+' of '+t.steps.length;
 byId('dots').innerHTML=t.steps.map((x,j)=>{const d=memo.answers[place(s.k,j)]||{};return `<button aria-current="${s.j===j?'step':'false'}" class="${d.shown?'seen':d.done?'done':''}" title="${esc(x.title)}" aria-label="Step ${j+1}. ${esc(x.title)}"></button>`}).join('');
 many('#dots button').forEach((b,j)=>b.onclick=()=>jump(place(s.k,j)));
}
function indexPanel(mode){
 const tab={topics:'Topics',all:'Steps',practice:'Numericals',exam:'Papers',formula:'Formulas'};
 if(!practiceIds.length)delete tab.practice;
 if(!flat.some(s=>s.exam||s.related?.length))delete tab.exam;
 if(!flat.some(s=>s.eq||s.scene==='compass'))delete tab.formula;
 byId('chooser').innerHTML=Object.keys(tab).map(x=>`<button aria-pressed="${x===mode}" data-tab="${x}">${tab[x]}</button>`).join('');
 many('[data-tab]').forEach(b=>b.onclick=()=>indexPanel(b.dataset.tab));
 const xstatus=i=>flat[i].quiz?(memo.answers[i]?.earned?'Solved':'Reviewed'):'Read';
 const add=(i,p,title,sub)=>`<button class="jump ${completed(i)?'':'unvisited'}" aria-current="${i===idx?'step':'false'}" data-go="${i}"><b>${esc(p)}</b><span>${esc(title)}<small>${esc(sub)}</small><small class="jumpStatus">${i===idx?'Here · ':''}${completed(i)?memo.answers[i]?.shown?'Answer viewed':xstatus(i):'To do'}</small></span></button>`;
 let out='',last=-1;
 const n=count(),todo=flat.findIndex((_,i)=>!completed(i));
 const box=byId('statusBox');
 box.innerHTML=`<div class="between"><b>${percent()} covered · ${flat.length-n} left</b><button id="resume">${todo<0?'Review from start':'Next unfinished →'}</button></div><p>Solve, reveal or finish reading to count a step. Worked steps are for everyone. A revealed answer counts as reviewed. ${stored?'Progress saves in this browser.':'Progress lasts until you close this page.'}</p>`;
 byId('resume').onclick=()=>{byId('drawer').close();jump(Math.max(0,todo))};

 if(mode==='topics'){
  out='<div id="overview">'+lessons.tracks.map((t,k)=>{
  const h=topicInfo(k),cur=flat[idx].k===k,i=flat.findIndex((step,n)=>step.k===k&&!completed(n));
  return `<button class="chapterEntry ${cur?'current':''}" data-go="${i===-1?place(k):i}"><span class="between"><span>${num(k+1)} · ${esc(t.label)}</span><b>${h.pct}%</b></span><small class="powerLine">${esc(t.power)}</small><small>${esc(t.sub||t.label)}${cur?' · You are here':''}</small><span class="rail"><i style="width:${h.pct}%"></i></span><small>${h.n} of ${h.total} steps covered · ${h.left?' '+h.left+' left':'✓ Complete'} →</small></button>`
  }).join('')+'</div><p><button class="quiet" id="startFresh">Clear session progress</button></p>';
 }else if(mode==='practice'){
 for(const id of practiceIds){const items=flat.map((s,i)=>[s,i]).filter(([s])=>s.covers.practice.includes(id));
 out+=items.map(([x,n],j)=>add(n,j?'↳':id,x.title,x.source)).join('')}
 }else{
 if(mode==='formula'&&flat.some(s=>s.scene==='compass'))out+=add(flat.findIndex(s=>s.scene==='compass'),'★','Which formula do I need?','Choose using the words in a question');
 flat.forEach((x,i)=>{
  if(mode==='exam'&&!x.exam||mode==='formula'&&!x.eq)return;
  if(x.k!==last&&mode!=='exam'){
   last=x.k;const inf=topicInfo(last);
   out+=`<h3>${num(last+1)} · ${esc(lessons.tracks[last].label)}<small>${inf.pct}% · ${inf.n}/${inf.total} covered · ${inf.left} left</small></h3><div class="rail"><i style="width:${inf.pct}%"></i></div>`
  }
  out+=add(i,mode==='formula'?x.eq:mode==='exam'?x.covers.papers[0].split('-').pop():num(i+1)+(completed(i)?' ✓':''),x.title,x.exam||x.source)
 })}
 if(mode==='exam'){
  out='<h3>Worked questions · '+label+'</h3>'+out+(flat.some(s=>s.related?.length)?'<h3>Related questions · Optional</h3>':'');
  flat.forEach((x,i)=>(x.related||[]).forEach((r,j)=>out+=`<button class="jump" data-extra="${i}-${j}"><b>${esc(r.label.split(' · ').pop())}</b><span>${esc(r.title)}<small>${esc(r.ref)}</small></span></button>`));
 }
 byId('links').innerHTML=out;byId('links').scrollTop=0;
 if(byId('startFresh'))byId('startFresh').onclick=()=>{byId('drawer').close();byId('again').click()};
 many('[data-extra]').forEach(b=>b.onclick=()=>{let [n,j]=b.dataset.extra.split('-');byId('drawer').close();jump(+n);const part=byId('case'+j);part.open=true;part.scrollIntoView({block:'start'})});
 many('[data-go]').forEach(b=>b.onclick=()=>{byId('drawer').close();jump(+b.dataset.go);if(mode==='formula'&&byId('rule')){byId('rule').open=true;byId('rule').scrollIntoView({block:'center'})}});
}
many('[data-index]').forEach(b=>{
 if(b.dataset.index==='practice'&&!practiceIds.length||b.dataset.index==='exam'&&!flat.some(s=>s.exam||s.related?.length)||b.dataset.index==='formula'&&!flat.some(s=>s.eq||s.scene==='compass'))b.hidden=true;
});
many('[data-index]').forEach(b=>b.onclick=()=>{indexPanel(b.dataset.index);byId('drawer').showModal()});
byId('close').onclick=()=>byId('drawer').close();
byId('reset').onclick=()=>{delete memo.answers[idx];save();paint(true)};
byId('again').onclick=()=>{if(confirm('Clear progress for this '+label+' lesson and return to the first step?')){memo.answers={};jump(0)}};
function disclosure(id,title,value){return `<details id="${id}"><summary>${esc(title)}</summary><div class="info">${value}</div></details>`}
// The reading view has no controls that score or mark a step. Jumping to a lab
// preserves each attempt. The incoming question also appears on non-linear visits.
const book=byId('book'), bt=lessons.thread;
byId('exitBook').onclick=()=>book.close();
byId('bookStart').onclick=()=>{byId('bookList').scrollTop=0};
byId('bookCurrent').onclick=()=>byId('strip'+idx).scrollIntoView({block:'start'});
function openBook(at=idx) {
 byId('bookTitle').textContent=bt.title;
 byId('bookCount').textContent=chapterCount()+' of '+lessons.tracks.length+' topics covered';
 byId('bookList').innerHTML=`<div class="bookIntro"><b>${esc(bt.goal)}</b><p>Read the ideas in order, including what happens at the end of each experiment. Use a picture’s button to try it yourself. Your progress changes only in the lesson.</p></div>`+
 flat.map((x,i)=>{
  const v=x.story, t=lessons.tracks[x.k];
  return `<section class="strip" id="strip${i}" aria-label="Step ${i+1}">
   ${x.j===0?`<div class="part"><b>${num(x.k+1)} · ${esc(t.label)}</b><br>${esc(t.power)}</div>`:''}
   <div class="spread"><div class="stripPicture">${drawStory(x)}<p>${esc(v.picture)}</p>
   <button data-read="${i}" class="quiet">${i===idx?'Back to this step':'Try step '+(i+1)} →</button></div>
   <div><div class="kicker">${i===idx?'You are here · ':''}${num(i+1)} / ${flat.length} · ${esc(v.move)}</div>
   <h3>${esc(x.title)}</h3>${x.body}<p>${esc(v.meaning)}</p>
   <details class="bookWork" ${i===0?'open':''}><summary>${esc(x.routeTitle||'How does it work?')}</summary>
   <ul class="facts">${x.facts.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
   <ol class="route">${x.route.map(([name,value])=>`<li><div><span>${esc(name)}</span><strong>${esc(value)}</strong></div></li>`).join('')}</ol>
   <details><summary>Show every small step</summary><ol class="slow">${x.slow.map(y=>`<li>${esc(y)}</li>`).join('')}</ol></details>
   </details><p class="consequence">${esc(v.impact)}</p></div></div>
   <div class="storyQuestion">${esc(v.hook)}</div></section>`
 }).join('');
 many('[data-read]').forEach(b=>b.onclick=()=>{const i=+b.dataset.read;book.close();if(i!==idx)jump(i)});
 book.showModal();
 if(at===0)byId('bookList').scrollTop=0;
 else byId('strip'+at).scrollIntoView({block:'start'});
}
function paint(focus){
 const s=flat[idx],a=data(),q=s.quiz,x=s.exercise,solution=s.worked||s.math;
 progress();byId('src').textContent=s.source;
 const qs=q?`<p class="choose">Choose one answer</p><div class="answers" role="group" aria-labelledby="ask">${q.options.map((o,i)=>`<button class="ans" aria-pressed="false"><span class="letter">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span><span class="mark"></span></button>`).join('')}</div>
 <div id="answer" role="status" aria-live="polite"></div><div class="actions"><button id="hint">Give me a hint</button><button id="reveal">Show answer</button></div>`:'';
 const fields=x?disclosure('variant','Try it with new numbers',`<p>${esc(x.ask)}</p><div class="entry"><input aria-label="Your numerical answer" placeholder="Type a number" id="value" inputmode="decimal"><label for="value">${esc(x.unit)}</label><button id="checkNum" class="primary">Check</button><button id="seeNum" class="quiet">Show working</button></div><div id="vmsg" role="status"></div>`):'';
 const work=solution?disclosure('solve',s.exam?'Full worked exam answer':s.math?'Show the calculation step by step':'See the full solution',`<div class="working">${solution}</div>`):'';
 const form=s.rule?disclosure('rule',s.eq?'Why this formula works  ·  Eq. '+s.eq:'Which clock and which unit?',s.rule):'';
 const cases=(s.related||[]).map((r,i)=>disclosure('case'+i,'Extra exam link · '+r.label,`<div class="over">${esc(r.ref)}</div><h3>${esc(r.title)}</h3><p>${esc(r.question)}</p><p>${esc(r.reason)}</p><ol class="slow working">${r.solve.map(row=>'<li>'+esc(row)+'</li>').join('')}</ol><div class="insight"><span>Change one thing</span>${esc(r.variation)}</div>`)).join('');
 const bullets=s.facts.map(line=>`<li>${esc(line)}</li>`).join('');
 const terms=s.terms.map(k=>`<button class="chip" data-term="${esc(k)}">${esc(k)}</button>`).join('');
 const list=rows=>'<ol class="route">'+rows.map(([name,amount])=>`<li><div><span>${esc(name)}</span><strong>${esc(amount)}</strong></div></li>`).join('')+'</ol>';
 const supp=s.supplement?`<section class="compare"><h3>${esc(s.supplement[0])}</h3>${list(s.supplement[1])}</section>`:'';
 const workedSteps=()=>{
   if(!s.pair)return list(s.route);
   const {groups,labels}=s.pair, n=labels.length;
   const rows=labels.map((v,i)=>`<tr><th scope="row">${i+1}. ${esc(v)}</th><td>${esc(s.route[i][1])}</td><td>${esc(s.route[n+i][1])}</td></tr>`).join('');
   return `<table class="twoteams" aria-label="Compare both cases"><thead><tr><th scope="col">Step</th><th scope="col">${esc(groups[0])}</th><th scope="col">${esc(groups[1])}</th></tr></thead><tbody>${rows}</tbody></table>`+list(s.route.slice(n*2));
 };
 const slow=disclosure('smallSteps',s.slowTitle||'Show every small step',`<ol class="slow">${s.slow.map(row=>'<li>'+esc(row)+'</li>').join('')}</ol>`);
 const v=s.story,prior=flat[idx-1],track=lessons.tracks[s.k],linked=flat.findIndex(y=>y.scene===v.link);
 const carry=prior?prior.story.hook:bt.goal;
 byId('lesson').innerHTML=`<article class="panel">
 <div class="thread"><div><b>${esc(bt.title)} &nbsp; · &nbsp; ${esc(idx?prior.story.move:bt.question)}</b>
 <div id="carry">${esc(carry)}</div></div><button id="openBook">Read the story</button></div>
 <section class="lead" aria-labelledby="heading"><div class="intro">
 <div><div class="kicker">01 &nbsp; The setup &nbsp; / &nbsp; ${esc(s.kicker)}</div>
 <h1 id="heading" tabindex="-1">${esc(s.title)}</h1><div class="prose">${s.body}<ul class="facts">${bullets}</ul></div>
 <div class="terms"><span>Definitions</span>${terms}</div></div>
 <figure class="vignette">${drawStory(s)}<figcaption>${esc(v.picture)}</figcaption></figure></div>
 <div class="linkIdea"><b>${esc(v.move)}</b> ${esc(v.meaning)}${linked>=0?` <button id="lookBack">Recall · ${esc(flat[linked].title)}</button>`:''}</div>
 </section>
 <div class="grid"><section id="image" class="visual" aria-label="2. Explore the diagram"></section>
 <section class="interact" aria-labelledby="ask"><div class="kicker">03 &nbsp; ${q?'Your question':'Think it through'}</div>
 <h2 id="ask" class="question">${esc(q?.ask||s.reflect)}</h2>
 <div class="guidebox"><div class="routeLabel">${esc(s.routeTitle||'Follow the steps')}</div>${workedSteps()}${slow}</div>
 ${qs}<div class="insight" id="take" ${q?'hidden':''}><span>Power-up · ${esc(v.move)}</span>${esc(v.impact)}</div>
 ${solution?'<button class="quiet" id="openwork">'+(s.exam?'Read the full exam answer ↓':'Review the full solution ↓')+'</button>':''}
 </section></div>${supp}
 <div id="handoff" ${q?'hidden':''}><div id="earnedTopic"></div><b>${idx===flat.length-1?'One last question':'What happens next?'}</b><div id="outgoing">${esc(v.hook)}</div></div>
 <div class="foot"><button id="back" ${idx===0?'disabled':''}>← Back</button><span id="guide"></span><button id="next" class="primary"></button></div></article>
 <div id="extra">${work}${form}${(s.more||[]).map((v,i)=>disclosure('more'+i,v[0],v[1])).join('')}${fields}${cases}</div>`;
 many('[data-term]').forEach(b=>b.onclick=()=>openWords(b.dataset.term));
 byId('openBook').onclick=()=>openBook();
 if(linked>=0)byId('lookBack').onclick=()=>openBook(linked);
 const next=byId('next'),guide=byId('guide');
 function nav(){
  byId('handoff').hidden=!!q&&!a.done;
  const end=s.j+1===track.steps.length;
  const pending=topicInfo(s.k).left;
  byId('earnedTopic').textContent=end?(pending===0?'✓ Topic covered · ':pending===1&&!q&&!a.done?'Finish this topic · ':'Topic skill · ')+track.power:'';
  if(q&&!a.done){guide.textContent=a.choice==null?'Choose an option. You can try again.':'Pick another answer or see the solution.';next.textContent=a.choice==null?'Choose an answer ↑':'Show answer';next.disabled=a.choice==null;next.onclick=()=>grade(q.correct,true);return}
  const last=idx===flat.length-1;let label=last?'Review the lesson':(!s.next||s.next==='Next')?lessons.tracks[flat[idx+1].k].label:s.next;
  guide.textContent=last?'You reached the end. Replay any step.':s.exam?'Open the working or try the next question.':s.eq?'Explore the maths below or move on.':'Ready for the next idea?';
  next.disabled=false;next.textContent=label+' →';if(!q&&!a.done)guide.textContent='Move on to mark this step as read.';
  next.onclick=()=>{a.done=true;save();if(last){progress();nav();byId('map').click()}else jump(idx+1)};
 }
 const image=byId('image');
 const update=()=>{scenes[s.scene](image,a,s,update);save()};
 function grade(i,shown=false,replay=false){
  const correct=i===q.correct;
  a.choice=i;a.done=correct;a.shown=shown;
  if(shown)a.saw=true;if(!correct)a.earned=false;
  if(correct&&!a.saw)a.earned=true;
  many('.ans').forEach((b,j)=>{
   b.className='ans'+(i===j?correct?' good':' bad':'');b.setAttribute('aria-pressed',String(i===j));
   b.querySelector('.mark').textContent=i===j?correct?shown?'✓ Answer':'✓ Correct':'✕ Retry':'';
  });
  byId('answer').innerHTML=`<div class="feedback ${correct?'good':'bad'}"><strong>${shown?'Answer shown · '+esc(q.options[i]):correct?'✓ Correct':'✕ Incorrect. Try again.'}</strong><p>${esc(q.why[i])}</p></div>`;
  byId('take').hidden=!correct;byId('hint').hidden=byId('reveal').hidden=correct;
  if(shown&&solution)byId('solve').open=true;
  nav();update();progress();
  if(!replay)ensure(byId('answer'));
 }
 function ensure(el){let box=el.getBoundingClientRect();if(box.bottom>innerHeight-45||box.top<78)el.scrollIntoView({block:'center'})}
 byId('back').onclick=()=>jump(idx-1);
 if(q){
  many('.ans').forEach((b,i)=>b.onclick=()=>grade(i));byId('reveal').onclick=()=>grade(q.correct,true);
  byId('hint').onclick=()=>{byId('answer').innerHTML=`<div class="feedback"><strong>Hint</strong><p>${esc(q.hint)}</p></div>`;ensure(byId('answer'))};
 }
 if(solution){
 byId('solve').ontoggle=()=>{if(flat[idx]===s&&byId('solve')?.open&&!a.earned){a.saw=true;if(q&&!a.done)grade(q.correct,true);save()}};
 byId('openwork').onclick=()=>{if(q&&!a.done)grade(q.correct,true);byId('solve').open=true;byId('solve').scrollIntoView({block:'center'})};
 }
 if(x){
 const input=byId('value');
 const check=show=>{let raw=input.value.trim().replaceAll(',','').replace('−','-'),v=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)?Number(raw):NaN,right=raw!==''&&Number.isFinite(v)&&Math.abs(v-x.target)<(x.tolerance??.0001);
  const status=show?'Worked answer':right?'✓ Correct':'✕ Try again';
  const words=show||right?x.target+' '+x.unit+'. '+x.why:!raw||!Number.isFinite(v)?'Enter just the number. The unit is beside the box.':(v<x.target?'That is too low.':'That is too high.')+' Check the units, or open the working.';
  byId('vmsg').innerHTML=`<div class="feedback ${show?'':right?'good':'bad'}"><strong>${status}</strong><p>${esc(words)}</p></div>`;ensure(byId('vmsg'))};
 byId('checkNum').onclick=()=>check(false);byId('seeNum').onclick=()=>check(true);input.onkeydown=e=>{if(e.key==='Enter')check(false)};
 }
 if(q&&a.choice!=null)grade(a.choice,a.shown,true);else{nav();update()}
 if(focus){byId('heading').focus({preventScroll:true});window.scrollTo(0,0)}
}
// Glossary and scratch work never alter the quiz or the current step.
const lookup=byId('findWord'), lex=byId('lex');
const words=Object.keys(lessons.glossary).sort((a,b)=>a.localeCompare(b,'en'));
function wordList(){
 const q=lookup.value.trim().toLowerCase();
 const keys=words.filter(k=>(k+' '+lessons.glossary[k]).toLowerCase().includes(q));
 const local=flat[idx].terms;
 const part=(name,items)=>items.length?`<h3>${name}</h3><dl>${items.map(k=>`<dt>${esc(k)}</dt><dd>${esc(lessons.glossary[k])}</dd>`).join('')}</dl>`:'';
 byId('entries').innerHTML=part('On this step',keys.filter(k=>local.includes(k)))+part('A to Z',keys.filter(k=>!local.includes(k)))||'<p>Try a shorter word or clear the search.</p>';
 byId('termCount').textContent=keys.length+' of '+words.length+' terms';
 byId('entries').scrollTop=0;
}
function openWords(q=''){
 lookup.value=q;wordList();lex.showModal();if(q)byId('exitLex').focus();else lookup.focus();
}
byId('words').onclick=()=>openWords();
lookup.oninput=wordList;
byId('allWords').onclick=()=>{lookup.value='';wordList();lookup.focus()};
byId('exitLex').onclick=()=>lex.close();
const pad=byId('calculator');
let screen='0',storedNum=null,op='',fresh=true,historyLine='';
const showNumber=n=>String(Number(n.toPrecision(13)));
const operations={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b,'xʸ':(a,b)=>a**b};
function showCalc(){
 byId('total').textContent=screen;
 byId('calcTrail').textContent=op?showNumber(storedNum)+' '+(op==='xʸ'?'^':op):historyLine||'Ready';
}
function keyIn(k){
 let value=Number(screen);
 function result(n,expr){
  if(!Number.isFinite(n)){screen='0';op='';storedNum=null;historyLine='That calculation is undefined. Try another number.'}
  else{screen=showNumber(n);historyLine=expr}
  fresh=true;
 }
 function finish(){
  if(!op||fresh)return;
  const expr=showNumber(storedNum)+' '+(op==='xʸ'?'^':op)+' '+screen+' =';
  result(operations[op](storedNum,Number(screen)),expr);op='';storedNum=null;
 }
 if(k==='C'){screen='0';op='';fresh=true;historyLine='';storedNum=null}
 else if(k==='⌫'){screen=fresh||/e/.test(screen)?'0':screen.slice(0,-1)||'0';if(screen==='-')screen='0';fresh=false}
 else if(/^[0-9.]$/.test(k)){
  if(fresh){screen='0';fresh=false;historyLine=''}
  if(k==='.'&&!screen.includes('.'))screen+='.';
  else if(k!=='.'&&screen.length<15)screen=screen==='0'?k:screen+k;
 }
 else if(k==='=')finish();
 else if(k in operations){
  if(op&&!fresh){finish();if(historyLine.includes('undefined'))return showCalc()}
  op=k;storedNum=Number(screen);fresh=true;
 }
 else if(k==='±'){screen=showNumber(-value);fresh=false}
 else if(k==='√'||k==='log₂'){
  let pending=op;
  result(k==='√'?Math.sqrt(value):Math.log2(value),k+'('+screen+') =');
  if(pending&&op)fresh=false;
 }
 showCalc();
}
const keys=['C','⌫','√','log₂','7','8','9','÷','4','5','6','×','1','2','3','−','0','.','±','+','xʸ','='];
byId('keypad').innerHTML=keys.map(k=>`<button data-key="${k}" aria-label="${({'⌫':'Backspace',C:'Clear','√':'Square root','xʸ':'Power','±':'Change sign','log₂':'Log base two'})[k]||k}">${k}</button>`).join('');
many('[data-key]').forEach(b=>b.onclick=()=>keyIn(b.dataset.key));
pad.onkeydown=e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 const k=({'*':'×','/':'÷','-':'−','^':'xʸ',Backspace:'⌫',Delete:'C',Enter:'='})[e.key]||e.key;
 if(e.key==='Enter'&&e.target?.tagName==='BUTTON')return;
 if(keys.includes(k)){e.preventDefault();keyIn(k)}
};
byId('mathpad').onclick=()=>{showCalc();pad.showModal();byId('total').setAttribute('tabindex','-1');byId('total').focus()};
byId('exitCalc').onclick=()=>pad.close();

paint(false);
