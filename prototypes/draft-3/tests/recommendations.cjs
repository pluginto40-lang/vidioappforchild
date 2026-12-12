const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const dist = path.join(__dirname,'../dist');
const app={innerHTML:'',addEventListener(_event,fn){this.click=fn},querySelector(){return null;}};
const context=vm.createContext({console,URL,document:{querySelector:()=>app},window:{matchMedia:()=>({matches:true}),scrollTo(){}},scrollY:0,setTimeout(){},localStorage:{getItem:()=>null,setItem(){}}});
for(const file of ['videos.js','survey.js','review-data.js','app.js'])vm.runInContext(fs.readFileSync(path.join(dist,file),'utf8'),context);
const run=s=>vm.runInContext(s,context);
let min=Infinity,cases=0,short=[],uncovered=[];
for(const [age,options] of Object.entries(run('PROBLEMS'))){
 for(const [kind,labels] of [['problem',Object.keys(options)],['help',Array.from(run('helpOptions'))]]){
  for(const label of labels){
   run(`prefs.age=${JSON.stringify(age)};problems=${JSON.stringify(kind==='problem'?[label]:[])};helps=${JSON.stringify(kind==='help'?[label]:[])}`);
   const {list,uncovered:missing}=run('results()');
   const en=label===run('englishCategory');
   assert.ok(list.every(v=>v.language===(en?'en':'ko')&&v.durationSeconds>0&&v.groups.some(g=>!g.ages?.length||g.ages.includes(age))));
   assert.ok(list.filter(v=>!v.direct).length<=list.length*.4);
   assert.ok(list.every((v,i)=>v.direct||!list.slice(i).some(next=>next.direct)));
   assert.equal(new Set(list.map(v=>v.id)).size,list.length);
   if(!list[0]?.direct||missing.length)uncovered.push([age,label]);
   if(list.length<10)short.push([age,label,list.length]);
   min=Math.min(min,list.length);cases++;
  }
 }
}
assert.equal(cases,128);
run("prefs.age='';problems=[];helps=[]");
const click=(act,i,id)=>app.click({target:{closest:()=>({dataset:{act,i,id}})}});
click('home');click('age',1);click('to-problems');
assert.match(app.innerHTML,/양치·옷 입기를 싫어함/);
assert.doesNotMatch(app.innerHTML,/배변 훈련이 어려움/);
click('problem',3);click('to-helps');click('recommend');
assert.match(app.innerHTML,/우리 아이 맞춤 영상/);
assert.match(app.innerHTML,/맞춤 · 양치·옷 입기를 싫어함/);
assert.ok(run('results().list[0].matches.some(c=>["양치 습관","옷 입기·벗기"].includes(c))'));
assert.ok(run('["양치 습관","옷 입기·벗기"].every(c=>results().list.slice(0,2).some(v=>v.matches.includes(c)))'));
assert.ok(run('results().list.slice(0,2).some(v=>v.matches.includes("옷 입기·벗기")&&v.title.includes("옷 입"))'));
for(const id of run('results().list.slice(0,4).map(v=>v.id)'))click('add',undefined,id);
assert.equal(run('queue.length'),3);
assert.equal(run('total()'),run('queue.reduce((t,v)=>t+v.durationSeconds,0)'));
const previous=run('queue[0].id');
click('move-down',0);assert.equal(run('queue[1].id'),previous);
click('to-problems');click('problem',3);click('problem',2);click('to-helps');click('recommend');
assert.equal(run('queue.length'),0);
assert.match(app.innerHTML,/말이 늦은 것 같아 걱정됨/);
console.log(JSON.stringify({cases,min,short,uncovered},null,2));
