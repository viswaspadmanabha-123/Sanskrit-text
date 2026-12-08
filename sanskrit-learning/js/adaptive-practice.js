/* Phase 10: score-informed revision dashboard and curated grammar practice. */
(() => {
  const $ = id => document.getElementById(id);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const statsKey = 'sanskritPathGrammarPracticeV1';
  let bank = [], session = [], position = 0, score = 0, answered = false;
  const readStats = () => { try { return JSON.parse(localStorage.getItem(statsKey) || '{}'); } catch { return {}; } };
  const writeStats = s => { try { localStorage.setItem(statsKey, JSON.stringify(s)); } catch {} };
  const levelNames = {2:'Simple sentences',3:'Noun forms and vibhakti',4:'Verb forms',5:'Sandhi and samāsa',6:'Sentence analysis',7:'Prose and participles',8:'Classical reading',9:'Authentic texts',10:'Sustained reading'};
  function renderDashboard() {
    const host = $('learningDashboardContent'); if (!host) return;
    const stats = readStats(), cards = [];
    for (let level=2; level<=10; level++) {
      const best = localStorage.getItem(`sanskritPathLevel${level}Best`);
      if (best !== null) cards.push({level,best:Number(best)});
    }
    const topics = Object.entries(stats).map(([topic,v])=>({topic,...v})).sort((a,b)=>(a.correct/(a.total||1))-(b.correct/(b.total||1)));
    const weak = topics.filter(x=>x.total>=2 && x.correct/x.total<.75).slice(0,3);
    let html = `<div class="learning-stat-card"><b>${cards.length}</b><span>level quizzes with saved results</span></div><div class="learning-stat-card"><b>${topics.reduce((n,x)=>n+x.total,0)}</b><span>grammar practice answers recorded</span></div><div class="learning-stat-card"><b>${topics.length}</b><span>grammar topics attempted</span></div>`;
    if (weak.length) html += `<div class="learning-recommendations"><h3>Suggested revision</h3>${weak.map(x=>`<p><b>${esc(x.topic.replaceAll('-',' '))}</b> · ${x.correct}/${x.total} correct <a href="${esc(x.lesson || '#grammarReference')}">Review related level →</a></p>`).join('')}</div>`;
    else html += `<div class="learning-recommendations"><h3>Next step</h3><p>Complete a few grammar-practice sessions. After at least two attempts in a topic, this panel can identify topics that may benefit from revision.</p></div>`;
    if (cards.length) html += `<div class="learning-level-results"><h3>Saved level quiz best scores</h3><div class="learning-level-grid">${cards.map(x=>`<a href="#level${x.level}"><b>Level ${x.level}</b><span>${esc(levelNames[x.level] || '')}</span><strong>${x.best} correct</strong></a>`).join('')}</div></div>`;
    host.innerHTML = html;
  }
  function renderQuestion() {
    const host = $('grammarPracticeCard'), q = session[position]; answered = false;
    if (!q) { finish(); return; }
    host.innerHTML = `<div class="grammar-practice-progress">QUESTION ${position+1} / ${session.length} · SCORE ${score}</div><h3>${esc(q.prompt)}</h3><div class="grammar-practice-options">${q.options.map((o,i)=>`<button type="button" class="grammar-practice-option" data-answer="${i}">${esc(o)}</button>`).join('')}</div><div id="grammarPracticeFeedback" class="grammar-practice-feedback" aria-live="polite">Choose the best answer.</div><div class="grammar-practice-next"><a href="${esc(q.lesson)}">Review this topic ↗</a><button id="grammarPracticeNext" type="button" class="primary-btn" hidden>${position===session.length-1?'Finish practice':'Next question →'}</button></div>`;
    host.querySelectorAll('[data-answer]').forEach(btn=>btn.addEventListener('click',()=>{
      if (answered) return; answered=true; const selected=Number(btn.dataset.answer), correct=selected===q.answer; if(correct) score++;
      host.querySelectorAll('[data-answer]').forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add('is-correct');else if(i===selected)b.classList.add('is-wrong');});
      $('grammarPracticeFeedback').textContent=(correct?'Correct. ':'Not quite. ')+q.explanation;
      const stats=readStats(), old=stats[q.topic]||{correct:0,total:0,lesson:q.lesson}; old.total++; if(correct)old.correct++; old.lesson=q.lesson; stats[q.topic]=old; writeStats(stats);
      $('grammarPracticeNext').hidden=false;
    }));
    $('grammarPracticeNext').addEventListener('click',()=>{position++;renderQuestion();});
  }
  function finish() {
    $('grammarPracticeCard').innerHTML=`<h3>Practice complete</h3><p>You answered <b>${score} of ${session.length}</b> correctly.</p><p>${score/session.length>=.8?'Good work. Try another topic or move on to a reading passage.':'Review the explanations and revisit the linked lessons before trying again.'}</p><button id="grammarPracticeAgain" type="button" class="primary-btn">Start another practice</button>`;
    $('grammarPracticeAgain').addEventListener('click',start); renderDashboard();
  }
  function start() {
    const topic=$('grammarPracticeTopic').value;
    const pool=bank.filter(q=>topic==='all'||q.topic===topic);
    session=pool.slice().sort(()=>Math.random()-.5).slice(0,Math.min(5,pool.length)); position=0;score=0;
    if(!session.length){$('grammarPracticeCard').innerHTML='<p>No questions are currently available for this topic.</p>';return;}
    renderQuestion();
  }
  document.addEventListener('DOMContentLoaded',async()=>{
    renderDashboard(); $('grammarPracticeStart')?.addEventListener('click',start);
    try { const r=await fetch('data/grammar-practice-bank.json'); if(!r.ok)throw Error('load'); bank=await r.json(); }
    catch { if($('grammarPracticeCard')) $('grammarPracticeCard').textContent='Practice questions could not be loaded. Run the site through a local server or static host (not file://).'; }
  });
})();
