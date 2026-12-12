'use strict';
const app=document.querySelector('#app');
const key='kkoma-draft3-prefs';
const ages=Object.keys(AGES);
const map=new Map(), source=Object.entries(VIDEOS);
function ytId(s){try{const u=new URL(s), host=u.hostname.toLowerCase();
 const id=host==='youtu.be'?u.pathname.split('/')[1]:['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(host)?u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1]:null;
 return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:null;}catch{return null;}}
for(const [category,rows] of source)for(const v of rows){
 const id=ytId(v.url);if(!id||!Number.isFinite(v.durationSeconds)||v.durationSeconds<=0)continue;
 const language=v.language==='en'?'en':'ko';
 if(!map.has(id))map.set(id,{...v,id,language,categories:new Set(),groups:[]});
 const item=map.get(id);if(item.language!==language)continue;
 item.categories.add(category);item.groups.push({category,ages:v.ages});
}
const all=[...map.values()];
// 웹 검색 후보는 내용을 확인하기 전까지 숨깁니다. 확인한 뒤 true로 바꾸면 다시 보입니다.
const SHOW_WEB=false;
if(!SHOW_WEB)for(const r of REVIEWED)if(r.status==='near'||r.status==='related'){r.status='guide';r.videos=[];r.ageNote='';}
// 의견 남기기 주소. 비어 있으면 버튼이 보이지 않습니다.
const FEEDBACK_URL='mailto:pluginto40@gmail.com?subject='+encodeURIComponent('꼬마한편 테스트 의견');
const feedback=()=>FEEDBACK_URL?'<p class="foot"><a class="fb" href="'+esc(FEEDBACK_URL)+'" target="_blank" rel="noopener">테스트 의견 남기기</a></p>':'';
for(const r of REVIEWED)for(const v of r.videos)if(!map.has(v.id))map.set(v.id,{title:v.title,id:v.id,durationSeconds:null,language:'ko',web:true,categories:new Set(),groups:[]});
let reviewed=[];
const revItems=kind=>REVIEWED.map((r,i)=>({...r,i})).filter(r=>r.kind===kind&&r.age===prefs.age);
const BADGE={catalog:'추천 영상',near:'웹 검색 후보 · 문항에 가까운 제목 · 내용 미확인',related:'웹 검색 후보 · 간접 관련 · 내용 미확인',guide:'영상 대신 집에서 해 보기'};
const ytLink=id=>'<a class="yt" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener">유튜브에서 보기</a>';
const emptyPrefs={seen:false,age:''};
let prefs={...emptyPrefs};try{const value=JSON.parse(localStorage.getItem(key)||'{}');prefs={seen:value.seen===true,age:ages.includes(value.age)?value.age:''};}catch{}
let page='splash',limit=6,queue=[],expanded=false,note='',session=[],at=0,completed=0,finishReason='',generation=0,apiPromise=null,player=null,playTimer=0,bootTimer=0;
const esc=(s='')=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const fmt=s=>s==null?'길이 미확인':Math.floor(s/60)+'분 '+String(Math.round(s%60)).padStart(2,'0')+'초';
const total=()=>queue.reduce((n,v)=>n+v.durationSeconds,0);
const save=()=>{try{localStorage.setItem(key,JSON.stringify(prefs));}catch{}};
const mark=()=>{prefs.seen=true;save();};
function show(p){page=p;render();window.scrollTo(0,0);const title=app.querySelector('h1');if(title){title.tabIndex=-1;title.focus({preventScroll:true});}}

const englishCategory='영어 노출, 영어 동요';
const initialAnswers=()=>({problems:[],helps:[]});
let {problems,helps}=initialAnswers(), lastQuery='';
const unique=x=>[...new Set(x)];
function results(){
 const links=new Map();
 const attach=(category,reason)=>{if(!links.has(category))links.set(category,[]);links.get(category).push(reason);};
 for(const p of problems)for(const c of (PROBLEMS[prefs.age]?.[p]||[]))attach(c,p);
 for(const c of helps)attach(c,c);
 const direct=[],related=[];
 const sibling=unique(Object.values(HELPS).filter(list=>list.some(c=>links.has(c)&&c!==englishCategory)).flat()).filter(c=>c!==englishCategory);
 for(const v of all){
   if(v.language==='en'&&!links.has(englishCategory))continue;
   if(v.language==='ko'&&links.size===1&&links.has(englishCategory))continue;
   const categories=unique(v.groups.filter(g=>!g.ages?.length||g.ages.includes(prefs.age)).map(g=>g.category));
   const matches=categories.filter(c=>links.has(c));
   if(matches.length)direct.push({...v,reasons:unique(matches.flatMap(c=>links.get(c))),matches,direct:true});
   else if(v.language==='ko'&&categories.some(c=>sibling.includes(c)))related.push({...v,matches:categories.filter(c=>sibling.includes(c)),direct:false});
 }
 direct.sort((a,b)=>b.reasons.length-a.reasons.length||b.matches.length-a.matches.length);
 const seen=new Set(), ranked=[];
 const choices=unique([...problems,...helps]);
 // 여러 고민을 고르면 첫 화면부터 각각에 맞는 영상이 보이도록 섞어요.
 for(const choice of choices){
   if(ranked.some(v=>v.reasons.includes(choice)))continue;
   const video=direct.find(v=>!seen.has(v.id)&&v.reasons.includes(choice));
   if(video){seen.add(video.id);ranked.push(video);}
 }
 // 한 고민이 두 분류에 연결되어도 한쪽 영상만 먼저 몰아서 보여주지 않아요.
 for(const category of links.keys()){
   if(ranked.some(v=>v.matches.includes(category)))continue;
   const candidates=direct.filter(v=>!seen.has(v.id)&&v.matches.includes(category));
   // Broad routines can have this tag; prefer an explicitly titled example when present.
   const hint=category==='옷 입기·벗기'?/옷\s*(?:을\s*)?(?:입|벗)|옷입기/:null;
   const video=(hint&&candidates.find(v=>hint.test(v.title)))||candidates[0];
   if(video){seen.add(video.id);ranked.push(video);}
 }
 ranked.push(...direct.filter(v=>!seen.has(v.id)));
 const extra=Math.min(Math.max(0,10-direct.length),Math.floor(direct.length*2/3));
 const uncovered=choices.filter(choice=>!direct.some(v=>v.reasons.includes(choice)));
 return {list:[...ranked,...related.slice(0,extra)],uncovered};
}
const brand='<div class="brand"><img src="./icon.png" alt="">꼬마한편</div>';
const btn=(name,label,cls='',attr='')=>'<button type="button" data-act="'+name+'" class="'+cls+'" '+attr+'>'+label+'</button>';
const headerBar=(right='',left=brand)=>'<header class="top">'+left+right+'</header>';
const row=(s,label)=>'<div><h2>'+label+'</h2><div class="line">'+s+'</div></div>';
const opt=(kind,list,val)=>list.map((s,i)=>btn(kind,esc(s),'pick','data-i="'+i+'" aria-pressed="'+(s===val)+'"')).join('');
const surveyPick=(action,items,selected)=>items.map(([id,label])=>btn(action,esc(label),'choice','data-i="'+id+'" aria-pressed="'+selected.includes(label)+'"')).join('');
const helpOptions=Object.values(HELPS).flat();
const parentAnswers=()=>unique([...problems,...helps]);
const anyAnswer=()=>parentAnswers().length+reviewed.length;
const revSection=(kind,title)=>{const items=revItems(kind);if(!items.length)return '';const groups=unique(items.map(r=>r.group));return '<section class="survey-group"><h2>'+title+'</h2><p class="muted">더 구체적인 상황이에요. 맞는 영상이 없으면 집에서 해 볼 방법을 알려드려요.</p>'+groups.map(g=>(kind==='help'?'<h3>'+esc(g)+'</h3>':'')+'<div class="choices">'+items.filter(r=>r.group===g).map(r=>btn('rev',esc(r.q),'choice','data-i="'+r.i+'" aria-pressed="'+reviewed.includes(r.i)+'"')).join('')+'</div>').join('')+'</section>';};
function revResults(){if(!reviewed.length)return '';const ids=new Set(queue.map(v=>v.id));return '<section aria-label="검수 항목 결과">'+reviewed.map(i=>REVIEWED[i]).map(r=>'<article class="panel rev"><h2>'+esc(r.q)+'</h2><span class="tag">'+esc(BADGE[r.status])+'</span>'+(r.ageNote?'<p class="muted">'+esc(r.ageNote)+'</p>':'')+r.videos.map(v=>{const m=map.get(v.id);return '<div class="card"><span class="tile" aria-hidden="true">▷</span><div><strong>'+esc(v.title)+'</strong><span class="muted">'+(m?fmt(m.durationSeconds):'길이 미확인')+' · '+(v.src==='web'?'웹 검색':'앱 영상 목록')+'</span>'+ytLink(v.id)+'</div>'+btn('add',ids.has(v.id)?'빼기':'담기','','data-id="'+v.id+'" aria-pressed="'+ids.has(v.id)+'"')+'</div>';}).join('')+'<div class="tip"><strong>부모님이 이렇게 해 보세요</strong><p>'+esc(r.tip)+'</p></div></article>').join('')+'</section>';}
const banner=()=>'<p role="status" class="'+(note?'note':'')+'" id="note">'+esc(note)+'</p>';
function render(){

 if(page==='splash'){app.innerHTML='<div class="center splash"><img src="./icon.png" alt=""><h1>꼬마한편</h1></div>';return;}
 if(page==='intro'){app.innerHTML='<div class="center"><img src="./icon.png" alt=""><span class="tag">꼬마한편 · 처음 오셨군요</span><h1>우리 아이에게 맞는 영상,<br>한 편부터.</h1><p class="desc">영상을 틀어줘야 하는 순간, 아이 나이와 요즘 고민에 맞는 영상을 찾아드려요.</p>'+btn('home','시작하기','primary wide')+btn('home','건너뛰기','ghost wide')+'</div>';return;}
 if(page==='home'){app.innerHTML=headerBar(btn('settings','보호자 설정','ghost'))+'<section class="hero"><span class="tag">꼬마한편 · 테스트 버전</span><h1>우리 아이에게 지금<br>어떤 영상이 맞을까요?</h1><p>요즘 부모님이 느끼는 고민과 아이에게 바라는 변화에 맞춰 영상을 추천해요.</p></section><section class="panel"><span class="tag">1 / 3</span>'+row(opt('age',ages,prefs.age),'아이 나이대')+'<p class="muted">나이대에 맞는 고민을 보여드려요.</p></section><div class="stack">'+btn('to-problems','다음: 요즘 고민','primary wide',prefs.age?'':'disabled')+'</div>'+feedback()+'<p class="foot"><a href="./privacy.html">개인정보 안내</a> · 가입 없이 쓰는 테스트 버전</p>';return;}
 if(page==='problems'){
  const items=Object.keys(PROBLEMS[prefs.age]||{});
  app.innerHTML=headerBar('',btn('back-home','이전','ghost'))+'<span class="tag">2 / 3 · '+esc(prefs.age)+'</span><h1>요즘 어떤 점이<br>가장 힘드세요?</h1><p class="desc">해당하는 항목을 모두 골라주세요.</p><div class="choices">'+surveyPick('problem',items.map((p,i)=>[i,p]),problems)+'</div>'+revSection('problem','조금 더 자세한 고민')+'<div class="stack">'+btn('to-helps',problems.length||reviewed.length?'다음: 바라는 도움':'이 질문 건너뛰기','primary wide')+'</div>';return;
 }
 if(page==='helps'){
  const groups=Object.entries(HELPS).map(([label,items])=>'<section class="survey-group"><h2>'+esc(label)+'</h2><div class="choices">'+surveyPick('help',items.map(h=>[helpOptions.indexOf(h),h]),helps)+'</div></section>').join('');
  app.innerHTML=headerBar('',btn('to-problems','이전','ghost'))+'<span class="tag">3 / 3 · '+esc(prefs.age)+'</span><h1>아이에게 어떤 도움이<br>됐으면 하나요?</h1><p class="desc">여러 개 고를 수 있어요. 영어 영상은 ‘영어 노출, 영어 동요’를 고르면 추천해요.</p>'+groups+revSection('help','조금 더 자세히 바라는 변화')+'<div class="stack">'+btn('recommend','맞춤 영상 보기','primary wide',anyAnswer()?'':'disabled')+'</div>'+(anyAnswer()?'':'<p class="muted">요즘 고민이나 바라는 도움 중 하나 이상 골라주세요.</p>');return;
 }
 if(page==='settings'){app.innerHTML=headerBar('',btn('back-home','홈','ghost'))+'<h1>보호자 설정</h1><p class="desc">처음 소개를 봤는지와 나이대만 이 브라우저에 저장돼요. 고른 고민은 저장하지 않아요.</p><section class="panel">'+btn('replay-intro','첫 소개 다시 보기')+btn('reset','이 기기의 설정 초기화')+'</section>'+banner()+'<p class="foot"><a href="./privacy.html">개인정보 안내</a> · <a href="./support.html">문의</a></p>';return;}
 if(page==='results'){
  const {list,uncovered}=results(),ids=new Set(queue.map(v=>v.id));
  const cards=list.slice(0,limit).map(v=>'<article class="card"><span class="tile" aria-hidden="true">▷</span><div><strong>'+esc(v.title)+'</strong><span class="muted">'+fmt(v.durationSeconds)+' · '+(v.language==='en'?'영어':'한국어')+'</span><span class="why">'+(v.direct?'맞춤 · '+esc(v.reasons.join(' · '))+'<br>'+esc(v.matches.join(' · ')):'연관 · '+esc(v.matches.join(' · ')))+'</span></div>'+btn('add',ids.has(v.id)?'빼기':'담기','', 'data-id="'+v.id+'" aria-label="'+esc(v.title)+(ids.has(v.id)?' 빼기':' 담기')+'" aria-pressed="'+ids.has(v.id)+'"')+'</article>').join('');
  const edit=expanded?'<section aria-label="선택 목록">'+(queue.map((v,i)=>'<div class="qrow"><strong>'+(i+1)+'. '+esc(v.title)+'</strong><div class="line">'+btn('move-up','앞으로','','data-i="'+i+'"'+(i===0?' disabled':''))+btn('move-down','뒤로','','data-i="'+i+'"'+(i===queue.length-1?' disabled':''))+btn('add','빼기','','data-id="'+v.id+'"')+'</div></div>').join('')||'<p>선택한 영상이 없어요.</p>')+'</section>':'';
  app.innerHTML=headerBar('',btn('to-problems','고민·도움 수정','ghost'))+'<span class="tag">'+esc(prefs.age)+'</span><h1>우리 아이 맞춤 영상</h1><p class="desc">선택하신 고민과 바라는 도움에 맞춘 영상이에요.</p><ul class="chips">'+[...parentAnswers(),...reviewed.map(i=>REVIEWED[i].q)].map(c=>'<li>'+esc(c)+'</li>').join('')+'</ul>'+revResults()+(!parentAnswers().length?'':uncovered.length?'<p class="note">아직 직접 맞는 영상이 없는 항목: '+esc(uncovered.join(' · '))+'</p>':'')+(parentAnswers().length?'<div class="results">'+(cards||'<p>이 조건에 맞는 영상이 없어요. 조건을 바꿔보세요.</p>')+(list.length>limit?btn('more','영상 더 보기'): '')+'</div>':'')+'<div class="basket">'+banner()+edit+'<div class="basket-row"><strong aria-live="polite">'+queue.length+'편 · 총 '+fmt(total())+(queue.some(v=>!v.durationSeconds)?' (길이 미확인 '+queue.filter(v=>!v.durationSeconds).length+'편 제외)':'')+'</strong><span class="line">'+btn('list',expanded?'목록 닫기':'목록 보기','ghost','aria-expanded="'+expanded+'"')+btn('play','재생','primary',queue.length?'':'disabled')+'</span></div><small class="muted">영상 길이 합계예요. 광고 시간은 포함되지 않아요.</small></div>';
  return;
 }
 if(page==='play'){const v=session[at];app.innerHTML=headerBar('',btn('end','시청 끝내기','ghost'))+'<span class="tag">'+(at+1)+' / '+session.length+'편</span><h1>'+esc(v.title)+'</h1><div class="media"><div id="youtubeMount"></div></div><div id="playActions" class="stack" aria-live="polite"></div>'+(session[at+1]?'<p class="muted">다음: '+esc(session[at+1].title)+'</p>':'<p class="muted">목록의 마지막 영상이에요.</p>');return;}
 if(page==='end'){app.innerHTML='<div class="center"><img src="./icon.png" alt=""><h1>오늘은 여기까지</h1><p class="desc">'+(finishReason==='early'?'시청을 중간에 끝냈어요. ':completed===session.length?'고른 영상을 모두 봤어요. ':'선택한 목록을 마쳤어요. ')+'끝까지 본 영상 '+completed+'편</p>'+btn('back-home','홈으로','primary wide')+feedback()+'</div>';}
}
function clean(){++generation;clearTimeout(playTimer);if(player){try{player.destroy();}catch{}player=null;}}
function api(){if(window.YT?.Player)return Promise.resolve();if(apiPromise)return apiPromise;
 apiPromise=new Promise((resolve,reject)=>{const js=document.createElement('script');const timeout=setTimeout(()=>{js.remove();reject(Error('timeout'));},8000);
 window.onYouTubeIframeAPIReady=()=>{clearTimeout(timeout);resolve();};
 js.src='https://www.youtube.com/iframe_api';js.onerror=()=>{clearTimeout(timeout);js.remove();reject(Error('network'));};document.head.append(js);
 }).catch(e=>{apiPromise=null;throw e;});return apiPromise;}
function playPrompt(msg,mode){const node=document.querySelector('#playActions');if(!node)return;node.innerHTML='<p class="desc">'+esc(msg)+'</p>'+(mode==='manual'?btn('resume','이 영상 재생','primary'):ytLink(session[at].id)+btn('retry','다시 시도','primary')+(at<session.length-1?btn('skip-video','다음 편으로'):btn('skip-video','시청 종료')));}
function showClip(){
 clean();const token=generation;show('play');
 api().then(()=>{if(token!==generation||page!=='play')return;
 const iframe=document.createElement('iframe');iframe.id='youtubePlayer';iframe.title=session[at].title;iframe.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';
 const q=new URLSearchParams({enablejsapi:'1',playsinline:'1',origin:location.origin});
 iframe.src='https://www.youtube.com/embed/'+session[at].id+'?'+q;document.querySelector('#youtubeMount').replaceWith(iframe);
 let ended=false;playTimer=setTimeout(()=>{if(token===generation)playPrompt("플레이어가 응답하지 않아요.","error");},10000);
 player=new YT.Player(iframe,{events:{
 onReady(e){if(token===generation){clearTimeout(playTimer);e.target.playVideo();playTimer=setTimeout(()=>{if(token===generation)playPrompt('자동으로 시작되지 않으면 버튼을 눌러 주세요.','manual');},2800);}},
 onAutoplayBlocked(){if(token===generation){clearTimeout(playTimer);playPrompt('자동 재생이 막혔어요. 버튼을 눌러 이어 보세요.','manual');}},
 onStateChange(e){if(token!==generation)return;if(e.data===YT.PlayerState.PLAYING){clearTimeout(playTimer);document.querySelector('#playActions')?.replaceChildren();}if(e.data===YT.PlayerState.ENDED&&!ended){ended=true;completed++;advance();}},
 onError(){if(token===generation){clearTimeout(playTimer);playPrompt('이 영상은 여기서 재생되지 않아요.','error');}}
 }});
 }).catch(()=>{if(token===generation)playPrompt('플레이어를 불러오지 못했어요. 연결을 확인해 주세요.','error');});
}
function advance(){if(at+1===session.length){finish('normal');return;}at++;showClip();}
function finish(reason){clean();finishReason=reason;queue=[];expanded=false;note='';show('end');}
function refresh(b){const y=scrollY;const selector='[data-act="'+b.dataset.act+'"]'+(b.dataset.id?'[data-id="'+b.dataset.id+'"]':b.dataset.i!==undefined?'[data-i="'+b.dataset.i+'"]':'');render();window.scrollTo(0,y);app.querySelector(selector)?.focus({preventScroll:true});}
app.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 const a=b.dataset.act,i=Number(b.dataset.i),id=b.dataset.id;
 
 if(a==='home'){mark();show('home');}
 if(a==='back-home'){show('home');}
 if(a==='settings'){note='';show('settings');}
 if(a==='replay-intro'){note='';show('intro');}
 if(a==='reset'){prefs={...emptyPrefs,seen:true};save();({problems,helps}=initialAnswers());reviewed=[];lastQuery='';queue=[];note='이 기기의 나이대와 선택 목록을 초기화했어요.';refresh(b);}
 if(a==='age'&&prefs.age!==ages[i]){prefs.age=ages[i];problems=[];reviewed=[];queue=[];save();refresh(b);}
 if(a==='to-problems'&&prefs.age)show('problems');
 if(a==='to-helps'&&prefs.age)show('helps');
 if(a==='problem'||a==='help'){
  const items=a==='problem'?Object.keys(PROBLEMS[prefs.age]||{}):helpOptions;
  const selected=a==='problem'?problems:helps, value=items[i], index=selected.indexOf(value);
  if(value){if(index>=0)selected.splice(index,1);else selected.push(value);}
  refresh(b);
 }
 if(a==='rev'){const k=reviewed.indexOf(i);if(k>=0)reviewed.splice(k,1);else if(REVIEWED[i])reviewed.push(i);refresh(b);}
 if(a==='recommend'&&prefs.age&&anyAnswer()){
  const query=JSON.stringify([prefs.age,[...problems].sort(),[...helps].sort(),[...reviewed].sort()]);
  if(query!==lastQuery)queue=[];
  lastQuery=query;limit=6;expanded=false;note='';show('results');
 }
 if(a==='more'){limit+=6;refresh(b);}
 if(a==='list'){expanded=!expanded;refresh(b);}
 if(a==='add'){const item=map.get(id);if(!item)return;const prev=queue.findIndex(v=>v.id===id);if(prev>=0){queue.splice(prev,1);note='';}else if(queue.length===3){note='세 편을 담았어요. 새 영상을 담으려면 목록에서 한 편을 빼주세요.';}else {queue.push(item);note='';}refresh(b);}
 if(a==='move-up'||a==='move-down'){const j=i+(a==='move-up'?-1:1);if(j>=0&&j<queue.length){[queue[i],queue[j]]=[queue[j],queue[i]];refresh(b);}}
 if(a==='play'&&queue.length){session=queue.slice();at=0;completed=0;showClip();}
 if(a==='resume'){try{player?.playVideo();}catch{}}
 if(a==='retry')showClip();
 if(a==='skip-video')advance();
 if(a==='end')finish('early');
});
render();bootTimer=setTimeout(()=>show(prefs.seen?'home':'intro'),2500);

