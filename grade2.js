/* Private Grade 2 curriculum preview. No learner information is saved. */
(() => {
'use strict';
const {flags,words:wordPictures}=window.G2_PICTURES;
const terms = [{id:"t1", open:true, lessons:window.G2_LESSONS.slice(0,3)}, {id:"t2", open:false, lessons:window.G2_LESSONS.slice(3)}];
const data = terms.filter(term=>term.open).flatMap(term=>term.lessons);
const byId = id => document.getElementById(id);
const escape = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text = pair => Array.isArray(pair) ? escape(pair[window.__i18n?.lang() === 'en' ? 1 : 0]) : escape(pair);
const t=(a,e)=>text([a,e]);
const mixed=s=>text(s).replace(/«([^»]+)»/g, '«<bdi dir="ltr" lang="de">$1</bdi>»');
const de=s=>`<bdi lang="de" dir="ltr">${escape(s)}</bdi>`;
const both=s=>Array.isArray(s)?text(s):de(s);
const base='#/grade-2';
const term1=base+'/t1';
const icon=(paths, cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
const speaker=icon('<path d="M3 9v6h4l5 4V5L7 9H3Zm13 0a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/>','g2-speak');
const next=icon('<path d="m9 5 7 7-7 7"/>','g2-arrow');
const artPaths=[
'<circle cx="40" cy="40" r="25" fill="#fff"/><path d="M15 40h50M40 15c-15 12-15 38 0 50m0-50c15 12 15 38 0 50M21 25c9 8 29 8 38 0M21 55c9-8 29-8 38 0"/><circle cx="59" cy="24" r="5" fill="#f5be45" stroke="none"/>',
'<rect x="16" y="43" width="48" height="20" rx="5" fill="#fff"/><path d="M12 64h56M17 51c7 0 8 5 15 5s8-5 16-5 8 5 16 5M33 43V31h14v12"/><path fill="#f5be45" d="M40 29c-7 0-6-8 0-13 6 5 7 13 0 13Z"/>',
'<path fill="#fff" d="M11 18h52v31H34L21 60V49H11z"/><path d="M23 32h27M23 39h19"/><circle cx="62" cy="52" r="11" fill="#f5be45"/><path d="M58 53q4 4 8 0"/>',
'<circle cx="26" cy="28" r="8" fill="#fff"/><circle cx="53" cy="28" r="8" fill="#fff"/><circle cx="39" cy="44" r="6" fill="#f5be45"/><path d="M14 60V50q0-12 12-12 5 0 8 3m31 19V50q0-12-12-12-5 0-8 3M28 64v-4q0-9 11-9t11 9v4z" fill="#fff"/>',
'<path d="M45 62c10 7 23-8 22-22-1-17-12-27-27-27S13 24 13 39s13 25 23 19c6-4 1-9 4-12 4-4 13 3 5 16Z" fill="#fff"/><circle cx="29" cy="27" r="5" fill="#f5be45" stroke="none"/><circle cx="45" cy="23" r="5" fill="#da545f" stroke="none"/><circle cx="55" cy="34" r="5" fill="#397aca" stroke="none"/><circle cx="23" cy="40" r="5" fill="#2c9859" stroke="none"/>'
];
const art=n=>`<svg viewBox="0 0 80 80" fill="none" stroke="#136e65" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" aria-hidden="true"><circle cx="40" cy="40" r="39" fill="#d8ece7" stroke="none"/>${artPaths[n]}</svg>`;
function play(s, button){
 const note=button.closest('.g2-example')?.querySelector('.g2-audio-note') || byId('g2-audio');
 if(note) note.textContent='';
 function unavailable(){if(note) { note.textContent=t('النطق الألماني مش متاح على الجهاز ده.','German audio is not available on this device.'); if(!note.closest('.g2-example')) button.insertAdjacentElement('afterend',note); }}
 if(!('speechSynthesis' in window)){unavailable(); return;}
 const synth=window.speechSynthesis;
 const voice=synth.getVoices().find(v=>v.lang.replace('_','-').toLowerCase()==='de-de')||synth.getVoices().find(v=>/^de(?:[-_]|$)/i.test(v.lang));
 if(!voice){unavailable(); return;}
 synth.cancel(); const u=new SpeechSynthesisUtterance(s);u.lang=voice.lang.replace('_','-');u.voice=voice;u.rate=.82;u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))unavailable();};synth.speak(u);
}
const wordArt=(w)=>{
 const p=wordPictures[w[0]];
 if(p?.art)return `<span class="g2-picture" aria-hidden="true">${p.art}</span>`;
 if(p?.flag && flags[p.flag])return `<span class="g2-picture g2-flag" aria-hidden="true"><img alt="" decoding="async" src="${flags[p.flag]}"></span>`;
 if(p?.city && flags[p.city])return `<span class="g2-picture g2-city" aria-hidden="true"><svg viewBox="0 0 104 74" focusable="false"><rect width="104" height="74" rx="16" fill="#eaf6f3"/><path d="m14 52 13-22 22 6 25-13 16 14-9 16-22 2-17 7Z" fill="#c7e8df" stroke="#7cb8a8" stroke-width="2" stroke-dasharray="4 3"/><path d="M52 58C47 51 35 39 35 30a17 17 0 0 1 34 0c0 9-12 21-17 28Z" fill="#197b71" stroke="#174b4b" stroke-width="2"/><circle cx="52" cy="30" r="6" fill="white"/></svg><img alt="" decoding="async" src="${flags[p.city]}"></span>`;
 return '';
};
const speakBtn=(s,label,name='')=>`<button class="hear" type="button" ${name?`aria-label="${name}: ${escape(s)}"`:''} data-g2-say="${escape(s)}">${speaker} <span>${label}</span></button>`;
const link=(href,label)=>`<a class="next" href="${href}">${label}</a>`;
const termHome=()=>`<p class="g2-crumb"><a class="back" href="${base}"><bdi lang="en">Grade 2</bdi></a></p>
<header class="g2-hero"><div><h1 class="g2-title">${t('الترم الأول','Term 1')}</h1><p class="g2-sub">${t('دروس ألماني وتمارين','German lessons and practice')}</p></div>${art(0)}</header>
<div class="g2-cards">${data.map((x,i)=>`<a class="tile g2-card" href="${term1}/${x.id}"><span class="g2-num" aria-hidden="true">${i+1}</span><span>${de(x.de)}<small>${text(x.title)}</small></span>${next}</a>`).join('')}</div>
<div class="g2-box"><h2>${t('ألعاب الترم الأول','Term 1 games')}</h2><p class="note">${t('العب ألعاب الدروس أو جرّب لعبة المختلف.','Play the lesson games or try Odd one out.')}</p>${link(term1+'/games',t('شوف الألعاب','See the games'))}</div>
<div class="g2-box"><h2>${t('لعبة المراجعة','Review game')}</h2><p class="note">${t('راجع دروس الترم الأول في 6 أسئلة قصيرة.','Review Term 1 in 6 quick questions.')}</p>${link(term1+'/review',t('ابدأ اللعب','Start the game'))}</div>`;
const home=()=>`<p class="g2-crumb"><a class="back" href="#/">${t('الرئيسية','Home')}</a></p>
<header class="g2-hero"><div><h1 class="g2-title"><bdi lang="en">Grade 2</bdi></h1><p class="g2-sub">${t('اختار الترم','Choose a term')}</p></div>${art(0)}</header>
<div class="g2-cards">
<a class="tile g2-card" href="${term1}"><span class="g2-num" aria-hidden="true">1</span><span>${t('الترم الأول','Term 1')}<small>${t('3 دروس وألعابهم','3 lessons and their games')}</small></span>${next}</a>
<div class="tile g2-card g2-locked" aria-disabled="true"><span class="g2-num" aria-hidden="true">2</span><span>${t('الترم التاني','Term 2')}</span><span class="g2-soon" lang="en">Soon</span></div>
</div>`;
const gameLink = x => `games/g2/${x.id}.html?lang=${window.__i18n?.lang()==='en'?'en':'ar'}`;
const gameHub=()=>`<p class="g2-crumb"><a class="back" href="${base}"><bdi lang="en">Grade 2</bdi></a></p><h1 class="g2-title">${t('ألعاب الترم الأول','Term 1 games')}</h1><div class="g2-cards">${[...data,{id:'mukhtalif',de:'Was passt hier nicht?',title:['لعبة المختلف','Odd one out']}].map((x,i)=>`<a class="tile g2-card" href="${gameLink(x)}"><span class="g2-num" aria-hidden="true">${i+1}</span><span>${de(x.de)}<small>${text(x.title)}</small></span>${next}</a>`).join('')}</div>`;
const mix=arr=>{const out=arr.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;};
function lesson(x){const n=data.indexOf(x);return `
<p class="g2-crumb"><a class="back" href="${base}"><bdi lang="en">Grade 2</bdi></a> · ${t('الدرس','Lesson')} ${n+1}</p>
<header class="g2-hero"><div><h1 class="g2-title">${de(x.de)}</h1><p class="g2-sub">${text(x.title)}</p></div>${art(n)}</header>
<div class="g2-intro">${x.intro.map(p=>`<p>${mixed(p)}</p>`).join('')}</div>
<div class="g2-nav"><a class="back" href="#g2-practice" data-g2-jump="g2-practice">${t('روح للتمارين ↓','Go to exercises ↓')}</a>${x.ex.some(q=>q.odd)?`<a class="back" href="#g2-odd-practice" data-g2-jump="g2-odd-practice">${t('تمارين المختلف ↓','Odd-one-out exercises ↓')}</a>`:''}</div>
<p class="note">${t('دوس على أي كلمة أو جملة عشان تسمعها بالألماني.','Tap a word or sentence to hear it in German.')}</p><p class="g2-audio-note" id="g2-audio" role="status"></p>
${x.sections.map(sec=>`<section class="g2-section"><h2>${text(sec.title)}</h2><div class="grid">${sec.words.map(w=>`<button type="button" class="word g2-word" data-g2-say="${escape(w[0])}" title="${t('دوس عشان تسمع النطق','Tap to hear the pronunciation')}">${wordArt(w) || (w[3]?`<span class="g2-swatch" aria-hidden="true" style="background:${escape(w[3])}"></span>`:'')}<bdi class="de" lang="de" dir="ltr">${escape(w[0])}</bdi><span class="meaning"${/^\d[\d ]*$/.test(w[2])?' dir="ltr"':''}>${text(w.slice(1,3))}</span>${speaker}</button>`).join('')}</div></section>`).join('')}
<section class="g2-section"><h2>${t('جمل نسمعها ونقولها','Listen and repeat')}</h2><div class="g2-phrases">${x.examples.map(w=>`<button type="button" class="sentence g2-phrase" data-g2-say="${escape(w[0])}"><span>${de(w[0])}<small>${text(w.slice(1,3))}</small></span>${speaker}</button>`).join('')}</div></section>
<section class="g2-section" id="g2-practice" tabindex="-1"><h2>${t('تمارين الدرس','Lesson exercises')}</h2>${x.ex.map((q,i)=>q.odd?'':exercise(q,i,false)).join('')}${x.ex.some(q=>q.odd)?`<h3 id="g2-odd-practice" tabindex="-1">${de('Was passt hier nicht?')}</h3><p class="note">${t('اختار الكلمة المختلفة في كل سؤال.','Choose the odd one out in each question.')}</p>${x.ex.map((q,i)=>q.odd?exercise(q,i,false):'').join('')}`:''}</section>
${n===0?`<p class="g2-flag-credit">${t('الأعلام من','Flags from')} <bdi dir="ltr">Flagpedia.net</bdi></p>`:''}
<div class="g2-box"><h2>${t('لعبة الدرس','Lesson game')}</h2>${link(gameLink(x),t('العب دلوقتي','Play now'))}</div>
<div class="g2-box"><h2>${t('جرّب على ورقة','Try it on paper')}</h2><p class="note">${text(x.write)}</p></div>
<div class="g2-nav">${link(n+1<data.length?term1+'/'+data[n+1].id:term1+'/review',n+1<data.length?t('الدرس اللي بعده','Next lesson'):t('لعبة المراجعة','Review game'))}</div>`;}
function exercise(q,i,game){
 const id='g2-q'+i;const opts=mix(q.choices.map(value=>({value,correct:JSON.stringify(value)===JSON.stringify(q.answer)})));
 const sw=q.swatch?`<span class="g2-swatch g2-swatch-box" style="background:${escape(q.swatch)}" role="img" aria-label="${text(q.alt)}"></span>`:'';
 return `<div class="ex g2-example" data-g2-q="${i}" ${game?'data-g2-game':''} data-mode="${q.mode}"><p id="${id}" class="ex-q">${mixed(q.prompt)}</p>${sw}${q.speech?speakBtn(q.speech,t('اسمع','Listen'))+`<button class="g2-reveal" type="button" aria-expanded="false" data-g2-show>${t('اظهر الكلام','Show transcript')}</button><p hidden data-g2-transcript>${de(q.speech)}</p><p class="g2-audio-note" role="status"></p>`:''}
 ${q.mode==='type'?`<form class="g2-form" autocomplete="off"><input lang="de" dir="ltr" autocapitalize="off" spellcheck="false" required aria-labelledby="${id}"><button type="button" data-g2-check class="next">${t('اتأكد','Check')}</button></form>`:`<div class="options">${opts.map(({value:c,correct})=>`${q.odd?'<div class="g2-odd-choice">':''}<button type="button" class="option g2-option" data-g2-answer="${Number(correct)}" ${game&&session.done?(correct?'disabled style="background:#e7f4f1"':'disabled'):''}>${both(c)}</button>${q.odd?speakBtn(c,t('اسمع','Listen'),t('اسمع','Listen'))+'</div>':''}` ).join('')}</div>`}
 ${q.odd?'<p class="g2-audio-note" role="status"></p>':''}<div class="g2-status" role="status" aria-live="polite">${game&&session.done?(session.correct?t('صح!','Correct!'):t('الإجابة الصح:','Correct answer:')+' '+both(q.answer)):''}</div></div>`;
}
const normalize=s=>s.normalize('NFC').trim().replace(/[.!?]+$/g,'').replace(/\s+/g,' ');
let session=null;
function startGame(){session={questions:mix(data.flatMap(l=>mix(l.ex.filter(q=>q.mode!=='type'&&!q.odd)).slice(0,2))),i:0,score:0,done:false};}
function review(){if(!session)startGame();const {questions,i,score}=session;return `<p class="g2-crumb"><a class="back" href="${base}"><bdi lang="en">Grade 2</bdi></a></p><h1 class="g2-title">${t('لعبة المراجعة','Review game')}</h1>${i<questions.length?`<p class="note">${t('سؤال','Question')} <bdi dir="ltr">${i+1} / ${questions.length}</bdi></p>${exercise(questions[i],i,true)}<button class="next" type="button" data-g2-next ${session.done?'':'hidden'}>${t('اللي بعده','Next')}</button>`:`<div class="g2-box"><h2>${t('خلصت المراجعة!','Review complete!')}</h2><p>${t('النتيجة','Score')}: <bdi>${score} / ${questions.length}</bdi></p><button class="next" type="button" data-g2-reset>${t('العب تاني','Play again')}</button></div>`}`;}
let active=null, host;
function render(root,path){host=root;
 if(path.includes('/')){const [term,rest,...extra]=path.split('/');if(term!=='t1'||!rest||extra.length){location.replace(base);return;}path=rest;}
 if(path==='t2'){location.replace(base);return;}if(active==='review'&&path!=='review')session=null;active=path;
 if(path==='')root.innerHTML='<div data-g2-localized>'+home()+'</div>';
 else if(path==='t1')root.innerHTML='<div data-g2-localized>'+termHome()+'</div>';
 else if(path==='games')root.innerHTML='<div data-g2-localized>'+gameHub()+'</div>';
 else if(path==='review')root.innerHTML='<div data-g2-localized>'+review()+'</div>';
 else {const x=data.find(y=>y.id===path);if(!x){location.replace(base);return;}root.innerHTML='<div data-g2-localized>'+lesson(x)+'</div>';}
}
function answer(container,correct,button){const feedback=container.querySelector('.g2-status');const game=container.hasAttribute('data-g2-game');if(game&&session.done)return;
 if(button){container.querySelectorAll('.g2-option').forEach(b=>{b.classList.remove('correct','incorrect');if(correct||game)b.disabled=true; if(game&&b.dataset.g2Answer==='1')b.classList.add('correct');});button.classList.add(correct?'correct':'incorrect');}
 const current=game?session.questions[session.i]:data.find(x=>x.id===active).ex[+container.dataset.g2Q];
 feedback.className='g2-status '+(correct?'correct':'incorrect');
 feedback.innerHTML=correct?t('صح!','Correct!'):game?t('الإجابة الصح:','Correct answer:')+' '+both(current.answer):t('حاول تاني.','Try again.');
 if(correct&&current.odd)feedback.innerHTML+=' '+text(current.explain);
 if(game){session.done=true;session.correct=correct;session.score+=Number(correct);host.querySelector('[data-g2-next]').hidden=false;host.querySelector('[data-g2-next]').focus();}
}
document.addEventListener('click',e=>{if(!host||!location.hash.startsWith(base)||!host.contains(e.target))return;const say=e.target.closest('[data-g2-say]');if(say){play(say.dataset.g2Say,say);return;}
 const check=e.target.closest('[data-g2-check]');if(check){checkTyped(check.closest('.g2-form'));return;}
 const option=e.target.closest('[data-g2-answer]');if(option){answer(option.closest('[data-g2-q]'),option.dataset.g2Answer==='1',option);return;}
 const show=e.target.closest('[data-g2-show]');if(show){const p=show.parentElement.querySelector('[data-g2-transcript]');p.hidden=!p.hidden;show.setAttribute('aria-expanded',String(!p.hidden));show.innerHTML=p.hidden?t('اظهر الكلام','Show transcript'):t('اخفي الكلام','Hide transcript');return;}
 const jump=e.target.closest('[data-g2-jump]');if(jump){e.preventDefault();const p=byId(jump.dataset.g2Jump);p.focus();p.scrollIntoView();return;}
 if(e.target.closest('[data-g2-next]')){session.i++;session.done=false;render(host,'review');host.querySelector('.g2-title').setAttribute('tabindex','-1');host.querySelector('.g2-title').focus();}
 if(e.target.closest('[data-g2-reset]')){startGame();render(host,'review');}
});
function checkTyped(form){const container=form.closest('[data-g2-q]');const q=data.find(x=>x.id===active).ex[+container.dataset.g2Q];if(form.elements[0].value.trim())answer(container,normalize(form.elements[0].value)===normalize(q.answer));}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.g2-form input')){e.preventDefault();checkTyped(e.target.closest('.g2-form'));}});
document.addEventListener('submit',e=>{if(!e.target.matches('.g2-form'))return;e.preventDefault();checkTyped(e.target);});
window.G2={render,leave(){session=null;active=null;}};
})();
