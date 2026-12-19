const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(require('path').join(__dirname,'index.html'),'utf8');
const script=html.match(/<script id="lab-script">([\s\S]*?)<\/script>/)[1];
class El{
 constructor(id=''){this.id=id;this.children=[];this.style={};this.dataset={};this.classList={toggle(){}};this.textContent='';this.value='';this._innerHTML='';this.nodes={}}
 set innerHTML(v){this._innerHTML=v;this.children=[];this.nodes={};}
 get innerHTML(){return this._innerHTML}
 appendChild(el){this.children.push(el)}
 setAttribute(){}
 querySelector(s){return this.nodes[s]??=new El()}
 getBoundingClientRect(){return {width:360,height:220,top:300}}
 getContext(){return new Proxy({},{get:(t,k)=>t[k]||(()=>{}),set:(t,k,v)=>(t[k]=v,true)})}
 getAttribute(){return '#intro'}
}
const all={};for(const m of html.matchAll(/id="([^"]+)"/g)){assert(!all[m[1]],'duplicate id '+m[1]);all[m[1]]=new El(m[1])}
for(const m of html.matchAll(/<input[^>]+id="([^"]+)"[^>]+value="([^"]+)"[^>]*>/g))all[m[1]].value=m[2];
all.viMode.value='optimal';all.pgBaseline.value='value';const buttons=Array.from({length:4},(_,i)=>{let el=new El();el.dataset.move=i;return el});
let seed=1337; const math=Object.create(Math); math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const ctx=vm.createContext({document:{getElementById:id=>{assert(all[id],'Missing ID '+id);return all[id]},createElement:()=>new El(),querySelectorAll:s=>s==='[data-move]'?buttons:[],querySelector:()=>new El(),documentElement:{scrollHeight:2000,dataset:{theme:"light"}}},window:{devicePixelRatio:1,scrollY:0,innerHeight:800,addEventListener(){}},setInterval:()=>1,clearInterval(){},console,assert,Math:math});
vm.runInContext(script,ctx);
vm.runInContext(`
assert.equal($('manualGrid').children.length,25);
assert.equal($('valueGrid').children.length,25);
assert.equal($('qGrid').children.length,25);
[1,1,1,1,0,0,0,0].forEach(manualMove);
assert.equal(mPos,GOAL);assert.equal(mScore,3);assert.equal(mSteps,8);
$('manualReset').onclick();assert.equal(mPos,START);
assert.equal(transition(0,0).s,0);assert.equal(transition(9,0).r,10);
assert.deepEqual(actionValues(9,Array(25).fill(0),.9,0)[0],10);
viSweep();assert.equal(V[9],10);assert.equal(V[GOAL],0);
for(let i=0;i<100;i++)viSweep();assert.equal(viResidual.at(-1),0);assert(Math.abs(V[START] - (-((1-.9**7)/.1)+.9**7*10))<1e-8);
$('viMode').value='random';viReset();viSweep();assert.equal(V[9],(10-1-1-1)/4);
$('viMode').value='optimal';$('viSlip').value='.3';viReset();for(let i=0;i<150;i++)viSweep();assert(viResidual.at(-1)<.001);
for(let i=0;i<300;i++)trainEpisode();qDraw();assert.equal(episodes,300);assert(goals>0);assert(qReturns.every(Number.isFinite));
$('qReset').onclick();assert.equal(episodes,0);assert.equal(Q[START][0],0);
$('sampleBtn').onclick();assert.equal(samples,100);assert(Number.isFinite(sampleSum));
$('sampleReset').onclick();assert.equal(samples,0);
for(let i=0;i<quiz.length;i++){const q=quiz[qi];$('quizOptions').children[q.correct].onclick();$('quizNext').onclick()};assert.equal(qs,quiz.length);
assert.equal(bandit(0).J,5.5);assert.equal(bandit(0).grad,.75);
const oldPg=val('pgTheta');pgStep(false);assert(val('pgTheta')>oldPg);assert(pgN===1);assert(Number.isFinite(bandit(val('pgTheta')).J));
pgStep(true);assert(pgN===2);assert(Number.isFinite(pgLast));$('pgReset').onclick();assert.equal(pgN,0);assert.equal(val('pgTheta'),0);
$('themeToggle').onclick();assert.equal(document.documentElement.dataset.theme,'dark');$('themeToggle').onclick();assert.equal(document.documentElement.dataset.theme,'light');
console.log('PASS: initialization, controls, deterministic movement, Bellman optimality and uniform-policy evaluation, stochastic contraction, Q-learning training/reset, sampling, full quiz, exact and sampled policy gradients, and theme switching.');`,ctx);

assert((html.match(/annotation encoding="application\/x-tex"/g)||[]).length>=100,'Expected rendered LaTeX math expressions');

const near=(x,y)=>assert(Math.abs(x-y)<1e-8, x+' vs '+y);
ctx.near=near;
vm.runInContext(`
near(nStep([-1,-1,-1,10],2,6,.9).target,2.96);
near(nStep([-1,-1,-1,10],4,999,.9).target,4.58);
near(nStep([-1,-1,-1,10],4,999,1).target,7);
for (const p of [0,.15,.5,.95,1]) for (const g of [0,.9,.99]) {
  let {rho,seq,exact}=chainSeries(p,g),a=0,b=0;
  for (let i=1;i<=20;i++){
    [a,b]=[1+g*(p*a+(1-p)*b),-1+g*(p*b+(1-p)*a)];
    near(seq[i],a);near(seq[i]-exact,-Math.pow(rho,i)*exact)
  }
}
assert.equal(quiz.length,16);assert.equal(lectures.length,20);
lectures.forEach(([id,n,title,section])=>{assert(id.length===11);assert($(section))});
`,ctx);
const embedded=html.split('<script>').find(s=>s.includes('KaTeX parse error')&&s.length>100000).split('</script>')[0];
const kctx=vm.createContext({});vm.runInContext(embedded,kctx);
ctx.katex={render:(expr,box,opts)=>{box.innerHTML=kctx.katex.renderToString(expr,opts)}};
vm.runInContext(`
for(let i=0;i<5;i++)explain(i);
labTex.forEach(t=>tex('labMath',t));
for(let i=1;i<=4;i++){$('steps').value=i;stepDraw()}
for(const v of [8,2,-3]){chosenNext=v;compareDraw()}
for(const p of [0,.65,1]){$('pAction').value=p;courier();numericBell();chainDraw()}
`,ctx);
console.log('PASS: embedded math renderer, n-step targets, code equations, SARSA, Bellman substitutions and spectral analysis.');
const engine=html.match(/id="python-engine">([^<]*)</)[1];
const source=require('node:zlib').gunzipSync(Buffer.from(engine,'base64')).toString();
const labs=JSON.parse(html.match(/id="challenges" type="application\/json">([^<]*)</)[1]);
assert.deepStrictEqual(labs,require('./labs.json'));
const runPy=async(code,tests)=>{
 let result;
 const env=vm.createContext({setTimeout,clearTimeout,console,importScripts(){},addEventListener(){},postMessage:v=>result=v});
 env.self=env;vm.runInContext(source,env);await env.onmessage({data:{code,tests}});
 return result;
};
(async()=>{
 for(const {title,starter,solution,tests} of labs){
   const example=await runPy(solution,tests),initial=await runPy(starter,tests);
   assert(!example.error,example.error);assert(!initial.error,initial.error);
   assert(example.results.every(x=>x.pass),title);assert(initial.results.some(x=>!x.pass),title);
 }
 assert((await runPy('bad syntax',[])).error);
 console.log('PASS: all '+labs.length+' Python starters, solutions, 44 numerical checks and error handling.');
})().catch(e=>{console.error(e);process.exitCode=1});

// Physics experiments. Compare analytical results to independent constructions.
vm.runInContext(`
for (const p of [0,.25,.75,1]) for(const q of [.5,.8,1])for(const first of [-1,0,1]){
 const model=walkModel(p,q,first);
 model.layers.forEach(layer=>near(layer.reduce((a,b)=>a+b,0),1));
 near(model.layers[4].reduce((s,v,i)=>s+v*(2*i-4),0),model.mean);
 near(p*walkModel(p,q,1).mean+(1-p)*walkModel(p,q,-1).mean,walkModel(p,q,0).mean)
}
for (const gap of [-6,0,1,6]) for(const temp of [.1,1.5,6]){
 const m=gibbsModel(gap,temp),h=1e-5;
 near(m.p+m.r,1);near(m.soft,m.reward+m.bonus);
 near((gibbsModel(gap+h,temp).soft-gibbsModel(gap-h,temp).soft)/(2*h),m.p);
 near((gibbsModel(gap+h,temp).p-gibbsModel(gap-h,temp).p)/(2*h),m.response)
}
for(const n of [0,1,4,90])for(const g of [0,.5,.92,.995]){
 const {pulse,values:v,mass}=heatModel(n,g);
 near(pulse.reduce((s,x)=>s+x,0),1);near(mass.reduce((s,x)=>s+x,0),1);
 v.forEach((x,i)=>near(x,Number(i===7)+g*(x/2+(v[(i+1)%15]+v[(i+14)%15])/4)));
}
near(heatModel(4,.92).pulse[9],.109375);
for(const c of [.25,1,5])for(const D of [0,.4,.8])for(const rho of [.1,.5,2]){
 const {k,cost,width,moments}=trapModel(c,D,rho);
 near(k,trapModel(c,0,rho).k);near(k*k+rho*k,1/c);
 near(rho*cost,.5*(1+c*k*k)-k*k*c+D*c*k);
 near(width*width*k,D);near(moments(0).sd,0);near(moments(0).mean,1);
}
drawPhysics();sampleWalk();assert.equal(walkTrials,500);resetWalk();near(walkTrials,0);
assert.equal(new Set(playlistOrder).size,20);
assert.equal(new Set(lectures.map(l=>l[0])).size,20);
playlistOrder.forEach(i=>assert(lectures[i]));
`,ctx);
assert.equal(labs.length,11);
console.log('PASS: path probabilities, Gibbs response, lattice Green function, feedback control and 20 lecture mappings.');

