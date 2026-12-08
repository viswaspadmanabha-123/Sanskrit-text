(() => {
  const $ = id => document.getElementById(id);
  const select = $('sentenceLabExample'), input = $('sentenceLabInput'), result = $('sentenceLabResult'), alternatives = $('sentenceLabAlternatives');
  if (!select || !input || !result || !alternatives) return;
  let library = [];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tokenize = text => text.replace(/[।॥,;!?]/g,' ').trim().split(/\s+/).filter(Boolean);
  const cautiousHint = word => {
    if (/(ति|तः|न्ति|सि|थः|थ|मि|वः|मः|ते|ेते|न्ते)$/.test(word)) return 'Possible finite verb ending; confirm the dhātu, lakāra, person and pada in context.';
    if (/(ः|म्|ौ|ाः|ेन|या|ाय|स्य|ेभ्यः|ेभ्य|ेṣu|ेषु|स्याः)$/.test(word)) return 'Possible nominal ending; determine stem class, gender, number and vibhakti from context.';
    if (/(त्वा|य|तुम्)$/.test(word)) return 'May be an indeclinable verbal form (e.g. absolutive or infinitive); inspect the derivation.';
    return 'Unclassified by this small rule set. Check the stem, sandhi and context; do not infer gender or case from this form alone.';
  };
  function loadExample() {
    const ex = library.find(x => x.id === select.value); if (!ex) return;
    input.value = ex.sentences[0].sa;
    renderAlternatives(ex);
    analyse();
  }
  function renderAlternatives(ex) {
    alternatives.innerHTML = ex.sentences.map((s,i)=>`<article class="sentence-frame"><b>Frame ${i+1}</b><div class="dev">${esc(s.sa)}</div><div class="iast">${esc(s.iast)}</div><p>${esc(s.note)}</p><button type="button" class="soft-btn sentence-frame-use" data-index="${i}">Analyse this version</button></article>`).join('');
    alternatives.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{input.value=ex.sentences[Number(b.dataset.index)].sa;analyse();}));
  }
  function analyse() {
    const text=input.value.trim(); if(!text){result.innerHTML='<p>Enter a sentence first.</p>';return;}
    const ex=library.find(x=>x.id===select.value);
    const tokens=tokenize(text);
    const known=ex && ex.words;
    const rows=tokens.map(w=>{
      const hit=known && known[w];
      return `<tr><td class="dev">${esc(w)}</td><td>${hit?esc(hit.iast):'—'}</td><td>${hit?esc(hit.type):'Needs review'}</td><td>${hit?esc(hit.detail):esc(cautiousHint(w))}</td></tr>`;
    }).join('');
    const allKnown=known && tokens.every(w=>known[w]);
    result.innerHTML=`<h3>Word-by-word analysis</h3><div class="table-wrap"><table class="learning-table"><thead><tr><th>Word</th><th>IAST</th><th>Word type</th><th>Grammatical analysis / hint</th></tr></thead><tbody>${rows}</tbody></table></div><p class="sentence-lab-note">${allKnown?'The displayed forms are matched to the selected guided example.':'Some or all forms are not in the selected example. Hints are tentative, not a definitive parse.'}</p><h4>How to proceed</h4><ol><li>Find the finite verb and identify its person and number.</li><li>Look for the nominative form that agrees with the verb, where applicable.</li><li>Identify the object and other case relationships from endings and meaning.</li><li>Check gender and number against the noun stem and its paradigm.</li><li>Rearrange into a clear anvaya, then translate literally before polishing.</li></ol><p><a href="#grammarReference">Open the Grammar Reference</a> · <a href="#upanishadLearning">Practise with source texts</a></p>`;
  }
  fetch('data/sentence-lab.json').then(r=>{if(!r.ok)throw Error('data unavailable');return r.json();}).then(data=>{library=data.examples;loadExample();}).catch(()=>{result.textContent='Sentence laboratory data could not be loaded. Run this site through a local server or static host.';});
  $('sentenceLabLoad').addEventListener('click',loadExample);
  $('sentenceLabAnalyse').addEventListener('click',analyse);
  $('sentenceLabClear').addEventListener('click',()=>{input.value='';result.innerHTML='<p>Enter a sentence and select Analyse sentence.</p>';});
  select.addEventListener('change',loadExample);
})();
