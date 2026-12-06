const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const storage=new Map(),events={}; const el={innerHTML:'',querySelector:()=>null,addEventListener:(k,f)=>events[k]=f};
const win={scrollTo(){},matchMedia:()=>({matches:true})};
const c=vm.createContext({document:{querySelector:()=>el},window:win,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},URL,URLSearchParams,scrollY:0,setTimeout,clearTimeout});
vm.runInContext(fs.readFileSync('dist/videos.js','utf8')+'\n'+fs.readFileSync('dist/app.js','utf8'),c);
const run=s=>vm.runInContext(s,c);
assert.match(el.innerHTML,/splash/);
run("clearTimeout(bootTimer);show('intro')");assert.match(el.innerHTML,/건너뛰기/);
const fire=(act,extra={})=>events.click({target:{closest:()=>({dataset:{act,...extra}})}});
fire('intro-next');assert.match(el.innerHTML,/시작하기/);
fire('home');assert.match(el.innerHTML,/오늘 볼 영상 고르기/);
assert.equal(JSON.parse(storage.get('kkoma-draft1-prefs')).seen,true);
const counts=run("JSON.stringify([all.length,all.filter(v=>v.language==='en').length])");
for(const age of ['0~12개월','12~24개월','24~36개월','36~48개월','48개월 이상','']){
 for(const theme of JSON.parse(run('JSON.stringify(Object.keys(themes))'))){
  run('prefs.age='+JSON.stringify(age)+';selectedTheme='+JSON.stringify(theme));
  assert.ok(run('results().length')>=10);
  assert.equal(run("results().some(v=>v.language==='en')"),false);
 }
}
run("prefs.age='12~24개월';selectedTheme='동요·율동'");
fire('recommend');assert.equal((el.innerHTML.match(/class="card"/g)||[]).length,6);
const ids=JSON.parse(run("JSON.stringify(results().slice(0,4).map(v=>v.id))"));
ids.forEach(id=>fire('add',{id}));assert.equal(run('queue.length'),3);assert.match(el.innerHTML,/세 편을 담았어요/);
assert.equal(run('total()'),run('queue[0].durationSeconds+queue[1].durationSeconds+queue[2].durationSeconds'));
fire('list'); fire('move-up',{i:'1'});assert.equal(run('queue[0].id'),ids[1]);
fire('add',{id:ids[2]});assert.equal(run('queue.length'),2);
run('prefs.en=true');assert.ok(run("results().slice(0,6).some(v=>v.language==='en')"));
run("session=queue.slice();at=session.length-1;completed=1;advance()");
assert.match(el.innerHTML,/오늘은 여기까지/);assert.match(el.innerHTML,/끝까지 본 영상 1편/);
assert.equal(run('queue.length'),0);
console.log('PASS: splash, intro, home, catalog '+counts+', age/topic filters, English opt-in, six cards, cap, total, reorder, removal, end-state');
