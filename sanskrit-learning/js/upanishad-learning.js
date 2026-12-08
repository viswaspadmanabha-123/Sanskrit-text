/* Source-linked Sanskrit learning lab. All lesson text and meanings are read from the extracted UP_LIB data. */
(async function(){
 const byId=id=>document.getElementById(id);
 const els=['sourceTextSelect','sourceVerseSelect','sourceSearch','sourceSearchResults','sourceStatus','sourceMantraCard','sourceTextTitle','sourceVerseRef','sourceSpeaker','sourceSanskrit','sourceIAST','sourceRevealAnvaya','sourceRevealTranslation','sourceRevealGrammar','sourceGrammarNotesPanel','sourceAttribution','sourceCollectionSelect','sourcePracticeMode','sourceAnvayaPanel','sourceTranslationPanel','sourceWordCount','sourceWords','sourceWordMeaning','sourceGrammarPanel','sourceWheelsSection','sourceWheels','sourceFieldNotice','sourceNewQuiz','sourceQuizCard','sourceStageSelect','sourceStartStage','sourceStageActivity','sourcePathwayProgress'];
 if(!byId('upanishadLearning'))return;
 const e=Object.fromEntries(els.map(id=>[id,byId(id)]));
 let library=[],classicalLibrary=null,paradigms=null,stage9Data=null,stage10Data=null,stage11Data=null,stage12Data=null,stage13Data=null,stage14Data=null,stage15Data=null,stage16Data=null,currentText=null,currentMantra=null,practice=false,quiz=[],qIndex=0,score=0,answered=false;
 const clean=s=>String(s??'');
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
 const has=(obj,key)=>obj && obj[key]!==undefined && obj[key]!==null && obj[key]!=='';
 const available=(m,k)=>Array.isArray(m[k])?m[k].length>0:has(m,k);
 try{
  const response=await fetch('data/upanishads-learning-library.json');
  if(!response.ok)throw new Error('Could not load the source library ('+response.status+').');
  library=await response.json();
  try{const cr=await fetch('data/classical-reading-library.json');if(cr.ok){classicalLibrary=await cr.json();library.catalog.push(...(classicalLibrary.catalog||[]));}}catch(classicalError){console.warn('Classical text catalogue unavailable',classicalError);}
  const grammarResponse=await fetch('data/grammar-paradigms.json');
  if(!grammarResponse.ok)throw new Error('Could not load the curated grammar paradigm tables.');
  paradigms=await grammarResponse.json();
  const stage9Response=await fetch('data/stage9-sandhi-samasa.json');
  if(!stage9Response.ok)throw new Error('Could not load the Sandhi and Samāsa learning data.');
  stage9Data=await stage9Response.json();
  const stage10Response=await fetch('data/stage10-dhatu-krdanta.json');
  if(!stage10Response.ok)throw new Error('Could not load the Dhātu and Kṛdanta learning data.');
  stage10Data=await stage10Response.json();
  const stage11Response=await fetch('data/stage11-sentence-construction.json');
  if(!stage11Response.ok)throw new Error('Could not load the Sentence Construction learning data.');
  stage11Data=await stage11Response.json();
  const stage12Response=await fetch('data/stage12-learning.json');
  if(!stage12Response.ok)throw new Error('Could not load the Translation Workshop learning data.');
  stage12Data=await stage12Response.json();
  const stage13Response=await fetch('data/stage13-learning.json');
  if(!stage13Response.ok)throw new Error('Could not load the Connected Reading learning data.');
  stage13Data=await stage13Response.json();
  const stage14Response=await fetch('data/stage14-learning.json');
  if(!stage14Response.ok)throw new Error('Could not load the Independent Reading Capstone data.');
  stage14Data=await stage14Response.json();
  const stage15Response=await fetch('data/stage15-vedic-reading.json');
  if(!stage15Response.ok)throw new Error('Could not load the Vedic Text Reading data.');
  stage15Data=await stage15Response.json();
  const stage16Response=await fetch('data/stage16-shiksha.json');
  if(!stage16Response.ok)throw new Error('Could not load the Sanskrit Phonetics learning data.');
  stage16Data=await stage16Response.json();
  filterCollections();
  e.sourceStatus.textContent=`Loaded ${library.catalog.length} texts and ${library.catalog.reduce((n,t)=>n+t.mantras.length,0).toLocaleString()} source entries, including selected classical literature extracts.`;
  e.sourceTextSelect.addEventListener('change',()=>selectText(e.sourceTextSelect.value));
  if(e.sourceCollectionSelect)e.sourceCollectionSelect.addEventListener('change',()=>filterCollections());
  e.sourceVerseSelect.addEventListener('change',()=>selectMantra(Number(e.sourceVerseSelect.value)));
  e.sourceSearch.addEventListener('input',search);
  e.sourceRevealAnvaya.addEventListener('click',()=>togglePanel('sourceAnvayaPanel','sourceRevealAnvaya','Show anvaya','Hide anvaya'));
  e.sourceRevealTranslation.addEventListener('click',()=>togglePanel('sourceTranslationPanel','sourceRevealTranslation','Show translation','Hide translation'));
  e.sourceRevealGrammar.addEventListener('click',()=>togglePanel('sourceGrammarNotesPanel','sourceRevealGrammar','Show grammar notes','Hide grammar notes'));
  e.sourcePracticeMode.addEventListener('click',()=>{practice=!practice;e.sourcePracticeMode.textContent=practice?'Turn off practice mode':'Turn on practice mode';renderWords();});
  e.sourceNewQuiz.addEventListener('click',startQuiz);
  e.sourceStartStage.addEventListener('click',startStage);
  e.sourceStageSelect.addEventListener('change',renderStageProgress);
  if(!e.sourceTextSelect.value&&library.catalog.length)filterCollections();
 }catch(err){e.sourceStatus.textContent='The Upanishads learning data could not be loaded. Please deploy the complete folder, including sanskrit-learning/data/upanishads-learning-library.json. '+err.message;}
 function filterCollections(){
  const mode=e.sourceCollectionSelect?.value||'all';
  const items=library.catalog.filter(t=>mode==='all'||(mode==='classical'?String(t.id).startsWith('kalidasa-')||String(t.id).startsWith('bhasa-'):!String(t.id).startsWith('kalidasa-')&&!String(t.id).startsWith('bhasa-')));
  const previous=e.sourceTextSelect.value;
  e.sourceTextSelect.replaceChildren();
  items.forEach(t=>{const o=el('option','',`${t.title_en} · ${t.mantras.length} entries`);o.value=t.id;e.sourceTextSelect.append(o);});
  if(items.length){const chosen=items.find(t=>t.id===previous)||items[0];e.sourceTextSelect.value=chosen.id;selectText(chosen.id);}
 }
 function selectText(id){currentText=library.catalog.find(t=>t.id===id);if(!currentText)return;e.sourceVerseSelect.replaceChildren();currentText.mantras.forEach((m,i)=>{const o=el('option','',`${m.ref||'Entry '+(i+1)}${m.section?' · '+m.section:''}`);o.value=String(i);e.sourceVerseSelect.append(o);});e.sourceVerseSelect.disabled=!currentText.mantras.length;e.sourceSearch.value='';e.sourceSearchResults.replaceChildren();selectMantra(0);e.sourceNewQuiz.disabled=!currentText.mantras.some(m=>Array.isArray(m.pada)&&m.pada.length);renderStageProgress();e.sourceStageActivity.replaceChildren(el('p','','Choose a learning stage and start. Exercises will use the currently selected mantra or verse.'));}
 function selectMantra(i){if(!currentText)return;currentMantra=currentText.mantras[i];if(!currentMantra)return;e.sourceVerseSelect.value=String(i);renderMantra();if(e.sourceStageActivity)e.sourceStageActivity.replaceChildren(el('p','','A new source entry is selected. Start or repeat the chosen learning stage to study it.'));}
 function togglePanel(panelId,buttonId,show,hide){const p=byId(panelId);p.hidden=!p.hidden;byId(buttonId).textContent=p.hidden?show:hide;}
 function renderMantra(){const m=currentMantra,t=currentText;e.sourceMantraCard.hidden=false;e.sourceTextTitle.textContent=t.title_en+' · '+t.title;e.sourceVerseRef.textContent=m.ref||'Selected text';e.sourceSpeaker.textContent=m.speaker||m.speaker_en||'';e.sourceSanskrit.textContent=m.sa||'';e.sourceIAST.textContent=m.iast||'';e.sourceIAST.hidden=!m.iast;
  e.sourceAnvayaPanel.replaceChildren();e.sourceTranslationPanel.replaceChildren();
  if(has(m,'anvaya'))e.sourceAnvayaPanel.append(el('h4','', 'Anvaya · अन्वयः'),el('p','source-anvaya',m.anvaya));else e.sourceAnvayaPanel.append(el('p','', 'Anvaya is not supplied for this entry in the source file.'));
  if(has(m,'anvayartha'))e.sourceAnvayaPanel.append(el('h4','', 'Anvayārtha · अन्वयार्थः'),el('p','',m.anvayartha));
  if(has(m,'translation'))e.sourceTranslationPanel.append(el('h4','','Translation'),el('p','',m.translation));else e.sourceTranslationPanel.append(el('p','','A translation is not supplied for this entry in the source file.'));
  e.sourceGrammarNotesPanel.replaceChildren();
  if(Array.isArray(m.grammar)&&m.grammar.length){
   e.sourceGrammarNotesPanel.append(el('h4','','Grammar notes · व्याकरणविचारः'));
   m.grammar.forEach(([form,note])=>{const row=el('div','source-grammar-note');row.append(el('strong','',form),el('p','',note));e.sourceGrammarNotesPanel.append(row);});
  }else e.sourceGrammarNotesPanel.append(el('p','','No source-specific grammar notes are supplied for this entry.'));
  e.sourceAnvayaPanel.hidden=true;e.sourceTranslationPanel.hidden=true;e.sourceGrammarNotesPanel.hidden=true;e.sourceRevealAnvaya.textContent='Show anvaya';e.sourceRevealTranslation.textContent='Show translation';e.sourceRevealGrammar.textContent='Show grammar notes';
  e.sourceAttribution.replaceChildren();
  const attribution=m.source_note||m.source||t.source_note||'';
  if(attribution)e.sourceAttribution.append(el('span','',attribution));
  if(m.source_url){const link=el('a','','Open source edition ↗');link.href=m.source_url;link.target='_blank';link.rel='noopener';e.sourceAttribution.append(link);}
  
  e.sourceWordCount.textContent=Array.isArray(m.pada)?`${m.pada.length} word entries`:'No padapāṭha supplied';renderWords();
  e.sourceWheels.replaceChildren();if(Array.isArray(m.wheels)&&m.wheels.length){m.wheels.forEach(w=>{const row=el('div','source-wheel-row');[['Kriyā · क्रिया',w.kriya],['Kartṛ · कर्तृ',w.kartr],['Karma · कर्म',w.karma],['Karaṇa · करण',w.karana],['Sampradāna · सम्प्रदान',w.sampradana],['Apādāna · अपादान',w.apadana],['Adhikaraṇa · अधिकरण',w.adhikarana]].forEach(([label,value])=>{if(has(w,valueKey(label))){row.append(el('strong','',label),el('span','',clean(value)));}});if(has(w,'note'))row.append(el('small','source-note',w.note));e.sourceWheels.append(row);});e.sourceWheelsSection.hidden=false;}else e.sourceWheelsSection.hidden=true;
  const absent=[];if(!has(m,'iast'))absent.push('IAST');if(!available(m,'pada'))absent.push('padapāṭha');if(!has(m,'anvaya'))absent.push('anvaya');if(!has(m,'translation'))absent.push('translation');e.sourceFieldNotice.textContent=absent.length?'Not present in this source entry: '+absent.join(', ')+'.':'This entry contains IAST, padapāṭha, anvaya and translation.';
  e.sourceQuizCard.textContent='Generate a vocabulary quiz using the selected text’s own padapāṭha entries.';
 }
 function valueKey(label){return ({'Kriyā · क्रिया':'kriya','Kartṛ · कर्तृ':'kartr','Karma · कर्म':'karma','Karaṇa · करण':'karana','Sampradāna · सम्प्रदान':'sampradana','Apādāna · अपादान':'apadana','Adhikaraṇa · अधिकरण':'adhikarana'})[label];}
 function renderWords(){e.sourceWords.replaceChildren();e.sourceWordMeaning.textContent='Select a word above.';e.sourceGrammarPanel.hidden=true;e.sourceGrammarPanel.replaceChildren();const words=Array.isArray(currentMantra.pada)?currentMantra.pada:[];if(!words.length){e.sourceWords.append(el('p','', 'Padapāṭha is not available for this entry in the source data.'));return;}words.forEach((w,i)=>{const b=el('button','source-word',w.w||`Word ${i+1}`);b.type='button';b.addEventListener('click',()=>{e.sourceWordMeaning.replaceChildren(el('strong','source-word-selected',w.w||''));if(practice){e.sourceWordMeaning.append(el('span','',' · Think of the meaning, then reveal it. '));const reveal=el('button','source-word-reveal','Reveal meaning');reveal.type='button';reveal.addEventListener('click',()=>{e.sourceWordMeaning.replaceChildren(el('strong','source-word-selected',w.w||''),el('span','', ' · '+(w.g||'Meaning not supplied')));e.sourceWordMeaning.append(actionButton('Explore grammatical form',()=>showGrammar(w),'soft-btn'));});e.sourceWordMeaning.append(reveal);}else{e.sourceWordMeaning.append(el('span','', ' · '+(w.g||'Meaning not supplied')));e.sourceWordMeaning.append(actionButton('Explore grammatical form',()=>showGrammar(w),'soft-btn'));}});e.sourceWords.append(b);});}
 const indeclinables=new Map([['च','and'],['न','not'],['वै','indeed'],['एव','only / indeed'],['हि','for / indeed'],['इति','thus / quotation marker'],['अथ','now / then'],['नु','now / indeed'],['तु','but'],['अपि','also / even'],['यथा','as / just as'],['तथा','so / in that way']]);
 const nominalEndings=[
  ['ेभ्यः','dative / ablative plural candidate'],['ेभ्यस्','dative / ablative plural candidate'],['ानाम्','genitive plural candidate'],['ाभिः','instrumental plural candidate'],['ेषु','locative plural candidate'],['ासु','locative plural candidate'],['योः','genitive / locative dual candidate'],['ाय','dative singular candidate'],['ेन','instrumental singular candidate'],['ात्','ablative singular candidate'],['स्य','genitive singular candidate'],['ाम्','accusative plural candidate (feminine ā-stem pattern)'],['ान्','accusative plural candidate (masculine a-stem pattern)'],['ैः','instrumental plural candidate'],['ेः','genitive singular candidate (i-stem pattern; context needed)'],['ाः','nominative / accusative plural candidate depending on stem and gender'],['ाः','nominative plural candidate (ā-stem feminine pattern)'],['ः','nominative singular masculine candidate; also other forms in context'],['म्','accusative singular neuter/masculine candidate; also stem-final form'],['ा','nominative / accusative singular feminine ā-stem candidate'],['ी','nominative singular feminine ī-stem candidate'],['े','locative singular or nominative/accusative dual candidate'],['ि','locative singular i-stem candidate'],['ौ','nominative / accusative dual candidate'],['ु','possible u-stem form; case requires paradigm'],['ा','feminine ā-stem ending candidate']
 ];
 const verbEndings=[['न्ति','present indicative, 3rd person plural, parasmaipada candidate'],['न्ते','present indicative, 3rd person plural, ātmanepada candidate'],['थः','2nd person dual candidate (present parasmaipada pattern)'],['तः','3rd person dual candidate (present parasmaipada pattern)'],['मः','1st person plural candidate (present parasmaipada pattern)'],['वः','1st person dual candidate (present parasmaipada pattern)'],['सि','2nd person singular candidate (present parasmaipada pattern)'],['ति','3rd person singular candidate (present parasmaipada pattern)'],['ते','3rd person singular candidate (present ātmanepada pattern)'],['मि','1st person singular candidate (present parasmaipada pattern)'],['े','possible ātmanepada / nominal ending; highly ambiguous']];
 const knownVerbForms=new Map([['आसीत्','known verbal form in this source gloss: “was”; likely imperfect, 3rd person singular of √अस्'],['असृजत','known verbal form in this source gloss: “created”; imperfect, 3rd person singular of √सृज्'],['ईक्षत','verbal form glossed “reflected / saw”; ātmanepada form, person/tense interpretation depends on context'],['उवाच','verbal form glossed “said”; perfect, 3rd person singular of √वच्'],['भवति','present indicative, 3rd person singular of √भू'],['वेद','verbal form glossed “knows”; present form of √विद्'],['तरति','present indicative, 3rd person singular of √तॄ'],['लभ्यः','gerundive / potential passive participle candidate; masculine nominative singular in this context only if agreement confirms it']]);
 function analyseForm(w){const form=clean(w.w).trim(),out=[];if(indeclinables.has(form))out.push({kind:'Indeclinable · अव्ययम्',detail:indeclinables.get(form),confidence:'lexical lookup'});if(knownVerbForms.has(form))out.push({kind:'Verbal / derived form',detail:knownVerbForms.get(form),confidence:'curated form note'});
  const matches=verbEndings.filter(([end])=>form.endsWith(end));if(matches.length)out.push(...matches.slice(0,2).map(([end,detail])=>({kind:'Possible verbal ending',detail:`Ending “${end}”: ${detail}`,confidence:'pattern only'})));
  const nm=nominalEndings.filter(([end])=>form.endsWith(end)).sort((a,b)=>b[0].length-a[0].length);if(nm.length)out.push(...nm.slice(0,3).map(([end,detail])=>({kind:'Possible nominal ending',detail:`Ending “${end}”: ${detail}`,confidence:'pattern only'})));
  if(!out.length)out.push({kind:'No simple ending recognised',detail:'This form may be an irregular form, stem, compound member, sandhi form, Vedic form, or an ending not covered by this introductory pattern list.',confidence:'not analysed'});
  return out;
 }
 function showGrammar(w){const candidates=analyseForm(w);e.sourceGrammarPanel.replaceChildren();e.sourceGrammarPanel.hidden=false;e.sourceGrammarPanel.append(el('h4','','Grammar explorer · रूपविचारः'),el('p','',`Selected source word: ${w.w}. Source-supplied meaning: ${w.g||'not supplied'}.`));candidates.forEach(c=>{const card=el('div','source-grammar-candidate');card.append(el('strong','',c.kind),el('p','',c.detail),el('small','',`Basis: ${c.confidence}`));e.sourceGrammarPanel.append(card);});e.sourceGrammarPanel.append(el('p','source-stage-note','Caution: ending matching is a learning aid, not a complete Sanskrit morphological parser. A suffix may correspond to several cases, numbers, genders, lakāras or stems. Confirm the form using its sentence, paradigm, dhātu, sandhi and a reliable grammar reference. The supplied padapāṭha gloss is shown separately and is not treated as a grammatical tag.'));}
 function search(){const q=e.sourceSearch.value.trim().toLocaleLowerCase();e.sourceSearchResults.replaceChildren();if(!q||!currentText)return;const hits=[];currentText.mantras.forEach((m,i)=>{if((m.sa||'').toLocaleLowerCase().includes(q)||(m.ref||'').toLocaleLowerCase().includes(q)||(m.anvaya||'').toLocaleLowerCase().includes(q))hits.push({m,i});});hits.slice(0,30).forEach(({m,i})=>{const b=el('button','source-search-hit',`${m.ref||'Entry '+(i+1)} · ${(m.sa||'').replace(/\s+/g,' ').slice(0,100)}`);b.type='button';b.addEventListener('click',()=>{selectMantra(i);e.sourceSearchResults.replaceChildren();});e.sourceSearchResults.append(b);});if(!hits.length)e.sourceSearchResults.append(el('p','','No matching mantra found in this text.'));else if(hits.length>30)e.sourceSearchResults.append(el('small','',`Showing the first 30 of ${hits.length} matches.`));}
 function startQuiz(){const pool=[];currentText.mantras.forEach(m=>(m.pada||[]).forEach(p=>{if(p.w&&p.g&&!pool.some(x=>x.w===p.w&&x.g===p.g))pool.push({w:p.w,g:p.g});}));if(pool.length<4){e.sourceQuizCard.textContent='There are not enough distinct padapāṭha entries in this text to generate a multiple-choice quiz.';return;}quiz=[];const shuffled=pool.sort(()=>Math.random()-.5);quiz=shuffled.slice(0,Math.min(5,shuffled.length)).map(item=>{const distractors=pool.filter(x=>x.g!==item.g).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.g);const options=[item.g,...distractors].sort(()=>Math.random()-.5);return {w:item.w,g:item.g,options,answer:options.indexOf(item.g)};});qIndex=0;score=0;renderQuiz();}
 function renderQuiz(){const q=quiz[qIndex];answered=false;e.sourceQuizCard.replaceChildren();e.sourceQuizCard.append(el('div','source-quiz-count',`Question ${qIndex+1} of ${quiz.length} · Score ${score}`),el('p','source-quiz-question',`What does “${q.w}” mean in this source entry?`));const opts=el('div','source-quiz-options');q.options.forEach((v,i)=>{const b=el('button','source-quiz-option',v);b.type='button';b.addEventListener('click',()=>{if(answered)return;answered=true;if(i===q.answer)score++;opts.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;if(j===q.answer)x.classList.add('correct');else if(j===i)x.classList.add('incorrect');});feedback.textContent=(i===q.answer?'Correct. ':'Not quite. ')+q.w+' — '+q.g;next.hidden=false;});opts.append(b);});const feedback=el('p','source-quiz-feedback','Choose the best meaning.');const next=el('button','primary-btn','Next question');next.type='button';next.hidden=true;next.addEventListener('click',()=>{if(qIndex<quiz.length-1){qIndex++;renderQuiz();}else{e.sourceQuizCard.replaceChildren(el('h4','','Quiz complete'),el('p','',`You scored ${score} out of ${quiz.length}. The questions were generated from the selected text’s padapāṭha.`));const retry=el('button','soft-btn','Try again');retry.type='button';retry.addEventListener('click',startQuiz);e.sourceQuizCard.append(retry);}});e.sourceQuizCard.append(opts,feedback,next);}

 function progressKey(){return 'sanskritSourceStages:'+currentText.id;}
 function completedStages(){try{return JSON.parse(localStorage.getItem(progressKey())||'[]');}catch(_){return [];}}
 function renderStageProgress(){if(!currentText)return;const done=completedStages();e.sourcePathwayProgress.textContent=done.length+' / 16 stages completed for this text';}
 function markStageDone(stage){const done=completedStages();if(!done.includes(stage))done.push(stage);localStorage.setItem(progressKey(),JSON.stringify(done));renderStageProgress();}
 function actionButton(label,fn,cls='soft-btn'){const b=el('button',cls,label);b.type='button';b.addEventListener('click',fn);return b;}
 function stageMessage(title,body){e.sourceStageActivity.replaceChildren(el('h4','',title),el('p','',body));}
 function startStage(){if(!currentText||!currentMantra)return;const stage=Number(e.sourceStageSelect.value),m=currentMantra,pada=Array.isArray(m.pada)?m.pada.filter(x=>x&&x.w&&x.g):[];e.sourceStageActivity.replaceChildren();
  const headings={1:'Stage 1 · Recognise Sanskrit words',2:'Stage 2 · Recall meanings in context',3:'Stage 3 · Padapāṭha and anvaya',4:'Stage 4 · Sentence roles from the source',5:'Stage 5 · Independent translation',6:'Stage 6 · Grammar explorer — investigate word forms',7:'Stage 7 · रूपतालिका — noun and verb paradigms',8:'Stage 8 · Contextual morphology — analyse a source word',9:'Stage 9 · Sandhi and Samāsa — सन्धिः समासश्च',10:'Stage 10 · Dhātu and Kṛdanta — धातुः कृदन्तं च',11:'Stage 11 · Sentence construction — वाक्यरचना',12:'Stage 12 · Translation workshop — अनुवादाभ्यासः',13:'Stage 13 · Connected reading — अनुविच्छिन्नपठनम्',14:'Stage 14 · Independent reading capstone — स्वतन्त्रपठनसमापनम्',15:'Stage 15 · Vedic text reading and accent awareness — वैदिकपाठः',16:'Stage 16 · Sanskrit phonetics and pronunciation — शिक्षा'};
  e.sourceStageActivity.append(el('h4','',headings[stage]));
  if(stage===1||stage===2){
   if(!pada.length){e.sourceStageActivity.append(el('p','','This source entry has no padapāṭha word-and-meaning list. Choose another entry or another stage.'));return;}
   const pool=[];currentText.mantras.forEach(x=>(x.pada||[]).forEach(w=>{if(w&&w.w&&w.g&&!pool.some(z=>z.w===w.w&&z.g===w.g))pool.push({w:w.w,g:w.g});}));
   if(pool.length<2){e.sourceStageActivity.append(el('p','','There are not enough distinct word meanings in this text to create a reliable exercise.'));return;}
   const item=pada[Math.floor(Math.random()*pada.length)],distractors=pool.filter(x=>x.g!==item.g).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.g),options=[item.g,...distractors].sort(()=>Math.random()-.5),correct=options.indexOf(item.g);
   if(stage===2)e.sourceStageActivity.append(el('p','',m.sa||'The Sanskrit text is not supplied for this entry.'));
   e.sourceStageActivity.append(el('p','source-stage-question',stage===1?'Select the meaning of this word: '+item.w:'In the context of the selected mantra, what meaning does this padapāṭha entry carry? '+item.w));
   const choices=el('div','source-stage-options'),feedback=el('p','source-stage-feedback','Choose one answer.');let answered=false;const actions=el('div','source-stage-actions');
   options.forEach((v,i)=>{const b=el('button','',v);b.type='button';b.addEventListener('click',()=>{if(answered)return;answered=true;choices.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;if(j===correct)x.classList.add('correct');else if(j===i)x.classList.add('incorrect');});feedback.textContent=(i===correct?'Correct. ':'Not quite. ')+item.w+' — '+item.g;actions.append(actionButton('Mark stage complete',()=>{markStageDone(stage);feedback.textContent+=' Stage '+stage+' recorded as complete for '+currentText.title_en+'.';},'primary-btn'));});choices.append(b);});
   e.sourceStageActivity.append(choices,feedback,actions);return;
  }
  if(stage===3){
   if(!pada.length){e.sourceStageActivity.append(el('p','','Padapāṭha is not supplied for this entry.'));return;}
   e.sourceStageActivity.append(el('p','','First read the source mantra. Then compare the word entries below with the prose arrangement, if the source provides one. Notice what has changed in word order; do not assume that an omitted form has been supplied.'));
   e.sourceStageActivity.append(el('h5','','Padapāṭha words'),el('p','',pada.map(x=>x.w).join(' · ')));
   if(has(m,'anvaya'))e.sourceStageActivity.append(el('h5','','Source anvaya · अन्वयः'),el('p','source-anvaya',m.anvaya));else e.sourceStageActivity.append(el('p','source-stage-note','Anvaya is not present in this source entry. You can still practise separating and recognising the supplied padapāṭha words.'));
   if(has(m,'anvayartha'))e.sourceStageActivity.append(el('h5','','Anvayārtha'),el('p','',m.anvayartha));
   const checks=el('ul','');['Can you locate each padapāṭha word in the continuous Sanskrit text?','Can you explain the word order in the supplied anvaya?','Can you distinguish the source wording from the prose arrangement?'].forEach(x=>checks.append(el('li','',x)));
   const actions=el('div','source-stage-actions');actions.append(actionButton('I have completed this comparison',()=>{markStageDone(stage);stageMessage('Stage 3 recorded','You marked the padapāṭha and anvaya comparison complete. Continue with another mantra to practise.');},'primary-btn'));e.sourceStageActivity.append(checks,actions);return;
  }
  if(stage===4){
   const wheels=Array.isArray(m.wheels)?m.wheels.filter(w=>w&&w.kriya&&w.kartr):[];
   if(!wheels.length){e.sourceStageActivity.append(el('p','','This entry does not contain enough sentence-role data in its wheels section for a reliable exercise. Select an entry with supplied kriyā and kartṛ fields.'));return;}
   const item=wheels[Math.floor(Math.random()*wheels.length)],others=wheels.map(w=>w.kartr).filter(v=>v&&v!==item.kartr),options=[item.kartr,...others].filter((v,i,a)=>a.indexOf(v)===i).sort(()=>Math.random()-.5);
   if(options.length<2){e.sourceStageActivity.append(el('p','','This entry has only one distinct kartṛ value in its wheels data, so a multiple-choice comparison would not be meaningful.'));return;}
   e.sourceStageActivity.append(el('p','source-stage-question','For the kriyā “'+item.kriya+'”, which kartṛ is recorded in the source wheels?'));
   const choices=el('div','source-stage-options'),feedback=el('p','source-stage-feedback','Choose the kartṛ recorded in the source.'),actions=el('div','source-stage-actions');let answered=false;
   options.forEach(v=>{const b=el('button','',v);b.type='button';b.addEventListener('click',()=>{if(answered)return;answered=true;choices.querySelectorAll('button').forEach(x=>{x.disabled=true;if(x.textContent===item.kartr)x.classList.add('correct');else if(x===b)x.classList.add('incorrect');});feedback.textContent=(v===item.kartr?'Correct. ':'Not quite. ')+'The source records kartṛ: '+item.kartr+'.';actions.append(actionButton('Mark stage complete',()=>{markStageDone(stage);feedback.textContent+=' Stage recorded as complete.';},'primary-btn'));});choices.append(b);});
   e.sourceStageActivity.append(choices,feedback,actions);return;
  }
  if(stage===5){
   e.sourceStageActivity.append(el('p','',m.sa||'Sanskrit text is not supplied for this entry.'),el('p','','Write your own translation before revealing the source translation. If the source supplies anvayārtha, compare your sentence structure with it; then compare your wording with the translation.'));
   const input=el('textarea','');input.placeholder='Write your translation here…';input.setAttribute('aria-label','Your translation');const reveal=el('div','');const actions=el('div','source-stage-actions');
   actions.append(actionButton('Reveal source comparison',()=>{reveal.replaceChildren();if(has(m,'anvayartha'))reveal.append(el('h5','','Source anvayārtha'),el('p','',m.anvayartha));if(has(m,'translation'))reveal.append(el('h5','','Source translation'),el('p','',m.translation));if(!has(m,'anvayartha')&&!has(m,'translation'))reveal.append(el('p','','Neither anvayārtha nor translation is supplied for this entry.'));},'soft-btn'));
   actions.append(actionButton('Mark translation attempt complete',()=>{if(!input.value.trim()){reveal.replaceChildren(el('p','','Write your own attempt before marking this stage complete.'));return;}markStageDone(stage);reveal.append(el('p','source-stage-feedback','Your translation attempt is recorded as complete for this text on this device. Compare it with the source fields when available.'));},'primary-btn'));
   e.sourceStageActivity.append(input,actions,reveal,el('p','source-stage-note','Self-assessment only: this tool does not claim to automatically grade free-form translations.'));return;
  }
  if(stage===6){
   if(!pada.length){e.sourceStageActivity.append(el('p','','This source entry has no padapāṭha word list. Select an entry with supplied words to explore grammatical forms.'));return;}
   e.sourceStageActivity.append(el('p','','Choose a word from the padapāṭha below. The grammar explorer will show possible ending patterns and any curated form notes. Treat these as candidates to investigate, not as a definitive parse.'));
   const picker=el('div','source-stage-options');pada.forEach(w=>{const b=actionButton(w.w,()=>{showGrammar(w);},'soft-btn');picker.append(b);});
   const actions=el('div','source-stage-actions');actions.append(actionButton('Mark grammar investigation complete',()=>{markStageDone(stage);stageMessage('Grammar investigation recorded','You completed a source-based form investigation. The suggested endings are provisional and should be verified against the sentence and a grammar reference.');},'primary-btn'));
   e.sourceStageActivity.append(picker,actions);return;
  }
  if(stage===7){
   e.sourceStageActivity.append(el('p','','Study complete reference paradigms. Choose a noun stem or verb root. These tables are curated reference patterns; they are not automatic parses of the selected mantra.'));
   const kind=el('select','');kind.setAttribute('aria-label','Paradigm type');[['nouns','Subanta · nominal declension'],['verbs','Tiṅanta · present verb conjugation']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;kind.append(o);});
   const pick=el('select','');pick.setAttribute('aria-label','Choose a paradigm');
   const tableWrap=el('div','paradigm-table-wrap');const meta=el('div','paradigm-meta');
   function draw(){const list=paradigms[kind.value]||[];pick.replaceChildren();list.forEach(x=>{const o=el('option','',x.label);o.value=x.id;pick.append(o);});render();}
   function render(){const item=(paradigms[kind.value]||[]).find(x=>x.id===pick.value);tableWrap.replaceChildren();meta.replaceChildren();if(!item)return;
    if(kind.value==='nouns'){
     meta.append(el('h5','',item.label),el('p','',item.gender+' · '+item.pattern));
     const table=el('table','paradigm-table');const head=el('tr','');['विभक्तिः','एकवचनम्','द्विवचनम्','बहुवचनम्'].forEach(v=>head.append(el('th','',v)));const thead=el('thead','');thead.append(head);table.append(thead);const body=el('tbody','');item.forms.forEach(row=>{const tr=el('tr','');row.forEach((v,i)=>tr.append(el(i?'td':'th','',v)));body.append(tr);});table.append(body);tableWrap.append(table);
    }else{
     meta.append(el('h5','',item.label),el('p','',`धातुः ${item.dhatu} · ${item.meaning} · ${item.class} · ${item.pada} · ${item.lakara}`));
     const table=el('table','paradigm-table');const head=el('tr','');['पुरुषः','एकवचनम्','द्विवचनम्','बहुवचनम्'].forEach(v=>head.append(el('th','',v)));const thead=el('thead','');thead.append(head);table.append(thead);const body=el('tbody','');item.forms.forEach(row=>{const tr=el('tr','');row.forEach((v,i)=>tr.append(el(i?'td':'th','',v)));body.append(tr);});table.append(body);tableWrap.append(table);
    }
   }
   kind.addEventListener('change',draw);pick.addEventListener('change',render);draw();
   const notes=el('ul','paradigm-notes');paradigms.notes.forEach(n=>notes.append(el('li','',n)));
   const actions=el('div','source-stage-actions');actions.append(actionButton('Mark paradigm study complete',()=>{markStageDone(stage);stageMessage('Paradigm study recorded','You completed a study session using the curated nominal and verbal reference tables. Use the selected mantra to investigate real forms separately.');},'primary-btn'));
   e.sourceStageActivity.append(el('label','','Paradigm family'),kind,el('label','','Specific paradigm'),pick,meta,tableWrap,el('h5','','How to use these tables'),notes,actions);return;
  }

  if(stage===8){
   if(!pada.length){e.sourceStageActivity.append(el('p','','This source entry has no padapāṭha word list. Choose an entry that supplies individual words.'));return;}
   e.sourceStageActivity.append(el('p','','Choose a word from this mantra. The exercise searches the curated reference paradigms for exact surface-form matches. A match is a candidate, not proof: confirm it against the sentence, anvaya, meaning and a fuller grammar reference.'));
   const wordPick=el('select','');wordPick.setAttribute('aria-label','Select a source word');
   pada.forEach((w,i)=>{const o=el('option','',`${w.w} — ${w.g||'meaning not supplied'}`);o.value=String(i);wordPick.append(o);});
   const results=el('div','context-morph-results'),sentence=el('div','context-morph-context');
   const analysis=el('textarea','');analysis.placeholder='Your analysis: stem / dhātu, case or lakāra, number, gender or person, and why it fits the sentence…';analysis.setAttribute('aria-label','Your grammatical analysis');
   const status=el('p','source-stage-feedback','Select a word to inspect possible paradigm matches.');
   function inspect(){
    const w=pada[Number(wordPick.value)];results.replaceChildren();sentence.replaceChildren();const matches=[];
    (paradigms.nouns||[]).forEach(item=>(item.forms||[]).forEach(row=>row.slice(1).forEach((form,ci)=>{if(form===w.w)matches.push({kind:'Nominal form · सुबन्तम्',item,row:row[0],number:['एकवचनम्','द्विवचनम्','बहुवचनम्'][ci]});})));
    (paradigms.verbs||[]).forEach(item=>(item.forms||[]).forEach(row=>row.slice(1).forEach((form,ci)=>{if(form===w.w)matches.push({kind:'Verbal form · तिङन्तम्',item,row:row[0],number:['एकवचनम्','द्विवचनम्','बहुवचनम्'][ci]});})));
    results.append(el('h5','','Candidate matches in the supplied reference tables'));
    if(!matches.length)results.append(el('p','','No exact match was found in the current curated tables. This does not mean the word is invalid or unanalyzable: it may belong to a paradigm not yet included, or be a compound, sandhi form, indeclinable, participle or another construction. Do not force a match.'));
    matches.forEach((m,i)=>{const card=el('div','source-grammar-candidate');const detail=m.kind.startsWith('Nominal')?`${m.row} · ${m.number} · ${w.w} · ${m.item.gender}`:`${m.row} · ${m.number} · ${w.w} · ${m.item.dhatu} (${m.item.meaning})`;
     card.append(el('strong','',`${i+1}. ${m.kind} · ${m.item.label}`),el('p','',detail),el('small','',m.kind.startsWith('Nominal')?m.item.pattern:`${m.item.class} · ${m.item.pada} · ${m.item.lakara}`));
     card.append(actionButton('Inspect this candidate',()=>{const table=el('table','paradigm-table'),head=el('tr','');(m.kind.startsWith('Nominal')?['विभक्तिः','एकवचनम्','द्विवचनम्','बहुवचनम्']:['पुरुषः','एकवचनम्','द्विवचनम्','बहुवचनम्']).forEach(v=>head.append(el('th','',v)));const thead=el('thead','');thead.append(head);table.append(thead);const body=el('tbody','');m.item.forms.forEach(row=>{const tr=el('tr','');row.forEach((v,j)=>tr.append(el(j?'td':'th','',v)));body.append(tr);});table.append(body);const wrap=el('div','paradigm-table-wrap');wrap.append(table);sentence.replaceChildren(el('h5','','Full reference paradigm'),el('p','',m.item.label),wrap,el('p','source-stage-note','This table contains the selected surface form. Check whether its grammatical role makes sense in the sentence; identical forms can have more than one analysis.'));status.textContent='Candidate selected. Explain why this form fits the source sentence in your own words.';},'soft-btn'));
     results.append(card);
    });
    sentence.append(el('h5','','Source context'),el('p','source-anvaya',m.sa||'Sanskrit text is not supplied for this entry.'));
    if(has(m,'anvaya'))sentence.append(el('h5','','Supplied anvaya'),el('p','source-anvaya',m.anvaya));
    if(Array.isArray(m.wheels)&&m.wheels.length){sentence.append(el('h5','','Supplied sentence-role data'));m.wheels.forEach(x=>sentence.append(el('p','',`${x.kriya||'—'} · kartṛ: ${x.kartr||'—'} · karma: ${x.karma||'—'}`)));}
    status.textContent=`Selected ${w.w}. Meaning supplied by source: ${w.g||'not supplied'}. ${matches.length} exact reference-table candidate(s) found.`;
   }
   wordPick.addEventListener('change',inspect);inspect();
   const actions=el('div','source-stage-actions');actions.append(actionButton('Record my contextual analysis',()=>{if(!analysis.value.trim()){status.textContent='Write your reasoning before recording this investigation.';return;}markStageDone(8);status.textContent='Your contextual analysis was marked complete on this device. This is self-assessment, not an automatically verified grammatical parse.';},'primary-btn'));
   e.sourceStageActivity.append(el('h5','','Source word'),wordPick,results,sentence,el('h5','','Write your grammatical reasoning'),analysis,status,actions,el('p','source-stage-note','The current reference bank contains five nominal paradigms and three present-parasmaipada paradigms only. It does not cover every form in the Upanishads corpus. Candidate matches are limited to those curated tables.'));
   return;
  }
  if(stage===9){
   if(!stage9Data){e.sourceStageActivity.append(el('p','','The Stage 9 lesson data could not be loaded.'));return;}
   e.sourceStageActivity.append(el('p','','Learn to recognise word boundaries and compound relationships. The examples below are curated teaching examples, not automatic analyses of the selected Upanishad entry. Use the source passage at the end to practise applying the method yourself.'));
   const mode=el('select','');mode.setAttribute('aria-label','Choose Sandhi or Samāsa practice');[['sandhi','Sandhi · सन्धि'],['samasa','Samāsa · समास']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;mode.append(o);});
   const itemPick=el('select','');itemPick.setAttribute('aria-label','Choose an example');
   const example=el('div','source-grammar-panel'),question=el('div',''),feedback=el('p','source-stage-feedback','Choose an example and attempt the question.'),actions=el('div','source-stage-actions');
   let attempted=false,activeItem=null;
   function loadExample(){const list=stage9Data[mode.value]||[];itemPick.replaceChildren();list.forEach((x,i)=>{const o=el('option','',mode.value==='sandhi'?`${x.joined} · ${x.rule}`:`${x.form} · ${x.type}`);o.value=String(i);itemPick.append(o);});renderExample();}
   function renderExample(){const list=stage9Data[mode.value]||[];activeItem=list[Number(itemPick.value)]||list[0];if(!activeItem)return;attempted=false;question.replaceChildren();feedback.textContent='Choose the best answer.';example.replaceChildren();
    const form=mode.value==='sandhi'?activeItem.joined:activeItem.form;
    example.append(el('h4','',mode.value==='sandhi'?'Sandhi example · सन्धिः':'Compound example · समासः'),el('div','source-stage-question',form));
    const choices=el('div','source-stage-options');activeItem.options.forEach((v,i)=>{const b=el('button','',v);b.type='button';b.addEventListener('click',()=>{if(attempted)return;attempted=true;choices.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;if(j===activeItem.answer)x.classList.add('correct');else if(j===i)x.classList.add('incorrect');});feedback.textContent=(i===activeItem.answer?'Correct. ':'Not quite. ')+ (mode.value==='sandhi'?activeItem.parts:activeItem.vigraha)+'. '+activeItem.explanation;});choices.append(b);});
    question.append(el('p','source-stage-question',activeItem.question),choices);
   }
   mode.addEventListener('change',loadExample);itemPick.addEventListener('change',renderExample);loadExample();
   const apply=el('textarea','');apply.placeholder='Apply the method to the selected source mantra: note a possible sandhi boundary or compound, your proposed split / vigraha, and the evidence you used…';apply.setAttribute('aria-label','Source text sandhi and compound analysis');
   const source=el('div','source-grammar-panel');source.append(el('h5','','Your selected source passage'),el('p','source-anvaya',m.sa||'Sanskrit text is not supplied for this entry.'));
   if(pada.length)source.append(el('h5','','Source padapāṭha'),el('p','',pada.map(w=>w.w).join(' · ')));
   if(has(m,'anvaya'))source.append(el('h5','','Source anvaya'),el('p','source-anvaya',m.anvaya));
   actions.append(actionButton('Record my Sandhi / Samāsa analysis',()=>{if(!attempted){feedback.textContent='First attempt the selected example question.';return;}if(!apply.value.trim()){feedback.textContent+=' Then write an observation about the selected source passage before recording completion.';return;}markStageDone(9);feedback.textContent+=' Your source-based observation has been recorded as complete on this device. The free-form analysis is self-assessed.';},'primary-btn'));
   e.sourceStageActivity.append(el('h5','','Practice area'),mode,el('h5','','Example'),itemPick,example,question,feedback,el('h5','','Apply to the selected Upanishad / companion-text entry'),source,apply,actions,el('p','source-stage-note',stage9Data.note+' The programme does not automatically split arbitrary Sanskrit strings: sandhi and compound analysis can be ambiguous and must be checked against padapāṭha, context and a trusted grammar.'));
   return;
  }
  if(stage===10){
   if(!stage10Data){e.sourceStageActivity.append(el('p','','The Dhātu and Kṛdanta lesson data could not be loaded.'));return;}
   e.sourceStageActivity.append(el('p','','Study how selected verbal roots form participles, absolutives and infinitives. These are curated teaching paradigms; they are not claimed to be automatic analyses of words in the selected Upanishad entry.'));
   const rootPick=el('select','');rootPick.setAttribute('aria-label','Choose a verbal root');
   stage10Data.roots.forEach((r,i)=>{const o=el('option','',`${r.dhatu} · ${r.meaning}`);o.value=String(i);rootPick.append(o);});
   const formPick=el('select','');formPick.setAttribute('aria-label','Choose a kṛt formation');
   const rootInfo=el('div','source-grammar-panel'),formInfo=el('div','source-grammar-panel'),quizArea=el('div',''),feedback=el('p','source-stage-feedback','Choose a root and formation, then attempt the question.');
   let currentRoot=null,currentFormation=null,attempted=false;
   function renderRoot(){currentRoot=stage10Data.roots[Number(rootPick.value)];rootInfo.replaceChildren(el('h5','','Dhātu · धातुः'),el('div','source-stage-question',currentRoot.dhatu),el('p','',`Meaning: ${currentRoot.meaning}`),el('p','',`Gaṇa: ${currentRoot.class}`),el('p','',`Present stem noted in this learning set: ${currentRoot.present}`));formPick.replaceChildren();stage10Data.categories.forEach((c,i)=>{const o=el('option','',`${c.name} · ${c.suffix}`);o.value=c.id;formPick.append(o);});renderFormation();}
   function renderFormation(){currentFormation=stage10Data.categories.find(c=>c.id===formPick.value);const item=currentRoot.forms[currentFormation.id];attempted=false;formInfo.replaceChildren(el('h5','','Formation · प्रत्ययः'),el('strong','',currentFormation.name),el('p','',currentFormation.description),el('p','',`Selected form: ${item.form}`),el('p','',`Meaning: ${item.gloss}`),el('p','source-stage-note',item.analysis));quizArea.replaceChildren(el('p','source-stage-question',currentFormation.prompt));const opts=el('div','source-stage-options');item.options.forEach((v,i)=>{const b=el('button','',v);b.type='button';b.addEventListener('click',()=>{if(attempted)return;attempted=true;opts.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;if(j===item.answer)x.classList.add('correct');else if(j===i)x.classList.add('incorrect');});feedback.textContent=(i===item.answer?'Correct. ':'Not quite. ')+item.form+' — '+item.analysis+'. '+currentFormation.description;});opts.append(b);});quizArea.append(opts);feedback.textContent='Choose the best answer.';}
   rootPick.addEventListener('change',renderRoot);formPick.addEventListener('change',renderFormation);renderRoot();
   const source=el('div','source-grammar-panel');source.append(el('h5','','Selected source entry'),el('p','source-anvaya',m.sa||'Sanskrit text is not supplied for this entry.'));
   const sourceWords=Array.isArray(m.pada)?m.pada.map(w=>w.w).filter(Boolean):[];
   if(sourceWords.length){source.append(el('h5','','Padapāṭha words supplied by the source'),el('p','',sourceWords.join(' · ')));const found=stage10Data.roots.flatMap(r=>Object.entries(r.forms).filter(([k,v])=>sourceWords.includes(v.form)).map(([k,v])=>({root:r.dhatu,form:v.form,kind:k})));source.append(el('p','source-stage-note',found.length?'Exact matches in this introductory kṛdanta example set: '+found.map(x=>`${x.form} (${x.root}, ${x.kind})`).join('; '):'No exact match was found in this introductory kṛdanta example set. This does not mean the source has no participles or verbal derivatives; the current teaching set is deliberately limited.'));}
   if(has(m,'anvaya'))source.append(el('h5','','Source anvaya · अन्वयः'),el('p','source-anvaya',m.anvaya));
   const reflection=el('textarea','');reflection.placeholder='Write your own analysis: identify the dhātu if known, the form type, its role in the sentence, and how the anvaya supports your interpretation…';reflection.setAttribute('aria-label','Your contextual kṛdanta and dhātu analysis');
   const actions=el('div','source-stage-actions');actions.append(actionButton('Record my Dhātu / Kṛdanta study',()=>{if(!attempted){feedback.textContent='First answer the selected formation question.';return;}if(!reflection.value.trim()){feedback.textContent+=' Then write a short observation about the source entry before recording completion.';return;}markStageDone(10);feedback.textContent+=' Your study session is recorded. The source reflection is self-assessed, not automatically parsed.';},'primary-btn'));
   e.sourceStageActivity.append(el('h5','','Choose a dhātu'),rootPick,rootInfo,el('h5','','Choose a formation'),formPick,formInfo,quizArea,feedback,el('h5','','Apply the idea to the selected Upanishad / companion-text entry'),source,el('h5','','Your grammatical reasoning'),reflection,actions,el('p','source-stage-note',stage10Data.note));
   return;
  }
  if(stage===11){
   if(!stage11Data){e.sourceStageActivity.append(el('p','','The sentence-construction learning data could not be loaded.'));return;}
   e.sourceStageActivity.append(el('p','','Move from analysing forms to composing simple Sanskrit sentences. The model sentences below are original learner examples, not quotations from the selected Upanishad or companion text. Use the source word bank as a vocabulary prompt; check each word’s form and meaning before combining it.'));
   const patternPick=el('select','');patternPick.setAttribute('aria-label','Choose a sentence pattern');
   stage11Data.patterns.forEach((x,i)=>{const o=el('option','',`${i+1}. ${x.name} · ${x.formula}`);o.value=x.id;patternPick.append(o);});
   const patternCard=el('div','source-grammar-panel');
   function showPattern(){const x=stage11Data.patterns.find(z=>z.id===patternPick.value);patternCard.replaceChildren(el('h5','',x.name),el('strong','',x.formula),el('p','',x.explanation),el('div','source-stage-question',x.example),el('p','',x.iast),el('p','',x.meaning),el('p','source-stage-note',x.focus));}
   patternPick.addEventListener('change',showPattern);showPattern();

   const sourceCard=el('div','source-grammar-panel');
   sourceCard.append(el('h5','','Selected source entry · मूलपाठः'),el('p','source-anvaya',m.sa||'Sanskrit text is not supplied for this entry.'));
   if(has(m,'anvaya'))sourceCard.append(el('h5','','Source anvaya · अन्वयः'),el('p','source-anvaya',m.anvaya));
   if(pada.length){sourceCard.append(el('h5','','Source word bank · पदपाठः'));const bank=el('div','source-word-grid');pada.forEach(w=>{const b=actionButton(w.w,()=>{const start=composition.selectionStart??composition.value.length,end=composition.selectionEnd??composition.value.length;composition.value=composition.value.slice(0,start)+(start&& !/\s$/.test(composition.value.slice(0,start))?' ':'')+w.w+composition.value.slice(end);composition.focus();const pos=start+w.w.length+1;composition.setSelectionRange(pos,pos);},'source-word');bank.append(b);});sourceCard.append(bank,el('p','source-stage-note','Select a word to insert it into your composition. These are source-supplied forms; the tool does not automatically inflect them to fit a new sentence.'));
   }else sourceCard.append(el('p','source-stage-note','No padapāṭha word list is supplied for this entry. You can still study the continuous source text and its anvaya where available.'));

   const taskPick=el('select','');taskPick.setAttribute('aria-label','Choose a sentence-writing task');
   stage11Data.tasks.forEach((x,i)=>{const o=el('option','',`Task ${i+1} · ${x.prompt}`);o.value=x.id;taskPick.append(o);});
   const taskPrompt=el('div','source-grammar-panel'),composition=el('textarea','');composition.placeholder='Compose your Sanskrit sentence here…';composition.setAttribute('aria-label','Your Sanskrit sentence');
   const hint=el('p','source-stage-note','Hint is hidden until you request it.'),model=el('div','source-grammar-panel');let activeTask=null,modelShown=false,quizPassed=false,taskSubmitted=false;
   function showTask(){activeTask=stage11Data.tasks.find(x=>x.id===taskPick.value);composition.value='';taskSubmitted=false;modelShown=false;model.replaceChildren();hint.textContent='Hint is hidden until you request it.';taskPrompt.replaceChildren(el('h5','','Compose in Sanskrit'),el('p','source-stage-question',activeTask.prompt));}
   taskPick.addEventListener('change',showTask);showTask();
   const showHint=actionButton('Show hint',()=>{hint.textContent=activeTask.hint;},'soft-btn');
   const revealModel=actionButton('Reveal model answer',()=>{modelShown=true;model.replaceChildren(el('h5','','Model answer · शिक्षणोदाहरणम्'),el('div','source-stage-question',activeTask.model),el('p','',activeTask.iast),el('p','',activeTask.meaning),el('p','source-stage-note',activeTask.check));},'soft-btn');
   const recordTask=actionButton('Record my sentence attempt',()=>{if(!composition.value.trim()){taskFeedback.textContent='Write your own Sanskrit attempt first.';return;}taskSubmitted=true;taskFeedback.textContent='Your sentence attempt has been recorded for this session. Compare it with the model answer and the grammatical checklist; this free-form answer is not automatically graded.';},'primary-btn');
   const taskFeedback=el('p','source-stage-feedback','Write a sentence, then record your attempt.');

   const quizBox=el('div','source-grammar-panel'),quizFeedback=el('p','source-stage-feedback','Answer all eight questions to complete the knowledge check.'),quizProgress=el('p','source-stage-note','0 / 8 answered');let qi=0,qScore=0,qDone=0;
   function renderConstructionQuiz(){const q=stage11Data.quiz[qi];quizBox.replaceChildren(el('p','source-quiz-count',`Question ${qi+1} of ${stage11Data.quiz.length} · Correct ${qScore}`),el('p','source-stage-question',q.q));const opts=el('div','source-stage-options');let chosen=false;const next=actionButton(qi===stage11Data.quiz.length-1?'Finish knowledge check':'Next question',()=>{if(!chosen)return;if(qi<stage11Data.quiz.length-1){qi++;renderConstructionQuiz();}else{quizPassed=qScore>=6;quizFeedback.textContent=`Knowledge check complete: ${qScore} / ${stage11Data.quiz.length}. ${quizPassed?'You reached the suggested mastery threshold (6/8).':'Review the explanations and try again; aim for at least 6/8.'}`;const retry=actionButton('Retry knowledge check',()=>{qi=0;qScore=0;qDone=0;quizPassed=false;quizFeedback.textContent='Answer all eight questions to complete the knowledge check.';renderConstructionQuiz();},'soft-btn');quizBox.append(retry);}},'primary-btn');next.disabled=true;
    q.options.forEach((v,i)=>{const b=el('button','',v);b.type='button';b.addEventListener('click',()=>{if(chosen)return;chosen=true;qDone++;if(i===q.answer)qScore++;opts.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;if(j===q.answer)x.classList.add('correct');else if(j===i)x.classList.add('incorrect');});quizFeedback.textContent=(i===q.answer?'Correct. ':'Not quite. ')+q.why;quizProgress.textContent=qDone+' / '+stage11Data.quiz.length+' answered';next.disabled=false;});opts.append(b);});quizBox.append(opts,next);
   }
   renderConstructionQuiz();
   const completionChecks=el('div','source-grammar-panel');completionChecks.append(el('h5','','Self-assessment checklist'));
   const checks=[
    'I can identify the subject and finite verb in my sentence.',
    'I checked the case of any object, location or instrument.',
    'I checked adjective agreement and the meaning of each word.'
   ];const checkInputs=[];checks.forEach(label=>{const row=el('label','source-check-row');const cb=el('input','');cb.type='checkbox';row.append(cb,el('span','',label));completionChecks.append(row);checkInputs.push(cb);});
   const finish=actionButton('Mark Stage 11 complete',()=>{const checked=checkInputs.filter(x=>x.checked).length;if(!taskSubmitted){finishFeedback.textContent='Record at least one sentence-writing attempt first.';return;}if(!quizPassed){finishFeedback.textContent='Complete the eight-question knowledge check with at least 6 correct answers first.';return;}if(checked<2){finishFeedback.textContent='Complete at least two self-assessment checks before marking this stage complete.';return;}markStageDone(11);finishFeedback.textContent='Stage 11 completed for this source text on this device. Your written composition remains in this page session; progress completion is saved locally.';},'primary-btn');
   const finishFeedback=el('p','source-stage-feedback','To complete the stage, record a composition attempt, score at least 6/8, and check at least two self-assessment items.');
   e.sourceStageActivity.append(el('h5','','Sentence patterns · वाक्यरचनाप्रकाराः'),patternPick,patternCard,el('h5','','Apply the source vocabulary'),sourceCard,el('h5','','Writing task · वाक्यनिर्माणम्'),taskPick,taskPrompt,composition,showHint,hint,revealModel,model,recordTask,taskFeedback,el('h5','','Knowledge check'),quizBox,quizFeedback,quizProgress,completionChecks,finish,finishFeedback,el('p','source-stage-note',stage11Data.note));
   return;
  }
  if(stage===12){
   if(!stage12Data){e.sourceStageActivity.append(el('p','','Translation Workshop data could not be loaded.'));return;}
   e.sourceStageActivity.append(el('p','', 'Translate the selected source entry in stages. First make your own close draft, then revise it into clear English. Compare with the project’s supplied anvayārtha and translation only after you have written your attempt.'));
   const principles=el('div','source-grammar-panel');stage12Data.principles.forEach(p=>principles.append(el('h5','',p.title),el('p','',p.body)));
   const source=el('div','source-grammar-panel');source.append(el('h5','','Selected source · मूलपाठः'),el('p','source-anvaya',m.sa||'Sanskrit text is not supplied for this entry.'));
   if(has(m,'iast'))source.append(el('p','source-iast',m.iast));
   if(pada.length)source.append(el('h5','','Source padapāṭha'),el('p','',pada.map(w=>`${w.w}${w.g?' — '+w.g:''}`).join(' · ')));
   if(has(m,'anvaya'))source.append(el('h5','','Source anvaya · अन्वयः'),el('p','source-anvaya',m.anvaya));
   else source.append(el('p','source-stage-note','Anvaya is not supplied for this entry.'));
   const draftKey=`sanskrit-stage12:${currentText.id}:${m.ref||e.sourceVerseSelect.value}`;
   const closeDraft=el('textarea',''),readableDraft=el('textarea',''),notes=el('textarea','');
   closeDraft.placeholder='Your close / literal translation…';readableDraft.placeholder='Your readable English translation…';notes.placeholder='Translation journal: difficult words, grammatical choices, uncertainty, and evidence…';
   closeDraft.setAttribute('aria-label','Close translation draft');readableDraft.setAttribute('aria-label','Readable translation draft');notes.setAttribute('aria-label','Translation journal notes');
   try{const saved=JSON.parse(localStorage.getItem(draftKey)||'{}');closeDraft.value=saved.close||'';readableDraft.value=saved.readable||'';notes.value=saved.notes||'';}catch(_){ }
   const saveDraft=()=>{localStorage.setItem(draftKey,JSON.stringify({close:closeDraft.value,readable:readableDraft.value,notes:notes.value}));};[closeDraft,readableDraft,notes].forEach(x=>x.addEventListener('input',saveDraft));
   const comparison=el('div','source-grammar-panel');const reveal=actionButton('Reveal source comparison',()=>{comparison.replaceChildren();if(has(m,'anvayartha'))comparison.append(el('h5','','Source anvayārtha'),el('p','',m.anvayartha));if(has(m,'translation'))comparison.append(el('h5','','Source translation'),el('p','',m.translation));if(!has(m,'anvayartha')&&!has(m,'translation'))comparison.append(el('p','','This source entry does not supply an anvayārtha or translation. No model translation has been added here.'));comparison.append(el('p','source-stage-note','Compare the source fields with your own drafts. Differences are prompts for investigation, not automatic proof that either wording is correct.'));});
   const quizBox=el('div','source-grammar-panel'),quizFeedback=el('p','source-stage-feedback','Answer the six translation-method questions.'),quizProgress=el('p','source-stage-note','0 / 6 answered');let qi=0,qScore=0,qAnswered=0,quizPassed=false;
   function renderQuiz12(){const q=stage12Data.quiz[qi];quizBox.replaceChildren(el('p','source-quiz-count',`Question ${qi+1} of ${stage12Data.quiz.length} · Correct ${qScore}`),el('p','source-stage-question',q.q));const opts=el('div','source-stage-options');let chosen=false;const next=actionButton(qi===stage12Data.quiz.length-1?'Finish knowledge check':'Next question',()=>{if(!chosen)return;if(qi<stage12Data.quiz.length-1){qi++;renderQuiz12();}else{quizPassed=qScore>=5;quizFeedback.textContent=`Knowledge check: ${qScore}/${stage12Data.quiz.length}. ${quizPassed?'Suggested threshold reached (5/6).':'Review the explanations and retry; aim for at least 5/6.'}`;quizBox.append(actionButton('Retry knowledge check',()=>{qi=0;qScore=0;qAnswered=0;quizPassed=false;quizFeedback.textContent='Answer the six translation-method questions.';quizProgress.textContent='0 / 6 answered';renderQuiz12();}));}},'primary-btn');next.disabled=true;q.options.forEach((v,i)=>{const b=el('button','',v);b.type='button';b.addEventListener('click',()=>{if(chosen)return;chosen=true;qAnswered++;if(i===q.answer)qScore++;opts.querySelectorAll('button').forEach((x,k)=>{x.disabled=true;if(k===q.answer)x.classList.add('correct');else if(k===i)x.classList.add('incorrect');});quizFeedback.textContent=(i===q.answer?'Correct. ':'Not quite. ')+q.why;quizProgress.textContent=qAnswered+' / '+stage12Data.quiz.length+' answered';next.disabled=false;});opts.append(b);});quizBox.append(opts,next);}
   renderQuiz12();
   const finish=actionButton('Mark Stage 12 complete',()=>{if(!closeDraft.value.trim()){finishFeedback.textContent='Write a close translation draft first.';return;}if(!readableDraft.value.trim()){finishFeedback.textContent='Write a readable English revision before completing the stage.';return;}if(!notes.value.trim()){finishFeedback.textContent='Add at least one note about a translation choice or uncertainty.';return;}if(!quizPassed){finishFeedback.textContent='Complete the knowledge check with at least 5/6 correct answers.';return;}saveDraft();markStageDone(12);finishFeedback.textContent='Stage 12 completed for this source text. Your translation journal is saved in this browser.';},'primary-btn');
   const finishFeedback=el('p','source-stage-feedback','Complete both drafts, add a translation note and score at least 5/6.');
   e.sourceStageActivity.append(el('h5','','Translation method'),principles,el('h5','','Read the selected source'),source,el('h5','','1 · Close translation'),closeDraft,el('h5','','2 · Readable English revision'),readableDraft,el('h5','','3 · Translation journal'),notes,reveal,comparison,el('h5','','Knowledge check'),quizBox,quizFeedback,quizProgress,finish,finishFeedback,el('p','source-stage-note',stage12Data.note));return;
  }
  if(stage===13){
   if(!stage13Data){e.sourceStageActivity.append(el('p','','Connected Reading data could not be loaded.'));return;}
   const startIndex=currentText.mantras.indexOf(m),sequence=currentText.mantras.slice(startIndex,Math.min(startIndex+3,currentText.mantras.length));
   if(sequence.length<2){e.sourceStageActivity.append(el('p','','This text has fewer than two consecutive entries available from the selected position. Choose an earlier entry or a text with a longer sequence to practise connected reading.'));return;}
   e.sourceStageActivity.append(el('p','', 'Read two or three consecutive records from the selected text. Check each reference and section label: adjacent records are a useful study sequence, but they are not automatically guaranteed to form one continuous paragraph.'));
   const sequencePanel=el('div','source-grammar-panel');sequence.forEach((x,i)=>{sequencePanel.append(el('h5','',`Entry ${i+1} · ${x.ref||'Reference not supplied'}${x.section?' · '+x.section:''}`),el('p','source-anvaya',x.sa||'Sanskrit text not supplied'));if(has(x,'anvaya'))sequencePanel.append(el('h5','','Source anvaya'),el('p','source-anvaya',x.anvaya));if(has(x,'translation'))sequencePanel.append(el('h5','','Source translation'),el('p','',x.translation));if(Array.isArray(x.pada)&&x.pada.length)sequencePanel.append(el('p','source-stage-note','Padapāṭha: '+x.pada.map(w=>w.w).filter(Boolean).join(' · ')));});
   const prompts=el('div','source-grammar-panel');stage13Data.readingPrompts.forEach((p,i)=>prompts.append(el('p','source-stage-question',`${i+1}. ${p}`)));
   const journal=el('textarea','');journal.placeholder='Your connected-reading journal: topic, repeated words, reference links, sentence structure, translation and uncertainties…';journal.setAttribute('aria-label','Connected reading journal');const key=`sanskrit-stage13:${currentText.id}:${m.ref||startIndex}`;try{journal.value=localStorage.getItem(key)||'';}catch(_){ }journal.addEventListener('input',()=>localStorage.setItem(key,journal.value));
   const checks=el('div','source-grammar-panel');checks.append(el('h5','','Reading checklist'));const labels=['I checked the reference and section metadata for each entry.','I separated source wording from my own inference.','I recorded missing fields and unresolved questions.'];const boxes=[];labels.forEach(t=>{const row=el('label','source-check-row'),cb=el('input','');cb.type='checkbox';row.append(cb,el('span','',t));checks.append(row);boxes.push(cb);});
   const finishFeedback=el('p','source-stage-feedback','Write a connected-reading journal and complete at least two checklist items.');const finish=actionButton('Mark Stage 13 complete',()=>{if(journal.value.trim().length<80){finishFeedback.textContent='Add a little more detail to your journal (at least 80 characters) before completing.';return;}if(boxes.filter(x=>x.checked).length<2){finishFeedback.textContent='Complete at least two reading checklist items.';return;}markStageDone(13);finishFeedback.textContent='Stage 13 completed for this text and starting reference. Your journal is saved in this browser.';},'primary-btn');
   e.sourceStageActivity.append(el('h5','','Connected source sequence'),sequencePanel,el('h5','','Reading prompts'),prompts,el('h5','','Your reading journal'),journal,checks,finish,finishFeedback,el('p','source-stage-note',stage13Data.note));return;
  }
  if(stage===14){
   if(!stage14Data){e.sourceStageActivity.append(el('p','','Capstone data could not be loaded.'));return;}
   const startIndex=currentText.mantras.indexOf(m),sequence=currentText.mantras.slice(startIndex,Math.min(startIndex+3,currentText.mantras.length));
   if(!sequence.length){e.sourceStageActivity.append(el('p','','No source entries are available at this selection.'));return;}
   e.sourceStageActivity.append(el('p','', 'Complete a small independent reading portfolio. Work from the source entries below, keep your analysis separate from source-provided fields, and record uncertainties. The portfolio is a learning record, not a formal certification.'));
   const portfolio=el('div','source-grammar-panel');sequence.forEach((x,i)=>{const block=el('div','source-capstone-entry');block.append(el('h5','',`Entry ${i+1} · ${x.ref||'Reference not supplied'}`),el('p','source-anvaya',x.sa||'Sanskrit text not supplied'));const details=el('details','');const summary=el('summary','','Reveal source support (padapāṭha, anvaya and translation)');details.append(summary);if(Array.isArray(x.pada)&&x.pada.length)details.append(el('p','', 'Padapāṭha: '+x.pada.map(w=>`${w.w}${w.g?' — '+w.g:''}`).join(' · ')));else details.append(el('p','source-stage-note','Padapāṭha not supplied.'));if(has(x,'anvaya'))details.append(el('p','source-anvaya','Anvaya: '+x.anvaya));else details.append(el('p','source-stage-note','Anvaya not supplied.'));if(has(x,'anvayartha'))details.append(el('p','','Anvayārtha: '+x.anvayartha));if(has(x,'translation'))details.append(el('p','','Source translation: '+x.translation));else details.append(el('p','source-stage-note','Translation not supplied.'));block.append(details);portfolio.append(block);});
   const capKey=`sanskrit-stage14:${currentText.id}:${m.ref||startIndex}`;const draft=el('textarea','');draft.placeholder='Your independent portfolio: word analysis, grammatical reasoning, anvaya observations, close translation, readable translation and uncertainties…';draft.setAttribute('aria-label','Independent reading portfolio');try{draft.value=localStorage.getItem(capKey)||'';}catch(_){ }draft.addEventListener('input',()=>localStorage.setItem(capKey,draft.value));
   const quizBox=el('div','source-grammar-panel'),quizFeedback=el('p','source-stage-feedback','Answer the six capstone questions.'),quizProgress=el('p','source-stage-note','0 / 6 answered');let qi=0,qScore=0,qAnswered=0,quizPassed=false;
   function renderQuiz14(){const q=stage14Data.quiz[qi];quizBox.replaceChildren(el('p','source-quiz-count',`Question ${qi+1} of ${stage14Data.quiz.length} · Correct ${qScore}`),el('p','source-stage-question',q.q));const opts=el('div','source-stage-options');let chosen=false;const next=actionButton(qi===stage14Data.quiz.length-1?'Finish assessment':'Next question',()=>{if(!chosen)return;if(qi<stage14Data.quiz.length-1){qi++;renderQuiz14();}else{quizPassed=qScore>=5;quizFeedback.textContent=`Capstone check: ${qScore}/${stage14Data.quiz.length}. ${quizPassed?'Suggested threshold reached (5/6).':'Review the explanations and retry; aim for at least 5/6.'}`;quizBox.append(actionButton('Retry assessment',()=>{qi=0;qScore=0;qAnswered=0;quizPassed=false;quizFeedback.textContent='Answer the six capstone questions.';quizProgress.textContent='0 / 6 answered';renderQuiz14();}));}},'primary-btn');next.disabled=true;q.options.forEach((v,i)=>{const b=el('button','',v);b.type='button';b.addEventListener('click',()=>{if(chosen)return;chosen=true;qAnswered++;if(i===q.answer)qScore++;opts.querySelectorAll('button').forEach((x,k)=>{x.disabled=true;if(k===q.answer)x.classList.add('correct');else if(k===i)x.classList.add('incorrect');});quizFeedback.textContent=(i===q.answer?'Correct. ':'Not quite. ')+q.why;quizProgress.textContent=qAnswered+' / '+stage14Data.quiz.length+' answered';next.disabled=false;});opts.append(b);});quizBox.append(opts,next);}
   renderQuiz14();
   const checklist=el('div','source-grammar-panel');checklist.append(el('h5','','Capstone criteria'));const checks=[];stage14Data.criteria.forEach(t=>{const row=el('label','source-check-row'),cb=el('input','');cb.type='checkbox';row.append(cb,el('span','',t));checklist.append(row);checks.push(cb);});
   const finishFeedback=el('p','source-stage-feedback','Write your portfolio, satisfy at least five criteria and score 5/6 in the assessment.');const finish=actionButton('Complete independent reading capstone',()=>{if(draft.value.trim().length<180){finishFeedback.textContent='Your portfolio needs more detail (at least 180 characters). Include analysis, a translation and an uncertainty note.';return;}if(checks.filter(x=>x.checked).length<5){finishFeedback.textContent='Satisfy at least five capstone criteria.';return;}if(!quizPassed){finishFeedback.textContent='Complete the assessment with at least 5/6 correct answers.';return;}markStageDone(14);finishFeedback.textContent='Stage 14 completed for this source text and starting reference. Your independent reading portfolio is saved in this browser.';},'primary-btn');
   e.sourceStageActivity.append(el('h5','','Your selected source portfolio'),portfolio,el('h5','','Independent analysis and translation'),draft,el('h5','','Capstone assessment'),quizBox,quizFeedback,quizProgress,checklist,finish,finishFeedback,el('p','source-stage-note',stage14Data.note));return;
  }


  if(stage===15){
   if(!stage15Data){e.sourceStageActivity.append(el('p','','Vedic reading data could not be loaded.'));return;}
   const sourceLine=m.sa||'';
   const markDefs=stage15Data.markNotes;
   const found=[];
   markDefs.forEach(def=>{const count=[...sourceLine].filter(ch=>ch===def.mark).length;if(count)found.push({...def,count});});
   const sourcePanel=el('div','source-grammar-panel');
   sourcePanel.append(el('h5','','Selected source entry'),el('p','source-anvaya',sourceLine||'Sanskrit text is not supplied for this entry.'));
   sourcePanel.append(el('p','source-stage-note',found.length?`Visible accent-related marks found in this transcription: ${found.reduce((n,x)=>n+x.count,0)}.`:'No marks from this stage’s inspection list were detected in this transcription. This does not prove that the underlying Vedic recitation or another edition is unaccented.'));
   const markPanel=el('div','source-grammar-panel');markPanel.append(el('h5','','Visible mark inventory · चिन्हपरिचयः'));
   if(found.length){found.forEach(x=>{const card=el('div','source-grammar-candidate');card.append(el('strong','',`${x.mark} · ${x.unicode} · ${x.count} occurrence(s)`),el('p','',x.note));markPanel.append(card);});}
   else markPanel.append(el('p','','No listed mark is visible in this selected entry. The mark inventory below shows what the learning library is prepared to detect, not what is present in this verse.'));
   const reference=el('div','source-grammar-panel');reference.append(el('h5','','Study principles'));
   stage15Data.principles.forEach((p,i)=>reference.append(el('h5','',`${i+1}. ${p.title}`),el('p','',p.body)));
   reference.append(el('h5','','Unicode mark reference'));
   stage15Data.markNotes.forEach(x=>reference.append(el('p','',`${x.mark} · ${x.unicode} — ${x.note}`)));
   const padapatha=el('div','source-grammar-panel');padapatha.append(el('h5','','Source padapāṭha comparison'));
   if(pada.length)padapatha.append(el('p','',pada.map(x=>x.w).join(' · ')));
   else padapatha.append(el('p','','Padapāṭha is not supplied for this entry. Do not generate one and label it as source data.'));
   if(has(m,'anvaya'))padapatha.append(el('h5','','Source anvaya'),el('p','source-anvaya',m.anvaya));
   else padapatha.append(el('p','source-stage-note','Anvaya is not supplied for this entry.'));
   const reflection=el('textarea','');reflection.placeholder='Record the exact visible signs, the edition/notation key you consulted (if any), what remains uncertain, and how you will verify pronunciation with a trusted recitation source…';reflection.setAttribute('aria-label','Vedic text reading reflection');
   const key=`sanskrit-stage15:${currentText.id}:${m.ref||currentText.mantras.indexOf(m)}`;try{reflection.value=localStorage.getItem(key)||'';}catch(_){ }
   reflection.addEventListener('input',()=>{try{localStorage.setItem(key,reflection.value);}catch(_){ }});
   let qi=0,qScore=0,answeredCount=0,passed=false;
   const quizBox=el('div','source-grammar-panel'),quizFeedback=el('p','source-stage-feedback','Answer all five questions.');
   const quizProgress=el('p','source-stage-note','0 / 5 answered');
   function drawQuiz(){const q=stage15Data.quiz[qi];quizBox.replaceChildren(el('p','source-quiz-count',`Question ${qi+1} of ${stage15Data.quiz.length} · Correct ${qScore}`),el('p','source-stage-question',q.q));const options=el('div','source-stage-options');let chosen=false;const next=actionButton(qi===stage15Data.quiz.length-1?'Finish assessment':'Next question',()=>{if(!chosen)return;if(qi<stage15Data.quiz.length-1){qi++;drawQuiz();}else{passed=qScore>=4;quizFeedback.textContent=`Assessment: ${qScore}/${stage15Data.quiz.length}. ${passed?'Suggested threshold reached (4/5).':'Review the explanations and retry; aim for at least 4/5.'}`;quizBox.append(actionButton('Retry assessment',()=>{qi=0;qScore=0;answeredCount=0;passed=false;quizFeedback.textContent='Answer all five questions.';quizProgress.textContent='0 / 5 answered';drawQuiz();}));}},'primary-btn');next.disabled=true;
    q.options.forEach((v,i)=>{const b=actionButton(v,()=>{if(chosen)return;chosen=true;answeredCount++;if(i===q.answer)qScore++;options.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;if(j===q.answer)x.classList.add('correct');else if(j===i)x.classList.add('incorrect');});quizFeedback.textContent=(i===q.answer?'Correct. ':'Not quite. ')+q.why;quizProgress.textContent=`${answeredCount} / ${stage15Data.quiz.length} answered`;next.disabled=false;});options.append(b);});quizBox.append(options,next);}
   drawQuiz();
   const finishFeedback=el('p','source-stage-feedback','Write your observation and score at least 4/5 to complete this stage.');
   const finish=actionButton('Complete Stage 15',()=>{if(reflection.value.trim().length<60){finishFeedback.textContent='Write at least 60 characters describing the marks you observed or confirming that none were visible, and record what remains uncertain.';return;}if(!passed){finishFeedback.textContent='Complete the assessment with at least 4/5 correct answers.';return;}markStageDone(15);finishFeedback.textContent='Stage 15 completed for this source text. Your reflection is saved in this browser. The stage does not certify Vedic pronunciation or svara recitation.';},'primary-btn');
   e.sourceStageActivity.append(el('p','',stage15Data.description),sourcePanel,markPanel,reference,padapatha,el('h5','','Your observation and verification note'),reflection,el('h5','','Knowledge check'),quizBox,quizFeedback,quizProgress,finish,finishFeedback,el('p','source-stage-note',stage15Data.note));return;
  }
  if(stage===16){
   if(!stage16Data){e.sourceStageActivity.append(el('p','','Phonetics learning data could not be loaded.'));return;}
   e.sourceStageActivity.append(el('p','',stage16Data.description));
   const principles=el('div','source-grammar-panel');principles.append(el('h5','','Core principles · शिक्षासिद्धान्ताः'));
   stage16Data.principles.forEach((x,i)=>principles.append(el('h5','',`${i+1}. ${x.title}`),el('p','',x.body)));
   const vowelPanel=el('div','source-grammar-panel');vowelPanel.append(el('h5','','Vowel reference · स्वराः'));
   stage16Data.vowels.forEach(group=>{vowelPanel.append(el('h5','',group.group));const table=el('div','phonetics-vowel-grid');group.items.forEach(item=>{const card=el('div','phonetics-sound-card');card.append(el('strong','phonetics-deva',item[0]),el('span','',item[1]),el('small','',item[2]),el('small','',item[3]));table.append(card);});vowelPanel.append(table);});
   const stopPanel=el('div','source-grammar-panel');stopPanel.append(el('h5','','Five consonant classes · पञ्चवर्गाः'));
   const table=el('div','phonetics-stop-table');stage16Data.consonantRows.forEach(row=>{const card=el('div','phonetics-stop-row');card.append(el('strong','',row.place),el('div','phonetics-deva',row.row),el('p','',row.labels),el('small','',row.detail));table.append(card);});stopPanel.append(table);
   const soundPanel=el('div','source-grammar-panel');soundPanel.append(el('h5','','Other sound groups · अवर्गीयवर्णाः'));
   stage16Data.otherSounds.forEach(x=>{soundPanel.append(el('h5','',x.category),el('div','phonetics-deva',x.forms),el('p','',x.iast),el('p','source-stage-note',x.notes));});
   const practicePanel=el('div','source-grammar-panel');practicePanel.append(el('h5','','Observe the selected source text'));
   practicePanel.append(el('p','source-anvaya',m.sa||'Sanskrit text is not supplied for this entry.'),el('p','source-stage-note','Read the line slowly. Identify one short/long vowel contrast if present, one consonant class, and any anusvāra or visarga. This display does not analyse the line automatically or supply audio.'));
   if(has(m,'iast'))practicePanel.append(el('h5','','Source IAST'),el('p','',m.iast));
   const observation=el('textarea','');observation.placeholder='Record: (1) a vowel length you noticed, (2) a consonant and its articulation place, (3) any anusvāra/visarga, and (4) what you need to verify by listening…';observation.setAttribute('aria-label','Sanskrit phonetics observation');
   const key=`sanskrit-stage16:${currentText.id}:${m.ref||currentText.mantras.indexOf(m)}`;try{observation.value=localStorage.getItem(key)||'';}catch(_){ }
   observation.addEventListener('input',()=>{try{localStorage.setItem(key,observation.value);}catch(_){ }});
   let qi=0,qScore=0,passed=false;const quizBox=el('div','source-grammar-panel'),feedback=el('p','source-stage-feedback','Answer all eight questions.'),progress=el('p','source-stage-note','0 / 8 answered');
   function draw(){const q=stage16Data.quiz[qi];quizBox.replaceChildren(el('p','source-quiz-count',`Question ${qi+1} of ${stage16Data.quiz.length} · Correct ${qScore}`),el('p','source-stage-question',q.q));const options=el('div','source-stage-options');let chosen=false;const next=actionButton(qi===stage16Data.quiz.length-1?'Finish assessment':'Next question',()=>{if(!chosen)return;if(qi<stage16Data.quiz.length-1){qi++;draw();}else{passed=qScore>=6;feedback.textContent=`Assessment: ${qScore}/${stage16Data.quiz.length}. ${passed?'Suggested threshold reached (6/8).':'Review the explanations and retry; aim for at least 6/8.'}`;quizBox.append(actionButton('Retry assessment',()=>{qi=0;qScore=0;passed=false;feedback.textContent='Answer all eight questions.';progress.textContent='0 / 8 answered';draw();}));}},'primary-btn');next.disabled=true;
    q.options.forEach((v,i)=>{const b=actionButton(v,()=>{if(chosen)return;chosen=true;if(i===q.answer)qScore++;options.querySelectorAll('button').forEach((x,j)=>{x.disabled=true;if(j===q.answer)x.classList.add('correct');else if(j===i)x.classList.add('incorrect');});feedback.textContent=(i===q.answer?'Correct. ':'Not quite. ')+q.why;progress.textContent=`${qi+1} / ${stage16Data.quiz.length} questions answered`;next.disabled=false;});options.append(b);});quizBox.append(options,next);}
   draw();const finishFeedback=el('p','source-stage-feedback','Record your observations and score at least 6/8.');
   const finish=actionButton('Complete Stage 16',()=>{if(observation.value.trim().length<80){finishFeedback.textContent='Write at least 80 characters describing vowel length, articulation and one source-specific observation.';return;}if(!passed){finishFeedback.textContent='Complete the assessment with at least 6/8 correct answers.';return;}markStageDone(16);finishFeedback.textContent='Stage 16 completed for this source text. This records study completion, not certification of pronunciation.';},'primary-btn');
   e.sourceStageActivity.append(principles,vowelPanel,stopPanel,soundPanel,practicePanel,el('h5','','Your pronunciation observation'),observation,el('h5','','Knowledge check'),quizBox,feedback,progress,finish,finishFeedback,el('p','source-stage-note','Pronunciation is learned by listening and guided repetition. This text-only lab provides no audio and does not certify phonetic or Vedic recitation accuracy.'));return;
  }
 }
})();
