// Each scene owns just the figure and controls. The player owns the learning steps.
const c = x=>'var(--'+x+')';
const r=(x,y,w,h,t='shade',radius=10,border='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${t[0]==='#'||t.startsWith('url')?t:c(t)}" stroke="${border==='none'?'none':c(border)}"/>`;
const label=(x,y,s,size=19,color='ink',weight=600,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${c(color)}" font-size="${size}" font-weight="${weight}">${esc(s)}</text>`;
const ln=(x,y,X,Y,t='mute',w=2)=>`<path d="M${x} ${y}L${X} ${Y}" stroke="${c(t)}" stroke-linecap="round" stroke-width="${w}" fill="none"/>`;
const arrow=(x,y,X,Y,t='mint')=>ln(x,y,X,Y,t,3)+`<path d="M-11 -6L0 0 -11 6" fill="none" stroke="${c(t)}" stroke-width="3" stroke-linejoin="round" transform="translate(${X} ${Y}) rotate(${Math.atan2(Y-y,X-x)*180/Math.PI})"/>`;
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function frame(el,title,svg,h,alt,caption='',tool=''){
 el.innerHTML=`<div class="figtitle">${esc(title)}</div><svg class="figure" viewBox="0 0 464 ${h}" role="img" aria-label="${esc(alt)}">
 <defs><pattern id="fixed" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(30)"><rect width="9" height="9" fill="var(--gold)"/><rect width="3" height="9" fill="#191925" opacity=".25"/></pattern></defs><g class="drawing">${svg}</g></svg>${tool}${caption?'<div class="caption">'+caption+'</div>':''}`;
}
const buttons=(texts,selected=-1)=>'<div class="tools">'+texts.map((s,i)=>`<button data-pick="${i}" ${selected>=0?'aria-pressed="'+(i===selected)+'"':''}>${esc(s)}</button>`).join('')+'</div>';
function wire(el,fn){el.querySelectorAll('[data-pick]').forEach((b,i)=>b.onclick=()=>{fn(i);const t=el.querySelectorAll('[data-pick]')[i];if(t)t.focus({preventScroll:true})})}
const slide=(id,txt,min,max,v,unit='',step=1)=>`<div class="control"><div class="between"><label for="${id}">${esc(txt)}</label><output id="${id}Out" for="${id}">${v}${unit}</output></div><input type="range" id="${id}" min="${min}" max="${max}" value="${v}" step="${step}"></div>`;
const stat=(a,b)=>`<div class="result" aria-live="polite"><span>${a}</span><b>${b}</b></div>`;
function cup(x,y,price,t='mint',scale=1){
 return `<g transform="translate(${x} ${y}) scale(${scale})"><ellipse cy="31" rx="34" ry="6" fill="#000" opacity=".16"/>
 <path d="M16 1q29 -6 12 17L17 21" stroke="${c(t)}" fill="none" stroke-width="6"/>
 <path d="M-24 -6H24L20 18Q18 31 0 31T-20 18Z" fill="${c(t)}"/>
 <ellipse cy="-6" rx="24" ry="7.5" fill="#fff1da"/><ellipse cy="-5" rx="19" ry="5.4" fill="#945535"/>
 <path d="M-7 -5Q0 -10 7 -5Q0 0 -7 -5Z" fill="#ffdfb4"/>
 <path d="M-12 -21q-6 -7 0 -13M0 -20q-6 -8 0 -16M12 -21q-6 -7 0 -13" fill="none" stroke="${c('mute')}" stroke-linecap="round" stroke-width="2.4"/>
 ${price!==null?label(0,63,'₹'+price,24):''}</g>`
}
function shop(split,show){
 let xs=[58,174,290,406], bills=[100,40,40,40],sb=split*116;
 let s=repeat(2,i=>{
  const l=i?sb:0,w=i?464-sb:sb,t=i?'blue':'gold',m=i?40:40+60/split;
  return r(l+4,4,w-8,216,'bg',13,'line')+
  repeat(w/116*4,k=>`<path d="M${l+6+k*(w-12)/(w/116*4)} 11h${(w-12)/(w/116*4)}v20q-${(w-12)/(w/116*8)} 13 -${(w-12)/(w/116*4)} 0Z" fill="${c(t)}" opacity="${k%2?.58:1}"/>`)+
  label(l+w/2,67,'Counter '+(i?'B':'A'),17,t,700)+
  (show?label(l+w/2,205,'Avg ₹'+m,17,t,650):'')
 });
 return s+xs.map((x,i)=>cup(x,121,bills[i],i<split?'gold':'blue',.83)).join('')
}
scenes.bills=(el,a)=>{
 let n=a.choice!==undefined&&a.choice!==1;
 frame(el,'Four customers. Four bills.',shop(1,false)+(n?repeat(4,i=>label(58+116*i,258,'1 person',18,'mint')):label(232,259,'1 person  +  3 people  =  4 people',19,'mute')),280,'Counter A has one ₹100 bill. B has three ₹40 bills.',n?'Count the four cups. Each cup stands for one customer.':'The shop has two counters. Each cup belongs to one person.')
};
scenes.balance=(el,a,s,redraw)=>{
 const share=!!a.share;
 let vals=share?[55,55,55,55]:[100,40,40,40];
 let svg=repeat(4,i=>{let x=16+114*i,v=vals[i];return label(x+42,30,'Bill '+(i+1),17,'mute')+r(x,55,84,150,'bg',9)+r(x,205-v*1.5,84,v*1.5,share?'mint':i?'blue':'gold',8)+label(x+42,238,'₹'+v,22)})+ln(4,205,459,205,'line')+label(232,282,share?'4 × ₹55 = ₹220':'₹100 + ₹40 + ₹40 + ₹40 = ₹220',21,'mint');
 frame(el,'Same total, different shares',svg,302,vals.join(' plus ')+' rupees, total 220',share?'The first person gets ₹45 back. Each friend pays ₹15 more.':'Tap the button to give everyone the same share.',buttons([share?'Show original bills ↺':'Share ₹220 equally →']));
 wire(el,()=>{a.share=!share;redraw()})
};
scenes.regroup=(el,a,s,redraw)=>{
 const n=a.split||1,z=[0,70,55,50][n];
 frame(el,'Move one bill at a time',shop(n,true),231,'First '+n+' bills at counter A. Counter average shortcut '+z+'. Customer average 55.',n===2?'Both answers agree. Now try three people at A.':'Tap “2 at each”. Watch the first answer change. The average per person stays ₹55.',
 buttons(['1 at A · 3 at B','2 at each','3 at A · 1 at B'],n-1)+stat('One vote per counter','₹'+z)+stat('One vote per person','₹55'));
 wire(el,i=>{a.split=i+1;redraw()})
};
function monitor(x,y,t,word,sub){
 return r(x,y,190,102,'bg',12,t)+r(x+88,y+102,14,15,t,1)+r(x+58,y+116,74,6,t,3)+label(x+95,y+39,word,20,t)+label(x+95,y+74,sub,20);
}
scenes.workers=(el)=>frame(el,'Same guess on both computers',monitor(14,12,'gold','Worker A','Guesses ₹60')+monitor(260,12,'blue','Worker B','Guesses ₹60')+cup(108,196,100,'gold',.89)+repeat(3,i=>cup(279+76*i,196,40,'blue',.86))+label(232,302,'Four bills together average ₹55.',21,'mint'),322,'Both workers guess 60. One handles a 100 bill, the other handles three 40 bills.');
scenes.arrows=(el,a,s,redraw)=>{
 const yes=!!a.right;
 let base=ln(35,170,429,170,'mute');
 [50,55,60,65,70].forEach((v,i)=>{let x=42+i*95;base+=ln(x,162,x,178)+label(x,207,'₹'+v,18,v===55?'mint':'mute')});
 base+=label(232,43,'Start at ₹60',22)+ln(232,58,232,161,'mute')+arrow(232,107,yes?137:422,107,yes?'mint':'rose')+ln(yes?137:422,109,yes?137:422,170,yes?'mint':'rose')+label(232,267,yes?'60 − 5 = 55':'60 − (−10) = 70',28,yes?'mint':'rose');
 frame(el,'Where does the guess move?',base,295,yes?'Prediction falls to 55.':'Prediction rises to 70.',yes?'The guess falls to ₹55. That matches the average bill.':'The guess was too high. The shortcut pushes it even higher.',buttons(['One vote per counter','One vote per person'],yes?1:0));
 wire(el,i=>{a.right=i;redraw()})
};
scenes.groups=el=>frame(el,'One dot per example',repeat(2,i=>r(6,9+i*135,452,119,'bg',12)+label(23,43+i*135,(i?'Worker B · average −2':'Worker A · average +6'),20,i?'blue':'gold',650,'start')+repeat(i?6:2,j=>`<circle cx="${52+71*j}" cy="${86+135*i}" r="21" fill="${c(i?'blue':'gold')}"/>`)),273,'Worker A has two examples. Worker B has six.','Count the dots in each group before you use its average.');
const cooker=`<g transform="translate(109 133)">
 <path d="M-27 -64q-13 -10 0 -26M4 -64q-13 -15 0 -32M30 -64q-13 -10 0 -26" fill="none" stroke="var(--mute)" stroke-width="4" stroke-linecap="round"/>
 ${r(-92,-14,184,16,'mute',8)}${r(-67,-23,134,88,'blue',26)}${r(-67,-30,134,24,'purple',13)}${r(-73,-16,146,11,'ink',4)}${r(-14,-50,28,21,'mute',6)}
 <ellipse cy="28" rx="26" ry="19" fill="#142235"/><circle cx="0" cy="28" r="10" fill="#ffc45f"/></g>`;
const box=(x,y,full=true)=>r(x,y,70,44,full?'mint':'shade',9,'mint')+r(x+6,y+6,35,32,full?'#fff3cf':'line',6)+r(x+46,y+6,18,14,full?'#ea8258':'line',5)+r(x+46,y+24,18,14,full?'#1d8365':'line',5);
scenes.lunch=el=>frame(el,'Cook first. Pack second.',cooker+arrow(200,127,271,127)+repeat(8,i=>box(297+i%2*80,14+56*Math.floor(i/2)))+label(106,268,'12 min',22,'blue')+label(371,268,'8 boxes',22,'mint'),300,'A cooker must finish before eight lunch boxes can be packed.','One cooker makes all the rice. Helpers can share the packing.');
function bars(names,arr,cap){
 return arr.map((v,i)=>{let y=16+i*78;return label(6,y+8,names[i],18,'ink',550,'start')+label(457,y+8,v[2],18,'ink',650,'end')+r(6,y+22,450,23,'bg',5)+r(6,y+22,450*v[0]/cap,23,'url(#fixed)',3)+r(6+450*v[0]/cap,y+22,450*v[1]/cap,23,'mint',3)}).join('')
}
const keys=(a,b)=>`<div class="legend"><span><i style="background:var(--gold)"></i>${a}</span><span><i style="background:var(--mint)"></i>${b}</span></div>`;
function range(el,a,ids,compute){
 const set=()=>{ids.forEach(([id,s])=>{a[id]=+byId(id).value;byId(id+'Out').textContent=a[id]+s});compute()};
 ids.forEach(([id])=>byId(id).oninput=set);set()
}
scenes.packing=(el,a)=>{
 frame(el,'Time for the whole meal','',160,'Time spent cooking and packing.','Try more than eight people. The cooker still takes 12 minutes.',keys('Cooking','Packing')+slide('people','People packing',1,12,a.people||8)+stat('Packing rounds','<span id="rounds"></span>'));
 range(el,a,[['people','']],()=>{const n=a.people,p=Math.ceil(8/n);el.querySelector('.drawing').innerHTML=bars(['One person',n===1?'Your team':n+' people'],[[12,8,'20 min'],[12,p,(12+p)+' min']],20);byId('rounds').textContent=p+' · '+(20/(12+p)).toFixed(2)+'× speedup'})
};
scenes.barbase=el=>frame(el,'One job, split four ways',bars(['1 node','4 nodes'],[[20,80,'100 s'],[20,20,'40 s']],100)+repeat(4,i=>r(7+i*114,196,103,50,'shade',7,'mint')+label(58+i*114,228,'20 s',20)) + label(230,279,'All four pieces run at the same time.',18,'mute'),299,'Twenty seconds fixed, 80 seconds split across four nodes.','Four pieces of 20 seconds run together. Only 20 seconds pass.',keys('Serial time','Parallel time'));
scenes.deadline=el=>frame(el,'Compare the two times',bars(['Time allowed','Serial part alone'],[[0,1.2,'1.20 h'],[3.24,0,'3.24 h']],3.6)+label(229,210,'18 ÷ 15 = 1.2 hours',23,'mint')+label(229,252,'18 × 0.18 = 3.24 hours',23,'gold'),286,'The time allowed is 1.2 hours. The serial work alone takes 3.24 hours.','Which bar is longer?');
scenes.amd=(el,a)=>{
 frame(el,'Can you fit the job into 1.2 hours?','',155,'Comparison of target time and total time.','Both bars use the same scale. We assume sharing takes no extra time.',keys('Serial time','Parallel time')+slide('nodes','Nodes',1,256,a.nodes||64)+slide('share','Serial part',0,100,a.share??18,'%',.1)+buttons(['Reset','256 nodes','5% on 64'])+stat('<span id="met"></span>','<span id="speed"></span>'));
 const compute=()=>{const n=a.nodes,v=a.share/100,x=18*v,y=18*(1-v)/n,t=x+y;el.querySelector('.drawing').innerHTML=bars(['Your run','Time allowed'],[[x,y,t.toFixed(3)+' h'],[0,1.2,'1.20 h']],Math.max(4,t));byId('speed').textContent=(18/t).toFixed(2)+'×';byId('met').textContent=t<=1.2+1e-10?'✓ Goal reached':'Below 15×'};
 range(el,a,[['nodes',''],['share','%']],compute);
 wire(el,i=>{byId('nodes').value=i===1?256:64;if(i!==1)byId('share').value=i===2?5:18;byId('nodes').oninput()})
};
scenes.limit=el=>frame(el,'Zoom in on the time limit',bars(['10 machines','100 machines','1,000 machines'],[[10,9,'19 s'],[10,.9,'10.9 s'],[10,.09,'10.09 s']],20)+ln(231,27,231,224,'gold'),240,'The times get closer to ten seconds but stay above it.','Each new team still has some shared work to do.',keys('10 s fixed','90 ÷ N seconds'));

function picture(x,inc){
 let v=[45,55,60,110,58,75,125,130,56,96,105,116,79,84,99,125];
 return v.map((n,i)=>{n+=inc;let a=x+i%4*47,b=39+Math.floor(i/4)*47;
 return `<rect x="${a}" y="${b}" width="44" height="44" rx="6" fill="rgb(${n-15},${n+33},${n+70})"/><text x="${a+22}" y="${b+28}" text-anchor="middle" fill="${n>=108?'#041328':'#fff'}" font-size="17" font-weight="650">${n}</text>`}).join('')
}
scenes.photo=(el,a,s,redraw)=>{
 const on=!!a.on;
 frame(el,'A tiny picture with 16 pixels',label(99,21,'Original',18)+label(364,21,on?'After +20':'Copy',18,'mint')+picture(7,0)+arrow(202,131,260,131)+picture(272,on?20:0),239,'Two grids of brightness numbers. Top left is 45 on the left and '+(on?65:45)+' on the right.',on?'The first pixel went from 45 to 65. Every other pixel also got 20 brighter.':'Look at the top left square. It starts at 45.',buttons([on?'Undo change ↺':'Add 20 to every pixel →']));
 wire(el,()=>{a.on=!on;redraw()})
};
scenes.memory=(el,a,s,redraw)=>{
 let i=a.stage||0;
 const act=['The number waits in memory. Press “Read the pixel”.','The core reads the number 45.','The core adds 20 to get 65.','Memory now holds the brighter pixel.'];
 let data=r(8,47,157,143,'bg',14,'blue')+r(290,47,167,143,'bg',14,'mint')+label(86,82,'Memory',20,'blue')+label(374,82,'CPU core',20,'mint');
 data+=repeat(6,j=>r(25+j%3*44,100+Math.floor(j/3)*37,38,32,j===1?'blue':'shade',5))+
 label(88,123,i===3?'65':'45',17,'bg')+label(373,137,['Waiting','45','45 + 20','65'][i],23);
 if(i===1)data+=arrow(173,119,279,119,'blue');if(i===3)data+=arrow(279,119,173,119);
 data+=repeat(3,j=>r(8+j*153,223,140,48,i>j?'tint':'bg',8,i>j?'mint':'line')+label(78+j*153,254,['1  Read','2  Add','3  Store'][j],18,i>j?'mint':'mute'));
 frame(el,'How one pixel changes',data,283,act[i],act[i],buttons([['1 · Read the pixel','2 · Add 20','3 · Store the answer','Try again ↺'][i]]));
 wire(el,()=>{a.stage=(i+1)%4;redraw()})
};
scenes.lanes=(el,a,s,redraw)=>{
 let n=a.lanes||4,k=a.round||0;
 let svg=repeat(2,j=>{let m=j?n:1;return label(7,29+117*j,m===1?'1 lane':m+' lanes',19,'ink',650,'start')+label(458,29+117*j,Math.min(12,k*m)+' of 12 done',18,'mute',500,'end')+repeat(12,i=>r(8+i*37.7,48+j*117,33,48,i<k*m?j?'mint':'blue':'bg',6,'line')+label(24+i*37.7,78+j*117,i<k*m?'✓':i+1,17,i<k*m?'bg':'mute'))});
 frame(el,'Process twelve pixels',svg,230,'Single lane has completed '+k+' pixels. '+n+' lanes have completed '+Math.min(12,k*n)+' pixels.',k>=12?'Both rows are finished.':k*n>=12?'The wider row is done. The single lane is still working.':'Tap “Next round” to process one pixel per lane.',buttons(['2 lanes','4 lanes','6 lanes'],[2,4,6].indexOf(n))+buttons([k>=12?'Start again':'Next round →','Reset']));
 wire(el,i=>{if(i<3){a.lanes=[2,4,6][i];a.round=0}else a.round=i===3?(k+1)%13:0;redraw()})
};
scenes.chain=(el,a,s,redraw)=>{
 let k=a.count||0;
 let svg=label(232,39,'Use the previous result, then add 20.',19,'mute')+repeat(4,i=>{const x=5+i*123;return r(x,93,82,77,i<=k?'tint':'bg',12,i<=k?'mint':'line')+label(x+41,140,i<=k?10+i*20:'?',27,i<=k?'mint':'mute')+(i<3?arrow(x+87,132,x+116,132,i<k?'mint':'mute')+label(x+102,110,'+20',15,'gold'):'')})+label(232,226,k===3?'10 → 30 → 50 → 70':'Known values · '+(k+1)+' of 4',20);
 frame(el,'Follow the arrows',svg,256,'Each value is 20 more than the last. '+(k+1)+' values ready.','This is one way to compute the result. Changing the algorithm could change which steps depend on each other.',buttons([k===3?'Reset ↺':'Find the next number →']));
 wire(el,()=>{a.count=(k+1)%4;redraw()})
};
