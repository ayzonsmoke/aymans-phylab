const $=id=>document.getElementById(id),fmt=x=>Number.isFinite(x)?String(+x.toPrecision(5)):'Outside model',finite=Number.isFinite
const slugs='measurements-and-their-errors particles-and-radiation waves mechanics-and-materials electricity further-mechanics-and-thermal-physics further-mechanics-and-thermal-physics fields-and-their-consequences nuclear-physics astrophysics medical-physics engineering-physics turning-points-in-physics electronics'.split(' ')
let motionTime=0,animating=false,memory={},pinned=null,frameID=0,stars=[],previous=0,done=[],current,vals=[],axis=0,run=false,records={},cache,phase=0,last=0
try{stars=JSON.parse(localStorage.atlasStars||'[]');previous=+localStorage.atlasRecent||0;done=JSON.parse(localStorage.atlas||'[]');document.body.classList.toggle('dark',localStorage.atlasDark==='true')}catch{}
$('theme').onclick=()=>{document.body.classList.toggle('dark');try{localStorage.atlasDark=document.body.classList.contains('dark')}catch{}}
function progress(){$('bar').style.width=(100*done.length/labs.length)+'%' ;$('progress').textContent=done.length+' / '+labs.length+' completed'}
function path(d,color='#39cfb0',w=3){return '<path fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-linecap="round" d="'+d+'"/>'}
const dot=(x,y,r=6,c='#ffbe62')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>',line=(x,y,u,v,c,w)=>path('M'+x+' '+y+'L'+u+' '+v,c,w),label=(x,y,s,anchor='middle',color='currentColor')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-size="15" fill="'+color+'">'+s+'</text>'
for(let j=0;j<17;j++)$('art').innerHTML+=path(Array.from({length:160},(_,i)=>(i?'L':'M')+i*3+' '+(120+(92-j*3)*sin(i/22+j/8))).join(''),j===16?'#ffbe62':'hsl('+(163+j*2)+' 64% '+(35+j*2)+'%)',1.6)
topics.forEach(t=>$('subject').add(new Option(t)))
function compute(l,v,i){
let {lo,hi,step}=l.inputs[i],n=min(240,round((hi-lo)/step)),points=[],low=Infinity,high=-Infinity
for(let j=0;j<=n;j++){
let x=+(lo+round((hi-lo)*j/n/step)*step).toPrecision(12),b=v.slice();b[i]=x;let y=l.fn(...b);points.push([x,y])
if(finite(y)){low=min(low,y);high=max(high,y)}
}
if(!finite(low)){low=0;high=1}
if(high-low<1e-10){low--;high++}
return {lo,hi,low,high,points}}
function curve(c,W,H,x=0,y=0,color='#008878'){
let d='',pen=false,marks=''
for(let [u,v] of c.points){if(!finite(v)){pen=false;continue}
let X=x+W*(u-c.lo)/(c.hi-c.lo),Y=y+H*(c.high-v)/(c.high-c.low)
d+=(pen?'L':'M')+X.toFixed(2)+' '+Y.toFixed(2);pen=true;if(c.points.length<45)marks+=dot(X,Y,3,color)}
return (d&&c.points.length>5?path(d,color,2.5):'')+marks}
function list(){reviewHome();
progress();$('resume').hidden=!labs[previous-1];if(previous&&labs[previous-1]){$('resume').href='#'+previous;$('resume').textContent='Resume '+labs[previous-1].title+' →'};let q=$('search').value.trim().toLowerCase(),s=$('subject').selectedIndex-1,k=$('course').selectedIndex
let results=labs.filter(l=>(s<0||l.group===s)&&[true,l.group<5,l.group<9,l.group>=9,l.rp,!done.includes(l.id),stars.includes(l.id),due(l)][k]&&(!q||(+q?l.id===+q:[l.title,l.note,l.law,topics[l.group],l.rp?'RP'+l.rp:'',...l.inputs.map(i=>i.label)].join(' ').toLowerCase().includes(q))))
$('count').textContent=results.length+' activities'
$('cards').innerHTML=results.map(l=>{let c=compute(l,l.inputs.map(i=>i.val),0);return '<a class=tile href="#'+l.id+'"><div class=row><small>'+String(l.id).padStart(2,'0')+' · '+topics[l.group]+'</small><b>'+(stars.includes(l.id)?'★ ':'')+(done.includes(l.id)?'✓ ': '')+(l.rp?'RP'+l.rp:'')+'</b></div><svg viewBox="0 0 220 74" style="background:hsl('+(160+l.group*11)+' 45% 91%)">'+curve(c,196,50,12,12,'hsl('+(166+l.group*11)+' 56% 34%)')+'</svg><h3>'+l.title+'</h3><aside>'+l.out+' ↗</aside></a>'}).join('')||'No matches. Clear the filters to see all activities.'}
for(let id of ['subject','search','course'])$(id).oninput=list
$('clear').onclick=()=>{$('search').value='';$('subject').selectedIndex=$('course').selectedIndex=0;list()}
function route(){
animating=false;motionTime=0;if(current)memory[current.id]={vals:vals.slice(),axis};pinned=null;if(frameID)cancelAnimationFrame(frameID);run=false;let l=current=labs[+location.hash.slice(1)-1];$('home').hidden=!!l;$('lab').hidden=!l;scrollTo(0,0)
if(!l)return list();phase=0
previous=l.id;try{localStorage.atlasRecent=previous}catch{}progress();axis=0;vals=l.inputs.map(i=>i.val);records[l.id]??=[];if(memory[l.id]){axis=memory[l.id].axis;vals=memory[l.id].vals.slice()}
let url='https://www.aqa.org.uk/subjects/physics/a-level/physics-7408/specification/subject-content/'+slugs[l.group]+(l.group>4?'-a-level-only':'')
$('lab').innerHTML=`<nav><a href="#">← Library</a><a href="${url}">AQA 3.${l.group+1-(l.group>5?1:0)} · ${topics[l.group]} ↗</a><button id=star aria-label='Save activity'></button><button id=finish></button><a href="#${l.id%labs.length+1}">Next →</a></nav><h1>${l.title}</h1>
${[38,52,55].includes(l.id)?'<a href="spring.html">Open full draggable spring experiment ↗</a>':''}
<details id=predict><summary>Predict before you try</summary><div id=predictBody></div></details><div class=lab><section><div class=row><b>${l.out}</b><strong id=result></strong></div><svg id=scene viewBox="0 0 560 160" aria-label="Schematic illustration"></svg><svg id=plot tabindex=0 viewBox="0 0 560 285" aria-label="Model response graph"></svg><div class=row><button id=play class=go>▶ Sweep</button><select id=rate aria-label=Speed><option value="1">1×</option><option value=".5">½×</option><option value=".25">¼×</option></select><select id=axis aria-label="Horizontal axis">${l.inputs.map(i=>'<option>'+i.label+'</option>').join('')}</select></div><nav><button id=pin>＋ Pin curve</button><small id=legend>Drag on the graph to explore</small></nav><aside id=domain role=status></aside><small>Sweep scans the horizontal variable. Playback time is independent of physical time.</small></section>
<section><div class=row><h2>Controls</h2><button id=reset>Reset</button></div>${l.inputs.map((u,i)=>`<div class=row><label for=i${i}>${u.label}</label><input aria-label="Exact ${u.label}" class=exact type=number id=o${i} min=${u.lo} max=${u.hi} step=${u.step}></div><input id=i${i} type=range min=${u.lo} max=${u.hi} step=${u.step} value=${u.val}>`).join('')}<div class="insight"><b>What’s happening?</b><p id=nowWhy></p><small id=liveRead></small></div><details class="modelNote"><summary>Equation and assumptions</summary><h3>${l.law}</h3><p>${l.note}</p></details><button id=record class=go>+ Record reading</button></section></div>
${l.rp?'<section><b>Required practical '+l.rp+'</b><p>'+methods[l.rp-1]+'</p>'+labs.filter(r=>r.rp===l.rp&&r!==l).map(r=>'<a href="#'+r.id+'">Also explore '+r.title+' →</a>').join('')+'</section>':''}
<details ${l.rp?'open':''} id=book><summary>Notebook · <span id=qty></span></summary><p>Circles show model readings. Squares show observations. Bars mark the mean ± half-range of repeated observations. Record the model or enter your own ${l.out} at the settings above. Keep other variables fixed for a fair test.</p><nav><input type=number id=measured placeholder="Observed" aria-label="Observed output"><button id=save>Save observed</button><button id=exportGraph>Save graph</button><button id=undo>Undo</button><button id=csv>Export CSV</button></nav><div class=scroll><table id=table></table></div><div id=repeatReport></div><nav><label for=fitSource>Fit data</label><select id=fitSource><option value=Auto>Prefer observations</option><option value=Observed>Observed only</option><option value=Model>Model only</option></select></nav><p id=fit></p><div id=analysisPlot></div></details>
<section><b>Practice · 2 marks</b><div id=question></div><nav><input type=number id=answer placeholder="Answer" aria-label="Your answer"><button id=check>Check</button><button id=newq>New question</button><button id=usePoint>Use my settings</button></nav><button id=reviewLater>Review later</button> <small role=status id=reviewNote></small><p id=feedback aria-live=polite></p><details id=solution><summary>Worked answer and marking</summary><div id=worked></div></details></section>`
function finish(){$('finish').textContent=done.includes(l.id)?'✓ Completed':'Mark complete';progress()}
finish();$('finish').onclick=()=>{done=done.includes(l.id)?done.filter(i=>i!==l.id):done.concat(l.id);try{localStorage.atlas=JSON.stringify(done)}catch{}finish()}
l.inputs.forEach((u,i)=>$('i'+i).oninput=e=>{stop();vals[i]=+e.target.value;draw()})
$('axis').onchange=e=>{stop();unpin();axis=e.target.selectedIndex;draw();book()}
$('reset').onclick=()=>{stop();unpin();motionTime=0;axis=0;phase=0;$('axis').selectedIndex=0;vals=l.inputs.map(i=>i.val);draw();book()}
$('play').onclick=()=>{if(run)return stop();stop();run=true;let u=l.inputs[axis];phase=(vals[axis]-u.lo)/(u.hi-u.lo);last=performance.now();$('play').textContent='Ⅱ Pause';frameID=requestAnimationFrame(tick)}
$('book').ontoggle=()=>{if(current===l&&$('book').open)book()};$('record').onclick=()=>save(l.fn(...vals),'Model')
$('save').onclick=()=>save($('measured').valueAsNumber,'Observed')
$('undo').onclick=()=>{records[l.id].pop();draw();book()}
$('csv').onclick=()=>{let a=document.createElement('a');a.download='AymansPhyLab-'+l.id+'.csv';a.href=URL.createObjectURL(new Blob(['\ufeff'+[headers(),...records[l.id]].map(r=>r.join(',')).join('\r\n')],{type:'text/csv'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500)}
$('axis').selectedIndex=axis;enhance(l);study(l);$('newq').onclick=()=>quiz();$('usePoint').onclick=()=>{stop();quiz(true);$('solution').open=true};quiz();draw();book();practicalGuide()}
function stop(){if(animating){animating=false;$('motionPlay').textContent='▶ Animate at fixed settings'}if(frameID)cancelAnimationFrame(frameID);frameID=0;run=false;$('play').textContent='▶ Sweep'}
function tick(now){if(!run)return;phase=(phase+(now-last)*$('rate').value/9000)%1;last=now
let u=current.inputs[axis];vals[axis]=+min(u.hi,u.lo+round(phase*(u.hi-u.lo)/u.step)*u.step).toPrecision(12);draw(true);frameID=requestAnimationFrame(tick)}
function draw(fast=false){
let l=current,y=l.fn(...vals);$('result').textContent=fmt(y)
l.inputs.forEach((u,i)=>{$('i'+i).value=vals[i];$('o'+i).value=+vals[i].toPrecision(12)})
if(!fast){cache=compute(l,vals,axis);if(pinned){cache.low=min(cache.low,pinned.low);cache.high=max(cache.high,pinned.high)}let readings=records[l.id].filter(r=>vals.every((v,j)=>axis===j||abs(r[j]-v)<1e-8));let repeat=repeatGroups(readings.filter(r=>r.at(-1)==='Observed'),axis)
for(let r of repeat){cache.high=max(cache.high,r.avg+r.half);cache.low=min(cache.low,r.avg-r.half)}
for(let r of readings){cache.high=max(cache.high,r.at(-2));cache.low=min(cache.low,r.at(-2))}let {lo,hi,low,high}=cache,s=''
for(let i=0;i<=4;i++){let x=86+i*112,t=225-i*48;s+=line(x,33,x,225,'#98acaa66',1)+line(86,t,534,t,'#98acaa66',1)+label(x,247,+(lo+(hi-lo)*i/4).toPrecision(3))+label(78,t+5,+(low+(high-low)*i/4).toPrecision(3),'end')}
$('plot').innerHTML=label(86,19,l.out,'start')+s+(pinned?curve({...pinned,low,high},448,192,86,33,'#d78226').replace('<path','<path stroke-dasharray="7 5"'):'')+curve(cache,448,192,86,33)+readings.map(r=>{let x=86+448*(r[axis]-lo)/(hi-lo),y=225-192*(r.at(-2)-low)/(high-low);return r.at(-1)==='Model'?dot(x,y,4.5,'#875dbb'):observationMark(x,y)}).join('')+bars(repeat,cache)+label(310,278,l.inputs[axis].label)+'<g id=mark></g>'}
let x=86+448*(vals[axis]-cache.lo)/(cache.hi-cache.lo)
$('mark').innerHTML=line(x,33,x,225,'#ec9943',1.6)+(finite(y)?dot(x,225-192*(y-cache.low)/(cache.high-cache.low)): '')
$('domain').textContent=finite(y)?'':({21:'No such diffraction order. Reduce order or line density.',23:'Total internal reflection. Reduce the angle of incidence.',24:'The starting index must exceed the outside index.',25:'This ray escapes the core. Reduce the axial angle.',41:'The sample has fractured. Reduce strain.'}[l.id]||'Outside the model range.');$('plot').setAttribute('aria-label',l.out+' against '+l.inputs[axis].label+'. Current value '+fmt(y));$('usePoint').disabled=!finite(y);$('usePoint').title=finite(y)?'Work through this point':'Choose valid settings to see a calculation'
$('nowWhy').textContent=finite(y)?reasoning(l,vals,y).why:$('domain').textContent
$('liveRead').textContent=finite(y)?l.inputs[axis].label+' = '+fmt(vals[axis])+'　·　'+l.out+' = '+fmt(y):'No physical result at these settings'
scene(l.id,vals,y);$('record').disabled=!finite(y);if($('book').open&&records[l.id].length){rawFit(records[l.id]);dataSummary(records[l.id]);if(l.rp)practicalPlot(records[l.id])}}
function headers(){return [...current.inputs.map(i=>i.label),current.out,'Source']}
function save(v,type){if(!finite(v)||abs(v)>1e100){$('measured').setCustomValidity('Enter a finite reading in the indicated units.');$('measured').reportValidity();return}stop();records[current.id].push([...vals,v,type]);$('book').open=true;$('measured').value='';draw();book()}
function book(){
let rows=records[current.id];$('qty').textContent=rows.length+(rows.length===1?' reading':' readings')
$('csv').disabled=$('undo').disabled=!rows.length
$('table').innerHTML=[headers(),...rows].map(r=>'<tr>'+r.map(n=>'<td>'+(typeof n==='number'?fmt(n):n)+'</td>').join('')+'</tr>').join('')
dataSummary(rows);practicalPlot(rows);rawFit(rows)}
function rawFit(rows){rows=repeatGroups(fitRows(rows,axis),axis).map(g=>g.row);let n=rows.length,x=rows.reduce((s,r)=>s+r[axis],0)/n,y=rows.reduce((s,r)=>s+r.at(-2),0)/n,d=rows.reduce((s,r)=>s+(r[axis]-x)**2,0),m=rows.reduce((s,r)=>s+(r[axis]-x)*(r.at(-2)-y),0)/d
$('fit').textContent=d>1e-15?'Fit of matching '+rows[0].at(-1).toLowerCase()+' means vs '+current.inputs[axis].label+' · slope '+fmt(m)+' · intercept '+fmt(y-m*x)+'. Use CSV for transformed axes.':'Record different horizontal values for a straight-line fit.'}
// Both views use the same explanation with independent input snapshots.
function reasoning(l,v,y){
const [a,b,c,d,e]=v,F=n=>fmt(abs(n)<1e-12?0:n),sign=n=>abs(n)<1e-10?'zero':n>0?'positive':'negative'
const step=(method,working,why)=>({method,working:working.replace(/@([abcde])/g,(_,k)=>{let n=v['abcde'.indexOf(k)];return n<0?'('+n+')':String(n)}),why})
switch(l.id){
case 1:return step('Read the whole millimetres, then add the aligned vernier division.','@a + @b × 0.1', 'The aligned mark adds '+F(b/10)+' mm beyond the last whole division.')
case 2:return step('Add the sleeve and thimble readings, then subtract the signed zero error.','@a + @b × 0.01 − @c','The instrument reads '+F(a+b/100)+' mm before correction. '+(c>0?'A positive offset makes it read high.':c<0?'A negative offset makes it read low.':'No zero correction is needed.'))
case 3:return step('Divide absolute uncertainty by the measurement and convert to percent.','100 × @b / @a','The uncertainty is '+F(b/a)+' of the reading. A larger measurement makes the same absolute error less important.')
case 4:return step('Move the two ends oppositely and divide the adjusted rise by the run.','(@b + 2 × @a) / @c','The central slope is '+F(b/c)+' mm/s. The two endpoint shifts change the rise by '+F(2*a)+' mm.')
case 5:{let z=c*sin(a*134.7)*cos(a*3.3);return step('Start at 10 mm. Add the fixed bias and this trial’s simulated error.','10 + @b + ('+F(z)+')','Trial '+a+' adds '+F(z)+' mm of scatter. Averaging repeats reduces scatter, but the '+b+' mm bias remains.')}
case 6:return step('Count positive protons and subtract negative electrons.','@a − @c','Mass number is '+(a+b)+'. Neutrons add mass but no charge. This atom is '+(y===0?'neutral.':y>0?'a positive ion.':'a negative ion.'))
case 7:return step('Use charges +2/3 and −1/3 for up and down quarks. Reverse both for antimatter.',(b?'−':'')+'(2 × @a − '+(3-a)+') / 3','The three slots hold '+a+' up and '+(3-a)+' down '+(b?'antiquarks.':'quarks.'))
case 8:return step('Identify the quark before or after emission. Only the quark charge is requested.',(a?b:!b)?'Down quark → −1/3':'Up quark → +2/3',[b?'An up quark starts at +2/3.':'A down quark starts at −1/3.',b?'W⁺ carries away +1, leaving a down quark.':'W⁻ carries away −1, leaving an up quark.',b?'W⁺ decays to a positron and neutrino. The quark stays down.':'W⁻ decays to an electron and antineutrino. The quark stays up.'][a])
case 9:return step(b?'Add the two rest energies for annihilation at rest.':'Subtract the rest energies required for the pair.',b?'2 × 0.511':'@a − 2 × 0.511',b?'Two opposite photons each carry 0.511 MeV. The input photon setting is unused.':y<0?'The photon falls short by '+F(-y)+' MeV. No pair forms.':'The remaining energy is shared as kinetic energy, neglecting nuclear recoil.')
case 10:{let E=.00413567*a;return step('Find photon energy in eV and subtract the work function.','hf = 0.00413567 × @a = '+F(E)+' eV\nKmax = max(0, '+F(E)+' − @b)',E<b?'Each photon has less energy than the metal requires. Even brighter light cannot eject electrons.':E===b?'Electrons just escape with zero kinetic energy.':'Each photon supplies '+F(E)+' eV. After '+b+' eV releases the electron, the rest becomes kinetic energy. Intensity affects the rate.')}
case 11:{let E=13.6*(1/b**2-1/a**2);return step('Find the energy lost by the electron, then use λ = hc/ΔE.','ΔE = 13.6(1/@b² − 1/@a²) = '+F(E)+' eV\nλ = 1239.84 / '+F(E),'The drop from n = '+a+' to n = '+b+' emits one '+(y<380?'ultraviolet':y>750?'infrared':'visible')+' photon. Larger gaps give shorter wavelengths.')}
case 12:{let w=[410,434,486,656],s=w.reduce((u,z)=>u+exp(-(((a-z)/3)**2)),0);return step('Find the sum of the four model line profiles at the chosen wavelength.','S = Σ exp[−((@a − λᵢ)/3)²] = '+fmt(s)+'\nI = '+(b?'1 − S':'S'),'The nearest line is '+min(...w.map(z=>abs(a-z)))+' nm away. '+(b?'These wavelengths are removed from the background.':'The intensity peaks close to a transition.'))}
case 13:return step('Use eV = p²/(2m) and λ = h/p. The constant gives picometres.','1226.4 / √@a','Increasing the accelerating voltage increases momentum. Four times the voltage halves the wavelength.')
case 14:return step('Assign +1 to each electron and −1 to each antineutrino.','@a − @b','Lepton change is '+y+' and charge change is '+(1-a)+'e. '+(!y&&a===1?'Both checks pass.':'At least one conservation law fails.'))
case 15:return step('Find phase from position, then subtract the time phase in radians.','@c sin(2π × @a / @b − @dπ/180)','This point is '+F(a/b)+' wavelengths along the wave. Its displacement is '+sign(y)+' relative to the centre line.')
case 16:return step('Resolve the 2 cm amplitude at the chosen phase.','2 sin(@a°)','The particle moves '+(b?'parallel':'perpendicular')+' to wave travel. '+(abs(cos(a*D))<1e-8?'It is turning around.':'Its displacement is currently '+(cos(a*D)>0?'increasing.':'decreasing.')))
case 17:return step('Add the two oscillations as vectors with the given phase between them.','√(@b² + @c² + 2 × @b × @c cos(@a°))',a===180?'The waves oppose each other. The remaining amplitude is the difference.':a%360===0?'The waves are in phase and their amplitudes add.':'The waves partly reinforce and partly cancel. Full cancellation requires equal amplitudes in antiphase.')
case 18:return step('Multiply the spatial shape by the oscillating phase factor. The string is 1 m long.','4 sin(@bπ × @a) cos(@c°)',abs(sin(b*p*a))<1e-8?'This is a node. It never moves, even when phase changes.':'This point can reach '+F(4*abs(sin(b*p*a)))+' cm from equilibrium. A zero now need not be a node.')
case 19:{let u=sqrt(1000*b/c);return step('Convert linear density to kg/m. The fundamental wavelength is twice the string length.','v = √(@b / '+F(c/1000)+') = '+F(u)+' m/s\nf = '+F(u)+' / (2 × @a)','One loop spans the string. A wave travels '+F(2*a)+' m during a period. Increasing tension raises its speed.')}
case 20:return step('Use w = λD/s. Convert nm and mm consistently.','(@b × 10⁻⁹ × @c) / (@a × 10⁻³) × 1000','Ten fringe gaps span '+F(y*10)+' mm. A larger slit separation reduces the angle between neighbouring maxima.')
case 21:return step('Convert lines per millimetre to spacing and solve for the angle.','d = 1 / (@b × 1000) m\nθ = sin⁻¹(@c × @a × @b / 10⁶)','This order requires sin θ = '+F(c*a*b/1e6)+'. A larger order needs a larger path difference.')
case 22:{let z=p*b*1000*sin(a*D)/c;return step('Calculate the slit phase factor, then square the amplitude ratio.','β = π × @b × 1000 × sin(@a°) / @c = '+F(z)+'\nI/I₀ = '+(z?'(sin β / β)²':'1 at the centre'),z?'Different parts of the slit interfere. The intensity here is '+F(100*y)+'% of the central peak.':'All parts of the slit arrive in phase, producing the central maximum.')}
case 23:return step('Apply Snell’s law with both angles measured from the normal.','sin⁻¹(@b sin(@a°) / @c)',!a||b===c?'There is no change in direction.':b<c?'Light slows down and bends towards the normal.':'Light speeds up and bends away from the normal.')
case 24:return step('At the critical angle the refracted ray runs along the boundary.','sin⁻¹(@b / @a)','At '+F(y)+'° the refracted angle reaches 90°. Larger incidence angles give total internal reflection.')
case 25:return step('Divide axial length by cos θ to get the ray path, then divide by the speed in glass.','Path = @b / cos(@a°) km\nt = 5 × @b / cos(@a°)','The ray covers '+F(b/cos(a*D))+' km. Longer zigzag paths delay some parts of the pulse.')
case 26:return step('Project the electric field onto the filter axis and square the projection.','@b × cos²(@a°)','The filter transmits '+F(100*y/b)+'% of the incoming intensity. Crossed axes block the ideal beam.')
case 27:return step('Use the adjacent component because the angle starts at the horizontal.','@b cos(@a°)','The horizontal component is '+sign(y)+'. The vertical component is '+F(b*sin(a*D))+' N.')
case 28:return step('Add the displacement from the initial velocity to the acceleration term.','@b × @a + ½ × @c × @a²','Velocity is '+F(b+c*a)+' m/s. '+(abs(b+c*a)<1e-9?'The object is momentarily stationary.':'Position is '+(b+c*a>0?'increasing.':'decreasing.')))
case 29:{let t=2*b*sin(c*D)*a/g;return step('Multiply the total flight time by the chosen fraction. Use vertical motion only.','t = @a × 2 × @b sin(@c°) / 9.81 = '+F(t)+' s\nh = @b sin(@c°) × t − 4.905t²',(a===.5?'At the apex, vertical velocity is zero.':a===1?'The projectile has returned to its launch height.':a<.5?'The projectile rises while gravity slows its ascent.':'Gravity increases the downward speed.')+' Horizontal speed stays at '+F(b*cos(c*D))+' m/s.')}
case 30:return step(['Use the area under the velocity graph.','Add the velocity change to 6 m/s.','Read the constant slope of the velocity graph.'][c],['6 × @a + ½ × @b × @a²','6 + @b × @a','a = @b'][c],'At '+a+' s the position is '+F(6*a+b*a*a/2)+' m and velocity is '+F(6+b*a)+' m/s. Acceleration stays at '+b+' m/s².')
case 31:return step('Subtract the opposing force before dividing by mass.','(@a − @c) / @b','The resultant is '+F(a-c)+' N. The rightward-moving object '+(y<0?'slows down.':y>0?'speeds up.':'keeps a constant velocity.'))
case 32:return step('Resolve gravity down the plane and subtract friction per unit mass.','9.81[sin(@a°) − @b cos(@a°)]','Gravity contributes '+F(g*sin(a*D))+' N/kg downhill. Friction opposes it with '+F(g*b*cos(a*D))+' N/kg. The sliding object '+(abs(y)<1e-9?'maintains its speed.':y>0?'accelerates downhill.':'slows down.'))
case 33:{let vt=sqrt(b*g/c),drag=c*y*y,net=b*g-drag;return step('At terminal speed, drag balances weight. Set bvₜ² = mg and solve for vₜ. For release from rest, use v = vₜ tanh(gt/vₜ). Here tanh is the hyperbolic tangent, an extension beyond the core AQA treatment.','vₜ = √(@b × 9.81 / @c) = '+F(vt)+' m/s\ngt/vₜ = 9.81 × @a / '+F(vt)+' = '+F(g*a/vt)+'\nv = '+F(vt)+' × tanh('+F(g*a/vt)+')','At '+a+' s, speed is '+F(y)+' m/s. Weight is '+F(b*g)+' N downward and drag is '+F(drag)+' N upward. '+(net<b*g*.001?'The forces are nearly balanced. Speed is close to its terminal value of '+F(vt)+' m/s.':'The remaining '+F(net)+' N accelerates the object downward at '+F(net/b)+' m/s². As speed rises, drag grows and acceleration falls.'))}
case 34:return step('Calculate each moment about the pivot. Take anticlockwise as positive.','Left = @a × @b = '+F(a*b)+' N m\nRight = 2 × @c = '+F(2*c)+' N m\nNet = '+F(a*b)+' − '+F(2*c),'The left moment is '+F(a*b)+' N m and the right is '+F(2*c)+' N m. '+(abs(y)<1e-9?'They balance, so there is no angular acceleration.':'The beam tends to rotate '+(y>0?'anticlockwise.':'clockwise.')))
case 35:return step('Combine conservation of momentum with the separation speed e times the approach speed.','@a × (@b − @d × @c) / (@b + @c)','B leaves at '+F((1+d)*b*a/(b+c))+' m/s. '+(d===0?'The masses stick together.':d===1?'Kinetic energy is conserved.':'Some kinetic energy becomes internal energy.')+(y<0?' A rebounds.':''))
case 36:return step('Find the triangular area under the force–time graph. Convert milliseconds to seconds.','½ × @b × (@a / 1000)','The mean force is '+F(b/2)+' N. Acting for '+F(a/1000)+' s, it changes momentum by '+F(y)+' kg m/s.')
case 37:return step('Find work from force times distance, then divide by elapsed time.','W = @b × @a = '+F(a*b)+' J\nP = '+F(a*b)+' / @c','The force transfers '+F(a*b)+' J over '+c+' s. The same work in less time would require more power.')
case 38:return step('Convert extension to metres and multiply by stiffness.','@b × (@a / 1000)','The spring stores '+F(.5*b*(a/1000)**2)+' J. The restoring force points against the extension.')
case 39:return step(b&&c?'Add stiffnesses because both springs extend equally.':'Add reciprocals because the same force acts through both springs.',c?'@a + @b':'@a × @b / (@a + @b)',c?'The springs share the load. Together they are stiffer than either alone.':'The extensions add. The pair is softer than the softer spring.')
case 40:return step('Use half the diameter for radius, then rearrange E = FL/(AΔL).','A = π(@c × 10⁻³ / 2)² = '+F(p*c*c/4e6)+' m²\nΔL in mm = 4 × @a × @b / (π × @c² × @d)','The wire’s strain is '+fmt(y/1000/b)+'. A wider wire shares the force across more area, so it stretches less.')
case 41:return step('Choose the material and the correct section of its stress–strain curve.',b?'700 × @a':a<.2?'1000 × @a':'200 + 25 × (@a − 0.2)',b?'This brittle sample remains linear until fracture at 0.5% strain.':a<.2?'The sample is in the linear elastic region.':'Yield has begun. More strain now requires a smaller increase in stress.')

case 42:{let r=d?b*c/(b+c):b+c;return step(e?'Combine the two resistances, then divide supply voltage by total resistance.':'Check for a complete circuit before applying Ohm’s law.',e?'R = '+(d?'@b × @c / (@b + @c)':'@b + @c')+' = '+F(r)+' Ω\nI = @a / '+F(r):'Open switch → I = 0',!e?'The gap blocks the current, even if the supply voltage is raised.':d?'Both branches receive '+a+' V. Their currents are '+F(a/b)+' A and '+F(a/c)+' A.':'The same current passes through both resistors. The first drops '+F(b*y)+' V.')}
case 43:return step('Use the selected component’s current model with voltage in volts.', ['100 × @a','100 × @a / (1 + 2 × |@a|)','0.001 × (exp(11 × @a) − 1)'][b],['The resistor stays at 10 Ω. Current changes in proportion to voltage.','The model resistance rises to '+F(10*(1+2*abs(a)))+' Ω as the filament heats.',a>0?'Forward bias increases current exponentially.':'At zero or reverse bias there is very little current.'][b])
case 44:return step('Use R = ρL/A with a circular area and convert the resistivity from nΩ m.','A = π(@b × 10⁻³ / 2)² m²\nR = 0.004 × @c × @a / (π × @b²)','The cross-section is '+F(p*b*b/4)+' mm². Doubling length doubles resistance, while doubling diameter quarters it.')
case 45:return step(c?'Add branch conductances and invert.':'Add both resistances.',c?'@a × @b / (@a + @b)':'@a + @b',c?'Two current paths give a resistance below '+min(a,b)+' Ω.':'The same charge passes through both components. Their voltage drops add.')
case 46:return step('Take the lower resistor’s fraction of the supply.','@c × @a / (@a + @b)','The lower resistor takes '+F(100*a/(a+b))+'% of the voltage. The upper resistor drops '+F(c-y)+' V.')
case 47:{let r=c?1000/b:10*exp(3500*(1/(273.15+a)-1/298.15));return step('Find the sensor resistance in kΩ, then use the potential divider ratio.',(c?'R = 1000 / @b':'R = 10 exp[3500(1/(273.15 + @a) − 1/298.15)]')+' = '+F(r)+' kΩ\nV = 5 × '+F(r)+' / (10 + '+F(r)+')','The '+(c?'LDR':'thermistor')+' has resistance '+F(r)+' kΩ. Increasing '+(c?'light':'temperature')+' lowers this resistance and its share of the supply voltage.')}
case 48:return step('Subtract the voltage lost inside the cell from its emf.','@b − @a × @c','The internal resistance takes '+F(a*c)+' V. '+(a*c?'Increasing the current reduces the voltage available to the load.':'The terminals deliver the full emf.'))
case 49:return step('Use V = IR in P = IV.','@a² × @b','The voltage is '+F(a*b)+' V. Each second the resistor transfers '+F(y)+' J as heat.')
case 50:return step('Find inward acceleration, then multiply by mass.','a = @a² / @b = '+F(a*a/b)+' m/s²\nF = @c × a',a?'Velocity changes direction at constant speed. The inward force is perpendicular to motion and does no work.':'At rest no inward force is required.')
case 51:return step('Use energy conservation to get speed squared, then resolve forces towards the centre.','v² = @b² − 2 × 9.81 × @c(1 − cos(@a°))\nT/m = v² / @c + 9.81 cos(@a°)','The speed here is '+F(sqrt(b*b-2*g*c*(1-cos(a*D))))+' m/s. '+(abs(cos(a*D))<1e-9?'Weight acts tangentially here.':cos(a*D)>0?'Weight acts partly away from the centre, so tension must be larger.':'Weight helps provide the inward force.'))
case 52:return step('From a = −kx/m, identify ω = √(k/m). One cycle spans 2π radians.','ω = √(@b / @a) = '+F(sqrt(b/a))+' rad/s\nT = 2π / ω','The mass completes '+F(1/y)+' cycles per second. Extra mass slows the response to the same restoring force.')
case 53:return step('For a small swing use the pivot-to-centre length and local gravity.','2π √(@a / @b)','Ten swings take '+F(10*y)+' s. A longer pendulum takes longer to swing. Increasing gravity speeds it up.')
case 54:return step('Project the radius onto the horizontal axis.','@b cos(@a°)',abs(y)<1e-9?'The projection crosses equilibrium at maximum speed.':abs(abs(y)-b)<1e-9?'The projection reverses here. Speed is zero and acceleration is greatest in magnitude.':'The projection lies '+F(abs(y))+' cm '+(y>0?'right':'left')+' of equilibrium. Acceleration points back towards the centre.')
case 55:{let E=.05*c*b*b;return step('Compute total energy in mJ, then take the kinetic fraction.','E = ½ × @c × (@b / 100)² × 1000 = '+F(E)+' mJ\nK = E sin²(@a°)','Kinetic energy is '+F(y)+' mJ and potential energy is '+F(E-y)+' mJ. Their sum remains '+F(E)+' mJ.')}
case 56:{let h=6*a,z=sqrt(abs(1-b*b)),q=z*h;return step('Choose the response for the damping ratio. The mass starts 5 cm from equilibrium at rest.','u = 6 × @a = '+F(h)+(b===1?'\nx = 5 exp(−u)(1 + u)':'\ns = √|1 − @b²| = '+F(z)+'\nx = 5 exp(−@b × u) × '+(b<1?'[cos(su) + @b sin(su)/s]':'[cosh(su) + @b sinh(su)/s]')),(!b?'No energy is lost.':b<1?'The system oscillates with a shrinking amplitude.':b===1?'Critical damping brings it back fastest without overshooting.':'Heavy damping slows its return without overshooting.')+' At '+a+' s the displacement is '+fmt(y)+' cm.')}
case 57:return step('Divide driving frequency by natural frequency. Use this ratio in the steady-state response.','r = @a / @b = '+F(a/b)+'\nR = 1 / √[(1 − r²)² + (2 × @c × r)²]','The drive is '+(a<b?'below':a>b?'above':'at')+' the natural frequency. Motion is '+F(y)+' times the static displacement. Damping limits the peak.')
case 58:case 59:{let t=l.id===58?a:b,V=l.id===58?b:a;return step('For one mole, rearrange pV = RT. One kPa L equals one joule.','8.314 × '+t+' / '+V,'At '+t+' K the gas occupies '+V+' L. Compressing it at fixed temperature makes collisions with the walls more frequent per unit area.')}
case 60:return step('Divide electrical energy transferred by the sample’s heat capacity.','Q = @a × @b = '+F(a*b)+' J\nΔT = Q / (@c × @d)','Each kelvin requires '+F(c*d)+' J. The model assumes none of the heater energy escapes.')
case 61:{let h=a/b;return step('Compare the energy per kilogram with the warming, melting and boiling thresholds.','q = @a / @b = '+F(h)+' kJ/kg\n'+(h<42?'T = −20 + q / 2.1':h<376?'42 ≤ q < 376 → T = 0 °C':h<794?'T = (q − 376) / 4.18':'q ≥ 794 → T = 100 °C'),h<42?'The ice is warming towards its melting point.':h<376?F(100*(h-42)/334)+'% of the ice has melted. The energy changes the state at constant temperature.':h<794?'All the ice has melted. Further heating raises the water temperature.':'Boiling has begun. Further energy converts water to vapour.')}
case 62:return step('Convert molar mass to kg/mol and use the mean squared speed relation.','√(3 × 8.314 × @a / (@b / 1000))','The RMS speed is '+F(y)+' m/s. At the same temperature heavier molecules have lower speeds but the same mean translational kinetic energy.')
case 63:return step('Scale Earth’s surface field by relative mass and inverse distance squared.','9.81 × @b / @a²','The field points towards the centre. Doubling this radius would reduce the field to '+F(y/4)+' N/kg.')
case 64:return step('Equate gravity to centripetal force. Convert megametres to metres and seconds to hours.','2π √[(@a × 10⁶)³ / (3.986 × 10¹⁴ × @b)] / 3600','The orbital speed is '+F(2*p*a*1000/(y*3600))+' km/s. Larger circular orbits are longer and slower.')
case 65:return step('Use zero potential at infinity and scale Earth’s surface potential.','−62.56 × @b / @a','Removing 1 kg to infinity requires '+F(-y)+' MJ. The corresponding escape speed is '+F(sqrt(-2*y))+' km/s.')
case 66:case 67:{let field=l.id===66,n=field?2:1,L=8.99*b/a**n,R=(field?-1:1)*8.99*c/(1-a)**n;return step(field?'Take right as positive. Include the direction of each field.':'Add the signed potentials as scalars.','Left = 8.99 × @b / @a'+(field?'²':'')+' = '+F(L)+'\nRight = '+(field?'−':'')+'8.99 × @c / (1 − @a)'+(field?'²':'')+' = '+F(R)+'\nTotal = '+F(L)+' + ('+F(R)+')',(L*R<0?'The contributions oppose each other. ':L*R>0?'The contributions reinforce each other. ':'At least one charge is zero. ')+(field?(abs(y)<1e-9?'The field cancels here.':'A positive test charge accelerates '+(y>0?'right.':'left.')):'Potential gives energy per unit positive charge, independent of the direction of the field.'))}
case 68:return step('Use horizontal flight time and the negative charge of the electron. The constant converts the displayed units.','−0.008794 × @b × @a² / @c²','Flight time is '+F(10*a/c)+' ns. '+(!b?'There is no electric force.':'The electron accelerates opposite to the field. A longer flight increases the deflection quadratically.'))
case 69:return step('Use C = ε₀εᵣA/d. The factor includes conversions to pF, cm² and mm.','0.8854 × @c × @b / @a','At 1 V these plates store '+F(y)+' pC. A smaller gap increases the capacitance.')
case 70:{let t=b*c/1000;return step('Convert kΩ and μF to get RC in seconds. Find the decaying voltage gap.','τ = @b × @c / 1000 = '+F(t)+' s\nV = '+(d?'6[1 − exp(−@a / τ)]':'6 exp(−@a / τ)'),F(a/t)+' time constants have passed. '+(d?'The capacitor is charging. The remaining voltage gap is '+F(6-y)+' V.':'The capacitor is discharging. '+F(100*y/6)+'% of its initial voltage remains.')+' Current magnitude is '+F(6*exp(-a/t)/b)+' mA.')}
case 71:return step('Use the long straight wire equation. Convert cm to m and tesla to μT.','20 × @b / @a',b?'The field circles the wire. Its sign follows the chosen current direction. Doubling the distance halves its magnitude.':'No current means no magnetic field from this wire.')
case 72:return step('Set magnetic force equal to centripetal force and cancel one factor of speed.','r = mv/(eB)\nr in mm = 5.686 × @a / @b','The force bends the path without changing speed. Doubling B would shrink the radius to '+F(y/2)+' mm.')
case 73:return step('Multiply perpendicular field, current and wire length. Convert cm to m.','@b × @a × (@c / 100)','The equal and opposite force on the magnet changes the balance reading by '+F(y/g)+' g in magnitude.')
case 74:return step('Differentiate the cosine flux and apply Faraday’s minus sign.','ε = @b × @c × π/10 × sin(π × @a / 10)','Instantaneous flux per turn is '+F(c*cos(p*a/10))+' mWb. '+(abs(y)<1e-8?'Flux is momentarily stationary, so the emf is zero.':'The emf opposes the change in flux. Its magnitude depends on the rate of change.'))
case 75:return step('Convert milliseconds to seconds and calculate the phase of the sine wave.','@b sin(2π × @c × @a / 1000)','The instantaneous voltage is '+sign(y)+'. The RMS value stays at '+F(b/sqrt(2))+' V throughout the cycle.')
case 76:return step('Multiply the primary voltage by the secondary-to-primary turns ratio.','@c × @a / @b','The turns ratio is '+F(a/b)+'. '+(a===b?'The voltages match.':a>b?'The voltage steps up while the ideal current steps down.':'The voltage steps down while the ideal current steps up.'))

case 77:return step('Use the gold charge number 79 and the alpha charge number 2 in the Coulomb scattering formula.','2 tan⁻¹[1.44 × 79 / (@b × @a)]',y>90?'The alpha particle scatters backwards after a close encounter.':'The particle continues into the forward hemisphere. Smaller impact parameters produce larger deflections.')
case 78:return step('Choose the illustrative transmission rule for the radiation type.',[a<.1?'Below the model cut-off → 100%':'At or above the cut-off → 0%','max(0, 100 − 20 × @a)','100 exp(−@a / 10)'][b],['The alpha model uses a sudden cut-off.','The beta model falls linearly to zero.','Each extra layer removes the same fraction of the remaining gamma beam.'][b]+' This is a qualitative example only.')
case 79:{let P=2**(-a/b);return step('Calculate the survival probability, then count the seeded sample rather than rounding the mean.','P = 2^(−@a / @b) = '+F(P)+'\nExpected = 500 × P = '+F(500*P)+'\nCount surviving dots for seed @c → '+y,'The sample has '+y+' survivors, compared with a mean of '+F(500*P)+'. The seed changes individual lifetimes while leaving the survival probability fixed.')}
case 80:return step('Divide elapsed time by half-life to find the number of halvings.','n = @a / @b = '+F(a/b)+'\nA = @c × 2^(−n)',F(100*y/c)+'% of the original activity remains. The sample now averages '+F(y)+' decays per second.')
case 81:return step('Calculate the point-source contribution before adding background.','10000 / @a² + @b','The source contributes '+F(1e4/a**2)+' counts/s and background adds '+b+'. Only the source contribution follows inverse square.')
case 82:return step('Subtract proton number from neutron number.','@b − @a','Mass number is '+(a+b)+'. '+(y===0?'Protons and neutrons are equally numerous.':'There are '+abs(y)+' more '+(y>0?'neutrons than protons.':'protons than neutrons.'))+' Composition alone does not determine stability.')
case 83:{let knots=[[1,0],[2,1.11],[4,7.07],[12,7.68],[16,7.98],[56,8.79],[62,8.795],[120,8.5],[238,7.57],[240,7.55]],i=max(1,knots.findIndex(z=>z[0]>=a)),[m,u]=knots[i-1],[n,z]=knots[i];return step('Interpolate between the two neighbouring points on this approximate binding curve.',u+' + (@a − '+m+') × ('+z+' − '+u+') / ('+n+' − '+m+')','This sketch gives about '+F(y)+' MeV per nucleon. Moving towards a more tightly bound state releases energy. Exact isotope values differ.')}
case 84:return step('Each atomic mass unit of lost mass corresponds to 931.5 MeV.','@a × 931.5','The products have '+a+' u less mass than the reactants. The decrease in rest energy appears as released energy.')
case 85:return step('Use the magnitude of the focal-length ratio for normal adjustment.','@a / @b','The objective forms an image that the eyepiece magnifies. The lens separation is '+F(a+b)+' mm.')
case 86:return step('Scale luminosity by surface area and the fourth power of absolute temperature.','@b² × (@a / 5772)⁴','The emitting area is '+F(b*b)+' times the Sun’s. Each unit area radiates '+F((a/5772)**4)+' times as much power.')
case 87:return step('Compare the shifted line with its rest wavelength of 500 nm. Use the low-redshift approximation.','z = (@a − 500) / 500 = '+F((a-500)/500)+'\nv ≈ 299792 × z',a===500?'There is no shift relative to the reference line.':'The line has shifted '+F(a-500)+' nm towards longer wavelengths, indicating recession in this model.')
case 88:return step('Divide Wien’s constant in nm K by absolute temperature.','2898000 / @a','The peak falls in the '+(y<380?'ultraviolet':y>750?'infrared':'visible')+' region. Raising temperature shifts it to shorter wavelengths.')
case 89:return step('Multiply sound speed by round-trip delay and halve the distance. Convert μs to s and m to mm.','@b × @a / 2000','The pulse travels '+F(2*y)+' mm in total. The reflecting surface is halfway along this return journey.')
case 90:return step('Multiply the attenuation coefficient by thickness. Use the negative exponent.','100 exp(−@b × @a)','The material removes '+F(100-y)+'% of the beam. Each additional '+F(log(2)/b)+' cm halves the remaining intensity.')
case 91:return step('The virtual image lies on the object side. Use a negative focal length in metres.','1 / (−@a)','A diverging lens makes incoming parallel rays appear to come from the model eye’s far point, '+a+' m away.')
case 92:return step('Square the angular speed before multiplying by half the moment of inertia.','½ × @b × @a²','The flywheel stores '+F(y)+' J. Doubling angular speed would quadruple this energy.')
case 93:return step('Divide the resultant torque by the moment of inertia.','@a / @b','Each second the angular velocity increases by '+F(y)+' rad/s while this torque acts.')
case 94:return step('Use the cold-to-hot temperature ratio with both temperatures in kelvin.','100 × (1 − @b / @a)','For each 100 J supplied, at least '+F(100-y)+' J must be rejected to the cold reservoir in this model.')
case 95:return step('Equate the gain in kinetic energy to eV. Express speed in millions of metres per second.','√(0.35176 × @a)','The electron gains '+a+' eV. Speed scales with the square root of accelerating voltage in this non-relativistic model.')
case 96:return step('Compute the Lorentz factor and multiply by proper time.','γ = 1 / √(1 − @a²) = '+F(1/sqrt(1-a*a))+'\nt = γ × @b','The moving clock records '+b+' s while the laboratory measures '+F(y)+' s between those events.')
case 97:return step('Apply the '+['AND','OR','XOR','NAND'][c]+' truth rule to the input bits.','@a '+['AND','OR','XOR','NAND'][c]+' @b → '+y,['Both inputs must be high.','At least one input must be high.','Exactly one input must be high.','Only two high inputs produce zero.'][c]+' The output is '+(y?'high.':'low.'))
case 98:{let z=-a*b/c;return step('Calculate the inverted output first, then apply the supply limits.','Gain = −@b / @c\nIdeal output = ('+F(-b/c)+') × @a = '+F(z)+' V',abs(z)>12?'The requested output exceeds the available voltage. The amplifier clips at '+y+' V.':'The output is within the supply limits. The negative gain reverses polarity.')}
case 99:{let n=2**c-1,t=Math.floor(a*b+1e-10)/b;return step('Use the last sampling instant. Round the sine voltage to the nearest available level.','tₛ = floor(@a × @b) / @b = '+F(t)+' ms\nV = 2.5[1 + sin(2πtₛ)]\nHeld = 5 × round(V × '+n+' / 5) / '+n,'The converter has '+(n+1)+' levels. '+(b<=2?'Sampling is too slow to reliably reconstruct this 1 kHz signal.':'The value stays fixed until the next sample.'))}
case 100:return step('Start from rest with h = ½gt². Take the positive square root.','√(2 × @a / @b)','Just before impact the speed is '+F(b*y)+' m/s. Four times the drop height gives twice the fall time.')
case 101:return step('For one mole at constant pressure use V = RT/p. A kPa L equals a joule.','8.314 × @a / @b','At '+b+' kPa the volume increases by '+F(8.314/b)+' L per kelvin. The gas expands to maintain constant pressure.')
case 102:return step('Use the angle to the coil normal. Multiply peak flux linkage by angular frequency.','NΦ = @c × (@b / 1000) × 0.001 × cos(@a°)\nPeak emf = 2π × 50 × |NΦ|',a===90?'The field lies in the coil plane, so no flux crosses the coil.':(a>90?'The signed linkage has reversed. ':'The normal has a component along the field. ')+'Peak-to-peak voltage is '+F(2*y)+' V.')
}}
function lesson(l,v,y){
let unit=({6:'e',7:'e',8:'e',12:'',14:'',22:'',30:['m','m/s','m/s²'][v[2]],34:'N m',36:'N s',57:'',79:'nuclei',82:'',83:'MeV per nucleon',85:'×',86:'L☉',97:''})[l.id]??l.out.split(' ').at(-1)
let R=reasoning(l,v,y),answer=abs(y)<1e-12&&[16,17,18,23,26,27,32,54,55,74,75,102].includes(l.id)?0:y
let givens=v.map((x,i)=>{
let title=l.inputs[i].label
let match=title.match(new RegExp('^(.*) (kg/m|m/s²|m/s|mm|cm|m|ms|s|h|N|kg|V|A|Ω|K|Hz|THz|eV|MeV|nm|kΩ|mT|μs|μF|°|°C|%|g/m|N/m|mWb|kPa|L|GPa|W|Bq|cps|Mm|Mm/s|fm|nC|g/mol|J/kg/K|W/m²|cm²|rad/s|kJ|μm)$'))
return '<span>'+(match?match[1]:title)+' <b>'+fmt(x)+(match?' '+match[2]:'')+'</b></span>'}).join('')
$('question').innerHTML='<h3>'+(l.id===30?['Position','Velocity','Acceleration'][v[2]]+' ('+unit+')':l.out)+'</h3><div class="given">'+givens+'</div><small>Calculate the value using the inputs above. Show your method. Select “Use my settings” to replace this question with the current values.</small>'
$('worked').innerHTML='<div class="steps"><div><b>01　Choose the method</b><p>'+R.method+'</p></div><div><b>02　Substitute the values</b><div class="math">'+R.working.split('\n').map(t=>'<div>'+t+'</div>').join('')+'</div></div><div><b>03　Interpret the result</b><p class="resultLine"><strong id="solutionValue">'+fmt(answer)+'</strong> '+unit+'</p>'+R.why+'</div></div><div class="marks"><h3>Mark your work</h3><p><b>1 mark · Method</b><br>'+R.method.split('. ')[0].replace(/\.$/,'')+'.' + '</p><p><b>1 mark · Result</b><br>Obtain '+fmt(answer)+' '+unit+' with the correct sign and units where needed.</p><small>The checker assesses the number only. Use exact counts and logic values, or allow 1% for continuous values. Keep full precision until the final step.</small></div>'
}


function quiz(usePoint=false){
let l=current,v=l.inputs.map(i=>i.val),y
if(usePoint){v=vals.slice();y=l.fn(...v)}else for(let j=0;j<25;j++){let u=l.inputs[0];v[0]=+min(u.hi,u.lo+round(Math.random()*(u.hi-u.lo)/u.step)*u.step).toPrecision(10);y=l.fn(...v);if(finite(y))break}
if(!finite(y)){v=l.inputs.map(i=>i.val);y=l.fn(...v)}
lesson(l,v,y)

let attempted=false,viewed=usePoint;$('solution').ontoggle=()=>{if($('solution').open)viewed=true};$('reviewNote').textContent='';$('solution').open=false;$('feedback').textContent=$('answer').value=''

$('check').onclick=()=>{$('feedback').textContent=$('answer').value===''?'Enter a number first.':abs($('answer').valueAsNumber-y)<=([6,7,14,79,82,97].includes(l.id)?0:max(1e-13,abs(y)*.01))?'1 / 1 for the result. Use the marking guide below to check your method.':'Check the question values and units. Open the worked answer to compare your method.'
if(finite($('answer').valueAsNumber)&&!attempted){attempted=true;let ok=$('feedback').textContent.startsWith('1 / 1');if(!ok||(!viewed&&!$('solution').open))$('reviewNote').textContent=scheduleReview(l.id,ok)}
}}

function scene(id,[x,b,c,d,e],y){if(special(id,[x,b,c,d,e],y))return;
let S='',white='#d1edf0',gold='#ffbe62',lab=(X,Y,t)=>label(X,Y,t,'middle',white),ring=(X,Y,r)=>'<circle cx="'+X+'" cy="'+Y+'" r="'+r+'" fill="none" stroke="#72dac6"/>',wave=(f,col)=>path(Array.from({length:241},(_,i)=>(i?'L':'M')+(40+2*i)+' '+(80-55*f(i/240))).join(''),col)
if(id===29||id===100){S=line(25,140,535,140,white,1)
if(id===29){let r=b*b*sin(2*c*D)/g,k=min(480/r,110/(b*b*sin(c*D)**2/(2*g)));S+=path(Array.from({length:101},(_,i)=>(i?'L':'M')+(35+k*r*i/100)+' '+(140-k*2*(b*sin(c*D))**2*i/100*(1-i/100)/g)).join(''))+dot(35+k*r*x,140-k*y,8)+lab(390,22,'Range '+fmt(r)+' m')}
else S+=line(250,140,250,140-60*x)+dot(250,140-60*x,9)+lab(355,80,x.toFixed(2)+' m')}
else if([15,17,18,19,74,75].includes(id)){
let f=u=>id===15?c/10*sin(8*p*u/b-d*D):id===17?(b*sin(4*p*u)+c*sin(4*p*u+x*D))/(b+c):id===18?sin(b*p*u)*cos(c*D):id===19?sin(p*u):id===74?sin(4*p*u):sin(.08*p*c*u)
S=line(40,80,520,80,white,1)+wave(f);if(id===17)S+=wave(u=>b*sin(4*p*u)/(b+c),gold)+wave(u=>c*sin(4*p*u+x*D)/(b+c),'#9fa6ff')
if([15,18,74,75].includes(id)){let u=x/(id===15?4:id===18?1:40);S+=dot(40+480*u,80-55*f(u))}}
else if(id===16){for(let i=0;i<24;i++){let z=sin(x*D-i*.5);S+=dot(44+20*i+(b?14*z:0),80+(b?0:40*z),6,i===12?gold:white)}}
else if(id===20||id===22||id===12){for(let i=0;i<=500;i++){let u=i/500,h=id===20?cos(p*(u-.5)*10/y)**2:id===22?current.fn(4*u-2,b,c):current.fn(380+360*u,b);S+=line(30+i,30,30+i,130,'hsla('+(id===12?270*(1-u):160)+' 90% 65% / '+h+')',1.6)}}
else if(id===23||id===24||id===21){let i=id===23?x:0;S=line(25,80,535,80,white,1)+line(280,5,280,155,white,1)+line(280-73*sin(i*D),80-73*cos(i*D),280,80,gold)+line(280,80,280+73*sin((finite(y)?y:i)*D),80+(finite(y)?73*cos(y*D):-73*cos(i*D)),gold);if(id===21&&!finite(y))S=lab(280,85,'Order unavailable');if(id===21&&finite(y))S+=line(280,80,280-73*sin(y*D),80+73*cos(y*D),gold)}
else if([27,50,51,54,72,102].includes(id)){let q=(id===27||id===54||id===102?-x:id===51?90-x:360*phase)*D,r=id===72?20+45*x/20/b:id===50?30+3*b:62,X=280+r*cos(q),Y=80+r*sin(q);S=ring(280,80,r)+line(280,80,X,Y,gold)+dot(X,Y)+dot(280,80,4,white)+line(X,Y,X,80,white,1)+dot(X,80,3,white)}
else if(id===53){let r=45+40*x;S=line(280,14,280+r*.16,14+r)+dot(280+r*.16,14+r,11)+line(245,14,315,14,white)+lab(395,70,fmt(x)+' m')}
else if(id===34){let h=55*Math.tanh(y/60);S=line(68,80+h,492,80-h)+dot(280,80,9,white)+dot(280-53*x,80+h*x/4,5+b/5)+dot(386,80-h/2,5+c/5)}
else if(id===42||id===45){let B=id===42?d:c,R=id===42?b:x,T=id===42?c:b;S=path('M70 60V25H120 M180 25H490V135H70V95')+line(50,60,90,60,white)+line(60,95,80,95,white)+line(120,25,id===42&&!e?170:180,id===42&&!e?10:25,gold)+lab(137,85,id===42?x+' V':'DC')
for(let j=0;j<2;j++){let X=B?320:252+j*136,Y=B?25+j*74:25;S+=line(X-41,Y,X+41,Y,gold,10)+lab(X,Y+27,fmt(j?T:R)+' Ω')}
if(B)S+=path('M216 25V99H275 M365 99H425V25')}
else if([58,59,101].includes(id)){let w=id===58?b*8+80:id===59?x*8+80:100+6*y;S=path('M40 14H'+(40+w)+'V146H40Z')+line(40+w,14,40+w,146,gold,6);for(let j=1;j<=42;j++)S+=dot(49+(w-18)*(.5+.49*sin(j*456+phase*j)),22+116*(.5+.49*cos(j*567+phase*j)),3,white)}
else if(id===79||id===80){let n=id===79?y/500:y/c;for(let j=0;j<200;j++)S+=dot(34+(j%25)*20,18+18*Math.floor(j/25),5,(j*73%200)<200*n?gold:'#375865')}
else if([6,7,8,9,10,11,14,82].includes(id)){let t=id===6?'A = '+(x+b)+'   ·   Z = '+x:id===7?('u'.repeat(x)+'d'.repeat(3-x))+(b?' (anti)':''):id===8?(b?['u','d + W⁺','d + e⁺ + νₑ']:['d','u + W⁻','u + e⁻ + ν̄ₑ'])[x]:id===9?(b?'e⁺ + e⁻ → γ + γ':y<0?'Below threshold':'γ → e⁺ + e⁻'):id===10?(y>0?'Emission · relative rate '+fmt(c):'No emission'):id===11?'n = '+x+' → n = '+b:id===14?'Charge change = '+(1-x)+' e':'A = '+(x+b);S=lab(280,85,t)+ring(280,80,65)}
else if(id===64||id===63||id===65||id===66||id===67){let X=id>=66?60+440*x:id===64?60+7*x:60+20*x;S=dot(60,80,18)+line(60,80,X,80)+dot(X,80,6,white);if(id>=66)S+=dot(500,80,18)+lab(60,122,fmt(b)+' nC')+lab(500,122,fmt(c)+' nC')}
else if(id===1||id===2){for(let j=0;j<51;j++)S+=line(30+j*10,45,30+j*10,j%5?60:70,white,1);if(id===1)for(let j=0;j<=10;j++)S+=line(30+10*x+b+9*j,72,30+10*x+b+9*j,97,j===b?gold:white,2);S+=lab(280,133,id===1?'Aligned division '+b:'Thimble contribution '+fmt(b/100)+' mm')}
else if(id===4){for(let j of [0,1])S+=line(60+j*440,80+(j?-1:1)*b,60+j*440,80+(j?-1:1)*b+8,white,5);S+=line(60,84+b+2*x,500,84-b-2*x,gold)}
else if(id===32){let X=280+75*cos(x*D),Y=80-75*sin(x*D);S=line(560-X,160-Y,X,Y)+dot(280-10*sin(x*D),80-10*cos(x*D),10)}
else if(id===35){S=dot(190,80,10+b,gold)+dot(365,80,10+c,white)+lab(190,130,'A · '+fmt(y)+' m/s')+lab(365,130,'B · '+fmt((1+d)*b*x/(b+c))+' m/s')+line(190,80,190+y*5,80,gold)+line(365,80,365+5*(1+d)*b*x/(b+c),80,white)}
else if(id===36)S=path('M40 130L'+(40+x*1.2)+' '+(130-b/5)+'L'+(40+x*2.4)+' 130')+line(40,130,520,130,white,1)
else if(id===55){let z=sin(x*D)**2;S=line(40,80,520,80,white,18)+line(40,80,40+480*z,80,gold,18)+lab(280,40,'Kinetic '+fmt(100*z)+'%   ·   Potential '+fmt(100-100*z)+'%')}
$('scene').style.display=S?'block':'none';$('scene').innerHTML=S}

function practicalPlot(rows){
let id=current.id, out=$('analysisPlot');out.innerHTML=''
if(!current.rp)return
let spec={
19:['1/L (m⁻¹)','f (Hz)',0,x=>1/x],20:['1/s (mm⁻¹)','w (mm)',0,x=>1/x],21:['Order','sin θ',2,x=>x,y=>sin(y*D)],40:['Force (N)','Extension (mm)',0],44:['Length (m)','R (Ω)',0],48:['Current (A)','Terminal V',0],52:['Mass (kg)','T² (s²)',0,null,y=>y*y],53:['Length (m)','T² (s²)',0,null,y=>y*y],59:['1/V (L⁻¹)','p (kPa)',0,x=>1/x],70:['Time (s)','ln(Vremaining / 6 V)',0,null,y=>log((vals[3]?6-y:y)/6)],73:['Current (A)','Force (mN)',0],81:['1/r² (cm⁻²)','Corrected cps',0,x=>1/x**2,y=>y-vals[1]],100:['Time² (s²)','Height (m)',0],101:['Temperature (K)','Volume (L)',0],102:['|cos θ|','EMF peak (V)',0,x=>abs(cos(D*x))]
}[id]
let [xl,yl,i,fx,fy]=spec
let source=fitRows(rows,i);let points=repeatGroups(source,i).map(g=>g.row).map(r=>{let x=r[i],y=r.at(-2);return id===100?[y*y,x]:[fx?fx(x):x,fy?fy(y):y]}).filter(r=>r.every(finite))
let n=points.length
out.innerHTML='<h3>Practical analysis</h3><small>'+yl+' against '+xl+' · '+n+' matching means ('+(source[0]?.at(-1)||'no data')+'). Vary '+current.inputs[i].label+' to fit a line.</small>'
if(n<2)return
let X=points.map(r=>r[0]),Y=points.map(r=>r[1]),lo=min(...X),hi=max(...X),mean=a=>a.reduce((s,v)=>s+v,0)/n,u=mean(X),v=mean(Y)
if(hi-lo<1e-12)return
let m=points.reduce((s,[x,y])=>s+(x-u)*(y-v),0)/X.reduce((s,x)=>s+(x-u)**2,0),b=v-m*u,low=min(...Y,m*lo+b,m*hi+b),high=max(...Y,m*lo+b,m*hi+b)
if(low===high){low--;high++}
let xx=x=>88+420*(x-lo)/(hi-lo),yy=y=>182-144*(y-low)/(high-low)
let extra=m>0?({52:'k ≈ '+fmt(4*p*p/m)+' N/m',53:'g ≈ '+fmt(4*p*p/m)+' m/s²',100:'g ≈ '+fmt(2*m)+' m/s²',44:'ρ ≈ '+fmt(m*p*vals[1]**2*250)+' nΩ m',40:'E ≈ '+fmt(4*vals[1]/(p*vals[2]**2*m))+' GPa'})[id]:m<0?({70:'RC ≈ '+fmt(-1/m)+' s',48:'r ≈ '+fmt(-m)+' Ω'})[id]:''
out.innerHTML+='<svg viewBox="0 0 560 240" style="width:100%;max-width:680px;display:block">'+label(88,22,yl,'start')+label(298,232,xl)+label(88,205,fmt(lo))+label(508,205,fmt(hi))+label(80,44,fmt(high),'end')+label(80,182,fmt(low),'end')+path('M88 38V182H508','#809998',1)+line(88,yy(m*lo+b),508,yy(m*hi+b))+points.map(([x,y])=>dot(xx(x),yy(y),5,'#d57d28')).join('')+'</svg><b>Gradient '+fmt(m)+' · intercept '+fmt(b)+'　'+(extra||'')+'</b>'}

function practicalGuide(){
if(!current?.rp)return
let info={
19:'For a 0.80 m string with μ = 0.001 kg/m and tension 20 N, wave speed = √(20/0.001) = 141.4 m/s. Two string lengths fit a wavelength, so f = 141.4/1.60 = 88.4 Hz. A plot of f² against tension also gives a straight line at fixed length.',
20:'At 550 nm, 2 m and a separation of 0.40 mm, w = 550 × 10⁻⁹ × 2 / (0.40 × 10⁻³) = 2.75 mm. Ten fringe gaps span 27.5 mm. Count eleven bright centres to measure ten gaps.',
21:'600 lines/mm means d = 1/(600 × 1000) m. For first order at 550 nm, sin θ = 0.330, giving 19.3°. Take angles from the central maximum. A gradient of 0.330 multiplied by d recovers the wavelength.',
100:'From h = ½gt², a gradient of 4.905 m/s² gives g = 9.81 m/s². For a 1.00 m drop, t = √(2/9.81) = 0.452 s. A 1% time uncertainty contributes about 2% to t².',
40:'A diameter of 0.60 mm gives A = π(0.00030)² = 2.83 × 10⁻⁷ m². For L = 2 m, F = 20 N and ΔL = 0.707 mm, E = FL/(AΔL) ≈ 200 GPa. Diameter uncertainty contributes twice its percentage to area.',
44:'For d = 0.40 mm, A = 1.257 × 10⁻⁷ m². A slope of 3.90 Ω/m gives ρ = 3.90A ≈ 4.90 × 10⁻⁷ Ω m. Lead resistance can raise the intercept.',
48:'If the terminal voltage falls from 3.00 V to 2.76 V as current rises from 0 to 0.40 A, the slope is −0.60 V/A. Hence r = 0.60 Ω and ε = 3.00 V. The voltage drop across r is 0.24 V.',
52:'At 0.30 kg, 10 cycles take 6.28 s. T² ≈ 0.394 s². A fitted slope of 1.316 s²/kg gives k = 4π²/1.316 ≈ 30.0 N/m. Do not square the ten-cycle time directly.',
53:'At L = 1.00 m and g = 9.81 m/s², T ≈ 2.006 s. A slope of 4.024 s²/m gives g = 4π²/4.024 ≈ 9.81 m/s². Measure to the centre of the bob.',
59:'For one mole at 300 K, pV = 8.314 × 300 = 2494.2 J. Since 1 kPa L = 1 J, at 25 L the pressure is 99.77 kPa. Halving the volume doubles the pressure.',
101:'For one mole at 100 kPa and 300 K, V = 8.314 × 300/100 = 24.94 L. At 400 K the volume rises to 33.26 L. The straight line extrapolates to zero at 0 K in the ideal model.',
70:'10 kΩ × 200 μF = 2.00 s. After 2 s the discharge voltage is 6/e = 2.21 V. The log plot has slope −0.500 s⁻¹, so RC = −1/slope. For charging, use the remaining gap to 6 V.',
73:'At 0.050 T, 2.0 A and 0.10 m, F = 0.010 N. The magnitude of the balance change is 0.010/9.81 kg ≈ 1.02 g. Record force in mN here, not the balance reading in grams.',
102:'For 100 turns, 10 mT, area 0.001 m² and θ = 0°, the peak linkage is 0.001 Wb turn. Multiply by 2π × 50 to obtain 0.314 V peak. A peak-to-peak scope reading is twice this value.',
81:'At 40 cm a gross rate of 9.25 counts/s with a 3.00 counts/s background gives 6.25 counts/s. At 80 cm expect 1.5625 counts/s above background. Gross rate is then 4.5625 counts/s.'
}
$('book').insertAdjacentHTML('beforebegin','<details><summary>Worked practical example</summary><p>'+info[current.id]+'</p><aside>For measured data, repeat at each setting. Estimate scatter from half the range and compare with instrument uncertainty. The fit uses equal weights. Export readings to add error bars and compare plausible gradients.</aside></details>')}


function unpin(){
pinned=null;$('pin').textContent='＋ Pin curve';$('pin').setAttribute('aria-pressed','false');$('legend').textContent='Drag on the graph to explore'
}
function enhance(l){
if([52,53,57].includes(l.id)){
$('scene').insertAdjacentHTML('afterend','<button id="motionPlay">▶ Animate at fixed settings</button>')
$('motionPlay').onclick=()=>{
if(animating){stop();return}
stop();animating=true;last=performance.now();$('motionPlay').textContent='Ⅱ Pause motion'
function moveMass(now){if(!animating)return;motionTime+=(now-last)*$('rate').value/1000;last=now;scene(l.id,vals,l.fn(...vals));frameID=requestAnimationFrame(moveMass)}
frameID=requestAnimationFrame(moveMass)}
}

$('exportGraph').onclick=()=>{
let chart=$('plot').cloneNode(true)
chart.setAttribute('xmlns','http://www.w3.org/2000/svg')
chart.setAttribute('viewBox','0 -46 560 371')
chart.setAttribute('width',1120);chart.setAttribute('height',742)
chart.setAttribute('style','background:white;color:#17323a;font-family:system-ui')
chart.insertAdjacentHTML('afterbegin',label(22,-17,l.title,'start'))
chart.insertAdjacentHTML('beforeend',label(280,307,'Ayman’s PhyLab · '+(pinned?'Dashed reference · ':'')+'● Model  ■ Observed'))
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([chart.outerHTML],{type:'image/svg+xml'}));a.download='AymansPhyLab-'+l.id+'-graph.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}

const star=()=>{let on=stars.includes(l.id);$('star').textContent=on?'★ Saved':'☆ Save';$('star').setAttribute('aria-pressed',on)}
star();$('star').onclick=()=>{stars=stars.includes(l.id)?stars.filter(i=>i!==l.id):stars.concat(l.id);try{localStorage.atlasStars=JSON.stringify(stars)}catch{}star()}
unpin()
$('pin').onclick=()=>{
stop()
if(pinned)unpin()
else{
pinned=compute(l,vals,axis)
$('pin').textContent='Remove reference';$('pin').setAttribute('aria-pressed','true')
$('legend').textContent='Orange reference · '+(vals.map((v,i)=>i===axis?'':l.inputs[i].label+' '+fmt(v)).filter(Boolean).join(' · ')||'Fixed model')+' · Teal live'
}
draw()}
if(l.inputs.length===1)$('pin').hidden=true
function change(i,v){
stop();let u=l.inputs[i]
if(finite(v))vals[i]=+min(u.hi,max(u.lo,u.lo+round((v-u.lo)/u.step)*u.step)).toPrecision(12)
draw()}
l.inputs.forEach((u,i)=>{let field=$('o'+i)
field.onfocus=stop
field.onchange=()=>change(i,field.valueAsNumber)
field.onkeydown=e=>{if(e.key==='Enter')field.blur()}
field.title='From '+u.lo+' to '+u.hi
})
function move(e){
let svg=$('plot'),matrix=svg.getScreenCTM()
if(!matrix)return
let x=(e.clientX-matrix.e)/matrix.a
change(axis,cache.lo+(cache.hi-cache.lo)*(x-86)/448)}
$('plot').onpointerdown=e=>{if(e.button!==0)return;$('plot').setPointerCapture(e.pointerId);move(e)}
$('plot').onpointermove=e=>{if($('plot').hasPointerCapture(e.pointerId))move(e)}
$('plot').onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();change(axis,vals[axis]+l.inputs[axis].step*(e.key==='ArrowLeft'?-1:1))}}
$('answer').onkeydown=e=>{if(e.key==='Enter')$('check').click()}
$('measured').oninput=()=>$('measured').setCustomValidity('');$('measured').onkeydown=e=>{if(e.key==='Enter')$('save').click()}
}
function special(id,[x,b,c,d,e],y){
let s='',mint='#57dfc1',ice='#c9e2ec',amber='#ffc065',txt=(X,Y,t)=>label(X,Y,t,'middle',ice)
const arrow=(X,Y,U,V,col=mint)=>{let a=Math.atan2(V-Y,U-X);return line(X,Y,U,V,col,2)+[.5,-.5].map(k=>line(U,V,U-8*cos(a+k),V-8*sin(a+k),col,2)).join('')}
if(id===11){
for(let i=1;i<=10;i++){
let Y=149-130*(1-1/i**1.35)
s+=line(65,Y,320,Y,i===x||i===b?mint:'#57808a',i===x||i===b?2.5:1)
if(i===x||i===b)s+=txt(41,Y+4,'n='+i)}
let start=149-130*(1-1/x**1.35),end=149-130*(1-1/b**1.35)
s+=arrow(180,start,180,end,amber)+dot(180,start,5,amber)+txt(424,69,'Emitted photon')+txt(424,96,fmt(y)+' nm')
}else if(id===25){
s+=line(25,48,535,48,ice,2)+line(25,112,535,112,ice,2)
let a=tan(x*D),h=80,p1=25
for(let k=0;k<8&&p1<535;k++){
let dx=min(535-p1,abs(((a>0?112:48)-h)/a))
if(!a)dx=535-p1
s+=line(p1,h,p1+dx,h+dx*a,amber)
p1+=dx;h+=dx*a
if(!finite(y)){s+=line(p1,h,min(535,p1+60),h+min(60,535-p1)*a*1.5,amber);break}
a=-a}
s+=txt(280,143,finite(y)?'Guided ray':'Ray leaves core')
}else if(id===26){
for(let i=0;i<2;i++){
let X=155+i*245,q=i?x*D:0
s+='<circle cx="'+X+'" cy="77" r="58" fill="none" stroke="#96bfc7"/>'
for(let j=-4;j<=4;j++){let h=sqrt(54*54-(j*11)**2),u=X+j*11*cos(q),v=77+j*11*sin(q)
s+=line(u+h*sin(q),v-h*cos(q),u-h*sin(q),v+h*cos(q),i?amber:mint)}
}
s+=txt(278,83,fmt(100*y/b)+'%')
}else if(id===46||id===47||id===48){
let v=id===46?c:id===47?5:b
s+=path('M90 30H210V130H90V90 M90 65V30')+line(72,65,108,65,ice)+line(80,90,100,90,ice)+txt(45,82,fmt(v)+' V')
s+=line(210,40,210,67,amber,10)+line(210,93,210,120,mint,10)+line(210,80,356,80,ice)+line(210,130,356,130,ice)+txt(419,110,fmt(y)+' V')+txt(283,55,id===48?'Internal':'Upper')+txt(278,110,id===48?'Load':'Lower')
}else if(id===60||id===61||id===88){
let h=id===60?min(1,y/100):id===61?(y+20)/120:x/15000
s+=line(132,23,132,130,ice,16)+line(132,130,132,130-104*h,amber,9)+dot(132,130,13)+txt(322,79,id===60?'Temperature rise '+fmt(y)+' K':id===61?(y===0?'Melting at 0 °C':y===100?'Boiling at 100 °C':fmt(y)+' °C'):fmt(x)+' K')
if(id===88)s+=dot(460,72,35,'hsl('+min(225,(x-2000)/52)+' 90% 73%)')
else s+=txt(310,106,id===60?'Scale capped at 100 K':'Energy added '+fmt(x)+' kJ')
}else if(id===97){
s+=line(84,49,230,49,x?mint:ice)+line(84,111,230,111,b?mint:ice)+line(330,80,468,80,y?mint:ice)+txt(57,54,'A '+x)+txt(57,116,'B '+b)+txt(502,85,'Q '+y)+'<rect x="230" y="30" width="100" height="100" rx="15" stroke="#85bfc9" fill="#193e51"/>'+txt(280,86,['AND','OR','XOR','NAND'][c])+dot(468,80,8,y?amber:'#456474')
}else if(id===76){
s=path('M180 30H380V126H180Z','#648696',14)
for(let i=0;i<2;i++){
let n=3+round((i?x:b)/60)
for(let j=0;j<n;j++)s+=line(i?363:163,41+j*74/(n-1),i?397:197,41+j*74/(n-1),i?amber:mint,3)}
s+=txt(86,71,fmt(b)+' turns')+txt(86,97,fmt(c)+' V')+txt(471,71,fmt(x)+' turns')+txt(471,97,fmt(y)+' V')
}else if(id===102){
for(let i=0;i<4;i++)s+=arrow(40,30+i*32,300,30+i*32,'#6e9ba2')
let q=x*D;s+=line(170-62*sin(q),80-62*cos(q),170+62*sin(q),80+62*cos(q),amber,6)+arrow(170,80,170+68*cos(q),80-68*sin(q))+txt(431,65,'Normal '+fmt(x)+'°')+txt(431,94,'Peak '+fmt(y)+' V')
}

else if([38,52,53,54,56,57].includes(id)){
if(id===53){
let r=55+34*x,q=.16*cos(2*p*motionTime/y),X=236+r*sin(q),Y=14+r*cos(q)
s=line(165,14,310,14,ice)+line(236,14,236,14+r,'#446978',1)+line(236,14,X,Y)+dot(X,Y,12)+txt(397,75,'T = '+fmt(y)+' s')+txt(397,100,'Length '+fmt(x)+' m')
}else if(id===54){
let X=151+60*cos(x*D),Y=80-60*sin(x*D)
s='<circle cx="151" cy="80" r="60" fill="none" stroke="#62cdbf"/>'+line(151,80,X,Y)+line(X,Y,X,80,ice,1)+line(91,80,211,80,ice,1)+dot(X,Y)+dot(X,80,5,mint)+txt(360,82,'x = '+fmt(y)+' cm')
}else{
let k=id===38?x*.48:id===56?48+y*9:id===57?48+43*cos(2*p*motionTime*x)*min(1,y/10):48+30*cos(2*p*motionTime/y)
let L=150+k*2
s=line(54,31,54,128,ice,5)+path('M54 80 '+Array.from({length:30},(_,j)=>'L'+(64+(L-76)*j/29)+' '+(j%2?98:62)).join(' ')+' L'+L+' 80')+'<rect x="'+L+'" y="54" width="64" height="52" rx="8" fill="'+amber+'"/>'+line(54,109,500,109,ice,2)+txt(280,139,id===38?'Stored energy '+fmt(.5*b*(x/1000)**2)+' J':id===56?'Released from rest':id===57?'Relative amplitude '+fmt(y):'Period '+fmt(y)+' s · schematic')
}}
else if(id===70||id===69){
let ratio=id===70?y/6:min(1,y/100),gap=id===69?15+20*x:45
for(let j of [-1,1]){
let X=170+j*gap/2
s+=line(X,20,X,139,ice,5)+line(X,80,170+j*115,80,ice)
for(let h=0;h<round(8*ratio);h++)s+=txt(X+j*13,35+14*h,j<0?'+':'−')}
s+=line(300,70,490,70,'#355661',14)+line(300,70,300+190*ratio,70,mint,14)+txt(395,107,id===70?'τ = '+fmt(b*c/1000)+' s · '+fmt(100*ratio)+'% of 6 V':'Scale up to 100 pF')
}
else if(id===66||id===67||id===63||id===65){
let left=id<66?280:78,right=482
for(let h=20;h<156;h+=28)for(let k=22;k<550;k+=32){
let d1=Math.hypot(k-left,h-80),d2=Math.hypot(k-right,h-80)
if(d1<32||id>=66&&d2<32)continue
let a=id<66?-b:b,v=id<66?0:c
let U=a*(k-left)/d1**3+v*(k-right)/d2**3,V=(h-80)*(a/d1**3+v/d2**3),norm=Math.hypot(U,V)
if(norm)s+=arrow(k-7*U/norm,h-7*V/norm,k+7*U/norm,h+7*V/norm,'#498b92')}
if(id>=66){s+=dot(78,80,19,b>=0?amber:mint)+dot(482,80,19,c>=0?amber:mint)+dot(78+404*x,80,6,ice)+txt(78,122,fmt(b)+' nC')+txt(482,122,fmt(c)+' nC')}
else s+=dot(280,80,19)+dot(280+19*x*(id===65?.65:1),80,5,ice)
s+=txt(280,151,'Field direction only')
}
else if(id===64||id===50||id===72||id===51){
let r=id===64?12+x*.95:id===50?22+4*b:id===72?16+2.5*x/b:54
let angle=id===51?(90-x)*D:2*p*phase,X=205+r*cos(angle),Y=80+r*sin(angle)
s='<circle cx="205" cy="80" r="'+r+'" fill="none" stroke="#4e8791"/>'+dot(205,80,id===64?10:3,ice)+dot(X,Y,6)+arrow(X,Y,205,80)+arrow(X,Y,X-27*sin(angle),Y+27*cos(angle),amber)+txt(407,65,'Inward direction')+txt(407,96,'Velocity tangent')
}
else if(id===10){
let cut=b/.00413567
s=line(218,20,218,140,ice,8)
for(let k=0;k<round(c);k++)s+=arrow(65,26+12*k,203,26+12*k,'hsl('+min(270,max(0,(x-400)*.72))+' 84% 65%)')
if(y>0)for(let k=0;k<round(c);k++)s+=dot(245+(k%3)*12+30*y,26+k*12,4,mint)
s+=txt(390,150,'Threshold '+fmt(cut)+' THz')
}
else if(id===28||id===30||id===31||id===33||id===37){
let pos=id===28?y:id===30?6*x+b*x*x/2:id===31?0:id===37?x:y
let X=265+190*Math.tanh(pos/60)
s=line(32,110,528,110,ice,2)+'<rect x="'+(X-26)+'" y="64" width="52" height="36" rx="7" fill="'+amber+'"/>'+dot(X-15,103,7,ice)+dot(X+15,103,7,ice)
if(id===31){if(x)s+=arrow(X+26,80,X+26+2*x,80);if(c)s+=arrow(X-26,80,X-26-2*c,80,amber);s+=txt(280,142,'Net force '+fmt(x-c)+' N')}
else s+=txt(280,142,id===33?'Speed indicator · '+fmt(y)+' m/s':'Position '+fmt(pos)+' m')}
else return false
$('scene').style.display='block';$('scene').innerHTML=s;return true
}
document.addEventListener?.('visibilitychange',()=>{if(document.hidden&&(run||animating))stop()})

// Prediction questions use two snapshots and vary one input only.
let review={},challengeIndex=0
try{const q=JSON.parse(localStorage.phyLabReview||'{}');if(q&&typeof q==='object'&&!Array.isArray(q))review=q}catch{}
function scheduleReview(id,success){
 const old=review[id],now=Date.now()
 if(!success)review[id]={due:now,level:0}
 else if(!old||old.due<=now){
 const level=Math.min(4,(old?.level||0)+1)
 review[id]={level,due:now+[0,1,3,7,14][level]*86400000}
 }
 try{localStorage.phyLabReview=JSON.stringify(review)}catch{}
 return success?'Review on '+new Date(review[id].due).toLocaleDateString('en-GB',{day:'numeric',month:'short'})+'.':'Added to Review due.'
}
function due(l){return review[l.id]?.due<=Date.now()}
function reviewHome(){
 let n=labs.filter(due).length
 $('due').hidden=!n;$('due').textContent='Review due · '+n
 $('due').onclick=()=>{$('course').selectedIndex=7;$('subject').selectedIndex=0;$('search').value='';list()}
}
function trial(l,base,selected,n){
 let initial=l.fn(...base)
 if(!finite(initial)){base=l.inputs.map(u=>u.val);initial=l.fn(...base)}
 let pool=[]
 for(let k=0;k<l.inputs.length;k++){
 let i=(selected+k)%l.inputs.length,u=l.inputs[i]
 for(let f of [.5,.25,.75,1,0,.1,.9]){
 let x=+(u.lo+round(f*(u.hi-u.lo)/u.step)*u.step).toPrecision(12)
 if(x===base[i]||pool.some(p=>p.i===i&&p.x===x))continue
 let v=base.slice();v[i]=x;let end=l.fn(...v)
 if(!finite(end))continue
 let A=+fmt(initial),B=+fmt(end)
 if(A!==B&&abs(A-B)<1e-11)continue
 let ans=A===B?1:B>A?0:2
 pool.push({i,x,v,base,initial,end,ans})
 }}
 let useful=pool.filter(p=>p.ans!==1)
 if(!useful.length&&base.some((x,j)=>x!==l.inputs[j].val))return trial(l,l.inputs.map(u=>u.val),selected,n)
 let items=n%4===3&&pool.some(p=>p.ans===1)?pool.filter(p=>p.ans===1):useful.length?useful:pool
 return items[n%items.length]
}
function prediction(l){
 stop()
 let t=trial(l,vals.slice(),axis,challengeIndex++),box=$('predictBody')
 if(!t){box.textContent='Reset the controls to try a prediction.';return}
 let names=['Higher','Unchanged','Lower'],u=l.inputs[t.i]
 box.innerHTML='<p>Predict how the <b>'+l.out+'</b> reading changes when you adjust one control. Compare signed values.</p><div class="given">'+l.inputs.map((m,i)=>'<span>'+m.label+' <b>'+fmt(t.base[i])+(i===t.i?' → '+fmt(t.x):'')+'</b></span>').join('')+'</div><nav>'+names.map((w,k)=>'<button id="pick'+k+'">'+w+'</button>').join('')+'</nav><div id="predicted" role="status"></div><button id="another">Another prediction</button>'
 $('another').onclick=()=>prediction(l)
 names.forEach((w,j)=>$('pick'+j).onclick=()=>{
 let right=j===t.ans
 names.forEach((_,i)=>$('pick'+i).disabled=true)
 $('predicted').innerHTML='<div class="insight"><b>'+(right?'Correct':'You chose '+w.toLowerCase()+'. The result is '+names[t.ans].toLowerCase())+'</b><h3>'+l.out+'　'+fmt(t.initial)+' → '+fmt(t.end)+'</h3><p>'+reasoning(l,t.v,t.end).why+'</p><small>'+scheduleReview(l.id,right)+'</small></div><nav><button id="applyTrial" class="go">Show final settings</button><button id="explainTrial">Work through it</button></nav>'
 function apply(){stop();unpin();axis=t.i;$('axis').selectedIndex=axis;vals=t.v.slice();draw();book()}
 $('applyTrial').onclick=()=>{apply();$('predict').open=false;$('plot').focus()}
 $('explainTrial').onclick=()=>{apply();$('usePoint').click();$('solution').scrollIntoView?.({block:'center'})}
 })
}
function study(l){
 $('predict').ontoggle=()=>{if(current===l&&$('predict').open&&!$('predictBody').textContent)prediction(l)}
 $('reviewLater').onclick=()=>{$('reviewNote').textContent=scheduleReview(l.id,false)}
 $('fitSource').onchange=()=>{draw();book()}
}
function activeRows(rows){
 let source=$('fitSource').value||'Auto'
 return source==='Auto'?rows:rows.filter(r=>r.at(-1)===source)
}
function matched(rows,index){
 return rows.filter(r=>vals.every((v,j)=>index===j||abs(r[j]-v)<1e-8))
}
function fitRows(rows,index){
 let subset=matched(activeRows(rows),index)
 return $('fitSource').value==='Auto'&&subset.some(r=>r.at(-1)==='Observed')?subset.filter(r=>r.at(-1)==='Observed'):subset
}
function repeatGroups(rows,index){
 let groups=new Map()
 for(let r of rows){
 let key=r[index],g=groups.get(key)||[]
 g.push(r);groups.set(key,g)
 }
 return [...groups].sort(([a],[b])=>a-b).map(([x,g])=>{
 let data=g.map(r=>r.at(-2)),avg=data.reduce((s,v)=>s+v,0)/g.length
 return {x,avg,n:g.length,half:(max(...data)-min(...data))/2,row:[...g[0].slice(0,-2),avg,g[0].at(-1)]}
 })
}
function dataSummary(rows){
 let matching=matched(rows,axis).filter(r=>r.at(-1)==='Observed'),groups=repeatGroups(matching,axis)
 let repeated=groups.filter(r=>r.n>=2)
 $('repeatReport').innerHTML=repeated.length?'<h3>Repeat measurements</h3><small>Observed readings only, at matching settings. Half the range estimates scatter. It excludes calibration and instrument uncertainty.</small><div class="scroll"><table><tr><th>'+current.inputs[axis].label+'</th><th>Trials</th><th>Mean · '+current.out+'</th><th>± half-range</th><th>Relative</th></tr>'+repeated.map(r=>'<tr><td>'+fmt(r.x)+'</td><td>'+r.n+'</td><td>'+fmt(r.avg)+'</td><td>'+fmt(r.half)+'</td><td>'+(r.avg?fmt(100*r.half/abs(r.avg))+'%':'—')+'</td></tr>').join('')+'</table></div>':'<small>Save at least two observations at identical settings to compare their mean and half-range.</small>'
}
function observationMark(x,y){
return '<rect x="'+(x-5)+'" y="'+(y-5)+'" width="10" height="10" fill="#e45757" stroke="#732638" stroke-width="1.2"/>'
}
function bars(groups,c){
 let {lo,hi,high,low}=c
 return groups.filter(g=>g.n>1).map(g=>{
 let x=86+448*(g.x-lo)/(hi-lo),y=225-192*(g.avg-low)/(high-low),h=192*g.half/(high-low),color='#cf5662'
 return line(x,y-h,x,y+h,color,2)+line(x-7,y-h,x+7,y-h,color,2)+line(x-7,y+h,x+7,y+h,color,2)+dot(x,y,3,'#bf3344')
 }).join('')
}

window.onhashchange=route;route()

