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

assert((html.match(/annotation encoding="application\/x-tex"/g)||[]).length>=75,'Expected rendered LaTeX math expressions');
