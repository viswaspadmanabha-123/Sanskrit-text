/* Word-form explorer and local spaced vocabulary review. Curated data only. */
(() => {
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const intervals = {again:0, hard:1, good:2, easy:4};
  let paradigms = null, vocabulary = [], queue = [], current = null, revealed = false;
  const storeKey = 'sanskritPathVocabScheduleV1';
  const readSchedule = () => { try { return JSON.parse(localStorage.getItem(storeKey) || '{}'); } catch { return {}; } };
  const writeSchedule = value => { try { localStorage.setItem(storeKey, JSON.stringify(value)); } catch {} };

  async function initForms() {
    const type = $('formType'), item = $('formItem'), lakaraWrap = $('formLakaraWrap'), lakara = $('formLakara');
    if (!type || !item) return;
    try {
      const response = await fetch('data/grammar-paradigms.json');
      if (!response.ok) throw new Error('Could not load grammar paradigms');
      paradigms = await response.json();
      function fillOptions() {
        const list = type.value === 'noun' ? paradigms.nouns : paradigms.verbs;
        item.innerHTML = list.map(x => `<option value="${esc(x.id)}">${esc(x.label)}</option>`).join('');
        lakaraWrap.hidden = type.value !== 'verb';
        fillLakara();
        renderForm();
      }
      function fillLakara() {
        if (type.value !== 'verb') return;
        const entry = paradigms.verbs.find(x => x.id === item.value) || paradigms.verbs[0];
        const choices = Object.keys(entry?.forms_by_lakara || {'लट् · present indicative':entry?.forms || []});
        const previous = lakara.value;
        lakara.innerHTML = choices.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join('');
        if (choices.includes(previous)) lakara.value = previous;
      }
      function renderForm() {
        const list = type.value === 'noun' ? paradigms.nouns : paradigms.verbs;
        const entry = list.find(x => x.id === item.value) || list[0];
        if (!entry) return;
        const selectedLakara = type.value === 'verb' ? (lakara.value || Object.keys(entry.forms_by_lakara || {})[0]) : '';
        const rows = type.value === 'noun' ? entry.forms : (entry.forms_by_lakara?.[selectedLakara] || entry.forms);
        $('wordFormMeta').innerHTML = `<b>${esc(entry.label)}</b><span>${esc(type.value === 'noun' ? `${entry.gender} · ${entry.pattern}` : `${entry.meaning} · ${entry.class} · ${entry.pada} · ${selectedLakara}`)}</span>`;
        $('wordFormHead').innerHTML = type.value === 'noun' ? '<tr><th>Vibhakti · विभक्तिः</th><th>Singular · एकवचनम्</th><th>Dual · द्विवचनम्</th><th>Plural · बहुवचनम्</th></tr>' : '<tr><th>Person · पुरुषः</th><th>Singular · एकवचनम्</th><th>Dual · द्विवचनम्</th><th>Plural · बहुवचनम्</th></tr>';
        $('wordFormBody').innerHTML = rows.map(row => `<tr>${row.map((cell,i)=>`<td>${i===0?`<b>${esc(cell)}</b>`:`<span lang="sa">${esc(cell)}</span>`}</td>`).join('')}</tr>`).join('');
        if (type.value === 'noun') {
          $('wordFormNote').textContent = 'Note: vocative is included as the eighth row. Neuter nominative and accusative forms are identical in the paradigms shown.';
        } else {
          const formation = entry.formation_notes?.[selectedLakara] || '';
          $('wordFormNote').textContent = `Root: ${entry.dhatu}. ${formation} Scope: selected parasmaipada forms only; not a complete generator for all roots or lakāras.`;
        }
      }
      type.addEventListener('change', fillOptions);
      item.addEventListener('change', () => { fillLakara(); renderForm(); });
      lakara?.addEventListener('change', renderForm);
      fillOptions();
    } catch (error) {
      $('wordFormMeta').textContent = 'The paradigm data could not be loaded. Please serve this site through HTTP(S), not file://.';
    }
  }

  async function initVocab() {
    if (!$('vocabReviewCard')) return;
    try {
      const response = await fetch('data/vocabulary-level1.json');
      if (!response.ok) throw new Error('Could not load vocabulary');
      vocabulary = await response.json();
      const schedule = readSchedule(), today = Date.now();
      const due = vocabulary.filter((_,i) => !schedule[i] || (schedule[i].due || 0) <= today);
      $('vocabDueCount').textContent = `${due.length} of ${vocabulary.length} cards due for review`;
    } catch {
      $('vocabDueCount').textContent = 'Vocabulary data could not be loaded. Use the site through HTTP(S).';
    }
  }
  function showCard() {
    revealed = false;
    if (!current) {
      $('vocabReviewCard').innerHTML = '<h3>Review complete</h3><p>You have reached the end of this session. Your next review dates have been saved on this device.</p>';
      $('vocabReviewActions').hidden = true; $('vocabDueCount').textContent = 'Session complete'; return;
    }
    $('vocabReviewCard').innerHTML = `<div class="vocab-review-word" lang="sa">${esc(current.dev)}</div><p class="vocab-review-iaST">${esc(current.iast || '')}</p><button type="button" id="vocabReveal" class="soft-btn">Reveal meaning</button><div id="vocabMeaning" class="vocab-review-meaning" hidden><b>${esc(current.meaning)}</b><p>${esc(current.note || '')}</p><small>${esc(current.type || 'vocabulary')}</small></div>`;
    $('vocabReviewActions').hidden = true;
    $('vocabReveal').addEventListener('click', () => { revealed = true; $('vocabMeaning').hidden = false; $('vocabReviewActions').hidden = false; $('vocabReveal').hidden = true; });
  }
  function advance(quality) {
    if (!current || !revealed) return;
    const schedule = readSchedule(), idx = current._index;
    if (quality === 'again') {
      queue.push(current);
      schedule[idx] = {due: Date.now(), repetitions:0};
    } else {
      const days = intervals[quality];
      schedule[idx] = {due: Date.now() + days*86400000, repetitions: (schedule[idx]?.repetitions || 0)+1, lastQuality:quality};
    }
    writeSchedule(schedule); current = queue.shift() || null; showCard();
    $('vocabDueCount').textContent = `${queue.length + (current ? 1 : 0)} cards remaining in this session`;
  }
  function startReview() {
    const schedule = readSchedule(), now = Date.now();
    queue = vocabulary.map((v,i)=>({...v,_index:i})).filter(v => !schedule[v._index] || (schedule[v._index].due || 0) <= now);
    // Shuffle due cards to vary recall order without affecting stored identities.
    queue.sort(() => Math.random() - 0.5); current = queue.shift() || null;
    showCard(); $('vocabDueCount').textContent = `${queue.length + (current ? 1 : 0)} cards in this session`;
  }
  document.addEventListener('DOMContentLoaded', () => {
    initForms(); initVocab();
    $('vocabStartReview')?.addEventListener('click', startReview);
    $('vocabReviewActions')?.querySelectorAll('button[data-quality]').forEach(btn => btn.addEventListener('click', () => advance(btn.dataset.quality)));
  });
})();
