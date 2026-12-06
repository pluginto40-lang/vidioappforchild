'use strict';
const app=document.querySelector('#app');
const key='kkoma-draft1-prefs';
const ages=['0~12개월','12~24개월','24~36개월','36~48개월','48개월 이상'];
const themes={
 '동요·율동':['음악·리듬·율동','소근육·대근육 놀이 따라하기'],
 '생활 습관':['식사 습관 (앉아서 먹기, 골고루 먹기)','양치·손 씻기·목욕','잠자리 습관','장난감 정리하기'],
 '말·숫자':['한국어 단어·말하기','숫자·색깔·모양 같은 기초 개념'],
 '동물·탈것':['동물·자연·탈것 등 세상 알기','동물·자연 알아보기','자동차·기차·탈것 알아보기'],
 '마음·친구':['감정 표현하기 (화나요, 슬퍼요 말하기)','기다리기, 차례 지키기','나누기, 친구와 사이좋게 지내기']};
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
const emptyPrefs={seen:false,age:'',en:false};
let prefs={...emptyPrefs};try{const value=JSON.parse(localStorage.getItem(key)||'{}');prefs={seen:value.seen===true,age:ages.includes(value.age)?value.age:'',en:value.en===true};}catch{}
let page='splash',slide=0,selectedTheme='',browse=false,limit=6,queue=[],expanded=false,note='',session=[],at=0,completed=0,finishReason='',generation=0,apiPromise=null,player=null,playTimer=0,bootTimer=0;
const esc=(s='')=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const fmt=s=>Math.floor(s/60)+'분 '+String(Math.round(s%60)).padStart(2,'0')+'초';
const total=()=>queue.reduce((n,v)=>n+v.durationSeconds,0);
const save=()=>{try{localStorage.setItem(key,JSON.stringify(prefs));}catch{}};
const mark=()=>{prefs.seen=true;save();};
function show(p){page=p;render();window.scrollTo(0,0);const title=app.querySelector('h1');if(title){title.tabIndex=-1;title.focus({preventScroll:true});}}
function earlier(v,category){return v.groups.some(g=>(!category||category.includes(g.category))&&(!prefs.age||!g.ages?.length||g.ages.includes(prefs.age)));}
function results(){
 const eligible=all.filter(v=>earlier(v)&&(!(!prefs.en&&v.language==='en')));
 if(browse||!selectedTheme)return eligible;
 const groups=themes[selectedTheme]||[];
 const direct=eligible.filter(v=>earlier(v,groups)||(prefs.en&&v.language==='en'));
 const chosen=new Set(direct.map(v=>v.id));
 const related=eligible.filter(v=>!chosen.has(v.id)).slice(0,Math.min(4,Math.floor(direct.length*2/3)));
 if(prefs.en){const i=direct.findIndex(v=>v.language==='en');if(i>3)direct.splice(3,0,...direct.splice(i,1));}
 return [...direct,...related];
}
const brand='<div class="brand"><img src="./icon.png" alt="">꼬마한편</div>';
const btn=(name,label,cls='',attr='')=>'<button type="button" data-act="'+name+'" class="'+cls+'" '+attr+'>'+label+'</button>';
const headerBar=(right='',left=brand)=>'<header class="top">'+left+right+'</header>';
const row=(s,label)=>'<div><h2>'+label+'</h2><div class="line">'+s+'</div></div>';
const opt=(kind,list,val)=>list.map((s,i)=>btn(kind,esc(s),'pick','data-i="'+i+'" aria-pressed="'+(s===val)+'"')).join('');
const english=()=>'<label class="check"><input id="english" type="checkbox" '+(prefs.en?'checked':'')+'> 영어 영상도 포함</label>';
const banner=()=>'<p role="status" class="'+(note?'note':'')+'" id="note">'+esc(note)+'</p>';
function render(){
 if(page==='splash'){app.innerHTML='<div class="center splash"><img src="./icon.png" alt=""><h1>꼬마한편</h1></div>';return;}
 if(page==='intro'){app.innerHTML='<div class="center"><img src="./icon.png" alt=""><span class="tag">처음 오셨군요 · '+(slide+1)+' / 2</span><h1>'+(slide?'고른 만큼만 보고, 끝.':'우리 아이에게 맞는 영상,<br>한 편부터.')+'</h1><p class="desc">'+(slide?'한 편씩 골라 담고, 틀기 전에 총 시간을 확인해요.':'오늘 볼 영상을 찾고, 시청할 분량을 미리 정해요.')+'</p>'+btn(slide?'home':'intro-next',slide?'시작하기':'다음','primary wide')+btn('home','건너뛰기','ghost wide')+'</div>';return;}
 if(page==='home'){app.innerHTML=headerBar(btn('settings','보호자 설정','ghost'))+'<section class="hero"><span class="tag">꼬마한편 · 드래프트 1</span><h1>오늘 볼 영상,<br>몇 분인지 먼저 알아요</h1><p>아이에게 맞는 영상을 1~3편 직접 골라요.</p></section><section class="panel">'+row(opt('age',ages,prefs.age),'아이 나이대')+row(opt('theme',Object.keys(themes),selectedTheme),'오늘 보고 싶은 것')+english()+'</section><div class="stack">'+btn('recommend','오늘 볼 영상 고르기','primary wide')+btn('browse','추천 조건 없이 둘러보기','ghost wide')+'</div>'+banner()+'<p class="foot"><a href="./privacy.html">개인정보 안내</a> · <a href="./support.html">문의</a> · 가입 없이 사용하는 테스트 버전</p>';return;}
 if(page==='settings'){app.innerHTML=headerBar('',btn('back-home','홈','ghost'))+'<h1>보호자 설정</h1><p class="desc">나이대와 언어는 이 브라우저에만 저장돼요.</p><section class="panel">'+row(opt('age',ages,prefs.age),'기본 나이대')+english()+btn('replay-intro','첫 소개 다시 보기')+btn('reset','이 기기의 설정 초기화')+'</section>'+banner()+'<p class="foot"><a href="./privacy.html">개인정보 안내</a> · <a href="./support.html">문의</a></p>';return;}
 if(page==='results'){
  const list=results(),ids=new Set(queue.map(v=>v.id));
  const cards=list.slice(0,limit).map(v=>'<article class="card"><span class="tile" aria-hidden="true">▷</span><div><strong>'+esc(v.title)+'</strong><span class="muted">'+fmt(v.durationSeconds)+' · '+(v.language==='en'?'영어':'한국어')+'</span></div>'+btn('add',ids.has(v.id)?'빼기':'담기','', 'data-id="'+v.id+'" aria-label="'+esc(v.title)+(ids.has(v.id)?' 빼기':' 담기')+'" aria-pressed="'+ids.has(v.id)+'"')+'</article>').join('');
  const edit=expanded?'<section aria-label="선택 목록">'+(queue.map((v,i)=>'<div class="qrow"><strong>'+(i+1)+'. '+esc(v.title)+'</strong><div class="line">'+btn('move-up','앞으로','','data-i="'+i+'"'+(i===0?' disabled':''))+btn('move-down','뒤로','','data-i="'+i+'"'+(i===queue.length-1?' disabled':''))+btn('add','빼기','','data-id="'+v.id+'"')+'</div></div>').join('')||'<p>선택한 영상이 없어요.</p>')+'</section>':'';
  app.innerHTML=headerBar('',btn('back-home','조건 바꾸기','ghost'))+'<h1>'+(browse?'영상 둘러보기':'오늘의 영상')+'</h1><p class="desc">'+esc((browse?'':selectedTheme+' · ')+(prefs.age||'전체 나이')+' · '+(prefs.en?'한국어·영어':'한국어'))+'</p><div class="results">'+(cards||'<p>이 조건에 맞는 영상이 없어요. 조건을 바꿔보세요.</p>')+(list.length>limit?btn('more','영상 더 보기'): '')+'</div><div class="basket">'+banner()+edit+'<div class="basket-row"><strong aria-live="polite">'+queue.length+'편 · 총 '+fmt(total())+'</strong><span class="line">'+btn('list',expanded?'목록 닫기':'목록 보기','ghost','aria-expanded="'+expanded+'"')+btn('play','재생','primary',queue.length?'':'disabled')+'</span></div><small class="muted">영상 길이 합계예요. 광고 시간은 포함되지 않아요.</small></div>';
  return;
 }
 if(page==='play'){const v=session[at];app.innerHTML=headerBar('',btn('end','시청 끝내기','ghost'))+'<span class="tag">'+(at+1)+' / '+session.length+'편</span><h1>'+esc(v.title)+'</h1><div class="media"><div id="youtubeMount"></div></div><div id="playActions" class="stack" aria-live="polite"></div>'+(session[at+1]?'<p class="muted">다음: '+esc(session[at+1].title)+'</p>':'<p class="muted">목록의 마지막 영상이에요.</p>');return;}
 if(page==='end'){app.innerHTML='<div class="center"><img src="./icon.png" alt=""><h1>오늘은 여기까지</h1><p class="desc">'+(finishReason==='early'?'시청을 중간에 끝냈어요. ':completed===session.length?'고른 영상을 모두 봤어요. ':'선택한 목록을 마쳤어요. ')+'끝까지 본 영상 '+completed+'편</p>'+btn('back-home','홈으로','primary wide')+'</div>';}
}
function clean(){++generation;clearTimeout(playTimer);if(player){try{player.destroy();}catch{}player=null;}}
function api(){if(window.YT?.Player)return Promise.resolve();if(apiPromise)return apiPromise;
 apiPromise=new Promise((resolve,reject)=>{const js=document.createElement('script');const timeout=setTimeout(()=>{js.remove();reject(Error('timeout'));},8000);
 window.onYouTubeIframeAPIReady=()=>{clearTimeout(timeout);resolve();};
 js.src='https://www.youtube.com/iframe_api';js.onerror=()=>{clearTimeout(timeout);js.remove();reject(Error('network'));};document.head.append(js);
 }).catch(e=>{apiPromise=null;throw e;});return apiPromise;}
function playPrompt(msg,mode){const node=document.querySelector('#playActions');if(!node)return;node.innerHTML='<p class="desc">'+esc(msg)+'</p>'+(mode==='manual'?btn('resume','이 영상 재생','primary'):btn('retry','다시 시도','primary')+(at<session.length-1?btn('skip-video','다음 편으로'):btn('skip-video','시청 종료')));}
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
app.addEventListener('change',e=>{if(e.target.id!=='english')return;prefs.en=e.target.checked;save();const n=queue.length;if(!prefs.en)queue=queue.filter(v=>v.language!=='en');note=queue.length<n?'영어 영상을 선택 목록에서 뺐어요.':'';render();document.querySelector('#english')?.focus();});
app.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 const a=b.dataset.act,i=Number(b.dataset.i),id=b.dataset.id;
 if(a==='intro-next'){slide=1;show('intro');}
 if(a==='home'){mark();show('home');}
 if(a==='back-home'){show('home');}
 if(a==='settings'){note='';show('settings');}
 if(a==='replay-intro'){note='';slide=0;show('intro');}
 if(a==='reset'){prefs={...emptyPrefs,seen:true};save();selectedTheme='';queue=[];note='이 기기의 나이대·언어 설정과 선택 목록을 초기화했어요.';refresh(b);}
 if(a==='age'){prefs.age=prefs.age===ages[i]?'':ages[i];save();let n=queue.length;queue=queue.filter(v=>earlier(v));note=queue.length<n?'새 나이대와 맞지 않아 선택 목록에서 빠진 영상이 있어요.':'';refresh(b);}
 if(a==='theme'){selectedTheme=selectedTheme===Object.keys(themes)[i]?'':Object.keys(themes)[i];refresh(b);}
 if(a==='recommend'||a==='browse'){browse=a==='browse';limit=6;expanded=false;show('results');}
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
render();bootTimer=setTimeout(()=>show(prefs.seen?'home':'intro'),window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:650);
