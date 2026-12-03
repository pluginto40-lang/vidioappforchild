const fs=require('fs'),vm=require('vm');const {URL}=require('url');
const html=fs.readFileSync('index.html','utf8');const script=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1].split('// 처음 열 때:')[0];
const ctx=vm.createContext({URL, localStorage:{getItem:()=>null},document:{getElementById:()=>null}});vm.runInContext(fs.readFileSync('videos.js','utf8')+'\n'+script,ctx);
const info=vm.runInContext(`(() => {
const coverage=Object.fromEntries(Object.keys(AGES).map(age=>[age,Object.fromEntries(Object.values(HELPS).flat().map(cat=>{const r=recommend({age,helps:[cat],problems:[]});return [cat,[r.direct.length,r.related.length]];}))]));
const unique=new Set(Object.values(VIDEOS).flat().map(v=>videoId(v.url)).filter(Boolean));
return {unique:unique.size,coverage,min:Math.min(...Object.values(coverage).flatMap(x=>Object.values(x)).map(x=>x[0]+x[1]))};})()`,ctx);
console.log('unique',info.unique,'min',info.min);
for(const [age, cats] of Object.entries(info.coverage))console.log(age, JSON.stringify(Object.entries(cats).filter(([,n])=>n[0]+n[1]<10)));
const assert = require('node:assert/strict');
assert.ok(info.unique >= 159);
assert.ok(info.min >= 10);
const checks=vm.runInContext(`(() => {
const english='영어 노출, 영어 동요', ko='한국어 단어·말하기';
const all=r=>r.direct.concat(r.related);
const violations=[];
for(const [age, problems] of Object.entries(PROBLEMS)){
  const topics=Object.values(HELPS).flat();
  for(const helps of topics.map(t=>[t]).concat([[ko,english],topics])){
    const r=recommend({age,helps,problems:[]}), videos=all(r);
    if(videos.length<10 || r.related.length*5>videos.length*2 || new Set(videos.map(v=>v.id)).size!==videos.length || (!helps.includes(english)&&videos.some(v=>v.language==='en'))) violations.push([age,helps]);
  }
  for(const problem of Object.keys(problems)){
    const r=recommend({age,helps:[],problems:[problem]});
    if(all(r).length<10 || r.related.length*5>all(r).length*2 || all(r).some(v=>v.language==='en')) violations.push([age,problem]);
  }
}
return {violations, unselected:all(recommend({age:'12~24개월',helps:[ko],etc:{helps:'영어'}})).some(v=>v.language==='en'),
selected:all(recommend({age:'12~24개월',helps:[english]})).every(v=>v.language==='en')};
})()`,ctx);
assert.equal(checks.violations.length,0,JSON.stringify(checks.violations));
assert.equal(checks.unselected,false);
assert.equal(checks.selected,true);
console.log('Recommendations: 96 topic/age cases, 32 problem/age cases and mixed selections passed.');
const videoAudit=vm.runInContext(`(() => {
 const invalid=[], byLanguage={ko:new Set(),en:new Set()};
 for(const [category, videos] of Object.entries(VIDEOS)){
  for(const video of videos){
   const id=videoId(video.url);
   const lang=video.language;
   if(!id || !(lang in byLanguage) || (lang==='en')!==(category==='영어 노출, 영어 동요') || !video.title.trim()
      || !hasVerifiedDuration(video)
      || video.ages && video.ages.some(age=>!(age in AGES))) invalid.push(video.title);
   else byLanguage[lang].add(id);
  }
 }
 return {invalid,ko:byLanguage.ko.size,en:byLanguage.en.size, overlap:[...byLanguage.ko].filter(x=>byLanguage.en.has(x))};
})()`,ctx);
assert.equal(videoAudit.invalid.length,0,JSON.stringify(videoAudit.invalid));
assert.equal(videoAudit.overlap.length,0,JSON.stringify(videoAudit.overlap));
assert.ok(videoAudit.ko>=303&&videoAudit.en>=14);
console.log('Catalog: unique Korean',videoAudit.ko,'unique English',videoAudit.en);

const exactTiming = vm.runInContext(`(() => {
  const cat = "한국어 단어·말하기";
  const missing = [
    {url:"https://www.youtube.com/watch?v=missing0001"},
    {url:"https://www.youtube.com/watch?v=missing0002", durationSeconds:0},
    {url:"https://www.youtube.com/watch?v=missing0003", durationSeconds:1.4},
    {url:"https://www.youtube.com/watch?v=missing0004", durationSeconds:"80"}
  ];
  const before = recommend({age:"12~24개월", helps:[cat]}).direct.length;
  VIDEOS[cat].push(...missing);
  const r = recommend({age:"12~24개월", helps:[cat]});
  VIDEOS[cat].splice(-missing.length);
  return {before, after:r.direct.length, allTimed:r.direct.concat(r.related).every(hasVerifiedDuration),
    partial: selectionSummary([{durationSeconds:80}],3),
    full:selectionSummary([80,65,74].map(durationSeconds=>({durationSeconds})),3)};
})()`,ctx);
assert.equal(exactTiming.after,exactTiming.before);
assert.equal(exactTiming.allTimed,true);
assert.equal(exactTiming.partial,"1/3편 선택 · 현재 1분 20초");
assert.equal(exactTiming.full,"3/3편 선택 · 총 3분 39초");
assert.ok(!html.includes("길이 미확인"));
console.log("Verified durations required for catalog, recommendations, selection and total.");
