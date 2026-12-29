const {JSDOM,VirtualConsole}=require('jsdom'),fs=require('fs'),assert=require('node:assert/strict')
let errors=[],vc=new VirtualConsole().on('jsdomError',e=>errors.push(e.message))
function load(html){
const {window:w}=new JSDOM(html,{url:'https://example.org/',runScripts:'dangerously',virtualConsole:vc,pretendToBeVisual:true,beforeParse(w){w.scrollTo=()=>{};w.URL.createObjectURL=()=> 'blob:atlas';w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){}}})
return w}
let html=fs.readFileSync('../AymansPhyLab.html','utf8'),w=load(html),q=id=>w.document.getElementById(id),all=s=>[...w.document.querySelectorAll(s)],click=id=>q(id).click(),ev=(id,t)=>q(id).dispatchEvent(new w.Event(t)),go=n=>{w.history.replaceState({},'','/#'+n);w.route()}
assert.deepEqual(errors,[])
assert.equal(all('.tile').length,102)
for(const [id,initial,other] of [[39,'Series','Parallel'],[45,'Parallel','Series']]){
 go(id)
 const start=q('i2').value
 for(const value of [1-start,+start,1-start]){
  q('i2').value=value;ev('i2','input')
  assert.equal(q('equation').textContent.split(' ')[0],value===+start?initial:other)
 }
 click('reset')
 assert.equal(q('equation').textContent.split(' ')[0],initial)
}
for(let i=1;i<=102;i++){
go(i);let l=w.eval('current')
for(let h=0;h<5;h++){
const t=w.trial(l,l.inputs.map(u=>u.val),0,h)
assert(t&&t.v.filter((x,j)=>x!==t.base[j]).length===1,l.title)
assert.equal(t.ans,Math.sign(Number(w.eval('fmt')(t.initial))-Number(w.eval('fmt')(t.end)))+1,l.title)
}
w.prediction(l)
assert(q('pick0'),l.title)
click('pick1');assert(q('predicted').textContent.length>20)
assert(q('pick2').disabled)
click('explainTrial');assert.equal(q('result').textContent,q('solutionValue').textContent,l.title)
click('reset')
assert.equal(q('result').innerHTML,w.eval('fmt')(l.fn(...l.inputs.map(u=>u.val))),l.title)
for(let j=0;j<l.inputs.length;j++){
let u=l.inputs[j]
q('axis').selectedIndex=j;ev('axis','change')
for(let val of [u.lo,u.hi,u.val]){
q('i'+j).value=val;ev('i'+j,'input')
assert.equal(+q('o'+j).value,val,l.title)
assert(q('nowWhy').textContent.length>10,l.title)
if(!q('usePoint').disabled){
click('usePoint')
assert.equal(all('#worked .steps>div').length,3)
assert.equal(all('#worked .marks p').length,2)
assert(!/NaN|Infinity|undefined|@[a-e]/.test(q('worked').textContent+q('nowWhy').textContent),l.title+q('worked').textContent)
assert(Math.abs(+q('solutionValue').textContent-Number(q('result').textContent))<1e-10,l.title)
}
assert(!/NaN|undefined|Infinity/.test(q('plot').innerHTML+q('scene').innerHTML),l.title)
}
q('o'+j).value=u.lo;ev('o'+j,'change');assert.equal(+q('i'+j).value,u.lo,l.title)
click('reset')
}
if(q('motionPlay')){click('motionPlay');click('motionPlay')}click('pin');click('pin');click('star');click('finish')
click('record');assert.equal(q('qty').textContent,'1 reading')
q('measured').value=1;click('save');click('csv');click('exportGraph');click('undo')
click('newq');q('answer').value=q('solutionValue').textContent;click('check')
assert(q('feedback').textContent.startsWith('1 / 1'),l.title+q('worked').textContent)
click('play');w.tick(w.performance.now()+500);click('play')
assert.deepEqual(errors,[],l.title+errors.join())
}
go('');q('course').selectedIndex=6;ev('course','input');assert.equal(all('.tile').length,102)
click('clear');q('course').selectedIndex=4;ev('course','input');assert.equal(all('.tile').length,15)
click('clear');q('search').value='29';ev('search','input');assert.equal(all('.tile').length,1)
go(33);click('reset');q('o0').value=5.3;ev('o0','change');click('usePoint')
assert.equal(q('solutionValue').textContent,'34.428')
let frozen=q('worked').textContent,live=q('nowWhy').textContent
assert(frozen.includes('tanh')&&live.includes('drag'))
q('o0').value=8;ev('o0','change')
assert.equal(q('worked').textContent,frozen);assert.notEqual(q('nowWhy').textContent,live)
go(70);click('reset');click('undo')
for(let t of [0,1,2,3,4]){
 q('o0').value=t;ev('o0','change');click('record')
}
assert(q('analysisPlot').textContent.includes('RC ≈ 2 s'))
click('pin');q('o1').value=20;ev('o1','change')
assert(q('plot').innerHTML.includes('#d78226'))
assert(!q('analysisPlot').textContent.includes('RC ≈ 2 s'))
go('');go(70);assert.equal(+q('o1').value,20)
assert.equal(q('qty').textContent,'5 readings')
go(48);click('reset');click('record')
for(let v of [2.2,2.4,2.6]){q('measured').value=v;click('save')}
assert(q('repeatReport').textContent.includes('0.2'))
assert.equal(all('#plot rect').length,3)
q('o0').value=.8;ev('o0','change')
q('measured').value=1.8;click('save')
assert(q('analysisPlot').textContent.includes('1.5 Ω'),q('analysisPlot').textContent)
q('fitSource').value='Model';ev('fitSource','change')
assert(!q('analysisPlot').textContent.includes('1.5 Ω'))
click('reviewLater');go('');assert(!q('due').hidden);click('due')
assert(all('.tile').some(x=>x.getAttribute('href')==='#48'))
go(48);q('answer').value=q('solutionValue').textContent;click('check')
assert(!w.due(w.eval('current')))
go(38);assert.equal(all('a').find(a=>a.textContent.includes('draggable')).href,'blob:atlas')
w.close()
w=load(fs.readFileSync('spring.html','utf8'))
for(let i=0;i<3;i++){w.mode(i);w.defaults();if(i!==1){click('record');click('undo')}else for(let j=0;j<4;j++){q('trace').selectedIndex=j;ev('trace','change');assert(!/NaN/.test(q('graph').innerHTML))}}
w.mode(2)
for(const [mass,amp] of [[250,10],[300,30]]){
 q('s0').value=mass;q('s2').value=amp;w.restart();click('record')
}
assert.equal(w.eval('heads[2][6]'),'Amplitude (mm)')
assert.equal(w.eval('rows[2].map(r=>r[6]).join()'),'10,30')
assert.match(q('fit').textContent,/different amplitudes/)
assert.deepEqual(errors,[]);w.close()
console.log('All 102 DOM workflows, filters, embedded link and Spring modes passed.')



