// Atlas · Stitch v2. The display layer reads the session and delegates all scoring to Atlas.
const icon = (name,size='20px') => `<span class="material-symbols-outlined" aria-hidden="true" style="font-size:${size}">${name}</span>`;
const btn = (label, action, cls='inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-brand-primary text-on-brand-primary font-label text-label-lg transition-transform duration-tap ease-tap hover:opacity-90 active:scale-[0.97]',extra='') => `<button type="${action===null?'submit':'button'}" class="${cls}" ${action===null?'':'onclick="'+esc(action)+'"'} ${extra}>${label}</button>`;
const chip = (name, action, on) => btn(esc(name),action,on?'inline-flex items-center justify-center min-h-[36px] px-page-x rounded-full bg-light-active-tint dark:bg-dark-active-tint text-light-on-active-tint dark:text-dark-on-active-tint border border-light-active-border dark:border-dark-active-border font-label text-label-md shrink-0 transition-transform duration-tap ease-tap active:scale-[0.97]':'inline-flex items-center justify-center min-h-[36px] px-page-x rounded-full bg-light-surface-card dark:bg-dark-surface-card text-light-ink-body dark:text-dark-ink-body font-label text-label-md shrink-0 transition-transform duration-tap ease-tap active:scale-[0.97]',`aria-pressed="${on}"`);
const screens=[['home','today','오늘'],['all','menu_book','단원'],['stats','bar_chart','통계'],['fix','fact_check','점검'],['set','settings','설정']];
function navigation(){
 return `<nav aria-label="하단 탭 내비게이션" class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md md:max-w-3xl z-20 bg-light-surface-card/85 dark:bg-dark-surface-card/85 backdrop-blur-xl border-t border-light-line-subtle/80 dark:border-dark-line-subtle/80 rounded-t-card px-sm py-sm grid grid-cols-5 gap-xs safe-bottom">${screens.map(([k,s,t])=>btn(icon(s,'22px')+'<span class="font-label text-caption">'+t+'</span>',"go('"+k+"')",S.view===k?'flex flex-col items-center justify-center gap-xs py-xs rounded-chip text-brand-primary dark:text-dark-on-brand-soft transition-transform duration-tap ease-tap active:scale-[0.97]':'flex flex-col items-center justify-center gap-xs py-xs rounded-chip text-light-ink-muted dark:text-dark-ink-muted transition-transform duration-tap ease-tap active:scale-[0.97]',S.view===k?'aria-current="page"':'')).join('')}</nav>`;
}
function header(){
 const home=!!S.content&&S.view==='home', date=today();
 const title=home?date.slice(5).replace('-','.')+' '+'일월화수목금토'[new Date(date+'T00:00:00Z').getUTCDay()]:S.content&&S.view==='fix'?'점검 · 복습':'';
 let status=!S.content?'':home?btn(icon('sync','18px')+'<span class="font-caption text-caption">'+(S.syncing?'동기화 중':!navigator.onLine?'오프라인':'동기화')+'</span>',cfg.key?'sync(true)':"go('set')",'inline-flex items-center gap-xs min-h-[36px] px-gap-card rounded-full bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-body dark:text-dark-ink-body font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]',S.syncing?'disabled':''):S.view==='all'?`총 ${M.order.length+M.porder.length}단원`:S.view==='fix'?`<span class="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft tabular-nums"><span class="font-label text-caption">오늘 복습 ${plan().review.length}건</span></span>`:S.view==='stats'?'학습 통계':S.view==='set'?'설정':'';
 return `<header class="sticky top-0 z-20 bg-light-surface-card dark:bg-dark-surface-card rounded-b-card px-card-pad py-gap-card flex items-center justify-between gap-sm safe-top"><button class="flex items-center gap-sm text-left" onclick="go('home')"><span class="inline-flex items-center justify-center w-8 h-8 rounded-chip bg-brand-primary text-on-brand-primary">${icon('auto_stories','22px')}</span><span class="flex items-baseline gap-sm"><span class="font-headline text-headline-md text-light-ink-primary dark:text-dark-ink-primary tracking-tight">Atlas</span>${title?`<span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">${title}</span>`:''}</span></button><div class="font-label text-label-md text-light-ink-muted dark:text-dark-ink-muted tabular-nums">${status}</div></header>`;
}
function frame(body, session=false){
 return `<div class="min-h-screen w-full max-w-md md:max-w-3xl mx-auto flex flex-col app-shell">${session?'':header()}<main class="${S.view==='all'||session?'flex-1 px-page-x md:px-section pt-gap-inner pb-bar-bottom flex flex-col gap-gap-inner':'flex-1 px-page-x md:px-section pt-gap-inner pb-bar-bottom flex flex-col gap-section'} safe-space">${body}</main>${session?'':navigation()}</div>`;
}
function offline(){
 return `<article class="flex-1 bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col items-center justify-between text-center gap-gap-inner"><div class="flex flex-col items-center gap-gap-inner pt-sm"><span class="inline-flex items-center justify-center w-12 h-12 rounded-control bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error">${icon('wifi_off','24px')}</span><div class="flex flex-col gap-xs"><h3 class="font-headline text-headline-md text-light-ink-primary dark:text-dark-ink-primary break-keep text-balance">${navigator.onLine?'동기화를 완료하지 못했어요':'연결이 잠시 끊겼어요'}</h3><p class="font-body text-body-md text-light-ink-muted dark:text-dark-ink-muted break-keep text-balance">${esc(S.syncMsg||'기기에 저장된 자료로 계속 학습할 수 있어요.')}</p></div></div>${btn(icon('refresh')+'재시도',cfg.key?'sync(true)':"go('set')",'w-full inline-flex items-center justify-center gap-xs min-h-[48px] px-card-pad rounded-control bg-light-dark-action dark:bg-dark-dark-action text-light-on-dark-action dark:text-dark-on-dark-action font-label text-label-lg transition-transform duration-tap ease-tap active:scale-[0.97]')}</article>`;
}
function syncNotice(){
 const n=S.logs.filter(x=>!x._s).length;
 return `<div class="tiny text-center" role="status">${esc(S.syncMsg||(!cfg.key?'키 없이 사용 중':''))}${S.lastSync?' · 마지막 동기화 '+new Date(S.lastSync).toLocaleString('ko-KR',{timeZone:TZ}):''}${n?' · 대기 기록 '+n+'개':''}${store.broken?' · 기기 저장 불가 '+esc(store.err):''}</div>`;
}
function preview(id) {
 const L=M.by[id]; if(!L)return;
 const pts=Object.values(L.points);
 showSheet(T(id),`<div class="tiny">${esc(id)} · ${levelOf(id)} · ${lessonRange(id).map(esc).join(' · ')}</div>
 <div class="sub">OX ${L.ox.length} · 단답 ${L.short.length} · 문제 ${L.problems.length}</div>
 ${pts.map((pt,i)=>`<details class="preview"><summary>${i+1}. ${esc(pt.question||'포인트')}</summary><div class="whitespace-pre-line mt-sm">${esc(pt.answer)}</div>${figHtml(pt.id)}</details>`).join('')}
 ${btn(S.session?.lesson===id?'이어하기':'학습 화면',"document.getElementById('sheet').close();"+(S.session?.lesson===id?"go('session')":"startReview('"+J(id)+"',true)")) }`)
}
function showSheet(title,body){
 const box=document.getElementById('sheet');
 box.innerHTML=`<div class="flex items-center justify-between gap-sm"><h2 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary">${title}</h2>${btn(icon('close'),"document.getElementById('sheet').close()",'p-sm','aria-label="닫기"')}</div>${body}`;
 if(!box.open)box.showModal();
 box.scrollTop=0;
 box.onclose=()=>box.replaceChildren();
 typeset();hydrateImgs()
}
function lessonActions(id,problemsOnly=false){
 const key=J(id),L=M.by[id],d=derive(),ps=L.problems.filter(p=>!d.susp.has(p.id));
 const act=(label,js,cls='inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]')=>btn(label,"document.getElementById('sheet').close();"+js,cls);
 const play=`M.by['${key}'].problems.filter(p=>!derive().susp.has(p.id)`;
 const name=`M.by['${key}'].info.title`;
 let h='';
 if(!problemsOnly){
  h+=act('학습 화면',`startReview('${key}',true)`);
  for(const [mode,label] of [['ox','OX만'],['short','단답만'],['all','전체 연습']])h+=act(label,`practiceLesson('${key}','${mode}')`);
 }
 if(problemsOnly&&ps.some(p=>probOpen(p,d)))h+=act('열린 문제 풀기',`startProblems(${play}&&probOpen(p,derive())).map(p=>p.id),${name}+' (열린 문제)')`);
 if(ps.length)h+=act(problemsOnly?'회 전체 풀기':'문제 풀기',`startProblems(${play}).map(p=>p.id),${name}+' 문제')`,'inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-brand-primary text-on-brand-primary font-label text-label-lg transition-transform duration-tap ease-tap hover:opacity-90 active:scale-[0.97]');
 if(!problemsOnly&&(d.sched[id].sessions||ps.some(p=>d.att.has(p.id)))) h+=act('단원 초기화',`resetLesson('${key}')`,'b bad');
 showSheet(T(id),`<div class="tiny">연습은 복습 일정에 영향을 주지 않아요</div>${h}`);
}
function currentLesson(id){return S.session?.kind==='review' && S.session.stage!=='done' && S.session.lesson===id}
function progressFor(id){
 const s=S.session;
 if(!currentLesson(id))return '';
 if(s.stage==='learn'){const count=learnSteps(id).length;return count?Math.min((s.lp||0)+1,count)+'/'+count:'학습 끝'}
 return s.stage==='blank'?'백지':(s.i+1)+'/'+s.queue.length
}
function unitCard(id,kind,sp,all=false,only=false) {
 const d=derive(), L=M.by[id],s=d.sched[id],active=currentLesson(id),key=J(id),finished=kind==='done';
 const pos=progressFor(id),[i,n]=pos.split('/').map(Number);
 const solved=L.problems.filter(x=>d.att.has(x.id)).length;
 const state=active?'진행 중 · '+pos:only?'문제 전용':finished?'오늘 끝':all?levelOf(id)+(s.sessions?' · '+s.sessions+'회차'+(s.next?' · 다음 '+md(s.next):''):''):kind==='review'?'복습 '+(s.sessions+1)+'회차'+(s.next<today()?' · '+diffDays(s.next,today())+'일 밀림':''):'새 단원'+(kind==='ahead'?' · 앞당김':kind==='free'?' · 자유 진도':'');
 const sub=esc(L.info.subject), rg=lessonRange(id).slice(0,2).map(esc).join(' · ');
 const info=all?'문제 '+solved+'/'+L.problems.length+(only?' · 열린 문제 '+L.problems.filter(x=>!d.susp.has(x.id)&&probOpen(x,d)).length:' · 약 '+mins(lessonSec(id,sp))+'분')+' · '+sub+(rg?' · '+rg:''):sub+' · '+(finished?'다음 '+(s.next?md(s.next):'-'):(active?(rg||'교재')+' → 학습 → 인출':levelOf(id))+' · 약 '+mins(lessonSec(id,sp))+'분');
 const bar=active?`<div class="w-full h-1.5 rounded-full bg-light-brand-soft dark:bg-dark-surface-subtle overflow-hidden"><div class="h-full w-3/4 bg-brand-primary rounded-full" style="width:${n?100*i/n:100}%"></div></div>`:'';
 const tools=`lessonActions('${key}',${only})`;
 const primary=active?"go('session')":only?tools:`startReview('${key}')`;
 const secondary=all?tools:`preview('${key}')`;
 const label=active?(all?'회차 이어하기':'이어하기'):only?'문제 풀기':all?'회차 시작':'시작하기';
 const head=`<div class="${active?'flex flex-col gap-xs min-w-0 flex-1':'flex flex-col gap-xs min-w-0 flex-1'} min-w-0"><div class="flex items-center justify-between gap-sm flex-wrap"><span class="${active?'font-caption text-caption text-brand-primary dark:text-dark-on-brand-soft tabular-nums':'font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted'}">${state}</span><span class="font-mono text-mono-sm text-light-ink-muted dark:text-dark-ink-muted">${esc(id)}</span></div><h3 class="${active?'font-headline text-headline-md text-light-ink-primary dark:text-dark-ink-primary break-keep':'font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary break-keep'}">${T(id)}</h3><p class="${active?'font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums break-keep':'font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums break-keep'}">${info}</p></div>`;
 const symbol=L.info.subject==='수학'?(active?'functions':'calculate'):L.info.subject==='영어'?'translate':L.info.subject?.includes('과학')?'science':'menu_book';
 return `<article class="${active?'bg-light-focus-bg dark:bg-dark-focus-bg border-2 border-brand-primary rounded-card p-card-pad flex flex-col justify-between gap-gap-inner':'bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col justify-between gap-gap-inner'} min-w-0">${bar}${all?head:`<div class="flex items-start gap-gap-card"><span class="${active?'shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-control bg-brand-primary text-on-brand-primary':'shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-body dark:text-dark-ink-body'}">${icon(symbol,'22px')}</span>${head}</div>`}
 ${finished&&!active?'':only?btn(label,tools):`<footer class="grid grid-cols-2 gap-sm">${btn(all?'연습 · 문제':active?'학습 화면':'미리 보기',secondary,active?'inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]':all?'inline-flex items-center justify-center min-h-[44px] px-sm rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]':'inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]')}${btn(label,primary,active?'inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-brand-primary text-on-brand-primary font-label text-label-lg transition-transform duration-tap ease-tap hover:opacity-90 active:scale-[0.97]':all?'inline-flex items-center justify-center min-h-[44px] px-sm rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-lg transition-transform duration-tap ease-tap active:scale-[0.97]':'inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-lg transition-transform duration-tap ease-tap active:scale-[0.97]')}</footer>`}</article>`;
}
function goalStatus(G,f){
 if(!G.range.length)return '단원 범위 확인 필요';
 if(f.invalid)return '시작일 '+G.g.start+'이 기한보다 늦어요';
 if(!f.known)return '150일 이후 일정은 미정이에요';
 if(!f.fin)return '기한 내 미시작 '+f.late+'개 예상 · 150일 내 전체 시작 어려움';
 if(f.late)return '기한 내 미시작 '+f.late+'개 예상 · 전체 시작 '+f.fin;
 return G.unstarted.length?'기한 내 전체 시작 예상 · '+f.fin:'전체 시작 완료';
}
function goalInfo(index){
 const G=plan().goals[index],all=simulateAll(),f=all.forecasts[index];
 showSheet(esc(G.g.name),`<p>${esc(G.g.from_lesson)} ~ ${esc(G.g.to_lesson)}</p>
 <p>기한 ${esc(G.g.deadline)} · 문제까지 완료 ${G.done}/${G.range.length}단원</p>
 <p>${esc(goalStatus(G,f))}</p><p class="tiny">모든 회차를 통과한다고 가정한 첫 회차 예상이에요. 문제 풀이 완료일은 포함하지 않아요.</p>`)
}
function forecastSummary(p,all){
 const risk=all.forecasts.filter(f=>f.invalid||(f.known&&f.late)).length;
 const due=p.goals.filter(G=>G.range.length).map(G=>G.g.deadline).sort().at(-1);
 const remaining=new Set(p.goals.flatMap(G=>G.unstarted)).size;
 const slots=due?Math.max(0,diffDays(p.t,due))*p.maxNew+(p.m==='normal'&&due>=p.t?Math.max(0,p.maxNew-p.newDone):0):0;
 return `<div class="box tiny">
 ${risk?`<p class="warn"><b>목표 ${risk}개가 기한을 넘길 수 있어요</b></p>`:''}
 <p>하루 새 단원 최대 ${p.maxNew}개${due?' · '+md(due)+'까지 남은 '+remaining+'개 중 최대 '+Math.min(remaining,slots)+'개 시작 가능':''}</p>
 <p>앞으로 150일 중 가장 바쁜 날은 ${md(all.peakDay)} · 약 ${Math.round(all.peak)}분</p>
 <p>모든 회차 통과 가정 · 첫 회차 기준으로 예측해요. 진도는 문제 풀이까지 포함해요.</p></div>`;
}
function cleanNote(c){
 const note=String(c.note||'');
 return c.kind==='ox'?note.split('\n').filter(line=>!/^\s*(?:※\s*)?강의 설명을 바탕으로 만든 판단문(?:[;；.,\s]|$)/.test(line)).join('\n').trim():note;
}
const normalizedStudyText=v=>String(v||'').normalize('NFC').replace(/[\s.。]+/g,'');
function preFeedback(st,pick){
 const a=String(st.ox.answer||'').trim(),right=a[0]?.toUpperCase();
 const reason=a.replace(/^[OX]\s*[.:·,)]?\s*/i,'');
 const key=normalizedStudyText(reason);
 const seen=!key||normalizedStudyText(st.p.answer).includes(key)||normalizedStudyText(st.p.question)===key;
 return `<div class="fb ${right===pick?'ok':'no'}"><b>${right===pick?'맞았어요':'틀렸어요'} · 정답 ${esc(right)}</b>${seen?'':`<span>${esc(reason)}</span>`}</div>`;
}
function checkLabel(p,c){
 const title=(p?.question||p?.answer||'').trim();
 const details=String(c.answer||'').split(/\s*\|\s*/).map(x=>x.trim()).filter(Boolean);
 const unique=new Map(details.map(x=>[normalizedStudyText(x),x]));
 unique.delete(normalizedStudyText(title));
 const rest=normalizedStudyText(title)===normalizedStudyText(details.join(' / '))?'':esc([...unique.values()].join(' / '));
 return (title?'<b>'+esc(title)+'</b>':'')+(title&&rest?'<br>':'')+rest;
}
// Display verified lecture sections for the old shared timestamp only.
// A newer source supplied with a lesson always takes priority.
function studySource(c){
 const src=String(c.source||'');
 if(c.lesson_id!=='EGRM-L00'||src!=='EGRM · 1강 [02:23]')return src;
 const spans={'EGRM-L00-P01':'02:23','EGRM-L00-P02':'06:22–09:06','EGRM-L00-P03':'05:00–07:49'};
 const time=spans[c.point_id||c.id];
 return time?'EGRM · 1강 ['+time+'] · 관련 구간':src;
}
function viewHome(){
 const p=plan(),budget=num('daily_minutes',60),normal=p.m==='normal',rest=p.m==='rest';
 const inactive=`평소대로 되돌리기`;
 const mode=normal?'':rest?'돌아온 복습은 내일로 넘어가요.':'새 단원 없이 초반 단계만 복습해요.'+(p.overdueHidden?' 미룬 복습 '+p.overdueHidden+'개':'');
 const open=S.session&&S.session.stage!=='done';
 let list=[...p.review.map(id=>[id,'review']),...p.fresh.map(id=>[id,p.free.includes(id)?'free':p.ahead.includes(id)?'ahead':'new']),...M.order.filter(id=>derive().sched[id].sessionToday).map(id=>[id,'done'])];
 if(open&&S.session.kind==='review'&&M.by[S.session.lesson]) list=[[S.session.lesson,'active'],...list.filter(([id])=>id!==S.session.lesson)];
 const activeExtra=open&&!list.some(([id])=>currentLesson(id));
 let h=`<section class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-inner"><div class="flex flex-col gap-xs"><span class="font-label text-label-md text-brand-primary dark:text-dark-on-brand-soft">오늘 숙제</span>
 <h1 class="font-headline text-headline-lg text-light-ink-primary dark:text-dark-ink-primary tabular-nums break-keep">${rest?'쉬는 날':'새 단원 '+p.fresh.length+'개 · 카드 풀이 약 '+mins(p.sec)+'분'}</h1><p class="font-body text-body-md text-light-ink-muted dark:text-dark-ink-muted tabular-nums break-keep">복습 ${p.review.length}개 · OX·단답·백지 시간만 계산해요 (개념 학습·문제 풀이 제외)</p></div>
 <div class="grid grid-cols-2 gap-sm">${normal?btn('쉬는 날',"setMode('rest')",'inline-flex items-center justify-center min-h-[44px] px-page-x rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]')+btn('최소량',"setMode('minimum')",'inline-flex items-center justify-center min-h-[44px] px-page-x rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]'):btn(inactive,"setMode('normal')",'inline-flex items-center justify-center min-h-[44px] px-page-x rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97] col-span-2')}</div>
 ${mode?`<p class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums break-keep">${mode}</p>`:''}${!rest&&p.budgetSec>budget*60?`<p class="warn tiny">하루 예산 ${budget}분 초과 · 밀린 복습부터 시작해요.</p>`:''}${normal&&p.goals.length?restImpact(p):''}</section>`;
 if(!navigator.onLine||S.syncMsg.includes('실패')) h+=offline();
 h+=parkedList();
 h+=`<section class="flex flex-col gap-gap-card"><div class="flex items-center justify-between px-xs"><h2 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary">오늘 할 일</h2><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">${list.filter(x=>x[1]!=='done').length+Number(activeExtra)}개</span></div>
 <div class="grid grid-cols-1 md:grid-cols-2 gap-gap-card items-stretch">${activeExtra?`<article class="bg-light-focus-bg dark:bg-dark-focus-bg border-2 border-brand-primary rounded-card p-card-pad flex flex-col justify-between gap-gap-inner"><h3 class="font-headline text-headline-md text-light-ink-primary dark:text-dark-ink-primary break-keep">${esc(S.session.title)}</h3>${btn('이어하기',"go('session')")}</article>`:''}${list.map(([id,k])=>unitCard(id,k,p.sp)).join('')}${!list.length&&!open?'<p class="box sub">오늘 할 회차가 없어요.</p>':''}</div></section>`;
 if(p.goals.length){
 const all=simulateAll(150);
 h+=`<section class="flex flex-col gap-gap-card"><div class="flex items-center justify-between px-xs"><h2 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary">목표</h2><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">하루 ${budget}분 ${all.over?'초과 '+all.over+'일':'예산 안'}</span></div>
 ${forecastSummary(p,all)}
 ${p.goals.map((g,i)=>`<button class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-card transition-transform duration-tap ease-tap active:scale-[0.97] w-full text-left" onclick="goalInfo(${i})"><div class="flex items-start justify-between gap-sm"><div class="flex flex-col gap-xs"><div class="flex items-baseline gap-sm"><h3 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary break-keep">${esc(g.g.name)}</h3><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted">· 누르면 크게 보기</span></div>
 <p class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums break-keep">기한 ${esc(g.g.deadline)} (${g.daysLeft>0?g.daysLeft+'일 남음':'기한 지남'}) <br><span class="${all.forecasts[i].late||all.forecasts[i].invalid?'warn':''}">${esc(goalStatus(g,all.forecasts[i]))}</span></p></div><span class="font-headline text-headline-md text-brand-primary dark:text-dark-on-brand-soft tabular-nums shrink-0">${g.done}/${g.range.length}</span></div><div class="w-full h-1.5 rounded-full bg-light-surface-bg dark:bg-dark-surface-subtle overflow-hidden"><div class="h-full w-0 bg-brand-primary rounded-full" style="width:${100*g.done/(g.range.length||1)}%"></div></div></button>`).join('')}</section>`;
 }
 return h+homeExtras(p)+syncNotice();
}

function clearSearch(){S.usub='';S.onlyNew=false;S.uqv='';render()}
function unitFilter(){
 S.uqv=document.getElementById('uq')?.value||'';
 const words=S.uqv.toLowerCase().trim().split(/\s+/).filter(Boolean);
 let total=0;
 for(const group of document.querySelectorAll('.book-group')){
  let n=0;
  for(const row of group.querySelectorAll('.ubox')){
   row.hidden=!!((S.usub&&S.usub!==row.dataset.s)||(S.onlyNew&&row.dataset.started==='1')||!words.every(w=>row.dataset.k.includes(w)));
   if(!row.hidden)n++;
  }
  group.hidden=!n; total+=n;
  group.querySelector('.ucnt').textContent=n;
  if(words.length&&!group.hidden){if(!group.hasAttribute('data-searching'))group.dataset.searching=group.open?'1':'0';group.open=true}else if(group.hasAttribute('data-searching')){group.open=group.dataset.searching==='1';delete group.dataset.searching}
 }
 document.getElementById('no-results').hidden=!!total;
 try{localStorage.setItem('atlas_usub',S.usub||'')}catch{}
}
function viewAll(){
 const d=derive(), sp=speeds(), ids=[...M.order,...M.porder];
 S.subs=[...new Set(ids.map(id=>M.by[id].info.subject))];
 if(S.usub==null) S.usub=lsGet('atlas_usub','');
 if(!S.subs.includes(S.usub))S.usub='';
 const resetSub="S.usub='';render()",resetNew="S.onlyNew=false;render()";
 const filters=chip('전체','clearSearch()',!S.usub&&!S.onlyNew)+S.subs.map((v,i)=>chip(v,`S.usub=S.usub===S.subs[${i}]?'':S.subs[${i}];render()`,v===S.usub)).join('')+chip('시작 전','S.onlyNew=!S.onlyNew;render()',!!S.onlyNew);
 const tags=(S.usub?btn(esc(S.usub)+icon('close','14px'),resetSub,'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-caption text-caption'):'')+(S.onlyNew?btn('시작 전'+icon('close','14px'),resetNew,'inline-flex items-center gap-xs px-sm py-xs rounded-full bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-caption text-caption'):'');
 let h=`<section class="flex flex-col gap-gap-card"><h1 class="font-headline text-headline-lg text-light-ink-primary dark:text-dark-ink-primary px-xs break-keep">전체 단원</h1><label class="flex items-center bg-light-surface-card dark:bg-dark-surface-card rounded-control px-page-x min-h-[48px] gap-sm">${icon('search','22px')}<input class="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-ink-primary dark:text-dark-ink-primary placeholder:text-light-ink-muted dark:placeholder:text-dark-ink-muted focus:ring-0" type="search" id="uq" placeholder="단원 검색 (예: 수열, 관계사, 2027 수능)" oninput="unitFilter()" aria-label="단원 검색"></label><div class="flex items-center gap-sm overflow-x-auto pb-xs">${filters}</div>${tags?`<div class="bg-light-surface-card dark:bg-dark-surface-card rounded-control px-page-x py-sm flex items-center justify-between gap-sm"><div class="flex items-center gap-xs flex-wrap"><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted mr-xs">적용됨</span>${tags}</div>${btn('초기화','clearSearch()','shrink-0 font-label text-label-md text-brand-primary dark:text-dark-on-brand-soft')}</div>`:''}</section>`;
 for(const only of [false,true]){
  const groups=new Map();
  for(const id of (only?M.porder:M.order)){const b=bookOf(id);if(!groups.has(b))groups.set(b,[]);groups.get(b).push(id)}
  for(const [b,rows] of groups){
   const sub=M.by[rows[0]].info.subject;
   h+=`<details class="book-group"><summary class="w-full bg-light-surface-card dark:bg-dark-surface-card rounded-card px-card-pad py-gap-inner flex items-center justify-between gap-sm text-left transition-transform duration-tap ease-tap active:scale-[0.97] w-full"><span class="flex items-baseline gap-sm min-w-0"><span class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary break-keep">${esc(BOOKN[b]||b)}</span><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">${esc(sub)} · <span class="ucnt">${rows.length}</span>${only?'회 · 문제만':'단원'}</span></span>${icon('expand_less')}</summary><div class="grid grid-cols-1 md:grid-cols-2 gap-gap-card items-stretch mt-gap-card">`;
   for(const id of rows){
    const L=M.by[id], k=[id,sub,L.info.title,BOOKN[b]||b,...Object.values(L.points).flatMap(p=>[p.question,p.keywords])].join(' ').toLowerCase();
    const started=currentLesson(id)||d.sched[id]?.sessions||L.problems.some(p=>d.att.has(p.id));
    h+=`<div class="ubox" data-s="${esc(sub)}" data-k="${esc(k)}" data-started="${started?1:0}">${unitCard(id,'',sp,true,only)}</div>`;
   }
   h+='</div></details>';
  }
 }
 return h+`<div id="no-results" hidden><article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col items-center text-center gap-gap-inner">
          <span class="inline-flex items-center justify-center w-12 h-12 rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-muted dark:text-dark-ink-muted">
            <span class="material-symbols-outlined text-[24px]" aria-hidden="true">search_off</span>
          </span>

          <div class="flex flex-col gap-xs max-w-sm">
            <h3 data-design-text-token="headline-md" class="font-headline text-headline-md text-light-ink-primary dark:text-dark-ink-primary break-keep text-balance">
              일치하는 단원이 없어요
            </h3>
            <p data-design-text-token="body-md" class="font-body text-body-md text-light-ink-muted dark:text-dark-ink-muted break-keep text-balance">
              검색어나 과목 필터를 지우고 전체 단원을 다시 살펴보세요.
            </p>
          </div>

          <button class="inline-flex items-center justify-center min-h-[48px] px-card-pad rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-lg transition-transform duration-tap ease-tap active:scale-[0.97]" onclick="clearSearch()">검색 초기화</button>
        </article></div>`;
}
function reviewList(){
 const p=plan(),wrong=wrongDeck(),byUnit=new Map(),problems=new Map();
 const add=(map,id,item)=>{if(!map.has(id))map.set(id,[]);map.get(id).push(item)};
 for(const id of wrong){const c=M.card(id);add(byUnit,c.lesson_id,c)}
 for(const c of p.probRetry)add(problems,c.lesson_id,c);
 const due=[...new Set([...p.review,...byUnit.keys()])];
 const est=p.review.reduce((v,id)=>v+lessonSec(id,p.sp),0);
 const start=due[0];
 const retry=`startProblems(plan().probRetry.map(c=>c.id),'실전 오답')`;
 return `<section class="flex flex-col gap-gap-card"><div class="flex items-center justify-between px-xs"><h1 class="font-headline text-headline-lg text-light-ink-primary dark:text-dark-ink-primary">오늘 점검</h1><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">약 ${mins(est)}분</span></div>
 <article class="bg-light-focus-bg dark:bg-dark-focus-bg border-2 border-brand-primary rounded-card p-card-pad flex flex-col gap-gap-inner"><div class="flex flex-col gap-xs"><span class="font-label text-label-md text-brand-primary dark:text-dark-on-brand-soft">복습 간격 도래 · ${p.review.length}단원</span><h2 class="font-headline text-headline-md text-light-ink-primary dark:text-dark-ink-primary tabular-nums break-keep">틀린 개념 ${wrong.length}개 · 실전 오답 ${p.probRetry.length}문제</h2>
 <p class="font-body text-body-md text-light-ink-body dark:text-dark-ink-body break-keep">${start?'간격 복습이 밀리지 않도록 틀린 포인트부터 먼저 꺼내 보세요.':'오늘 예정된 개념 복습이 없어요.'}</p></div>
 <div class="grid grid-cols-2 gap-sm">${btn('오답만 풀기',wrong.length?"startPractice(wrongDeck(),'오답 연습')":retry,'inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-light-surface-card dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]',!wrong.length&&!problems.size?'disabled':'')}
 ${btn('전체 복습 시작',start?`beginReviews()`:retry,'inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-brand-primary text-on-brand-primary font-label text-label-lg transition-transform duration-tap ease-tap hover:opacity-90 active:scale-[0.97]',!start&&!problems.size?'disabled':'')}</div></article><div class="grid grid-cols-1 md:grid-cols-2 gap-gap-card items-stretch">
 ${due.map(id=>{
 const a=byUnit.get(id)||[],L=M.by[id],next=derive().sched[id].next,pt=L.points[a[0]?.point_id];
 return `<article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col justify-between gap-gap-inner"><div class="flex flex-col gap-xs"><div class="flex items-center justify-between gap-sm"><span class="inline-flex items-center px-sm py-xs rounded-chip bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-caption text-caption">${a.length?'지난 회차 오답':'간격 복습'}</span><span class="font-mono text-mono-sm text-light-ink-muted dark:text-dark-ink-muted">${esc(id)}</span></div><h3 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary break-keep">${T(id)}${pt?.question?' · '+esc(pt.question):''}</h3><p class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">${levelOf(id)}${next?' · 복습 '+md(next):''} · 약 ${mins(lessonSec(id,p.sp))}분</p></div>
 ${btn(currentLesson(id)?'이어하기':'개념 복습하기',currentLesson(id)?"go('session')":`startReview('${J(id)}',true)`,'inline-flex items-center justify-center w-full min-h-[44px] rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]')}</article>`}).join('')}
 ${[...problems].map(([id,cs])=>`<article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col justify-between gap-gap-inner"><div class="flex flex-col gap-xs"><div class="flex items-center justify-between gap-sm"><span class="inline-flex items-center px-sm py-xs rounded-chip bg-light-recall dark:bg-dark-recall text-light-on-recall dark:text-dark-on-recall font-caption text-caption">실전 오답 ${cs.length}문제</span><span class="font-mono text-mono-sm text-light-ink-muted dark:text-dark-ink-muted">${esc(id)}</span></div><h3 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary break-keep">${T(id)}</h3><p class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">${cs.slice(0,5).map(c=>esc(c.id.slice(id.length+1))).join(', ')}</p></div>
 ${btn('오답 다시 풀기',`startProblems(plan().probRetry.filter(c=>c.lesson_id==='${J(id)}').map(c=>c.id),'오답 다시 풀기')`,'inline-flex items-center justify-center w-full min-h-[44px] rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]')}</article>`).join('')}</div></section>
 <details open class="details-more"><summary>이상함 표시 · 약점 · 뺀 카드</summary>${viewFix()}</details>`
}
function beginReviews(){
 const ids=[...new Set([...plan().review,...wrongDeck().map(id=>M.card(id).lesson_id)])];
 if(!ids.length)return;
 const id=ids.shift(); if(currentLesson(id))go('session');else if(!startReview(id))return;
 S.session.follow=ids; save()
}
function continueReview(){
 const ids=(S.session.follow||[]).filter(id=>M.by[id]);
 if(ids.length){if(!startReview(ids.shift()))return;S.session.follow=ids;save()}
 else startProblems(plan().probRetry.map(c=>c.id),'실전 오답')
}
function statsPanel(prog,settled,days,minBy,acc,bl){
 const count=M.order.length, values=days.map(k=>Math.round(minBy[k]||0)),mx=Math.max(1,...values);
 const track=(label,a)=>`<div class="flex flex-col gap-sm"><div class="flex items-center justify-between"><span class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary">${label}</span><span class="font-title text-title-md text-brand-primary dark:text-dark-on-brand-soft tabular-nums">${a}/${count}</span></div><div class="w-full h-2 rounded-full bg-light-surface-bg dark:bg-dark-surface-subtle overflow-hidden"><div class="h-full w-1/3 bg-brand-primary rounded-full" style="width:${a*100/(count||1)}%"></div></div></div>`;
 const score=(name,v)=>`<div class="border-t border-light-line-subtle dark:border-dark-line-subtle py-sm flex items-center justify-between"><span class="font-body text-body-md text-light-ink-body dark:text-dark-ink-body">${name}</span><span class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary tabular-nums text-right">${v}</span></div>`;
 return `<section class="flex flex-col gap-gap-card"><h1 class="font-headline text-headline-lg text-light-ink-primary dark:text-dark-ink-primary px-xs">학습 통계</h1><article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-inner">${track('진도',prog)}${track('정착 <span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted">(간격 둔 회차 '+num('settle_passes',3)+'번 통과)</span>',settled)}</article>
 <div class="grid grid-cols-1 md:grid-cols-2 gap-gap-card items-stretch"><article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col justify-between gap-gap-card"><div class="flex items-center justify-between"><h2 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary">최근 7일 공부 시간 (분)</h2><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">총 ${values.reduce((a,b)=>a+b,0)}분</span></div><div class="grid grid-cols-7 gap-sm items-end h-32 pt-sm">${days.map((k,i)=>`<div class="flex flex-col items-center gap-xs"><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">${values[i]}</span><div class="${i===6?'w-full h-16 rounded-chip bg-brand-primary':'w-full h-4 rounded-chip bg-brand-primary/30'}" style="height:${Math.max(3,values[i]*74/mx)}px"></div><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">${md(k)}</span></div>`).join('')}</div></article><article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col justify-between"><h2 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary pb-gap-card">최근 30일 정답률</h2>
 ${score('OX',acc('ox'))}${score('단답',acc('short'))}${score('백지 평균',bl.length?Math.round(bl.reduce((v,l)=>v+(+l.result||0),0)*100/bl.length)+'%':'-')}${score('문제',acc('problem'))}</article></div></section>`;
}
function configInputs(first){
 const key=`<label class="flex flex-col gap-xs"><span class="font-label text-label-md text-light-ink-body dark:text-dark-ink-body">비밀 키</span><input type="password" class="w-full min-h-[48px] px-page-x rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle border-0 font-body text-body-md text-light-ink-primary dark:text-dark-ink-primary focus:ring-2 focus:ring-brand-primary" name="password" autocomplete="current-password" id="kIn" value="${esc(cfg.key)}" placeholder="개인 비밀 키"></label>`;
 const url=`<label class="flex flex-col gap-xs"><span class="font-label text-label-md text-light-ink-body dark:text-dark-ink-body">웹 앱 주소</span><input type="text" id="uIn" name="webapp" autocomplete="off" class="w-full min-h-[48px] px-page-x rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle border-0 font-mono text-mono-sm text-light-ink-body dark:text-dark-ink-body focus:ring-2 focus:ring-brand-primary" value="${esc(cfg.url)}"></label>`;
 return '<input type="text" class="sr-only" aria-label="Atlas 계정" autocomplete="username" name="username" value="Atlas" tabindex="-1" readonly>'+key+(first?`<details><summary class="tiny">웹 앱 주소</summary>${url}</details>`:url)
}
function viewSetup(){
 return `<section class="flex flex-col gap-gap-card"><div class="flex items-center justify-between gap-sm px-xs"><h2 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary">초기 연결</h2><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted">첫 방문</span></div><form id="connection" autocomplete="on" method="post" onsubmit="event.preventDefault();saveCfg()" class="flex-1 bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col justify-between gap-gap-inner">
 <div class="flex flex-col gap-gap-inner"><span class="inline-flex items-center justify-center w-12 h-12 rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-brand-primary dark:text-dark-on-brand-soft">${icon('key','24px')}</span><div class="flex flex-col gap-xs"><h3 class="font-headline text-headline-lg text-light-ink-primary dark:text-dark-ink-primary break-keep">학습 기기 연결</h3><p class="font-body text-body-md text-light-ink-muted dark:text-dark-ink-muted break-keep">개인 비밀 키를 입력하면 폰·태블릿·PC의 진도와 오답 기록이 자동으로 동기화돼요.</p></div></div>
 ${configInputs(true)}<div class="flex flex-col gap-sm pt-xs">${btn(S.syncing?'연결 중':'연결하기',null,'w-full inline-flex items-center justify-center min-h-[48px] px-card-pad rounded-control bg-brand-primary text-on-brand-primary font-label text-label-lg transition-transform duration-tap ease-tap hover:opacity-90 active:scale-[0.97]',S.syncing?'disabled':'')}${btn('키 없이 시작하기',"guestStart()",'w-full inline-flex items-center justify-center min-h-[44px] px-card-pad rounded-control bg-transparent text-light-ink-muted dark:text-dark-ink-muted font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]',S.syncing?'disabled':'')}</div><p class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted text-center break-keep">나중에 설정 탭에서 언제든 연결할 수 있어요</p>${S.syncMsg||store.broken?syncNotice():''}</form></section>${!navigator.onLine||S.syncMsg.includes('실패')?offline():''}`
}
function storageInfo(){
 const type=store.mode==='idb'?'IndexedDB':hasCaches()?'캐시 저장소':'사용 불가';
 return `<details class="storage-info tiny"><summary>저장 상태와 사용 안내</summary>
 <p>IndexedDB ${window.indexedDB?'지원':'미지원'} · 그림 저장 ${type}</p>
 <p>${matchMedia('(display-mode: standalone)').matches||navigator.standalone?'홈 화면 앱':'브라우저'} · 아이폰에서는 홈 화면에 추가해서 사용하세요.</p>
 <p>그림은 기기별로 가져와야 해요. 백업 파일에는 학습 기록만 들어 있어요.</p>
 ${store.err?'<p class="warn">'+esc(store.err)+'</p>':''}
 ${store.mode==='idb'?'':btn('IndexedDB 다시 연결','reconnectStore()','b s')}</details>`;
}
async function reconnectStore(){
 const ok=await store.retryIdb();render();toast(ok?'저장소에 다시 연결했어요':'연결 실패 · '+store.err)
}
function viewSet(){
 const line=(t,v)=>`<div class="flex items-center justify-between"><span class="font-body text-body-md text-light-ink-muted dark:text-dark-ink-muted">${t}</span><span class="font-mono text-mono-sm text-light-ink-primary dark:text-dark-ink-primary tabular-nums">${v}</span></div>`;
 return `<section class="flex flex-col gap-gap-card scroll-mt-20"><h1 class="font-headline text-headline-lg text-light-ink-primary dark:text-dark-ink-primary px-xs">설정 · 동기화</h1><form id="connection" autocomplete="on" method="post" onsubmit="event.preventDefault();saveCfg()" class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-inner"><div class="grid grid-cols-1 md:grid-cols-2 gap-gap-card">${configInputs(false)}</div>${btn('저장하고 받아오기',null,'w-full min-h-[48px] rounded-control bg-brand-primary text-on-brand-primary font-label text-label-lg transition-transform duration-tap ease-tap hover:opacity-90 active:scale-[0.97]',S.syncing?'disabled':'')}${syncNotice()}</form>
 <div class="grid grid-cols-1 md:grid-cols-2 gap-gap-card items-stretch"><article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col justify-between gap-gap-inner"><div class="flex flex-col gap-sm">${line('사이트 버전',VERSION)}${line('이 기기 이름',esc(cfg.device))}${line('카드 · 저장 방식',(S.content?.cards||[]).length+'줄 · '+(store.mode==='idb'?'IndexedDB':esc(store.mode)))}${line('기기에 있는 기록',S.logs.length+'개')}${storageInfo()}</div><div class="grid grid-cols-2 gap-sm">${btn('지금 동기화','sync(true)','min-h-[44px] rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]') }${btn('백업 파일 받기','backup()','min-h-[44px] rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]')}</div></article>
 <article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col justify-between gap-gap-inner"><div class="flex items-center justify-between"><div class="flex flex-col gap-xs"><h3 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary">자료 가져오기</h3><p class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted">JSON / 문제·그림 묶음(zip)</p></div><label class="min-h-[40px] px-page-x rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97] cursor-pointer">파일 고르기<input type="file" class="sr-only" accept=".json,application/json,.zip,application/zip" multiple onchange="importPick(this.files)"></label></div>
 <div class="import-detail">${importView()}${imgImportView()}</div><div class="tiny">이 기기 그림 ${Object.values(IMG.idx).filter(x=>x.file).length}장 ${Object.keys(IMG.idx).length?btn('그림 전부 지우기','imgClear()','underline'):''}</div>
 <div class="border-t border-light-line-subtle dark:border-dark-line-subtle pt-gap-card flex flex-col gap-sm"><h3 class="font-title text-title-md text-light-on-error dark:text-dark-on-error">초기화</h3><div class="grid grid-cols-2 gap-sm">${btn('학습 기록 초기화','resetAll()','min-h-[44px] px-sm rounded-control bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]') }${btn('이 기기만 비우기','clearDevice()','min-h-[44px] px-sm rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]')}</div><p class="tiny">학습 기록 초기화는 아래에서 취소할 수 있어요. 이 기기만 비우면 동기화하지 않은 기록은 사라져요.</p>${resetList()}</div></article></div>
 </section>`;
}

function focusHead(title,progress,percent){
 return `<header class="sticky top-0 z-20 bg-light-surface-card dark:bg-dark-surface-card rounded-b-card px-page-x pt-gap-card pb-gap-card flex flex-col gap-gap-card safe-top"><div class="flex items-center justify-between gap-sm">${btn(icon('close'),"go('home')",'inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary transition-transform duration-tap ease-tap active:scale-[0.97]','aria-label="나가기"')}<span class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary min-w-0 truncate">${title}</span><span class="font-label text-label-md text-brand-primary dark:text-dark-on-brand-soft tabular-nums px-sm py-xs rounded-full bg-light-brand-soft dark:bg-dark-brand-soft shrink-0">${progress}</span></div><div class="w-full h-1.5 rounded-full bg-light-surface-bg dark:bg-dark-surface-subtle overflow-hidden"><div class="h-full w-3/4 bg-brand-primary rounded-full" style="width:${Math.min(100,Math.max(0,percent||0))}%"></div></div></header>`;
}
function bottom(back,forward,label,disabled=false){
 return `<footer class="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md md:max-w-3xl z-20 bg-light-surface-card/85 dark:bg-dark-surface-card/85 backdrop-blur-xl border-t border-light-line-subtle/80 dark:border-dark-line-subtle/80 rounded-t-card px-page-x py-gap-card grid grid-cols-2 gap-sm safe-bottom">${btn(icon('arrow_back','18px')+'이전',back,'inline-flex items-center justify-center gap-xs min-h-[48px] px-card-pad rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-lg transition-transform duration-tap ease-tap active:scale-[0.97]',disabled?'disabled':'')}${btn(label,forward,'inline-flex items-center justify-center min-h-[48px] px-card-pad rounded-control bg-brand-primary text-on-brand-primary font-label text-label-lg transition-transform duration-tap ease-tap hover:opacity-90 active:scale-[0.97]',forward?'':'disabled')}</footer>`;
}
function sessionHead(s){
 const a=s.stage==='learn',end=s.stage==='done',b=s.stage==='blank';
 const n=a?learnSteps(s.lesson).length:s.queue.length;
 const pos=Math.min(n,(a?s.lp||0:s.i)+1);
 const title=s.kind==='review'?T(s.lesson):esc(s.title);
 const sub=a?'학습':s.kind==='problem'?'실전 문제':b?'백지':s.kind==='practice'?'연습':'인출';
 return focusHead(title,end?'완료':a?sub+' '+pos+'/'+n:sub,end||b?100:pos/(n||1)*100)
}
function taskHeading(label,count){
 return `<div class="flex items-center justify-between px-xs"><h2 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary">${label}</h2><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted tabular-nums">${count}</span></div>`
}
function studyFooter(s){
 if(s.stage==='done'||s.stage==='learn')return '';
 const actions=[...$app.querySelectorAll('main button')].filter(b=>!b.disabled&&!b.closest('.tool'));
 const next=actions.find(b=>/^(다음|정답 보기|체크리스트 보기|채점 끝|확인$)/.test(b.textContent.trim()));
 if(next)next.id='primaryStep';
 const caption=next?next.textContent.replace(/(Enter|Space)$/,''):'다음';
 const canUndo=previousCards().length>0;
 return bottom("showPrevious()",next?"document.getElementById('primaryStep').click()":'',caption,!canUndo)
}
function conceptFields(text){
 const fields={};let lines;
 for(const line of String(text).split('\n')){
 const m=line.match(/^(개념|공식|주의|예제|왜|언제|첫 수|구별|쌤|연습|떠올릴 것|비교|기준|구조|관점|인과|자료):\s*(.*)$/);
 if(m){lines=fields[m[1]]??=[];lines.push(m[2])}
 else if(lines&&line.trim())lines.push(line)
 }
 return fields
}
function chooseLevel(b,i){
 const s=S.session;s.familiar??={};s.familiar[s.lp||0]=i;save();
 for(const [k,x] of [...b.parentElement.children].entries())x.setAttribute('aria-pressed',String(k===i))
}
function guide(p,g,s) {
 const choices=['처음 봐요','헷갈려요','이미 알아요'];
 return `<article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-inner"><div class="rounded-control bg-light-focus-bg dark:bg-dark-focus-bg border border-light-active-tint/60 dark:border-dark-active-border/40 p-page-x flex flex-col gap-xs"><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted">${T(s.lesson)} 핵심 질문</span><h1 class="font-headline text-headline-md text-brand-primary dark:text-dark-on-brand-soft break-keep">${esc(g['개념']?.join(' ')||p.question)}</h1></div>
 <div class="flex flex-col">${(g['첫 수']||[]).map((x,i)=>`<div class="pb-gap-card flex items-start gap-gap-card"><span class="shrink-0 inline-flex items-center justify-center min-w-[48px] px-sm py-xs rounded-chip bg-light-dark-action dark:bg-dark-dark-action text-light-on-dark-action dark:text-dark-on-dark-action font-caption text-caption">첫 수 ${i+1}</span><p class="font-body text-body-md text-light-ink-primary dark:text-dark-ink-primary break-keep">${esc(x.replace(/^\d+[.)]\s*/,''))}</p></div>`).join('')}
 ${g['왜']?`<div class="border-t border-light-line-subtle dark:border-dark-line-subtle pt-gap-card flex items-start gap-gap-card"><span class="shrink-0 inline-flex items-center justify-center min-w-[48px] px-sm py-xs rounded-chip bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-body dark:text-dark-ink-body font-caption text-caption">왜</span><p class="font-body text-body-md text-light-ink-body dark:text-dark-ink-body break-keep text-balance">${esc(g['왜'].join(' '))}</p></div>`:''}</div>
 <div class="grid grid-cols-3 gap-sm pt-xs judge">${choices.map((t,i)=>btn(t,'chooseLevel(this,'+i+')',['min-h-[44px] rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]','min-h-[44px] rounded-control bg-light-recall dark:bg-dark-recall text-light-on-recall dark:text-dark-on-recall font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]','min-h-[44px] rounded-control bg-light-success dark:bg-dark-success text-light-on-success dark:text-dark-on-success font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]'][i],`aria-pressed="${s.familiar?.[s.lp||0]===i}"`)).join('')}</div></article>`
}
function openPanel(b,id,label){
 const target=document.getElementById(id);
 target.hidden=!target.hidden;
 b.setAttribute('aria-expanded',String(!target.hidden));
 if(label)b.querySelector('.switch-label').textContent=target.hidden?label:'풀이 접기';
 else b.hidden=true;
}
function conceptTab(i){
 for(const [k,name] of ['action','detail'].entries()){
  const tab=document.getElementById('tab-'+name);
  tab.className=k===i?'min-h-[40px] rounded-chip bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]':'min-h-[40px] rounded-chip text-light-ink-muted dark:text-dark-ink-muted font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]';
  tab.setAttribute('aria-selected',String(k===i));
  document.getElementById('panel-'+name).hidden=k!==i;
 }
}
function conceptScreen(s,st,n,i){
 const p=st.p, g=conceptFields(p.answer);
 const buttons=bottom('lgo(-1)','lgo(1)',i===n-1?'학습 마무리':'다음',!i);
 if(/-K00$/.test(p.id))return guide(p,g,s)+buttons;
 const title=esc(p.question||('포인트 '+(i+1)));
 const get=(name,sep=' · ')=>(g[name]||[]).map(esc).join(sep);
 const prompt=get('떠올릴 것')||[get('언제'),get('첫 수')].filter(Boolean).join(' → ');
 const review=!!derive().sched[s.lesson]?.sessions;
 const miss=[...M.by[s.lesson].ox,...M.by[s.lesson].short].find(c=>c.point_id===p.id&&derive().miss.has(c.id));
 const hide=review&&prompt;
 const formulas=[...(g['공식']||[])];
 const core=(g['개념']||[]).join('\n').replace(/\$\$[\s\S]*?\$\$/g,(x,pos,t)=>{if(/^[가-힣]/.test(t.slice(pos+x.length).trimStart()))return x.slice(1,-1);formulas.push(x);return ' '}).trim();
 const example=g['예제']||[], q=example[0], sol=example.slice(1);
 const rows=(spec)=>spec.filter(([name])=>g[name]?.length).map(([name,t,cl],idx)=>`<div class="${idx?'border-t border-light-line-subtle dark:border-dark-line-subtle py-gap-card flex items-start gap-gap-card':'pb-gap-card flex items-start gap-gap-card'}"><span class="${cl}">${t}</span><p class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary break-keep min-w-0">${get(name,'<br>')}</p></div>`).join('');
 const action=rows([['첫 수','첫 수','shrink-0 inline-flex items-center justify-center min-w-[48px] px-sm py-xs rounded-chip bg-light-dark-action dark:bg-dark-dark-action text-light-on-dark-action dark:text-dark-on-dark-action font-caption text-caption'],['언제','언제','shrink-0 inline-flex items-center justify-center min-w-[48px] px-sm py-xs rounded-chip bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-caption text-caption'],['왜','왜','shrink-0 inline-flex items-center justify-center min-w-[48px] px-sm py-xs rounded-chip bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-body dark:text-dark-ink-body font-caption text-caption']]),detail=rows([['구별','구별','shrink-0 inline-flex items-center justify-center min-w-[48px] px-sm py-xs rounded-chip bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-body dark:text-dark-ink-body font-caption text-caption'],['주의','함정','shrink-0 inline-flex items-center justify-center min-w-[48px] px-sm py-xs rounded-chip bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-caption text-caption'],['쌤','쌤','shrink-0 inline-flex items-center justify-center min-w-[48px] px-sm py-xs rounded-full bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-caption text-caption']]);
 const panel=action||detail?`<section class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-inner">
 ${action&&detail?`<div role="tablist" class="grid grid-cols-2 gap-xs bg-light-surface-bg dark:bg-dark-surface-subtle p-xs rounded-control" aria-label="개념 세부 보기">${btn('핵심 적용','conceptTab(0)','min-h-[40px] rounded-chip bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]','role="tab" id="tab-action" aria-selected="true" aria-controls="panel-action"')}${btn('함정 · 쌤 팁','conceptTab(1)','min-h-[40px] rounded-chip text-light-ink-muted dark:text-dark-ink-muted font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]','role="tab" id="tab-detail" aria-selected="false" aria-controls="panel-detail"')}</div>`:''}
 <div class="flex flex-col animate-panel-in" id="panel-action" role="tabpanel" ${action?'':'hidden'}>${action}</div><div class="flex flex-col animate-panel-in" id="panel-detail" role="tabpanel" ${action?'hidden':''}>${detail}</div></section>`:'';
 const callout=prompt?`<div class="rounded-control bg-light-recall dark:bg-dark-recall text-light-on-recall dark:text-dark-on-recall px-page-x py-gap-card flex items-start gap-sm">${icon('lightbulb')}<p class="font-title text-title-md break-keep min-w-0">${prompt}</p></div>`:'';
 const reveal=hide?`<button id="recall-reveal-btn" aria-expanded="false" class="w-full text-left rounded-control bg-light-focus-bg dark:bg-dark-surface-subtle border border-dashed border-light-active-border dark:border-dark-active-border px-page-x py-gap-card flex items-center justify-between gap-sm transition-transform duration-tap ease-tap active:scale-[0.97]" onclick="openPanel(this,'recall-revealed-box')"><span class="font-body text-body-md text-light-ink-body dark:text-dark-ink-body break-keep">이 개념에서 무엇이 떠오르나요?<span class="font-label text-label-md text-brand-primary dark:text-dark-on-brand-soft">눌러서 확인</span></span>${icon('visibility')}</button>`:'';
 const titleRow=`<div class="flex items-center justify-between gap-sm"><h1 class="font-headline text-headline-lg text-light-ink-primary dark:text-dark-ink-primary break-keep">${title}</h1>${miss?'<span class="inline-flex items-center px-sm py-xs rounded-full bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-caption text-caption">오답 복습</span>':''}</div>`;
 const flagged=review&&miss?`<div class="rounded-control bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error px-page-x py-gap-card flex items-start gap-sm"><span class="font-label text-label-md shrink-0">× 틀렸어요</span><p class="font-body text-body-md break-keep">${esc(miss.question)}</p></div>`:'';
 const intro=`<article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-inner">${hide?'':titleRow+callout}
 ${p.fig?`<img class="fig" alt="개념 그림" src="${esc(p.fig)}" onclick="zoomImg(this.src)">`:figHtml(p.id)}
 ${core?`<p class="font-body text-body-lg text-light-ink-primary dark:text-dark-ink-primary break-keep whitespace-pre-line">${hl(core,st.kws)}</p>`:''}
 ${formulas.map(x=>`<div class="py-gap-inner rounded-control bg-light-focus-bg dark:bg-dark-focus-bg border border-light-active-tint dark:border-dark-active-border/40 text-center font-headline text-headline-lg text-light-ink-primary dark:text-dark-ink-primary tabular-nums formula">${esc(x)}</div>`).join('')}</article>`;
 const demo=q?`<section class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-card"><div class="flex items-center justify-between gap-sm"><h2 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary shrink-0">예제</h2><span class="font-mono text-mono-sm text-light-ink-muted dark:text-dark-ink-muted text-right">${esc(studySource(p))}</span></div><p class="font-body text-body-md text-light-ink-primary dark:text-dark-ink-primary break-keep">${esc(q)}</p>
 ${sol.length?btn(icon('play_arrow')+'<span class="switch-label">풀이 보기</span>',"openPanel(this,'example-solution','풀이 보기')",'w-full inline-flex items-center justify-center gap-xs min-h-[44px] px-page-x rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]','aria-expanded="false" aria-controls="example-solution"')+`<div id="example-solution" hidden class="rounded-control bg-light-focus-bg dark:bg-dark-focus-bg border border-light-active-tint dark:border-dark-active-border/40 p-page-x flex flex-col gap-xs animate-panel-in"><p class="font-body text-body-md text-light-ink-primary dark:text-dark-ink-primary tabular-nums break-keep">${sol.map(esc).join('<br>')}</p></div>`:''}</section>`:'';
 const split=x=>{const k=x.indexOf('|');return k<0?['',x.trim()]:[x.slice(0,k).trim(),x.slice(k+1).trim()]};
 const blockSpec=[['비교','구문 비교 예문','text'],['기준','선택 기준','pairs'],['구조','글 구조','steps'],['관점','관점 대비','pairs'],['인과','인과 흐름','steps'],['자료','자료·그래프 첫 체크','text']];
 const subject=blockSpec.filter(([k])=>g[k]?.length).map(([k,t,mode])=>{
  const rowsOf=g[k];let body;
  if(mode==='pairs')body=`<div class="grid grid-cols-2 gap-sm">${rowsOf.map((x,j)=>{const [a,b]=split(x);return `<div class="rounded-control ${j?'bg-light-surface-bg dark:bg-dark-surface-subtle border border-light-line-subtle dark:border-dark-line-subtle':'bg-light-focus-bg dark:bg-dark-focus-bg border border-light-active-tint dark:border-dark-active-border/40'} p-page-x flex flex-col gap-xs"><span class="font-label text-label-md ${j?'text-light-ink-primary dark:text-dark-ink-primary':'text-brand-primary dark:text-dark-on-brand-soft'}">${esc(a)}</span><p class="font-body text-body-md text-light-ink-body dark:text-dark-ink-body break-keep">${esc(b)}</p></div>`}).join('')}</div>`;
  else if(mode==='steps')body=`<div class="flex flex-col">${rowsOf.map((x,j)=>{const [a,b]=split(x);return `<div class="${j?'border-t border-light-line-subtle dark:border-dark-line-subtle py-gap-card flex items-start gap-gap-card':'pb-gap-card flex items-start gap-gap-card'}"><span class="shrink-0 inline-flex items-center justify-center min-w-[48px] px-sm py-xs rounded-chip ${j?'bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-body dark:text-dark-ink-body':'bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft'} font-caption text-caption">${esc(a||String(j+1))}</span><p class="font-body text-body-md text-light-ink-primary dark:text-dark-ink-primary break-keep min-w-0">${esc(b)}</p></div>`}).join('')}</div>`;
  else body=`<div class="rounded-control bg-light-focus-bg dark:bg-dark-focus-bg border border-light-active-tint dark:border-dark-active-border/40 p-page-x flex flex-col gap-sm">${rowsOf.map(x=>`<p class="font-body text-body-lg text-light-ink-primary dark:text-dark-ink-primary break-keep">${esc(x)}</p>`).join('')}</div>`;
  return `<section class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-card"><h2 class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary">${t}</h2>${body}</section>`
 }).join('');
 const meta=`<div class="border-t border-light-line-subtle dark:border-dark-line-subtle pt-gap-card flex flex-col gap-xs text-light-ink-muted dark:text-dark-ink-muted">${g['연습']?`<p class="font-caption text-caption tabular-nums break-keep">연습 문제 · ${get('연습')}</p>`:''}<p class="font-caption text-caption tabular-nums break-keep">${esc(studySource(p))}</p></div>`;
 const pre=st.ox&&!review&&!s.lpick?`<article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-inner">${titleRow}<div class="tiny">먼저 맞혀 보세요 · 기록 안 됨</div><p class="font-headline text-headline-md text-light-ink-primary dark:text-dark-ink-primary break-keep">${esc(st.ox.question)}</p><div class="grid grid-cols-2 gap-sm">${['O','X'].map(x=>btn(x,`lpick('${x}')`,'min-h-[52px] rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-headline text-headline-md transition-transform duration-tap ease-tap active:scale-[0.97]')).join('')}</div>${btn('설명 보기',"lpick('-')",'inline-flex items-center justify-center min-h-[48px] px-page-x rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]')}</article>`:'';
 if(pre)return pre+buttons;
 const feedback=st.ox&&s.lpick&&s.lpick!=='-'?preFeedback(st,s.lpick):'';
 const full=`<div class="${panel?'grid grid-cols-1 md:grid-cols-2 gap-gap-card items-stretch':'flex flex-col'}">${intro}${panel}</div>${subject}${demo}${hide?'':meta}`;
 if(hide)return `<article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-inner">${titleRow}${flagged}${reveal}${meta}</article><div class="flex flex-col gap-gap-card animate-panel-in" id="recall-revealed-box" hidden>${callout}${full}</div>`+buttons;
 return feedback+full+buttons
}
function viewBlank(s) {
 const L=M.by[s.lesson],checks=L.checks.filter(c=>!derive().susp.has(c.id));
 const hints=Object.values(L.points).filter(p=>checks.some(c=>c.point_id===p.id)).map(p=>p.question||(p.keywords||'').split(' | ')[0]).filter(Boolean);
 const prompt=esc(L.prompt?.question||'이 단원을 아무것도 보지 말고 설명해 보세요.');
 const buttons=`<div class="grid grid-cols-2 gap-sm">${btn('키워드 힌트','snap();S.session.lastLog=null;S.session.blankHint=true;save();render()','min-h-[44px] rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]',s.blankHint||!hints.length?'disabled':'') }${btn('체크리스트 보기','S.session.blankShow=true;save();render()','min-h-[44px] rounded-control bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]')}</div>`;
 const hint=s.blankHint?`<div class="rounded-control bg-light-recall dark:bg-dark-recall text-light-on-recall dark:text-dark-on-recall px-page-x py-gap-card flex flex-wrap items-center gap-xs"><span class="font-caption text-caption mr-xs">핵심 키워드</span>${hints.map(x=>`<span class="bg-light-surface-card/70 px-sm py-xs rounded-chip font-caption text-caption">${esc(x)}</span>`).join('')}</div>`:'';
 const rows=()=>checks.map(c=>{const p=L.points[c.point_id];return `<label class="ck"><input type="checkbox" ${s.checks[c.id]?'checked':''} onchange="S.session.checks['${J(c.id)}']=this.checked;save();document.getElementById('cnt').textContent=Object.values(S.session.checks).filter(Boolean).length"><span>${checkLabel(p,c)}</span></label>`}).join('');
 return taskHeading('3단계 · 백지 인출','쓴 글은 저장 안 됨 · 체크만 기록')+`<article class="bg-light-surface-card dark:bg-dark-surface-card rounded-card p-card-pad flex flex-col gap-gap-inner"><p class="font-title text-title-md text-light-ink-primary dark:text-dark-ink-primary break-keep">${prompt}</p><textarea id="blankText" rows="4" class="w-full rounded-control bg-light-focus-bg dark:bg-dark-surface-subtle border border-light-line-subtle dark:border-dark-line-subtle p-page-x font-body text-body-md text-light-ink-primary dark:text-dark-ink-primary placeholder:text-light-ink-muted focus:ring-2 focus:ring-brand-primary" aria-label="백지 인출 입력" placeholder="생각나는 대로 적어보세요">${esc(S.blankText)}</textarea>${hint}
 ${s.blankShow?`<div class="rounded-control bg-light-focus-bg dark:bg-dark-focus-bg border border-light-active-tint/60 dark:border-dark-active-border/40 px-page-x py-gap-card flex flex-col gap-xs"><p>써낸 것만 체크하세요 · <span id="cnt">${Object.values(s.checks).filter(Boolean).length}</span>/${checks.length}</p>${rows()}</div>${btn('채점 끝','finishReview()')}`:buttons}</article>`;
}
function choices(s,answer){
 const done=s.pick!=null;
 return `<div class="grid grid-cols-2 gap-sm">${['O','X'].map(x=>btn(x,`S.session.pick='${x}';S.session.shown=true;save();render()`,s.pick===x?'min-h-[52px] rounded-control bg-light-active-tint dark:bg-dark-active-tint text-light-on-active-tint dark:text-dark-on-active-tint border border-light-active-border font-headline text-headline-md transition-transform duration-tap ease-tap active:scale-[0.97]':'min-h-[52px] rounded-control bg-light-surface-bg dark:bg-dark-surface-subtle text-light-ink-primary dark:text-dark-ink-primary font-headline text-headline-md transition-transform duration-tap ease-tap active:scale-[0.97]',done?'disabled aria-pressed="'+(s.pick===x)+'"':'')).join('')}</div>`;
}
function shortCheck(c){
 const keywords=[...new Set(String(c.keywords||'').split('|').map(x=>x.trim()).filter(Boolean))];
 return keywords.length?`<div class="flex flex-wrap items-center gap-xs"><span class="font-caption text-caption text-light-ink-muted dark:text-dark-ink-muted mr-xs">체크</span>${keywords.map(x=>`<span class="bg-light-recall dark:bg-dark-recall text-light-on-recall dark:text-dark-on-recall px-sm py-xs rounded-chip font-caption text-caption">${esc(x)}</span>`).join('')}</div>`:''
}
function confidence(pk){
 return `<div class="border-t border-light-line-subtle dark:border-dark-line-subtle pt-gap-card flex flex-col gap-sm"><div class="flex flex-wrap items-center gap-xs"><span class="bg-light-brand-soft dark:bg-dark-brand-soft text-light-on-brand-soft dark:text-dark-on-brand-soft px-sm py-xs rounded-chip font-label text-label-md tabular-nums">고른 답: ${esc(pk)}</span><span class="font-label text-label-md text-light-ink-body dark:text-dark-ink-body">얼마나 확신하나요?</span></div><div class="grid grid-cols-3 gap-sm g3">${['확실','애매','찍음'].map((x,i)=>btn(x+' '+(i+1),`S.session.conf='${x}';save();render()`,['min-h-[44px] rounded-control bg-light-success dark:bg-dark-success text-light-on-success dark:text-dark-on-success font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]','min-h-[44px] rounded-control bg-light-recall dark:bg-dark-recall text-light-on-recall dark:text-dark-on-recall font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]','min-h-[44px] rounded-control bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error font-label text-label-md transition-transform duration-tap ease-tap active:scale-[0.97]'][i])).join('')}</div></div>`
}

function guestStart(){
 if(!S.content){
  S.content={lessons:[],cards:[],settings:[],goals:[]};S.guest=true;D=null;buildModel()
 }
 go('home')
}
function render(){
 if(!S.content){
  $app.innerHTML=`<div class="min-h-screen w-full max-w-md md:max-w-3xl mx-auto flex flex-col app-shell">${header()}<main class="flex-1 px-page-x md:px-section pt-gap-inner pb-bar-bottom flex flex-col gap-section">${viewSetup()}</main></div>`;return
 }
 if(!M)buildModel();
 if(S.view==='session'&&S.session?.kind==='review'&&!M.by[S.session.lesson])S.view='home';
 const session=S.view==='session'&&S.session;
 const v=session?viewSession():S.view==='all'?viewAll():S.view==='stats'?viewStats():S.view==='fix'?reviewList():S.view==='set'?viewSet():viewHome();
 if(session&&S.view==='session'){
  const page=frame(v,true);
  $app.innerHTML=page;
  $app.firstElementChild.insertAdjacentHTML('afterbegin',sessionHead(session));
  $app.firstElementChild.insertAdjacentHTML('beforeend',studyFooter(session));
  const id=[session.kind,session.stage,session.lesson,session.lp,session.i].join('/');
  if(S.position!==id){window.scrollTo(0,0);S.position=id}
 }else{
  S.position=null;
  $app.innerHTML=frame(v)
 }
 typeset();hydrateImgs();
 const f=document.getElementById('flagNote');if(f)f.focus();
 const ta=document.getElementById('blankText');if(ta)ta.oninput=()=>{S.blankText=ta.value};
 const uq=document.getElementById('uq');if(uq){uq.value=S.uqv||'';unitFilter()}
}
function toast(msg,back){
 const t=document.createElement('div');t.className='fixed bottom-20 left-1/2 -translate-x-1/2 z-30 w-max bg-light-dark-action dark:bg-dark-surface-subtle text-light-on-dark-action dark:text-dark-ink-primary border border-light-line-subtle/20 dark:border-dark-line-subtle rounded-full px-card-pad py-sm flex items-center gap-gap-inner transition-opacity duration-200 notification';t.role='status';
 t.textContent=msg;
 if(back){
 const session=S.session,i=session.i;
 const b=document.createElement('button');b.textContent='되돌리기';b.className='font-label text-label-md text-light-active-tint dark:text-dark-on-brand-soft shrink-0 transition-transform duration-tap ease-tap active:scale-[0.97]';
 b.onclick=()=>{t.remove();if(session===S.session&&session.i===i)undo()};t.append(b)
 }
 document.querySelector('.notification')?.remove();
 document.body.append(t);setTimeout(()=>t.remove(),back?4200:2300)
}
function skipNotice(){skipCard();toast('카드를 건너뛰었어요',true)}


function homeExtras(p){let h="";
  const wd = wrongDeck();
  if (wd.length) h += `<h2>연습</h2><div class="box row"><div class="grow">틀린 카드·약점 카드 ${wd.length}개<div class="tiny">복습 일정에 영향 없이 반복</div></div><button class="b s" onclick="startPractice(wrongDeck().slice(0,40),'틀린 카드 연습')">연습</button></div>`;
  const bt = (S.backTo || []).filter(id => M.by[id] && M.order.includes(id));
  if (bt.length) h += `<h2>틀린 문제에서 돌아갈 단원</h2>${bt.map(id => `<div class="box row"><div class="grow">${T(id)}<div class="tiny">${esc(M.by[id].info.subject)} · ${esc(id)}</div></div><button class="b s" onclick="if(startReview('${J(id)}',true))setReturnUnit('${J(id)}',false)">학습 화면</button><button class="b s" onclick="setReturnUnit('${J(id)}',false);render()">지우기</button></div>`).join('')}`;
  if (p.probTodo.length || p.probRetry.length) {
    h += `<h2>문제</h2>`;
    if (p.probTodo.length) h += `<div class="box row"><div class="grow">아직 안 푼 문제 ${p.probTodo.length}개<div class="tiny">회차를 시작한 단원의 교재 문제</div></div><button class="b s" onclick="startProblems(plan().probTodo.slice(0,15).map(c=>c.id),'안 푼 문제')">${Math.min(15,p.probTodo.length)}개 풀기</button></div>`;
    if (p.probRetry.length) h += `<div class="box row"><div class="grow">다시 풀 문제 ${p.probRetry.length}개<div class="tiny">마지막에 틀린 문제</div></div><button class="b s" onclick="startProblems(plan().probRetry.map(c=>c.id),'다시 풀 문제')">풀기</button></div>`;
  }
return h;}


// A suspended session keeps its queue and undo history. The scratch text stays private.
function sessionName(s){return s.kind==='review'?M.by[s.lesson]?.info.title||s.lesson:s.title}
function pauseCurrent(){
 const s=S.session;
 if(!s||s.stage==='done')return true;
 if(!confirm('진행 중인 「'+sessionName(s)+'」 회차를 보관하고 다른 학습을 시작할까요? 홈에서 이어갈 수 있어요.'+(s.stage==='blank'?' 백지에 입력한 글은 저장되지 않아요.':'')))return false;
 s.pausedAt=Date.now();S.paused.push(s);S.session=null;S.blankText='';return true;
}
function resumePaused(i){
 const s=S.paused[i];if(!s||!pauseCurrent())return false;
 S.paused.splice(i,1);
 for(const k of ['t0','startTs','blankT0','learnT0'])if(s[k])s[k]+=Math.max(0,Date.now()-s.pausedAt);
 delete s.pausedAt;
 S.session=s;S.blankText='';save();go('session');return true
}
function parkedList(){
 if(!S.paused.length)return '';
 return '<section class="box"><h2>보관한 회차</h2>'+S.paused.map((s,i)=>'<div class="it row"><span class="grow">'+esc(sessionName(s))+' · '+(s.stage==='learn'?'학습 '+((s.lp||0)+1):s.stage==='blank'?'백지':(s.i+1)+'/'+s.queue.length)+'</span>'+btn('이어서 학습','resumePaused('+i+')','b s')+'</div>').join('')+'</section>';
}
function setReturnUnit(id,on){
 const ids=new Set(S.backTo);if(on)ids.add(id);else ids.delete(id);
 S.backTo=[...ids];return store.set('backTo',S.backTo)
}
function previousCards(){
 return S.session.hist.map(h=>JSON.parse(h)).filter(s=>s.queue?.[s.i]&&M.card(s.queue[s.i]));
}
function showPrevious(i){
 const past=previousCards();i=i??past.length-1;if(!past[i])return;
 const s=past[i],c=M.card(s.queue[s.i]);
 const picked=s.pick==null?'':(mcOf(c)?.ans?CIR[s.pick-1]:s.pick);
 showSheet('이전 답안 · '+(i+1)+'/'+past.length,
 '<div class="tiny">읽기 전용 · 채점 기록은 유지돼요.</div><div class="whitespace-pre-line">'+esc(questionText(c))+'</div>'+imgTag(c.id)+
 (picked?'<p>내 답 · '+esc(picked)+'</p>':'')+'<div class="a">'+esc(c.answer)+'</div><div class="btns">'+
 btn('이전','showPrevious('+(i-1)+')','b',i?'':'disabled')+btn('다음','showPrevious('+(i+1)+')','b',i+1<past.length?'':'disabled')+'</div>');
}
function questionText(c){
 const q=String(c.question||'');
 if(c.kind!=='problem'||M.by[c.lesson_id]?.info.subject!=='수학')return q;
 const m=q.match(/^([^\n]+)\r?\n\s*\n문제\s*[:：]\s*([\s\S]+)$/);
 return m&&(/-D\d+/.test(c.id)||/^(?:제작|출제|풀이|유형|메모)|(?:한다|이다|진다|구하라)\.$/.test(m[1].trim()))?m[2]:q
}
const causeLabels=['개념','계산','발상','시간','실수','독해','함정','자료해석'];
function causes(tag=''){
 return '<div class="tiny">틀린 이유를 선택해 주세요.</div><div class="btns cz" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">'+causeLabels.map((x,i)=>btn(x+'<span class="kbd">'+(i+1)+'</span>',"rate('wrong','"+x+tag+"')",'b bad','data-cause="'+(i+1)+'"')).join('')+'</div>'
}
function restImpact(p){
 const all=simulateAll(150,'rest'),risk=all.forecasts.filter(f=>f.invalid||f.known&&f.late).length;
 const tomorrow=all.days[1].fresh;
 return '<details class="tiny"><summary>오늘 쉬면 달라지는 일정</summary><p>내일 새 단원 '+tomorrow.length+'개 예상 · 전체 하루 상한 '+p.maxNew+'개 · 기한 초과 예상 '+risk+'개 목표</p>'+p.goals.map((G,i)=>'<p>'+esc(G.g.name)+' · '+esc(goalStatus(G,all.forecasts[i]))+'</p>').join('')+'</details>'
}
