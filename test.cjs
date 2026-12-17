const fs=require('fs'),assert=require('assert')
let elements={}
global.document={getElementById:id=>elements[id]??={setAttribute(){},insertAdjacentHTML(){},add(){},style:{},value:'',innerHTML:'',selectedIndex:0,open:false},body:{classList:{toggle(){}}}}
global.window=global;global.location={hash:''};global.Option=class{};global.scrollTo=()=>{}
let src=['models','app'].map(n=>fs.readFileSync('./'+n+'.js','utf8')).join('\n')
eval(src+`
assert.equal(labs.length,102)
let n=0
for(let l of labs){
location.hash='#'+l.id;route();assert(finite(l.fn(...vals)),l.title)
$('record').onclick();assert.equal(records[l.id].length,1)
for(let [i,u] of l.inputs.entries()){
 assert(abs((u.val-u.lo)/u.step-round((u.val-u.lo)/u.step))<1e-6,l.title);axis=i
 for(let x of [u.lo,u.val,u.hi]){
 vals[i]=x;draw();n++;if(l.rp&&finite(l.fn(...vals))){save(l.fn(...vals),"Model");assert(!/NaN|Infinity|undefined/.test($("analysisPlot").innerHTML),l.title)}
 for(let id of ['scene','plot','mark'])assert(!/NaN|Infinity|undefined/.test($(id).innerHTML),l.title+' '+id)
 }
 vals[i]=u.val
}
}
console.log(n+' parameter tests')
for(let [id,inputs,expected] of [[1,[12,6],12.6],[19,[1,4,1],31.6228],[20,[.4,550,2],2.75],[29,[.5,20,90],20.38736],[40,[20,2,.6,200],.707355],[44,[1,.4,490],3.8993],[48,[.4,3,.6],2.76],[52,[.3,30],.628318],[53,[1,9.81],2.00607],[59,[25,300],99.768],[64,[42.16,1],23.93],[70,[2,10,200,0],2.20727],[73,[2,50,10],10],[81,[40,3],9.25],[100,[1,9.81],.45152],[101,[300,100],24.942],[102,[0,10,100],.314159]]){
let got=labs[id-1].fn(...inputs);assert(abs(got-expected)<.001*expected,id+' '+got)}
console.log('17 reference cases passed')
// Independent simple cases and known limits. Numbers are in the displayed units.
const cases=[
[[5,3],5.3],[[1,25,.02],1.23],[[10,1],10],[[2,10,2],7],[[7,2,0],12],
[[2,2,1],1],[[1,0],0],[[0,1],2/3],[[1.022,0],0],[[100,5,7],0],
[[3,2],656.4],[[656,0],1],[[100,0],122.64],[[1,0],1],[[.25,1,4,0],4],
[[90,1],2],[[180,5,5],0],[[.5,2,0],0],[[1,9,1],47.43416],[[.5,500,1],1],
[[500,1000,1],30],[[0,100,550],1],[[30,1,1],30],[[2,1],30],[[0,1,1.4],5],
[[90,100],0],[[180,10],-10],[[2,10,-5],10],[[0,20,45],0],[[3,-2,1],0],
[[45,5,20],5],[[45,1],0],[[0,60,.3],0],[[1,10,5],0],[[10,1,1,1],0],
[[100,200],10],[[5,12,3],20],[[100,50],5],[[20,20,0],10],[[10,1,1,100],.127324],
[[.1,0],100],[[6,10,10,1,1],1.2],[[.75,0],75],[[1,1,100],.127324],[[10,10,1],5],
[[10,10,10],5],[[25,100,1],2.5],[[0,4,.5],4],[[3,10],90],[[4,2,3],24],
[[0,10,2],59.81],[[1,100],.628319],[[1,10],1.98692],[[180,5],-5],[[90,10,20],100],
[[0,1],5],[[0,2,.3],1],[[300,30],83.14],[[30,300],83.14],[[100,10,1,1000],1],
[[42,1],0],[[300,2],1934.24],[[1,1],9.81],[[6.6,1],1.4823],[[1,1],-62.56],
[[.5,1,1],0],[[.5,1,-1],0],[[10,100,10],-.8794],[[1,10,1],8.854],[[0,5,100,1],0],
[[2,-1],-10],[[10,1],56.86],[[4,100,10],40],[[0,20,1],0],[[10,50,50],0],
[[100,50,6],12],[[22.752,5],90],[[0,0],100],[[0,5,1],500],[[5,5,400],200],
[[10,5],105],[[8,8],0],[[4],7.07],[[.1],93.15],[[1000,20],50],
[[5772,2],4],[[500],0],[[3000],966],[[100,1500],75],[[1,1],36.78794],
[[2],-.5],[[10,4],200],[[50,5],10],[[600,300],50],[[0],0],
[[0,4],4],[[1,1,3],0],[[2,100,1],-12],[[.25,8,3],5],[[.2,10],.2],
[[300,100],24.942],[[90,10,100],0]]
assert.equal(cases.length,102)
for(let [i,[v,expected]] of cases.entries()){
const value=labs[i].fn(...v)
assert(Math.abs(value-expected)<Math.max(.00000001,.0005*Math.abs(expected)),(i+1)+' got '+value+' expected '+expected)
}
for(let [id,v] of [[21,[700,1000,2]],[23,[60,1.5,1]],[24,[1.2,1.4]],[25,[25,2,1.49]],[41,[1,1]]])assert(Number.isNaN(labs[id-1].fn(...v)))
console.log('102 benchmark cases plus 5 out-of-domain cases passed')
`)




