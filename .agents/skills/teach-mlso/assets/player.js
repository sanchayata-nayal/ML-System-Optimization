const byId = x=>document.getElementById(x);
const esc = s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const state = lessons.tracks.map(t=>({page:0,steps:t.steps.map(()=>({}))}));
let active=0;
const restoreTheme=()=>{try{if(localStorage.getItem('mlso.theme')==='light')document.documentElement.dataset.theme='light'}catch{}};
function theme(){const dark=document.documentElement.dataset.theme==='dark';byId('theme').textContent=dark?'☀ Light':'☾ Dark';byId('theme').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');}
byId('theme').onclick=()=>{const el=document.documentElement;el.dataset.theme=el.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('mlso.theme',el.dataset.theme)}catch{}theme()};
restoreTheme();theme();
function visit(track,step){active=track;if(step!==undefined)state[active].page=step;paint(true)}
byId('reset').onclick=()=>{state[active].steps=lessons.tracks[active].steps.map(()=>({}));visit(active,0)};
function paint(focus){
 const t=lessons.tracks[active], st=state[active], index=st.page, s=t.steps[index], a=st.steps[index], q=s.quiz;
 const last=index===t.steps.length-1;
 const nextLabel=last?(active+1===lessons.tracks.length?'Back to the start':'Next lab · '+lessons.tracks[active+1].label):s.next;
 byId('tracks').innerHTML=lessons.tracks.map((u,i)=>`<button data-t="${i}" aria-current="${i===active}"><span>${String(i+1).padStart(2,'0')}</span>${esc(u.label)}</button>`).join('');
 byId('tracks').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>visit(i));
 byId('position').textContent='Step '+(index+1)+' of '+t.steps.length;
 byId('dots').innerHTML=t.steps.map((u,i)=>`<button title="${esc(u.title)}" aria-label="Step ${i+1}. ${esc(u.title)}" aria-current="${i===index?'step':'false'}" class="${st.steps[i].shown?'viewed':st.steps[i].done?'done':''}"></button>`).join('');
 byId('dots').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>visit(active,i));
 byId('src').textContent=s.source;
 byId('lesson').innerHTML=`<article class="panel fade">
  <div class="visual" id="image"></div>
  <div class="text"><div class="eyebrow">${esc(s.kicker)}</div>
  <h1 id="heading" tabindex="-1">${esc(s.title)}</h1>
  <div class="prose">${s.body}</div>
  ${s.math?'<div class="math">'+s.math+'</div>':''}
  ${s.take?'<div class="note">'+s.take+'</div>':''}
  ${q?`<h2 class="question" id="q">${esc(q.ask)}</h2>
  <div class="answers" role="group" aria-labelledby="q">${q.options.map((o,i)=>`<button class="answer" aria-pressed="false"><span class="letter">${String.fromCharCode(65+i)}</span><span>${esc(o)}</span><span class="flag"></span></button>`).join('')}</div>
  <div id="response" role="status" aria-live="polite" aria-atomic="true"></div>
  <div class="hintbar"><button id="hint">Give me a hint</button><button id="show">Show the answer</button></div>`:''}
  ${(s.more||[]).map(x=>`<details><summary>${esc(x[0])}</summary>${x[1]}</details>`).join('')}
  </div>
  <div class="footNav"><button id="back" ${index===0&&active===0?'disabled':''}>← Back</button><div id="guide" class="guide"></div><button class="next" id="next"></button></div>
 </article>`;
 const next=byId('next'), guide=byId('guide'), image=byId('image');
 function footer(){
  if(q&&!a.done){guide.textContent=a.choice===undefined?'Pick one option above. You can try again.':'Pick a different option or see why the answer works.';next.textContent=a.choice===undefined?'Choose an answer ↑':'Show the answer';next.disabled=a.choice===undefined;next.onclick=()=>respond(q.correct,true);return}
  guide.textContent=s.guide||'Tap the arrow to move on.';next.disabled=false;next.textContent=nextLabel+' →';
  next.onclick=()=>{a.done=true;if(last)visit((active+1)%lessons.tracks.length,0);else visit(active,index+1)};
 }
 function update(){scenes[s.scene](image,a,s,update)}
 function respond(i,revealed=false,hint=false,replay=false){
  const correct=i===q.correct;
  a.choice=i;a.shown=revealed;a.hint=hint;a.done=correct&&!hint;
  const buttons=[...document.querySelectorAll('.answer')];
  buttons.forEach((b,j)=>{const marked=j===i&&!hint;
   b.className='answer'+(marked?(correct?' good':' bad'):'');b.setAttribute('aria-pressed',String(marked));
   b.querySelector('.flag').textContent=marked?(correct?(revealed?'✓ Answer':'✓ Correct'):'✕ Try again'):'';
  });
  byId('response').innerHTML=`<div class="feedback ${hint?'':correct?'good':'bad'}"><strong>${hint?'Hint':revealed?'Answer · '+esc(q.options[i]):correct?'✓ Correct':'✕ Incorrect. Try again.'}</strong><p>${esc(hint?q.hint:q.why[i])}</p></div>`;
  byId('hint').hidden=byId('show').hidden=a.done;
  const dot=byId('dots').children[index];dot.classList.remove('done','viewed');if(a.done)dot.classList.add(revealed?'viewed':'done');
  footer();update();
  if(!replay){const r=byId('response').getBoundingClientRect();if(r.bottom>innerHeight-60||r.top<0)byId('response').scrollIntoView({block:'center'});}
 }
 byId('back').onclick=()=>index>0?visit(active,index-1):visit(active-1,lessons.tracks[active-1].steps.length-1);
 if(q){
  document.querySelectorAll('.answer').forEach((b,i)=>b.onclick=()=>respond(i));
  byId('hint').onclick=()=>respond(undefined,false,true);byId('show').onclick=()=>respond(q.correct,true);
 }
 if(q&&(a.choice!==undefined||a.hint))respond(a.choice,a.shown,a.hint,true);else{footer();update()}
 if(focus){byId('heading').focus({preventScroll:true});window.scrollTo(0,0)}
}
paint(false);
