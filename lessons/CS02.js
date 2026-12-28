// Original interactive figures. The same values drive the picture and the numbers beside it.
const hue=x=>x==='none'||x[0]==='#'||x.startsWith('url')?x:'var(--'+x+')';
const rect=(x,y,w,h,c='shade',r=8,b='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${hue(c)}" stroke="${hue(b)}" stroke-width="${sw}"/>`;
const txt=(x,y,s,size=18,c='ink',align='middle',bold=610)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${hue(c)}" text-anchor="${align}" font-weight="${bold}">${esc(s)}</text>`;
const line=(x,y,X,Y,c='mute',w=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${hue(c)}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${d||'none'}"/>`;
const circle=(x,y,r,c='blue',b='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${hue(c)}" stroke="${hue(b)}" stroke-width="${w}"/>`;
const arrow=(x,y,X,Y,c='mint',w=2.5)=>line(x,y,X,Y,c,w)+`<path d="M-9 -5L0 0 -9 5" transform="translate(${X} ${Y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})" fill="none" stroke="${hue(c)}" stroke-linecap="round" stroke-width="${w}"/>`;
const tag=(x,y,w,h,v,c='shade',fg='ink',size=18,b='none')=>rect(x,y,w,h,c,8,b)+txt(x+w/2,y+h/2+size*.35,v,size,fg);
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const pal=['mint','gold','blue','purple','rose'];
const stats=(...pairs)=>'<div class="scores">'+pairs.map(([l,v])=>`<div class="stat">${esc(l)}<b>${esc(v)}</b></div>`).join('')+'</div>';
const key=(...labels)=>'<div class="legend">'+labels.map(([t,c])=>`<span><i style="background:${hue(c)}"></i>${esc(t)}</span>`).join('')+'</div>';
const note=x=>'<div class="equation">'+x+'</div>';
const trackbar=(x,y,w,h,values,max,colors=pal)=>{let off=0;return rect(x,y,w,h,'fog',5)+values.map((v,i)=>{let width=w*v/max,r=v?rect(x+off,y,width,h,colors[i],Math.min(4,width/3)):'';off+=width;return r}).join('')};
const bars=(rows,max,colors=pal,top=6,gap=65)=>rows.map(([name,parts,val],i)=>{let y=top+i*gap;return txt(5,y+17,name,18,'ink','start')+txt(455,y+17,val,18,'ink','end')+trackbar(6,y+28,448,21,parts,max,colors)}).join('');
const sum=ns=>ns.reduce((a,b)=>a+b,0);
const defs='<defs><pattern id="stripe" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="9" height="9" fill="var(--gold)"/><rect width="3" height="9" fill="#141c24" opacity=".22"/></pattern></defs>';
function scene(title,height,make){
 return (el,a,s,redraw)=>{
 let actions=[],controls='',sliders=[];
 function group(...items){controls+='<div class="tools">'+items.map(([label,fn,selected,disabled=false])=>`<button data-action="${actions.push(fn)-1}" ${selected==null?'':'aria-pressed="'+!!selected+'"'} ${disabled?'disabled':''}>${esc(label)}</button>`).join('')+'</div>'}
 function pick(id,defaultValue,opts){
   group(...opts.map(([label,v])=>[label,()=>{a[id]=v},(a[id]??defaultValue)===v]))
 }
 function range(id,label,min,max,def,unit='',step=1){
   let v=a[id]??def;sliders.push([id,unit]);
   controls+=`<div class="control"><div class="between"><label for="range-${id}">${esc(label)}</label><output id="read-${id}" for="range-${id}">${v}${unit}</output></div><input type="range" id="range-${id}" value="${v}" min="${min}" max="${max}" step="${step}"></div>`;
 }
 function get(){
  controls='';actions=[];sliders=[];
  const [drawing,caption,metrics='',legend='']=make(a,{group,pick,range},s);
  return {svg:`<svg class="figure" role="img" aria-label="${esc(title+'. '+caption)}" viewBox="0 0 460 ${height}">${defs}${drawing}</svg>`,caption,metrics:metrics+liveMath(s.scene,a),legend}
 }
 const fig=get();
 el.innerHTML=`<div class="figtop"><div class="between"><h3>${esc(title)}</h3><div class="tag">02 · Explore</div></div><div id="plot">${fig.svg}</div></div><div class="figbody"><div id="legend">${fig.legend}</div><div class="action"><span aria-hidden="true">↳</span>${esc(s.action)}</div><div id="controls">${controls}</div><div id="readout" aria-live="polite">${fig.metrics}<div class="caption">${esc(fig.caption)}</div></div></div>`;
 el.querySelectorAll('[data-action]').forEach((button,i)=>button.onclick=()=>{
   actions[i]();redraw();const next=el.querySelectorAll('[data-action]')[i];if(next&&!next.disabled)next.focus({preventScroll:true})
 });
 sliders.forEach(([id,unit])=>{const inp=byId('range-'+id);
  inp.oninput=()=>{a[id]=+inp.value;const f=get();byId('read-'+id).textContent=inp.value+unit;
  byId('plot').classList.add('dragging');byId('plot').innerHTML=f.svg;byId('legend').innerHTML=f.legend;
  byId('readout').innerHTML=f.metrics+'<div class="caption">'+esc(f.caption)+'</div>';
  el.querySelectorAll('[data-action]').forEach((b,j)=>{const flags=[...controls.matchAll(/<button [^>]*>/g)];let match=flags[j]?.[0].match(/aria-pressed="(true|false)"/);if(match)b.setAttribute('aria-pressed',match[1])});save()};
 });
 }
}
function person(x,y,col='blue'){
 return `<g transform="translate(${x} ${y})">${rect(-25,14,50,40,col,16)}${rect(-14,0,28,25,'#f0b481',12)}${circle(-5,11,1.65,'#202230')}${circle(5,11,1.65,'#202230')}<path d="M-3 17q3 3 6 0" fill="none" stroke="#853f2f" stroke-width="1.5"/>${circle(-11,-4,9,'paper')}${circle(0,-9,11,'paper')}${circle(11,-4,9,'paper')}${rect(-14,-4,28,10,'#fffbeb',3)}${rect(-12,30,24,23,'paper',5)}${line(-10,24,-8,36,'paper',4)}${line(10,24,8,36,'paper',4)}</g>`
}
const box=(x,y)=>rect(x,y,53,30,'#f3c474',6)+rect(x+4,y+4,24,22,'#fff9e0',5)+rect(x+31,y+4,18,10,'#e8654a',5)+rect(x+31,y+17,18,9,'#28886b',4)+seq(4,i=>circle(x+10+(i%2)*10,y+10+Math.floor(i/2)*8,2.4,'#9eaf66'));
const kitchen=(a,{pick,range},s)=>{
 const end=s.scene==='returning',group=end&&(a.brief??1)===1;
 if(end)pick('brief',1,[['Separate briefings',0],['One briefing',1]]);
 const finish=group?8:12.8;
 if(!end){
   range('minute','Clock · minutes',0,12.8,0,' min',0.1);
   pick('minute',0,[['Start',0],['6 min',6],['8 min',8],['12 min',12],['12.8 min',12.8]]);
 }
 const tm=end?finish:(a.minute??0),nmax=end?13:12.8;
 const teaching=n=>group?2:2*(n-1),pack=n=>24/n,span=n=>teaching(n)+pack(n);
 const w=430/nmax;
 let art=rect(4,4,452,125,'bg',12,'line')+seq(14,i=>`<path d="M${7+i*31.85} 7h32v15q-16 14 -32 0Z" fill="${hue(i%2?'gold':'rose')}"/>`);
 // The lead worker already knows the job. Both teams share the same clock scale.
 art+=line(222,40,222,118,'line',1.5);
 [4,5].forEach((n,j)=>{
  let cx=j?340:114,dist=j?42:48,y=153+j*80,b=teaching(n),total=span(n),done=tm>=total;
  const phase=tm<b?'Teaching':done?'Done':'Packing';
  art+=seq(n,i=>{
    let x=cx+(i-(n-1)/2)*dist;
    return `<g transform="translate(${x} 54) scale(.7)">${person(0,0,i===0?'gold':tm>=b||(group?false:i*2<=tm)?'mint':'blue')}${tm>=b?box(-26,32):''}</g>`
  });
  art+=txt(cx,116,'You + '+(n-1)+' helpers',16,'ink');
  art+=txt(14,y,n+' people',18,'ink','start')+txt(229,y,phase,16,done?'mint':'gold')+txt(445,y,fmt(total,1)+' min',18,'ink','end');
  art+=trackbar(15,y+10,430,24,[b,pack(n)],nmax,['url(#stripe)','mint']);
  art+=txt(15+b*w/2,y+28,fmt(b),16,'on')+txt(15+(b+pack(n)/2)*w,y+28,fmt(pack(n),1),16,'on');
  if(!end){
   let pos=15+w*tm;
   art+=line(pos,y+6,pos,y+40,'bg',5)+line(pos,y+5,pos,y+41,'ink',2)+circle(pos,y+42,4.5,'ink');
  }
  const remain=Math.max(0,total-tm);
  art+=txt(230,y+57,end?'Finish at '+fmt(total,1)+' min':done?'Finished':fmt(remain,1)+' min left',16,done?'mint':'mute');
 });
 const cap=end?group?'They now hear the same lesson together. The fifth pair of hands saves time.':'More helpers each need a separate lesson. You teach the fourth helper after the first three.':
 tm===0?'The gold apron is you. The gold striped time is for teaching. The vertical marks show the clock.':
 tm<6?'Both leaders are teaching. Each helper takes 2 minutes.':tm<8?'The smaller team can start packing. The larger team is still learning.':tm<12?'Both teams are packing. The team of four had a 2-minute head start.':tm<12.8?'Four people have finished. Five people still need '+fmt(12.8-tm,1)+' min.':'Four finished first. The last 0.8 minute is 48 seconds.';
 return [art,cap,'',key(['Teaching · minutes','gold'],['Packing · minutes','mint'])]
};
scenes.lunch=scene('Watch both teams',300,kitchen);
scenes.returning=scene('Change the teaching rule',300,kitchen);
scenes.pixel=scene('Follow one number',245,(a,{group})=>{
 let i=a.stage??0;group([['1 · Read 45','2 · Add 20','3 · Write 65','Replay ↺'][i],()=>a.stage=(i+1)%4]);
 let art=txt(92,25,'Memory',19,'blue')+txt(367,25,'CPU core',19,'mint');
 art+=rect(9,45,166,154,'bg',12,'line')+seq(16,j=>{let x=21+j%4*36,y=54+Math.floor(j/4)*35;return j===5?tag(x,y,33,32,i===3?'65':'45',i===3?'mint':'gold','on',17):rect(x,y,33,32,['#294e71','#487798','#6d95ba','#395f7b'][(j*3+Math.floor(j/3))%4],4)});
 art+=seq(7,j=>line(289+j*25,48,289+j*25,196,'mute',5)+line(283,56+j*22,450,56+j*22,'mute',5))+rect(294,57,145,129,'tint',12,'mint',2)+tag(303,92,127,60,['Ready','45','45 + 20','65'][i],'bg','mint',23);
 art+=i===3?arrow(273,121,187,121):arrow(187,121,273,121,i===1?'mint':'mute');
 art+=txt(230,233,['The pixel is stored','Read the number','Do the addition','Save the new pixel'][i],19);
 return [art,['Start at the yellow square in memory.','The core has a copy. Memory still holds 45.','The core gets 65. We still need to save it.','The square now holds 65. This picture leaves out smaller temporary stores inside a real chip.'][i]]
});
const gpuT=(n,A=285,c=2)=>15+A/n+c*(n-1);
scenes.gpu=scene('A single training step',232,(a,{range,pick})=>{
 let n=a.n??3,t=gpuT(n);range('n','GPUs',1,24,3);pick('n',3,[['1 GPU',1],['3 GPUs',3],['12 GPUs',12],['13 GPUs',13]]);
 let art=bars([['One GPU',[15,285,0],'300 ms'],['Your team',[15,285/n,2*(n-1)],fmt(t,3)+' ms']],300,['blue','mint','url(#stripe)']);
 art+=txt(230,161,'Inside your team’s time',18,'mute')+trackbar(6,182,448,32,[15,285/n,2*(n-1)],t,['blue','mint','url(#stripe)']);
 return [art,'The top two bars share one scale. The last bar zooms in on your team. Speedup is '+fmt(300/t)+'×.',stats(['CPU','15 ms'],['GPU work',fmt(285/n)+' ms'],['Messages',2*(n-1)+' ms']),key(['Fixed','blue'],['Shared','mint'],['Messages','gold'])]
});
scenes.change=scene('One more GPU',226,(a,{pick})=>{
 let n=a.from??12,gain=285/(n*(n+1)),diff=2-gain;pick('from',12,[['3 → 4',3],['11 → 12',11],['12 → 13',12]]);
 let art=bars([['Time saved',[gain],fmt(gain,3)+' ms'],['Extra messages',[0,2],'2 ms']],Math.max(gain,2)*1.05,['mint','url(#stripe)']);
 art+=tag(10,152,171,56,fmt(gpuT(n),3)+' ms','shade','ink',21)+arrow(193,180,264,180,diff<0?'mint':'rose')+tag(279,152,171,56,fmt(gpuT(n+1),3)+' ms',diff<0?'tint':'warn',diff<0?'mint':'rose',21);
 return [art,diff<0?'You saved more time than you spent on messages.':'The extra messages cost more time than the new GPU saves.',stats(['Team change',n+' → '+(n+1)],['Net change',fmt(Math.abs(diff),3)+' ms '+(diff<0?'faster':'slower')])]
});
function curve(fn,maxX,maxY,x,labels,ref=0){
 const X=i=>54+(i-1)*386/(maxX-1),Y=v=>201-159*v/maxY;
 let art=seq(3,j=>{let v=j*maxY/2;return line(54,Y(v),440,Y(v),'line',1.3)+txt(44,Y(v)+5,fmt(v,0),15,'mute','end')});
 art+=txt(55,23,labels[0],16,'mute','start')+txt(437,23,labels[1],17,'mint','end');
 if(ref)art+=line(X(ref),42,X(ref),201,'gold',2,'4 4');
 let points=Array.from({length:maxX},(_,i)=>X(i+1)+','+Y(fn(i+1))).join(' ');
 art+=`<polyline points="${points}" stroke="var(--mint)" fill="none" stroke-width="3.5" stroke-linejoin="round"/>`+line(X(x),Y(fn(x)),X(x),201,'blue',1.5,'4 4')+circle(X(x),Y(fn(x)),7,'gold','bg',2)+seq(5,i=>{let j=i?Math.round(maxX*i/4):1;return txt(X(j),224,j,16,'mute')});
 return art+txt(246,250,labels[2],16,'mute')
}
scenes.optimum=scene('Find the lowest time',265,(a,{pick,range})=>{
 const m=a.m??1,n=a.n??12,A=m*285,best=m===1?12:24;
 range('n','GPU count',1,40,12);pick('m',1,[['Original work',1],['4× the work',4]]);
 return [curve(j=>gpuT(j,A),40,m===1?300:1200,n,['Time in ms','Best at '+best,'Number of GPUs'],best),'Gold line = best whole team. Gold dot = your choice. Only the shareable work changes.',stats(['Shared work',A+' ms'],['Your time',fmt(gpuT(n,A),3)+' ms'],['Best time',fmt(gpuT(best,A),3)+' ms'])]
});
scenes.vector=scene('One row per worker',253,(a,{pick,range})=>{
 let w=a.w??2,j=a.j??1;pick('w',2,[['Worker 1',1],['Worker 2',2],['Worker 3',3]]);range('j','Position in this group',1,4,1);
 let pos=4*(w-1)+j;
 let art=seq(3,i=>txt(6,41+60*i,'P'+(i+1),19,pal[i],'start')+seq(4,k=>{let v=i*4+k+1;return tag(53+k*101,10+60*i,94,46,'C'+v,i+1===w?pal[i]:'shade',i+1===w?'on':'mute',20,pos===v?'ink':'none')}));
 art+=txt(230,198,'An example at position '+pos,17,'mute')+txt(230,235,(10+pos)+'  +  '+pos+'  =  '+(10+2*pos),26,'mint');
 return [art,'For this illustration A holds 11 to 22 and B holds 1 to 12. P'+w+' owns C'+(4*w-3)+' through C'+4*w+'.']
});
scenes.neighbour=scene('Can the outputs start together?',258,(a,{pick})=>{
 let chain=a.chain??0;pick('chain',0,[['Read original',0],['Read new answer',1]]);
 let art=txt(230,20,'Original inputs',17,'mute')+seq(3,i=>tag(44+i*140,38,92,48,[10,30,50][i],'shade','ink',21));
 art+=arrow(90,90,125,161)+arrow(216,90,149,161)+arrow(371,90,342,161);
 art+=chain?arrow(190,192,267,192,'gold'):arrow(246,90,310,161);
 art+=tag(72,169,112,46,'20','tint','mint',23)+tag(275,169,112,46,chain?'35':'40',chain?'warn':'tint',chain?'rose':'mint',23)+txt(230,245,chain?'First 20, then (20 + 50) ÷ 2':'Both can start together',18);
 return [art,chain?'The arrow across the bottom means the second answer must wait.':'The two new pixels both read 30 from the original. Neither reads the other answer. This simple blur uses equal weights.']
});
scenes.rounds=scene('The last box sets the time',266,(a,{range,pick})=>{
 let n=a.n??10,p=a.p??4,m=Math.ceil(n/p);range('n','Boxes',4,20,10);pick('p',4,[['3 workers',3],['4 workers',4],['5 workers',5]]);
 let w=Math.min(80,354/m),h=191/p;
 let art=seq(m,j=>txt(72+(j+.5)*w,23,j+1,16,'mute'))+seq(p,i=>{
 let count=Math.floor(n/p)+(i<n%p?1:0);
 return txt(9,36+h*(i+.5)+5,'P'+(i+1),18,pal[i],'start')+seq(m,j=>tag(73+j*w,35+i*h,w-6,h-6,j<count?'1':'–',j<count?pal[i]:'fog',j<count?'on':'mute',18))
 });
 art+=txt(230,252,m+' rounds · '+(m*p-n)+' empty places',19);
 return [art,'Each filled place carries one box. Each dash is one wasted slot in the last round.',stats(['Rounds',m],['Speedup',fmt(n/m)+'×'],['Efficiency',fmt(100*n/m/p)+'%'])]
});
scenes.bandwidth=scene('The memory speed limit',260,(a,{range,pick})=>{
 let n=a.n??128,b=a.b??12,B=a.band??1,cap=B*1000/b;
 range('n','Processors',1,256,128);pick('n',128,[['64',64],['84',84],['128',128],['256',256]]);
 pick('b',12,[['12 bytes',12],['8 bytes',8]]);pick('band',1,[['1 TB/s',1],['2 TB/s',2]]);
 return [curve(j=>Math.min(j,cap),256,256,n,['Speedup','Cap '+fmt(cap)+'×','Processors'],cap),n<cap?'Processor count is the tighter limit. The simple model assumes one operation per ns.':'Memory is the tighter limit. Raise bandwidth or reduce the bytes per result.',stats(['Max speedup',fmt(Math.min(n,cap))+'×'],['First at cap',Math.ceil(cap)+' workers'])]
});

scenes.tree=scene('Turn 16 bills into one total',296,(a,{group})=>{
 let k=a.round??0;
 group([k===5?'Run again ↺':'Next round →',()=>a.round=(k+1)%6],['Back one',()=>a.round=Math.max(0,k-1),null,k===0]);
 let art=txt(5,22,'Local sums',18,'mute','start')+txt(454,22,'Round '+k+' of 5',18,'gold','end');
 const total=i=>sum(Array.from({length:Math.min(k+1,4)},(_,j)=>i*4+j+1));
 art+=seq(4,i=>{
 let x=7+i*113;
 return rect(x,36,107,101,'shade',9)+seq(4,j=>tag(x+3+j*25.5,48,24,26,4*i+j+1,j<=k?'bg':'fog',j<=k?pal[i]:'mute',15))+tag(x+7,80,93,42,total(i),'bg',pal[i],23)+arrow(x+53,139,i<2?115:345,172,k>=4?'mint':'line')
 });
 art+=seq(2,i=>tag(i*230+55,176,120,41,k>=4?[36,100][i]:'?',k>=4?'tint':'fog',k>=4?'mint':'mute',21)+arrow(i*230+115,220,230,247,k>=5?'mint':'line'));
 art+=tag(167,249,126,42,k===5?'136':'?',k===5?'mint':'fog',k===5?'on':'mute',23);
 return [art,['Each worker starts with one number. No addition yet.','Four additions happen together. The first worker gets 1 + 2 = 3.','Add the third number in each group.','The four sums are ready. Now pair them.','10 + 26 = 36. At the same time, 42 + 58 = 100.','36 + 100 = 136. Fifteen additions took five rounds.'][k],stats(['Elapsed',k+' ticks'],['Additions done',[0,4,8,12,14,15][k]+' / 15'])]
});
scenes.scale=scene('1,024 numbers to add',225,(a,{pick})=>{
 const n=a.n??4;pick('n',4,[['4 workers',4],['64 workers',64],['1,024 workers',1024]]);
 const x=1024/n-1,y=Math.log2(n),t=x+y;
 const art=bars([['4 workers',[255,2],'257 ticks'],['64 workers',[15,6],'21 ticks'],['1,024 workers',[0,10],'10 ticks']],257,['mint','url(#stripe)'])+txt(230,217,x+' local + '+y+' tree = '+t+' ticks',20,'mint');
 return [art,'One worker takes 1,023 ticks. The row lengths share one scale. The selected team has '+n.toLocaleString('en-US')+' workers.',stats(['Speedup',fmt(1023/t)+'×'],['Efficiency',fmt(102300/t/n)+'%']),key(['Local','mint'],['Tree','gold'])]
});
scenes.positions=scene('One answer per column',218,(a,{pick})=>{
 let c=a.col??1;pick('col',1,[['Column 1',0],['Column 2',1],['Column 3',2]]);
 const vals=[[2,4,-1],[8,3,6],[10,7,5]];
 let art=seq(3,i=>txt(10,40+i*73,['GPU A','GPU B','Sum'][i],18,'ink','start')+seq(3,j=>tag(118+113*j,9+73*i,96,49,vals[i][j],j===c?i===2?'mint':'tint':'shade',j===c?i===2?'on':'mint':'mute',22)))+txt(166+113*c,76,'+',19,'mint')+txt(166+113*c,149,'=',19,'mint');
 return [art,'Read down column '+(c+1)+'. Both workers send their number for this setting.',note(vals[0][c]+' + '+(vals[1][c]<0?'('+vals[1][c]+')':vals[1][c])+' = <b>'+vals[2][c]+'</b>')]
});
function pipes(over){
 let len=over?5:8;
 let art=txt(8,21,'Time in ticks →',17,'mute','start')+seq(8,i=>txt(104+i*46,54,i+1,16,'mute'));
 art+=seq(2,j=>txt(7,100+j*63,j?'GPU':'CPU',17,'ink','start')+seq(8,i=>rect(83+i*46,69+j*63,42,51,'shade',6))
 +seq(4,i=>tag(83+46*(j+(over?i:2*i)),69+j*63,42,51,i+1,pal[i],'on',20)));
 return art+line(81+len*46,66,81+len*46,191,'gold',2,'4 4')+txt(230,218,len+' ticks to finish 4 batches',19,'gold')
}
scenes.pipe=scene('Load on CPU, train on GPU',235,(a,{pick})=>{
 let over=a.over??1;pick('over',1,[['Take turns',0],['Overlap',1]]);
 return [pipes(over),over?'At tick 3, the GPU trains on batch 2 as the CPU loads batch 3.':'The CPU waits while the GPU trains. Then the GPU waits while the CPU loads.','',key(['CPU = load','blue'],['GPU = train','gold']) .replace(/<i[^>]*><\/i>/g,'')]
});
scenes.tasks=scene('One clock for three jobs',247,(a,{pick})=>{
 let mode=a.mode??1;pick('mode',1,[['In a line',0],['Together',1],['Add 1 s delay',2]]);
 let end=[10,5,6][mode];
 let art=seq(11,i=>txt(100+34*i,26,i,15,'mute'))+seq(3,j=>{
 let start=mode===0?[0,5,8][j]:0,w=[5,3,2][j],y=41+j*54;
 return txt(5,y+24,['Test','Save','Upload'][j],17,'ink','start')+rect(100,y,340,36,'shade',4)+tag(100+34*start,y,34*w,36,w+' s',pal[j],'on',18)
 +(mode&&j?txt(100+34*(w+5)/2,y+24,(5-w)+' s',15,'mute'):'')
 });
 if(mode===2)art+=rect(270,41,34,144,'url(#stripe)',5);
 art+=line(100+34*end,35,100+34*end,198,'gold',2,'5 5')+txt(230,228,'Finish at '+end+' seconds',21,'gold');
 return [art,['One processor works through the jobs in order.','Everyone starts at zero. The two short rows have 2 and 3 seconds of waiting.','The striped band is a shared delay after the jobs finish. Count it once.'][mode],stats(['Time',end+' s'],['Speedup',fmt(10/end)+'×'])]
});
scenes.balance=scene('Move work, keep 300 samples',224,(a,{range})=>{
 let move=a.shift??0,n=150-move;range('shift','From GPU 1 to GPU 3',0,50,0,' samples',5);
 let art=bars([150-move,100,50+move].map((v,i)=>['GPU '+(i+1)+' · '+v+' ms',[v,n-v],(n-v)+' ms idle']),150,['mint','url(#stripe)']);
 art+=txt(230,218,'All finish after '+n+' ms',19,'gold');
 return [art,move===50?'No more empty time. All three stop together.':'The striped space is time lost waiting for another GPU.',stats(['Load ratio',fmt(n/100)],['Efficiency',fmt(10000/n)+'%'],['Idle in all',3*n-300+' GPU-ms'])]
});
scenes.schedule=scene('You run the queue',260,(a,{group})=>{
 const jobs=[4,4,3,3,2],ids=a.plan??[],loads=[0,0,0];
 ids.forEach((who,i)=>loads[who]+=jobs[i]);
 const done=ids.length===5,cap=Math.max(8,...loads),w=356/cap;
 group(...[0,1,2].map(j=>['GPU '+(j+1),()=>a.plan=ids.concat(j),null,done]));
 group(['Undo',()=>a.plan=ids.slice(0,-1),null,!ids.length],['Clear',()=>a.plan=[]],['Round-robin',()=>a.plan=[0,1,2,0,1]],['LPT',()=>a.plan=[0,1,2,2,0]]);
 let art=seq(5,i=>tag(7+i*91,6,80,37,jobs[i]+' h',i===ids.length?'mint':i<ids.length?'shade':'fog',i===ids.length?'on':i<ids.length?'mute':'ink',18))+
 txt(230,73,done?'All five trials assigned':'Next trial · '+jobs[ids.length]+' hours',18,'gold');
 art+=seq(3,j=>{let prefix=0,y=92+53*j;
 return txt(6,y+24,'GPU '+(j+1),17,'ink','start')+rect(80,y,356,37,'shade',6)+ids.map((who,i)=>{if(who!==j)return '';const bit=tag(81+prefix*w,y,jobs[i]*w-2,37,jobs[i]+'h',pal[i],'on',16);prefix+=jobs[i];return bit}).join('')});
 art+=line(80+6*w,84,80+6*w,242,'gold',2,'4 4');
 return [art,done?'Last finish = '+Math.max(...loads)+' hours. '+(Math.max(...loads)===6?'You reached the best possible whole-hour time.':'Try moving one trial to a lighter row.'):'Pick a GPU for each waiting trial. The dashed mark is six hours.',stats(['Loads in hours',loads.join(' / ')],['Last finish',Math.max(...loads)+' h'])]
});
scenes.bounds=scene('A promise about the finish',215,(a,{pick})=>{
 let j=a.show??0;pick('show',0,[['Time limits',0],['Last job',1]]);
 if(!j){
 let art=line(22,108,438,108,'mute',3)+seq(11,i=>line(22+41.6*i,98,22+41.6*i,117)+txt(22+41.6*i,142,i,16,'mute'));
 art+=line(22+41.6*16/3,108,22+41.6*28/3,108,'blue',7);
 art+=arrow(145,44,22+41.6*16/3,96,'blue')+txt(130,30,'Lower 5⅓ h',18,'blue')+arrow(387,44,22+41.6*28/3,96,'blue')+txt(375,30,'Upper 9⅓ h',18,'blue')+circle(271.6,108,8,'gold','surface',2)+txt(272,190,'LPT finishes at 6 h',19,'gold');
 return [art,'The blue interval contains the greedy finish time. The gold dot is the actual LPT result.']
 }
 const art=seq(3,i=>txt(9,45+i*50,'P'+(i+1),18,'mute','start')+tag(60,19+i*50,205,39,'busy','blue','on')+rect(265,19+i*50,176,39,'shade',6))+
 tag(267,19,172,39,'last job j','gold','on')+line(265,6,265,175,'gold',2,'4 4')+txt(265,199,'Start of j',18,'gold');
 return [art,'Sketch of a greedy schedule. Before the marked start all three workers must be occupied.']
});
scenes.tiny=scene('The price of making tasks',189,(a,{range,pick})=>{
 let n=a.n??1000;range('n','Number of tasks',1,1000,1000);pick('n',1000,[['10',10],['100',100],['1,000',1000]]);
 let art=bars([['Whole job',[1],'1 ms'],['Setup alone',[0,.01*n],fmt(.01*n)+' ms']],10,['mint','url(#stripe)']);
 art+=txt(230,166,n+' labels × 0.01 ms',22,'gold');
 return [art,n===100?'Exactly equal. Setting up now costs as much as the entire original job.':n<100?'The setup costs less than doing the original job.':'Setup alone now costs more than the original work.',stats(['Setup / original',fmt(.01*n)+'×'],['Work per task',fmt(1000/n)+' µs'])]
});
scenes.logs=scene('Orders from three shops',255,(a,{pick})=>{
 let correct=a.join??0;pick('join',0,[['Join piles',0],['Merge by time',1]]);
 let vals=[8,13,17,9,12,15,10,11,16];
 let out=correct?[...vals].sort((a,b)=>a-b):vals;
 const art=seq(3,i=>txt(8,31+46*i,'Shop '+(i+1),17,pal[i],'start')+seq(3,j=>tag(104+j*114,5+i*46,106,36,vals[3*i+j]+':00',pal[i],'on',17)))+
 arrow(230,143,230,167)+seq(9,i=>tag(6+50*i,175,47,40,out[i],pal[Math.floor(vals.indexOf(out[i])/3)],'on',18))+
 txt(230,244,correct?'One global order':'17 followed by 9? Time went back.',18,correct?'mint':'rose');
 return [art,correct?'Take the earliest remaining time from the three fronts. The colours still show the original shops.':'The bottom row shows hours only. A neat list at each shop is not yet a neat list across shops.']
});
scenes.merge=scene('Merge by hand',262,(a,{group})=>{
 let list=[[3,27,38,43],[5,9,10,82]],k=a.step??0,order=[0,1,1,1,0,0,0,1],win=order[k],l=order.slice(0,k).filter(v=>!v).length,used=[l,k-l];
 const act=j=>{a.mistake=j!==win;if(!a.mistake)a.step=k+1};
 group(...[0,1].map(j=>[used[j]<4?'Take '+list[j][used[j]]:'Empty',()=>act(j),null,used[j]===4]));
 group(['Next move',()=>act(win),null,k===8],['Undo',()=>{a.step=k-1;a.mistake=false},null,k===0],['Reset',()=>{a.step=0;a.mistake=false}]);
 let art=seq(2,j=>txt(10,44+j*67,j?'Right':'Left',17,pal[j],'start')+seq(4,i=>tag(89+i*91,12+j*67,83,49,i<used[j]?'·':list[j][i],i===used[j]?pal[j]:'shade',i===used[j]?'on':'mute',22)));
 art+=txt(7,169,'Sorted output',18,'mute','start')+txt(452,169,k+' / 8',18,'mute','end')+
 seq(8,i=>tag(6+i*56,185,51,54,i<k?[3,5,9,10,27,38,43,82][i]:'',i<k?pal[order[i]]:'shade',i<k?'on':'mute',19));
 return [art,k===8?'✓ All eight are in order. Each output cost one step.':a.mistake?'✕ That front card is larger. Pick the smaller highlighted value.':k===0?'The two half-sorts have finished. Compare 3 with 5.':used.includes(4)?'One side is empty. Copy the rest of the other row.':'✓ The smaller card is in place. Compare the new fronts.']
});
scenes.graph=scene('Count the shaded merges',262,(a,{pick})=>{
 let only=a.path??0;pick('path',0,[['All work',0],['One chain',1]]);
 let art='',nodes='';
 for(let level=0;level<4;level++){
 let n=8/2**level,y=24+68*level;
 for(let j=0;j<n;j++){
 let x=(j+.5)*460/n,on=!only||j===0;
 if(level<3){let X=(Math.floor(j/2)+.5)*920/n;art+=arrow(x,y+15,X,y+46,on?'mint':'line',on?2.6:1.8)}
 nodes+=circle(x,y,level?20:13,level?on?only?'gold':'mint':'shade':'fog','line')+txt(x,y+6,level?2**level:'•',level?19:15,level&&on?'on':'mute')
 }}
 return [art+nodes,only?'One path visits a 2, then a 4, then the 8. Other branches can run beside it.':'The eight dots are the original cards. We only charge for the seven merge circles.',note(only?'Span = 2 + 4 + 8 = <b>14</b>':'Work = 4 × 2 + 2 × 4 + 8 = <b>24</b>')]
});
scenes.span=scene('Why the waits add to less than 2n',230,(a,{pick})=>{
 let d=a.d??3,n=2**d;pick('d',3,[['8 cards',3],['16 cards',4],['1,024',10],['2²⁰',20]]);
 let art=txt(6,24,'Two full lengths would be 2n',17,'mute','start')+rect(6,41,448,47,'shade',7);
 let off=0;for(let i=0;i<d;i++){let w=224/2**i;art+=rect(6+off,41,w,47,pal[i%5],Math.min(4,w/4));if(i<3)art+=txt(6+off+w/2,71,['n','n/2','n/4'][i],17,'on');off+=w}
 art+=txt(230,128,'One chain = '+fmt(2*n-2)+' ticks',20,'mint')+txt(230,171,'All work = '+fmt(n*d)+' ticks',19)+txt(230,211,d+' levels of merging',17,'mute');
 return [art,'The final merge needs n ticks, the two before it take n/2 together, and so on down to 2. This picture counts exact merge costs.',stats(['Exact ceiling',fmt(n*d/(2*n-2),3)+'×'],['Large-n estimate',fmt(d/2)+'×'])]
});
scenes.brent=scene('How long could the job take?',236,(a,{range})=>{
 let p=a.p??4;range('p','Processors',1,20,4);
 let x=20/p,lo=Math.max(x,2),hi=x+2;
 let art=bars([['Work per worker',[x],fmt(x)+'n'],['Span estimate',[0,2],'2n'],['Brent upper bound',[x,2],fmt(hi)+'n']],hi,['mint','url(#stripe)']);
 art+=txt(230,222,fmt(lo)+'n ≤ time ≤ '+fmt(hi)+'n',21,'gold');
 return [art,'Each row uses the same scale. Here n stands for 1,048,576 ticks. We use the slide estimate D ≈ 2n.',stats(['Guaranteed speedup','≥ '+fmt(20/hi)+'×'],['Speedup cap','≤ '+fmt(20/lo)+'×']),key(['Work / workers','mint'],['Span','gold'])]
});

const cellName=i=>'C'+['₁₁','₁₂','₂₁','₂₂'][i],sub=['₁₁','₁₂','₂₁','₂₂'];
function matrixPicker(pick){pick('out',0,[0,1,2,3].map(i=>[cellName(i),i]))}
function matrices(k,symbolic=false){
 const row=Math.floor(k/2),col=k%2;
 let art=seq(3,j=>{let x=6+164*j;
 return txt(x+60,21,['A','B','C'][j],19,pal[j])+seq(4,i=>{
 const on=j===0?Math.floor(i/2)===row:j===1?i%2===col:i===k;
 return tag(x+60*(i%2),32+49*Math.floor(i/2),56,45,symbolic?'ABC'[j]+sub[i]:[[2,1,3,2],[3,4,5,2],[11,10,19,16]][j][i],on?pal[j]:'shade',on?'on':'mute',20)
 })})+txt(146,87,'×',24)+txt(310,87,'=',24);
 return art
}
const products=['2 × 3 + 1 × 5','2 × 4 + 1 × 2','3 × 3 + 2 × 5','3 × 4 + 2 × 2'],result=[11,10,19,16];
scenes.dot=scene('Quantities × prices = bills',224,(a,{pick})=>{
 let i=a.out??0;matrixPicker(pick);
 return [matrices(i)+txt(230,166,'Shop '+(1+Math.floor(i/2))+' · Supplier '+(i%2+1),18,'mute')+txt(230,207,products[i]+' = '+result[i],24,'mint'),'A row holds quantities of rice and juice. A column holds their prices. The blue square is the bill.']
});
scenes.blocks=scene('Follow two products into one block',267,(a,{pick})=>{
 let i=a.out??0,p=a.team??4;matrixPicker(pick);pick('team',4,[['4 workers',4],['8 workers',8]]);
 let term=k=>'A'+sub[2*Math.floor(i/2)+k]+' × B'+sub[2*k+i%2];
 let art=matrices(i,true)+tag(18,149,188,46,term(0),'tint','mint',20)+tag(254,149,188,46,term(1),p===4?'tint':'fog',p===4?'mint':'blue',20)+txt(230,180,'+',23);
 art+=arrow(113,199,181,224)+arrow(347,199,279,224)+tag(181,217,98,44,cellName(i),'blue','on',21);
 return [art,p===4?'One worker owns both products and adds them locally.':'Two workers have one product each. They must combine those two results.',stats(['Products per worker',p===4?2:1],['Output blocks',4])]
});
scenes.seven=scene('Two recipes, the same bill',246,(a,{pick})=>{
 const i=a.out??0;matrixPicker(pick);
 let used=[[0,3,4,6],[2,4],[1,3],[0,1,2,5]][i];
 let art=txt(230,28,'Ordinary · '+products[i]+' = '+result[i],20)+seq(7,j=>{let x=7+j*64;
 return txt(x+30,80,'M'+(j+1),17,used.includes(j)?'mint':'mute')+tag(x,92,59,42,[20,15,4,4,6,7,'−7'][j],used.includes(j)?'mint':'fog',used.includes(j)?'on':'mute',19)});
 art+=txt(230,179,cellName(i)+' = '+['M₁ + M₄ − M₅ + M₇','M₃ + M₅','M₂ + M₄','M₁ − M₂ + M₃ + M₆'][i],21,'mute')+txt(230,220,['20 + 4 − 6 − 7','4 + 6','15 + 4','20 − 15 + 4 + 7'][i]+' = '+result[i],24,'mint');
 return [art,'The coloured M values are the products needed for '+cellName(i)+'. The seven products use the same two small matrices as the bill example.']
});
scenes.multiply=scene('Multiply the branches',222,(a,{range})=>{
 let d=a.depth??10,x=8**d,y=7**d;range('depth','Number of splits',1,10,10);
 let art=txt(230,25,'Side length = '+fmt(2**d),20,'gold')+bars([['8 branches',[x],fmt(x)],['7 branches',[0,y],fmt(y)]],x,['blue','mint'],46,68)+txt(230,211,'7-branch share = '+fmt(y/x*100)+'%',20,'mint');
 return [art,'The bars count single-number multiplications at the bottom of each tree.',stats(['Ordinary / Strassen',fmt(x/y,3)+'×'],['Products saved',fmt(x-y)])]
});
scenes.level=scene('Seven children at every split',264,(a,{group})=>{
 let k=a.lvl??0;
 group(['← Previous',()=>a.lvl=k-1,null,k===0],[k===3?'Start again ↺':'Next level →',()=>a.lvl=(k+1)%4]);
 let art=seq(4,i=>{
 let y=10+i*62,side=2**i,r=1.75**i;
 return txt(7,y+17,'Level '+i,16,i===k?'gold':'mute','start')+txt(453,y+17,7**i+' × area/'+side**2,16,i===k?'gold':'mute','end')+
 trackbar(7,y+29,446,20,[r],1.75**3,[i===k?'gold':'line'])+txt(18,y+45,fmt(r,2)+'×',14,i===k?'on':'ink','start')
 });
 return [art,'Level '+k+' has '+7**k+' problems. Each has '+(k===0?'the full area':'1/'+(4**k)+' of the original area')+'. This view compares internal levels with the first one.',stats(['Side',k?'n/'+2**k:'n'],['Level cost',fmt(1.75**k,3)+' × first'])]
});
scenes.combine=scene('Edit clips, then join',213,(a,{range,pick})=>{
 let n=a.n??4,t=80/n+20;range('n','Workers',1,100,4);pick('n',4,[['1 worker',1],['4 workers',4],['100 workers',100]]);
 let art=seq(5,j=>rect(7+90*j,5,83,47,'fog',5)+rect(15+90*j,15,67,27,pal[j],3)+seq(5,i=>rect(18+90*j+13*i,9,6,3,'mute',1)))+bars([['One editor',[80,20],'100 s'],['Your team',[80/n,20],fmt(t)+' s']],100,['mint','url(#stripe)'],79,67);
 return [art,'The strip with diagonal lines is the final 20-second join. This example assumes perfectly divisible editing work.',stats(['Speedup',fmt(100/t)+'×'],['Upper limit','5×']),key(['Edit','mint'],['Final join','gold'])]
});
scenes.patterns=scene('Look for the data that must meet',259,(a,{pick})=>{
 let plate=a.view??0;pick('view',0,[['Sound signal',0],['Hot plate',1]]);
 if(plate){
 let art=txt(115,25,'Worker A',19,'blue')+txt(345,25,'Worker B',19,'rose');
 art+=seq(6,i=>seq(10,j=>{
 let x=13+40*j+(j>=5?36:0),y=40+32*i;
 return rect(x,y,36,28,j===5||j===4?'gold':j<5?(i+j)%2?'#436eb2':'#708fcc':(i+j)%2?'#b95844':'#cb7451',5)+(j===4?(i%2?arrow(x+38,y+13,x+73,y+13,'blue'):arrow(x+73,y+13,x+38,y+13,'rose')):'')
 }));
 art+=txt(230,251,'The two edges exchange values',17,'mute');
 return [art,'Each worker owns half the grid. A cell at the yellow boundary may need the old temperature from the other side.']
 }
 let art=txt(230,22,'Sample positions',18,'mute')+seq(8,i=>tag(11+i*56,41,47,38,i,i%2?'blue':'mint','on',18))+
 arrow(147,86,116,113)+arrow(314,86,345,113,'blue')+tag(10,117,207,45,'Even · 0  2  4  6','tint','mint',18)+tag(243,117,207,45,'Odd · 1  3  5  7','fog','blue',18)+arrow(113,166,176,206)+arrow(347,166,284,206,'blue')+
 tag(111,207,238,46,'Mix the two results','shade','ink',18);
 return [art,'Start at position zero. The even and odd lists are transformed separately. Their matching answers meet in pairs.']
});
scenes.mix=scene('Zoom into one training step',242,(a,{pick})=>{
 const k=a.mix??0;pick('mix',0,[['CPU + GPU',0],['Inside GPU',1],['Between GPUs',2]]);
 let art=seq(3,i=>{
 let y=8+i*80;
 return rect(6,y,448,65,k===i?'tint':'shade',10,k===i?'mint':'line')+txt(23,y+26,['Load and train','Pixels and tiles','Combine gradients'][i],18,k===i?'mint':'ink','start')+
 txt(23,y+49,['Two different batches','Same rule and a grid recipe','Many columns, one tree each'][i],15,'mute','start',510)+txt(433,y+39,['TLP','DLP + ASP','DLP + tree'][i],17,k===i?'mint':'mute','end')
 });
 return [art,['The slower stage can keep the other one waiting. Balance the stages.','Data movement and the way the matrix is split both matter. Reuse tiles where possible.','Messages must travel and each answer must be combined. Look at communication and tree depth.'][k]]
});
scenes.rate=scene('How many finish in one second?',274,(a,{pick})=>{
 let n=a.n??1;pick('n',1,[['1 checkout',1],['6 checkouts',6]]);
 let art=seq(6,j=>txt(8,62+37*j,'P'+(j+1),16,j<n?'ink':'mute','start')+seq(5,i=>tag(60+i*78,39+j*37,72,31,j<n?'✓':'',j<n?pal[i]:'fog','on',16)))+
 seq(5,i=>txt(96+i*78,25,fmt((i+1)/5)+' s',16,'mute'));
 return [art,n===1?'Each check is one finished task on a single worker.':'All six lines work at the same time. One task still lasts 0.2 s.',stats(['Completed in 1 s',n*5],['Per task','0.2 s'])]
});
function mailclock(a,{range,pick},s){
 let march=s.scene==='march',d=march?20:16,dt=march?2.5:4,amount=march?8:16,ts=march?50:30,tw=march?2:1,base=a.units??1024,k=a.tick??0;
 range('tick','Rounds finished',0,d,0);pick('units',1024,[['1 KB = 1,024 B',1024],['1 KB = 1,000 B',1000]]);
 let count=2**(d-k),data=base*amount,wire=data*tw/1000;
 let art=txt(7,25,'Tree · '+k+' of '+d+' rounds',18,'ink','start')+txt(452,25,fmt(count)+' left',18,'mint','end')+seq(d,j=>rect(7+448*j/d,44,448/d-4,28,j<k?'mint':'fog',4))+
 txt(230,105,fmt(k*dt)+' µs elapsed',21,'mint')+line(7,127,452,127,'line',1)+txt(7,157,'One message',18,'ink','start')+txt(451,157,fmt(data)+' bytes',18,'gold','end')+
 trackbar(7,175,446,27,[ts,wire],ts+wire,['blue','url(#stripe)'])+txt(230,237,ts+' µs + '+fmt(wire,3)+' µs = '+fmt(ts+wire,3)+' µs',19,'ink');
 return [art,'The lower bar represents one message. The first part pays for starting. The striped part pays for moving the bytes.',stats(['Tree total',fmt(dt*d)+' µs'],['One message',fmt(ts+wire,3)+' µs'])]
}
scenes.mail=scene('Two separate clocks',256,mailclock);scenes.march=scene('A deeper tree',256,mailclock);
scenes.top=scene('Keep the local winners',264,(a,{pick})=>{
 let k=a.show??0;pick('show',0,[['All scores',0],['Keep two each',1],['Final two',2]]);
 const pairs=[[98,85,66,38],[92,83,75,41],[95,72,60,32]];
 let art=seq(3,i=>txt(5,39+54*i,'Shop '+(i+1),17,pal[i],'start')+seq(4,j=>{
 let v=pairs[i][j],hi=k===0||k===1&&j<2||k===2&&v>=95;
 return tag(103+j*89,12+54*i,81,40,v,hi?pal[i]:'shade',hi?'on':'mute',19)
 }))+arrow(230,171,230,199)+tag(45,206,370,44,['12 scores','6 candidates sent','Winners · 98 and 95'][k],'tint','mint',21);
 return [art,['A small version with three shops and k = 2.','Every shop sends its two highest scores. No local third place can win.','The coordinator sorts the six candidates. The two largest are 98 and 95.'][k]]
});
scenes.kinds=scene('What did we divide?',248,(a,{pick})=>{
 let k=a.case??0;pick('case',0,[['Different photos',0],['Different jobs',1]]);
 let art=k?pipes(true):seq(3,i=>{let x=10+i*151;return rect(x,14,135,67,pal[i],8)+circle(x+100,34,11,'#fff0bc')+`<path d="M${x} 75l52 -42 25 21 17 -9 41 30Z" fill="var(--on)" opacity=".5"/>`+arrow(x+67,88,x+67,113)+tag(x,121,135,45,'Same rule','tint','mint',18)+txt(x+67,205,'Photo '+(i+1),18)});
 return [art,k?'The CPU loads while the GPU predicts on an earlier batch. The number shows the batch.':'Three photos, one scoring rule, three independent outputs.']
});
scenes.boost=scene('Which input is ready?',244,(a,{pick})=>{
 let bad=a.bad??0;pick('bad',0,[['Safe overlap',0],['Too early',1]]);
 let art=txt(6,23,'Earlier',17,'mute','start')+arrow(85,17,368,17,'mute')+txt(455,23,'Later',17,'mute','end')+
 tag(5,52,135,58,'Tree 1','blue','on',18)+arrow(146,81,159,81)+tag(166,52,128,58,'Update','mint','on',18)+arrow(301,81,313,81)+tag(322,52,132,58,'Errors 2','gold','on',18)+
 tag(5,149,240,50,bad?'Calculate errors 2':'Read more features',bad?'warn':'tint',bad?'rose':'mint',18);
 art+=bad?arrow(226,113,131,145,'rose')+txt(347,181,'✕ Too early',18,'rose'):arrow(250,172,294,172)+tag(301,149,154,50,'Data ready','tint','mint');
 art+=txt(230,232,bad?'The updated guesses do not exist yet.':'Unchanged features can be read early.',17,bad?'rose':'mute');
 return [art,bad?'The second tree needs fresh errors. Waiting for the update preserves the intended training rule.':'Overlap preparation or work on independent chunks. The next tree still waits for the previous update.']
});
scenes.compass=scene('Choose by the clue',191,(a,{pick})=>{
 const all=[
 ['Fixed work','Some work stays fixed','T = fixed + shared/N + H','Only divide what can be split. Use H for overhead. N* = √(shared/c) only if H = c(N − 1).'],
 ['Leftovers','Items must stay whole','Rounds = ⌈n/N⌉','Round up the time before calculating speedup. The busiest worker sets the time.'],
 ['Bandwidth','Every item moves b bytes','S ≤ min(N, B × tₒₚ / b)','Use bytes per second and seconds together. This is a speed limit.'],
 ['Sum','N local totals must join','Ticks = n/N − 1 + log₂ N','This assumes equal groups and a power of two for N. With raw inputs as leaves use the tree depth alone.'],
 ['Jobs','All jobs start together','T = max(tᵢ) + H','Check that there are enough workers. Add only delay that cannot overlap. LBR = max/mean.'],
 ['Queues','Several jobs per worker','T = biggest row total','Add along each row first. A lower bound is max(total/p, longest job).'],
 ['Arrows','A task needs an earlier result','max(W/p, D) ≤ Tₚ ≤ W/p + D','W counts all the work. D is the longest chain. The upper bound assumes a suitable greedy schedule.'],
 ['Tiles','Subproblems split again','Leaves = (branches per split)ᵈ','Raise 7 or 8 to the number d of splits. d = log₂ n for repeated halving to one.'],
 ['Messages','Start once, then move m bytes','Time = tₛ + m × time per byte','Use the per-byte time from the question. Convert ns to µs before adding a start-up measured in µs.'],
 ['Rate','How many finish in a second?','Rate = count / time','For identical workers with no shared limits, multiply one worker’s rate by the worker count.']
 ];const i=a.which??0,v=all[i];pick('which',0,all.map((x,j)=>[x[0],j]));
 const art=txt(230,30,v[1],18,'mute')+arrow(230,49,230,84)+tag(4,94,452,72,v[2],'tint','mint',i===7?18:21);
 const example=[
  '4 minutes to set up, 12 to share, 2 extra. With 3 people, the job takes 4 + (12 ÷ 3) + 2 = 4 + 4 + 2 = 10 minutes.',
  '10 boxes ÷ 4 helpers = 2.5 trips. A trip must finish, so plan for 3 trips.',
  'The hatch moves 8 bytes per second. Each item takes 2 bytes. That gives 8 ÷ 2 = 4 items per second. If one worker takes 1 second per item, even 6 workers can give at most min(6, 4 × 1) = 4×.',
  '16 bills ÷ 4 helpers = 4 bills each. Add each pile in 4 − 1 = 3 ticks. Join 4 totals into 2, then 1 in 2 ticks. Total = 3 + 2 = 5 ticks.',
  'Two independent jobs take 5 and 3 seconds. Start together and wait 5 seconds. Add 1 second to report. Total = 5 + 1 = 6 seconds.',
  'Row A takes 4 + 3 = 7 seconds. Row B takes 4 + 2 = 6 seconds. Both start now. The last finish is at 7 seconds.',
  '20 ticks of work on 4 cores gives 20 ÷ 4 = 5 ticks each on average. The chain needs 8 ticks. Lower limit = max(5, 8) = 8. Upper limit = 5 + 8 = 13 ticks.',
  'A side of 4 halves to 2, then 1. That is 2 splits. With 7 branches at each split, we get 7 × 7 = 49 small products.',
  '4 bytes × 2 ns per byte = 8 ns. Add a 10 ns start. The message takes 10 + 8 = 18 ns.',
  '1 job ÷ 0.2 seconds = 10 ÷ 2 = 5 jobs per second. Six workers can finish 6 × 5 = 30 jobs per second.'
 ][i];
 return [art,v[3],note(example)]
});
scenes.recall=scene('Follow the three stages',215,(a,{pick})=>{
 let show=a.times??1;pick('times',1,[['Hide times',0],['Show times',1]]);
 let art=seq(3,i=>txt(5,27+i*68,['Make 4 local sums','Join the 4 totals','Announce'][i],18,'ink','start')+txt(453,27+i*68,show?[7,2,2][i]+' s':'? s',18,pal[i],'end')+
 seq([4,2,1][i],j=>rect(7+j*(446/[4,2,1][i]),40+i*68,446/[4,2,1][i]-5,22,pal[i],6)));
 return [art,show?'7 + 2 + 2 = 11 seconds.':'The coloured groups count pieces. They do not show durations. Work out each time before revealing it.']
});

function liveMath(id,a){
 const f=x=>fmt(x,3), calc=(...text)=>'<div class="liveMath"><b>With these settings</b>'+text.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
 const gpu=(n,A=285)=>{
   const work=A/n,cost=2*(n-1);
   return [n+' GPU'+(n===1?'':'s')+' · '+f(A)+' ÷ '+n+' ≈ '+f(work)+' ms of shared work.',
      'Messages · ('+n+' − 1) × 2 = '+cost+' ms.',
      'Total · 15 + '+f(work)+' + '+cost+' ≈ '+f(15+work+cost)+' ms.'];
 };
 switch(id){
 case 'lunch':{
  const t=a.minute??0;
  return calc('Four people · 12 − '+f(t)+(t<=12?' = '+f(12-t)+' min left.':' is below zero. They have finished.'),
       'Five people · 12.8 − '+f(t)+' = '+f(12.8-t)+' min left.');
 }
 case 'returning':return (a.brief??1)===1?calc('4 people · 2 + 24 ÷ 4 = 8 min.','5 people · 2 + 24 ÷ 5 = 6.8 min.','8 − 6.8 = 1.2 min saved.'):calc('4 people · (4 − 1) × 2 + 24 ÷ 4 = 12 min.','5 people · (5 − 1) × 2 + 24 ÷ 5 = 12.8 min.','12.8 − 12 = 0.8 min later.');
 case 'gpu':{
  const n=a.n??3;return calc(...gpu(n),'Speedup · 300 ÷ '+f(gpuT(n))+' ≈ '+fmt(300/gpuT(n))+'×.');
 }
 case 'change':{
  let n=a.from??12,u=gpuT(n),v=gpuT(n+1);
  return calc('Old · 15 + 285 ÷ '+n+' + '+2*(n-1)+' ≈ '+f(u)+' ms.','New · 15 + 285 ÷ '+(n+1)+' + '+2*n+' ≈ '+f(v)+' ms.', 'Compute time saved · '+f(285/n)+' − '+f(285/(n+1))+' ≈ '+f(285/n-285/(n+1))+' ms.','Time change · '+f(v)+' − '+f(u)+' ≈ '+f(v-u)+' ms.')
 }
 case 'optimum':{
  let m=a.m??1,n=a.n??12,A=285*m,p=Math.floor(Math.sqrt(A/2));
  return calc('Work · '+m+' × 285 = '+f(A)+' ms.',...gpu(n,A),'Test the whole counts near √('+f(A)+' ÷ 2) ≈ '+f(Math.sqrt(A/2))+'.',
    ...[p,p+1].map(i=>i+' GPUs · 15 + '+f(A)+' ÷ '+i+' + '+(2*(i-1))+' ≈ '+f(gpuT(i,A))+' ms.'));
 }
 case 'vector':{
  let w=a.w??2,j=a.j??1;
  return calc('Skip '+(w-1)+' groups × 4 = '+4*(w-1)+' positions.','Position · '+4*(w-1)+' + '+j+' = '+(4*(w-1)+j)+'.');
 }
 case 'neighbour':return calc('First pixel · (10 + 30) ÷ 2 = 40 ÷ 2 = 20.',a.chain?'Next · (20 + 50) ÷ 2 = 70 ÷ 2 = 35.':'Next · (30 + 50) ÷ 2 = 80 ÷ 2 = 40.');
 case 'rounds':{
  const n=a.n??10,p=a.p??4,r=Math.ceil(n/p);
  return calc(n+' ÷ '+p+' ≈ '+f(n/p)+'. Whole rounds needed = '+r+'.',
   'Empty places · '+p+' × '+r+' − '+n+' = '+(p*r-n)+'.','Speedup · '+n+' ÷ '+r+' ≈ '+fmt(n/r)+'×.',
   'Efficiency · '+n+' ÷ '+(p*r)+' × 100 ≈ '+fmt(n/(p*r)*100)+'%.')
 }
 case 'bandwidth':{
  const n=a.n??128,b=a.b??12,B=a.band??1,c=1000*B/b;
  return calc('Budget · '+B+' × 1,000 = '+f(B*1000)+' bytes/ns.','Ceiling · '+f(B*1000)+' ÷ '+b+' ≈ '+fmt(c)+' results/ns.',
    'First whole count at the cap · round up to '+Math.ceil(c)+'.','Compare '+n+' with '+fmt(c)+'. The smaller gives '+fmt(Math.min(n,c))+'× the rate of one worker.');
 }
 case 'tree':{
  let k=a.round??0;
  return calc(['Start with 4 running totals. No addition yet.','1 round × 4 additions = 4.','2 rounds × 4 additions = 8.','3 rounds × 4 additions = 12.','12 local + 2 pair additions = 14.','14 + 1 final addition = 15.'][k],
   ['Start with 1, 5, 9 and 13.','1 + 2 = 3, 5 + 6 = 11, 9 + 10 = 19, 13 + 14 = 27.','3 + 3 = 6, 11 + 7 = 18, 19 + 11 = 30, 27 + 15 = 42.','6 + 4 = 10, 18 + 8 = 26, 30 + 12 = 42, 42 + 16 = 58.','10 + 26 = 36 and 42 + 58 = 100.','36 + 100 = 136.'][k]);
 }
 case 'scale':{
  const n=a.n??4,x=1024/n-1,y=Math.log2(n),t=x+y;
  return calc('Local · 1,024 ÷ '+f(n)+' = '+(x+1)+' bills. Subtract 1 to get '+x+' additions.', 'Rounds · '+n+' local totals halve '+y+' times.',
  'Time · '+x+' + '+y+' = '+t+' ticks.','Speedup · 1,023 ÷ '+t+' ≈ '+fmt(1023/t)+'×.', 'Efficiency · 1,023 ÷ '+f(t*n)+' × 100 ≈ '+fmt(102300/t/n)+'%.');
 }
 case 'pipe':case 'kinds':return id==='kinds'&&!a.case?'':(id==='kinds'||(a.over??1))?calc('1 tick to load, then 4 training ticks.','1 + 4 = 5 ticks.'):calc('4 batches × 2 ticks = 8 ticks.');
 case 'tasks':{
  let m=a.mode??1;
  return calc(['5 + 3 + 2 = 10 seconds.','max(5, 3, 2) = 5 seconds.','5 + 1 = 6 seconds with delay.'][m],'Speedup · 10 ÷ '+[10,5,6][m]+' ≈ '+fmt(10/[10,5,6][m])+'×.');
 }
 case 'balance':{
  const m=a.shift??0,b=150-m,l=50+m;
  return calc('New times · 150 − '+m+' = '+b+' ms, 100 ms and 50 + '+m+' = '+l+' ms.',
  'Idle time · 0 + '+(b-100)+' + '+(b-l)+' = '+(b*3-300)+' GPU-ms.',
  'Load ratio · '+b+' ÷ 100 = '+fmt(b/100)+'.','Efficiency · 300 ÷ (3 × '+b+') × 100 ≈ '+fmt(10000/b)+'%.');
 }
 case 'schedule':{
  const jobs=[4,4,3,3,2],ids=a.plan??[],g=[0,1,2].map(j=>jobs.filter((d,i)=>ids[i]===j)),loads=g.map(sum);
  return calc(...g.map((list,j)=>'GPU '+(j+1)+' · '+(list.join(' + ')||'0')+' = '+loads[j]+' h.'),'Latest finish · max('+loads.join(', ')+') = '+Math.max(...loads)+' h.');
 }
 case 'tiny':{
  let n=a.n??1000;return calc(f(n)+' × 0.01 = '+f(n)+' ÷ 100 = '+fmt(n/100)+' ms.','Compare with 1 ms · '+fmt(n/100)+' ÷ 1 = '+fmt(n/100)+'×.');
 }
 case 'span':{
  let d=a.d??3,n=2**d;return calc('Work · '+f(n)+' × '+d+' = '+f(n*d)+' ticks.','Exact span · 2 × '+f(n)+' − 2 = '+f(2*n-2)+' ticks.','Ceiling · '+f(n*d)+' ÷ '+f(2*n-2)+' ≈ '+f(n*d/(2*n-2))+'×.');
 }
 case 'brent':{
  const p=a.p??4,x=20/p;
  return calc('Share · 20n ÷ '+p+' ≈ '+f(x)+'n.','Lower time · max('+f(x)+'n, 2n) ≈ '+f(Math.max(x,2))+'n.','Upper time · '+f(x)+'n + 2n ≈ '+f(x+2)+'n.',
   'Lower speedup · 20 ÷ '+f(x+2)+' ≈ '+fmt(20/(x+2))+'×.','Upper speedup · 20 ÷ '+f(Math.max(x,2))+' ≈ '+fmt(20/Math.max(x,2))+'×.');
 }
 case 'dot':case 'seven':{
  let i=a.out??0;return calc('Ordinary · '+products[i]+' = '+['6 + 5','8 + 2','9 + 10','12 + 4'][i]+' = '+result[i]+'.',...(id==='seven'?[['20 + 4 = 24. Then 24 − 6 = 18. Finally 18 − 7 = 11.','4 + 6 = 10.','15 + 4 = 19.','20 − 15 = 5. Then 5 + 4 = 9. Finally 9 + 7 = 16.'][i]]:[]));
 }
 case 'blocks':return calc('2 × 2 = 4 block outputs. Each needs two products.','4 × 2 = 8 products.','8 ÷ '+(a.team??4)+' = '+8/(a.team??4)+' products per worker.');
 case 'multiply':{
  let d=a.depth??10,x=8**d,y=7**d;
  return calc('Ordinary · '+f(x/8)+' × 8 = '+f(x)+'.','Strassen · '+f(y/7)+' × 7 = '+f(y)+'.','Saved · '+f(x)+' − '+f(y)+' = '+f(x-y)+'.','Factor · '+f(x)+' ÷ '+f(y)+' ≈ '+f(x/y)+'×.','Kept · '+f(y)+' ÷ '+f(x)+' × 100 ≈ '+fmt(100*y/x)+'%.');
 }
 case 'level':{
  let d=a.lvl??0;return calc('Number of problems · 7 raised to '+d+' = '+7**d+'.','Area denominator · 4 raised to '+d+' = '+4**d+'.','Combined · '+7**d+' ÷ '+4**d+' ≈ '+f(1.75**d)+' times the first level.');
 }
 case 'combine':{
  let n=a.n??4,t=80/n+20;return calc('Share · 80 ÷ '+n+' ≈ '+f(80/n)+' s.','Time · '+f(80/n)+' + 20 ≈ '+f(t)+' s.','Speedup · 100 ÷ '+f(t)+' ≈ '+fmt(100/t)+'×.');
 }
 case 'rate':return calc('1 ÷ 0.2 = 5 tasks/s per checkout.',(a.n??1)+' × 5 = '+(a.n??1)*5+' tasks/s.');
 case 'mail':case 'march':{
  const b=a.units??1024,k=a.tick??0,m=id==='mail',n=m?16:20,t=m?4:2.5,size=m?16:8,ts=m?30:50,ns=m?1:2,wire=b*size*ns;
  return calc('Left · 2 raised to ('+n+' − '+k+') = '+f(2**(n-k))+'.','Elapsed · '+k+' × '+t+' = '+f(k*t)+' µs. Full tree · '+n+' × '+t+' = '+n*t+' µs.',
   'Size · '+size+' × '+f(b)+' = '+f(size*b)+' bytes.','Moving · '+f(size*b)+' × '+ns+' = '+f(wire)+' ns.',
   'Convert · '+f(wire)+' ÷ 1,000 = '+f(wire/1000)+' µs.','One message · '+ts+' + '+f(wire/1000)+' = '+f(ts+wire/1000)+' µs.');
 }
 case 'top':return calc(['3 shops × 4 scores = 12 records.','3 shops × 2 winners = 6 candidates.','Sort 6 candidates. Keep the first 2, whose scores are 98 and 95.'][a.show??0]);
 default:return '';
 }
}


// This is a separate example. The packing and desk teams can work independently.
function orderTime(state) {
 const lesson=state.briefing?2:8, pack=lesson+24/5;
 const local=state.even?3:9, desk=local+2, start=state.together?0:pack;
 const ready=Math.max(pack,start+desk), end=ready+2;
 return {lesson,pack,local,desk,start,ready,end,win:end<=12};
}
scenes.bell=scene('Can you reach the gate by minute 12?',290,(a,{pick})=>{
 const {lesson,pack,local,desk,start,ready,end,win}=orderTime(a);
 pick('briefing',0,[['Teach one by one',0],['Teach together',1]]);
 pick('even',0,[['Piles of 10, 2, 2, 2',0],['Four equal piles',1]]);
 pick('together',0,[['Take turns',0],['Start together',1]]);
 const x=t=>16+t*16.4;
 const row=(y,name,at,d,color,v)=>txt(14,y,name,16,'ink','start')+txt(446,y,v,16,color,'end')+
 rect(16,y+8,426.4,16,'fog',6)+rect(x(at),y+8,d*16.4,16,color,4);
 let art=txt(15,21,'Time from the start · minutes',16,'mute','start')+
 seq(7,i=>txt(x(4*i),49,4*i,14,i===3?'gold':'mute'))+
 row(79,'Teach + pack',0,pack,'mint',fmt(pack)+' min')+
 rect(16,87,lesson*16.4,16,'blue',3)+
 row(131,'Add the bills',start,desk,'purple',fmt(desk)+' min')+
 rect(x(start+local),139,2*16.4,16,'blue',3)+
 row(183,'Walk to gate',ready,2,'gold','2 min')+
 line(x(12),55,x(12),217,'gold',2.3,'4 4')+
 line(x(end),188,x(end),223,win?'mint':'rose',3)+
 tag(10,229,440,50,'Gate at '+fmt(end)+' min · '+fmt(Math.abs(12-end))+' min '+(win?'early':'late'),win?'tint':'warn',win?'mint':'rose',17);
 const tip=win?'You beat the bell. Watch which team finishes last. Would faster billing help?':
 !a.briefing?'Packing alone misses the bell. Can you change the way the helpers learn?':
 !a.even?'One cashier needs nine local additions. Could the others take some bills?':
 'Both jobs are short enough. Do they really have to take turns?';
 const values=[a.briefing?'Teach once · 1 × 2 = 2 min.':'Teach four helpers · 4 × 2 = 8 min.',
  'Food · '+lesson+' + (24 ÷ 5) = '+fmt(pack)+' min.',
  'Desk · '+(a.even?'4':'10')+' − 1 = '+local+' min. Then '+local+' + 2 = '+desk+' min.',
  (a.together?'Together · max('+fmt(pack)+', '+desk+')':'In turns · '+fmt(pack)+' + '+desk)+' = '+fmt(ready)+' min.',
  'At the gate · '+fmt(ready)+' + 2 = '+fmt(end)+' min.',
  (win?'Spare · 12 − '+fmt(end):'Late · '+fmt(end)+' − 12')+' = '+fmt(Math.abs(end-12))+' min.'];
 return [art,tip,'<div class="liveMath"><b>Your plan</b>'+values.map(v=>'<span>'+esc(v)+'</span>').join('')+'</div>',key(['Teach or join','blue'],['Pack','mint'],['Local sums','purple'],['Walk and deadline','gold'])]
});

// An illustrated reading track. Fixed colours keep the same objects recognisable across chapters.
function drawStory(s){
 const kind=s.story.art,navy='#11223b',slate='#203b57',aqua='#61dac3',foam='#beeee4',honey='#ffbf61',nut='#ae583c',flame='#fa8064',cream='#fff2cc',white='#f5f7ff',violet='#bda9f9',sea='#7abffa',light='#a5bed3';
 const g=(x,y,m,t,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${m})">${t}</g>`;
 const p=(d,fill,stroke='none',w=1.5)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const r=rect,c=circle,l=line,z=(x,y,str,size=15,t=white)=>txt(x,y,str,size,t,'middle',680);
 const word=(x,label)=>z(x,138,label,14,cream);
 const pin=(x,y)=>p(`M${x-6} ${y}h12M${x} ${y-6}v12`,'none',honey,2);
 const dots=(x,y,n,columns,gap,a=5,col=aqua)=>seq(n,i=>c(x+i%columns*gap,y+Math.floor(i/columns)*gap,a,col));
 const tray=(x,y,m=1)=>g(x,y,m,r(-34,-20,68,43,'#bb6547',10)+r(-34,-24,68,42,honey,10)+r(-30,-20,60,34,cream,7)+
 p('M-24 7l16 -23L9 7Z','#cc7446')+p('M-24 3l16 -23L9 3Z',aqua)+p('M-24 0l16 -21L9 0Z',cream,'#e19a52',2)+
 c(18,-8,8,flame)+p('M17 -14q2 -7 9 -6q0 5 -9 6',aqua)+r(10,3,17,6,'#3e987a',2));
 const note=(x,y,str,m=1,angle=0)=>g(x,y,m,r(-21,-25,42,54,cream,4)+r(-17,-19,34,4,flame,2)+z(0,5,str,16,navy)+l(-14,12,14,12,nut,1.5,'3 3')+l(-12,19,12,19,nut,2),angle);
 const cook=(x,y,m=1,col=flame)=>g(x,y,m,r(-22,5,44,35,col,12)+r(-14,18,28,22,cream,4)+l(-12,13,-8,23,cream,3)+l(12,13,8,23,cream,3)+
 r(-16,-18,32,33,'#f5ba82',13)+c(-6,-2,2,navy)+c(6,-2,2,navy)+p('M-4 5q4 4 8 0','none',nut,1.8)+
 c(-11,-23,11,white)+c(0,-30,12,white)+c(11,-23,11,white)+r(-16,-22,32,10,white,3)+l(-13,-13,13,-13,'#d5def4',3));
 const clock=(x,y,m=1,angle=60)=>g(x,y,m,c(0,0,29,honey)+c(0,0,24,cream)+seq(12,i=>c(20*Math.cos(i*Math.PI/6),20*Math.sin(i*Math.PI/6),1.2,navy))+l(0,0,-10,-4,navy,3)+g(0,0,1,l(0,0,0,-16,navy,3),angle)+c(0,0,3,flame));
 const chip=(x,y,m=1,col=aqua,grid=3)=>g(x,y,m,seq(4,i=>g(0,0,1,seq(5,j=>r(-22+10*j,-35,4,10,light,1)),i*90))+r(-29,-29,58,58,col,7)+r(-23,-23,46,46,navy,4)+seq(grid*grid,i=>r(-20+i%grid*(41/grid),-20+Math.floor(i/grid)*(41/grid),41/grid-2,41/grid-2,col,2)));
 const lamp=(x,y,m=1)=>g(x,y,m,c(0,-19,5,honey)+c(0,14,5,flame)+p('M-23 12q8 -8 8 -19a15 15 0 0 1 30 0q0 11 8 19Z',honey)+r(-25,9,50,6,cream,3)+p('M-27 -18q-5 4 -6 11M27 -18q5 4 6 11','none',cream,3));
 const deck=(x,y,n,m=1,col=cream)=>seq(n,i=>g(x,y-i*9*m,m,r(-22,-8,44,9,col,3,navy,1.4)+r(-15,-5,20,2,navy,1)));
 const grid=(x,y,n,m=1,highlight=0,col=sea)=>g(x,y,m,seq(n*n,i=>r(i%n*(66/n),Math.floor(i/n)*(66/n),66/n-3,66/n-3,highlight===0||highlight===1&&i<n||highlight===2&&i%n===0||highlight===3&&i===0?col:'#405877',3)));
 const arr=(x,y,end,v=y,col=aqua)=>arrow(x,y,end,v,col,2.5);
 const small=(x,y,text,col=aqua,wide=65)=>r(x-wide/2,y-13,wide,26,col,7)+z(x,y+5,text,14,navy);
 const joins=(x,y,m=1)=>g(x,y,m,seq(4,i=>l(-60+40*i,0,i<2?-40:40,37,sea,2)+c(-60+i*40,0,9,sea))+seq(2,i=>l(-40+i*80,37,0,71,aqua,2)+c(-40+i*80,37,10,aqua))+c(0,71,12,honey));
 const stars=pin(24,24)+pin(336,26)+c(47,15,2,sea)+c(317,13,2,sea);
 const artboard=r(0,0,360,150,navy,15)+r(0,0,360,112,'#18304b',15)+p('M0 90Q120 74 360 95V115H0Z',slate)+l(10,115,350,115,'#375674',1);
 let out='';
 switch(kind){
 case 'kitchen':case 'brief':{
  let together=kind==='brief';
  out+=r(17,27,6,82,nut,1)+r(291,27,6,82,nut,1)+seq(10,i=>p(`M${14+i*28.6} 6h29v15q-14 18 -29 0Z`,i%2?honey:flame));
  out+=cook(50,69,.87,honey)+seq(4,i=>cook(110+51*i,72,.76,[aqua,sea,violet,flame][i]))+r(12,90,292,20,nut,3)+r(12,89,292,5,honey,2)+seq(5,j=>tray(50+53*j,95,.55));
  out+=together?p('M74 60Q144 25 270 41M74 60Q106 36 135 44','none',honey,2)+seq(4,i=>c(108+i*51,39,3,honey)):arr(71,67,89,67,honey);
  out+=together?lamp(330,68,.67):clock(329,68,.87,0);
  out+=word(180,together?'Teach everyone once':'Five people  ·  one deadline');break}
 case 'camera':
  out+=r(34,10,90,98,slate,13,sea,3)+r(41,18,76,74,navy,6)+tray(79,56,.94)+c(79,100,4,cream)+
    r(72,43,20,20,'none',4,white,2)+l(92,43,203,19,light,1.7,'4 3')+l(92,63,203,101,light,1.7,'4 3')+
    seq(12,i=>r(204+i%4*29,17+Math.floor(i/4)*29,26,26,[nut,honey,honey,aqua,cream,flame,honey,aqua,cream,cream,aqua,aqua][i],4))+r(233,46,26,26,'none',4,white,3)+z(246,64,'45',14,navy)+word(80,'Tray photo')+word(263,'One pixel');break;
 case 'hardware':
  out+=cook(49,62,1,honey)+arr(82,62,121)+seq(3,i=>chip(154+54*i,60,.68,[aqua,sea,violet][i]))+l(154,91,262,91,cream,2,'5 4')+arr(290,62,311)+note(331,62,'✓',.76)+word(55,'Get ready')+word(205,'Share')+word(311,'Agree');break;
 case 'slices':
  out+=seq(2,i=>{let x=83+194*i,n=i?13:4;return c(x,57,47,honey)+c(x,57,41,flame)+seq(12,j=>c(x+29*Math.cos(j*Math.PI/6),57+29*Math.sin(j*Math.PI/6),3.2,cream))+seq(n,j=>l(x,57,x+47*Math.cos(j*2*Math.PI/n),57+47*Math.sin(j*2*Math.PI/n),navy,2.1))+word(x,n+' slices')})+arr(149,57,212);break;
 case 'valley':
  out+=p('M18 23L59 56L100 76L140 85L180 88L220 83L260 68L302 44L340 13L340 107H18Z','#295874')+p('M18 23L59 56L100 76L140 85L180 88L220 83L260 68L302 44L340 13','none',aqua,3)+c(180,88,6,honey)+l(180,88,180,26,honey,2)+p('M180 25h46l-8 11 8 11h-46Z',honey)+z(201,41,'12',14,navy)+word(180,'Time falls, then rises');break;
 case 'pixels':
  out+=seq(3,i=>cook(69+111*i,39,.69,[aqua,honey,violet][i])+arr(69+i*111,66,69+i*111,78,[aqua,honey,violet][i])+seq(4,j=>r(21+111*i+25*j,83,22,20,[aqua,honey,violet][i],4)))+word(180,'Three painters  ·  four tiles each');break;
 case 'shared':case 'tutor':{
  const dep=kind==='tutor';out+=cook(59,65,.94,aqua)+cook(303,65,.94,violet)+note(180,58,dep?'?':'30',1.38)+
  (dep?arr(94,55,132,55)+l(225,55,264,55,honey,2,'3 5')+z(244,46,'wait',13,honey):arr(135,55,95,55)+arr(225,55,265,55))+
  word(180,dep?'Wait for the answer':'Both can read the same page');break}
 case 'boxes':{
  out+=seq(12,i=>{let x=100+(i%4)*59,y=24+Math.floor(i/4)*34;return i<10?tray(x,y,.68):r(x-21,y-13,42,26,'none',4,light,2)+z(x,y+5,'?',15,honey)})+seq(3,i=>z(36,29+34*i,i+1,15,white))+word(180,'Three trips  ·  two empty places');break}
 case 'hatch':
  out+=seq(6,i=>tray(43+(i%3)*46,42+40*Math.floor(i/3),.6))+r(180,8,26,29,flame,4)+r(180,80,26,30,flame,4)+tray(192,60,.64)+arr(224,60,268)+cook(309,62,1)+word(100,'Plenty of food')+word(259,'One opening');break;
 case 'tree':case 'halves':
  out+=kind==='tree'?seq(4,i=>deck(44+38*(i%2),48+Math.floor(i/2)*48,4,.66,i%2?honey:cream)):dots(32,22,64,8,10,3,sea);
  out+=arr(136,57,177)+joins(261,26,.92)+word(79,kind==='tree'?'Four piles':'Many totals')+word(254,'Pair up again');break;
 case 'columns':case 'sorts':
  out+=seq(3,i=>{let x=70+111*i,col=[aqua,honey,violet][i];return kind==='columns'?small(x,23,[2,4,'−1'][i],col,48)+small(x,57,[8,3,6][i],col,48)+z(x-34,62,'+',16)+l(x-31,76,x+31,76,light,2)+z(x,99,[10,7,5][i],19,col):cook(x,51,.83,col)+tray(x,90,.83)})+word(180,kind==='columns'?'Add down each column':'Same rule  ·  different inputs');break;
 case 'oven':
  out+=cook(67,57,1.1,honey)+tray(68,92,.9)+arr(111,65,185)+r(202,15,125,90,'#47607b',12)+r(210,42,109,56,navy,7)+seq(3,i=>c(222+i*18,28,5,i?honey:flame))+tray(266,74,.84)+seq(3,i=>p(`M${238+i*28} 77q-6 -9 0 -16t0 -13`,'none',honey,2))+word(74,'Prepare tray 2')+word(266,'Bake tray 1');break;
 case 'errands':case 'race':{
  let isRace=kind==='race',ns=isRace?[64,50]:[5,3,2];out+=seq(ns.length,i=>{let y=(isRace?35:24)+(isRace?48:34)*i,w=ns[i]*(isRace?3.8:48);return cook(30,y,.36,[aqua,sea,honey][i])+r(55,y-8,w,16,[aqua,sea,honey][i],5)+z(55+w+26,y+5,ns[i]+(isRace?' µs':' s'),14)})+word(180,isRace?'Two trees  ·  two times':'Wait for the last one');break}
 case 'piles':case 'schedule':case 'proof':
  out+=seq(2,i=>{let vs=kind==='piles'?(i?[4,4,4]:[6,4,2]):kind==='schedule'?(i?[6,4,6]:[7,6,3]):(i?[6,4,6]:[5,5,5]);return seq(3,j=>deck(39+i*197+j*41,99,vs[j],.89,[honey,aqua,sea][j])+z(39+i*197+j*41,25,kind==='piles'?vs[j]*25:vs[j],14))})+
  arr(151,63,205)+word(80,kind==='piles'?'Uneven':kind==='proof'?'15 available':'Take turns')+word(276,kind==='piles'?'Balanced':kind==='proof'?'16 needed':'Longest first');break;
 case 'labels':
  out+=tray(55,61,1.17)+arr(108,61,151)+seq(12,i=>note(186+i%4*43,27+Math.floor(i/4)*32,i+1,.51,-7))+word(59,'One job')+word(248,'More labels');break;
 case 'queues':case 'merge':{
  let isQ=kind==='queues';out+=seq(2,i=>seq(isQ?3:4,j=>note(isQ?46+j*50:28+j*41,33+i*51,(isQ?[[8,13,17],[9,12,15]]:[[3,27,38,43],[5,9,10,82]])[i][j],isQ ? .79 : .72)))+arr(180,60,223)+
    seq(2,i=>note(252+i*53,61,(isQ?[8,9]:[3,5])[i],1.0))+word(94,'Two sorted piles')+word(271,'First two out');break}
 case 'path':case 'four':
  out+=joins(105,25,1)+arr(194,59,234)+(kind==='path'?l(45,25,65,62,honey,4)+l(65,62,105,96,honey,4)+clock(284,58,1.18,168):seq(4,i=>cook(262+45*(i%2),34+Math.floor(i/2)*49,.52,[honey,sea,aqua,violet][i])))+word(103,'Follow the arrows')+word(282,kind==='path'?'Count time':'Four hands');break;
 case 'fold':
  out+=seq(2,i=>r(18,30+i*43,324,25,'none',4,light,1.6))+seq(4,i=>r(18+[0,162,243,284][i],31,322/(2**(i+1)),23,[aqua,honey,sea,violet][i],4))+r(19,74,322,23,aqua,4)+z(96,48,'½',16,navy)+z(202,48,'¼',16,navy)+z(180,91,'One whole length',14,navy)+word(180,'All the waits fit inside two lengths');break;
 case 'bill':
  out+=seq(2,i=>tray(42+51*i,49,.66))+r(133,31,25,50,flame,3)+p('M146 31v-13l13 -6','none',cream,3)+z(146,64,'J',15,cream)+arr(180,52,221)+note(281,59,'11',1.5,6)+word(97,'2 rice + 1 juice')+word(280,'One bill');break;
 case 'tiles':case 'seven':
  out+=grid(20,27,2,1,1,aqua)+z(116,66,'×',26)+grid(139,27,2,1,2,honey)+z(234,66,'=',24)+grid(265,27,2,1,3,violet)+word(180,kind==='tiles'?'One row meets one column':'A new recipe  ·  the same bill');break;
 case 'branches':
  out+=seq(2,j=>{let x=90+j*180,n=8-j;return seq(n,i=>{let u=x-67+i*134/(n-1);return l(x,25,u,69,light,1.6)+c(u,69,7,j?honey:aqua)+l(u,77,u,93,light,1)+c(u,93,3,cream)})+c(x,25,11,white)+word(x,n+' branches')});break;
 case 'area':
  out+=grid(21,21,2,1.18,0,aqua)+arr(128,61,171)+seq(7,i=>r(199+i%4*35,31+Math.floor(i/4)*34,29,29,honey,4))+word(60,'4 quarters')+word(258,'7 quarters');break;
 case 'film':
  out+=seq(4,i=>{let x=12+i*85;return r(x,24,80,72,slate,4,light)+tray(x+39,61,.8)+seq(6,j=>r(x+5+j*12,28,7,6,cream,1)+r(x+5+j*12,86,7,6,cream,1))})+word(180,'Edit apart  ·  play in order');break;
 case 'plate':
  out+=seq(8,i=>r(18+i*18,60-[12,24,32,43,37,20,10,25][i],11,2*[12,24,32,43,37,20,10,25][i],i%2?sea:aqua,4))+
    seq(24,i=>r(205+i%6*23,13+Math.floor(i/6)*23,20,20,[violet,sea,aqua,honey,flame,nut][i%6],3))+l(272,11,272,106,white,2,'4 4')+word(87,'Hear the hum')+word(275,'Follow the heat');break;
 case 'system':case 'compass':
  out+=tray(45,60,.97)+arr(93,60,126)+chip(176,60,1.08)+arr(224,60,252)+joins(303,33,.68)+word(49,'Inputs')+word(177,'Jobs')+word(303,'Recipe');break;
 case 'tills':
  out+=seq(2,j=>cook(55,j*48+34,.51,j?aqua:honey)+seq(5,i=>note(115+i*48,34+j*48,'✓',.69)))+word(180,'Five per cashier in one second');break;
 case 'post':
  out+=joins(83,24,.92)+l(174,12,174,102,light,1,'4 4')+r(214,29,103,62,cream,5)+p('M215 32l50 37 50 -37',honey,nut,1.5)+c(265,67,7,flame)+word(84,'Combine')+word(265,'Send once');break;
 case 'prize':
  out+=seq(3,i=>note(42+i*49,60,[98,92,95][i],.88,5-i*5))+arr(177,58,216)+p('M235 24h70q0 54 -35 54t-35 -54',honey)+r(264,63,12,29,honey,3)+r(244,90,52,8,honey,4)+z(270,54,'1',23,navy)+word(86,'Local winners')+word(271,'Global best');break;
 case 'announce':
  out+=joins(85,24,.89)+arr(167,59,222)+p('M237 47h20l44 -25v75l-44 -26h-20Z',flame)+r(238,48,19,23,honey,3)+seq(3,i=>l(312,59+(i-1)*12,336,59+(i-1)*29,honey,3))+word(84,'Make a total')+word(274,'Announce');break;
 case 'gate':
  out+=tray(56,33,.9)+note(56,86,'✓',.77)+arr(100,30,172,55)+arr(100,85,172,61)+cook(196,61,.76,honey)+arr(226,58,280)+lamp(313,59,1.14)+word(65,'Both ready')+word(269,'Walk to the gate');break;
 default:out=stars+tray(180,62,1.45)+word(180,'The school fair');
 }
 return `<svg class="sceneArt" role="img" aria-label="${esc(s.story.picture)}" viewBox="0 0 360 150">${artboard}${out}</svg>`;
}
