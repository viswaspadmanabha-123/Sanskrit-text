const lessons = [
{title:"Sanskrit vowels · स्वराः",intro:"Recognise the independent vowel letters and learn their sounds.",body:`
<p>Vowels are sounds that can be pronounced on their own. Learn the Devanāgarī letter first; use IAST as a pronunciation and spelling aid. Sanskrit distinguishes short and long vowels.</p>
<h4>Independent vowels</h4><div class="alphabet-grid">${[
["अ","a","short"],["आ","ā","long"],["इ","i","short"],["ई","ī","long"],["उ","u","short"],["ऊ","ū","long"],["ऋ","ṛ","short"],["ॠ","ṝ","long"],["ऌ","ḷ","short"],["ॡ","ḹ","rare"],["ए","e","long"],["ऐ","ai","diphthong"],["ओ","o","long"],["औ","au","diphthong"]
].map(x=>`<div class="sound-tile"><div class="dev">${x[0]}</div><div class="iast">${x[1]}</div><small>${x[2]}</small></div>`).join("")}</div>
<div class="info-strip"><b>Important:</b> ॡ is extremely rare in ordinary Sanskrit vocabulary. Learn to recognise it, but do not worry if you do not encounter it in beginner reading.</div>
<h4>Short and long vowels</h4><div class="contrast-grid"><div><b>Short</b><span class="dev">अ · इ · उ · ऋ</span><small>a · i · u · ṛ</small></div><div><b>Long</b><span class="dev">आ · ई · ऊ · ॠ</span><small>ā · ī · ū · ṝ</small></div></div>
<p>Say each pair distinctly: अ / आ, इ / ई, उ / ऊ. A long vowel is held for roughly twice the duration of its short partner in careful recitation.</p>`},
{title:"Consonants · व्यञ्जनानि",intro:"Learn the consonants in their traditional sound groups.",body:`
<p>The main Sanskrit consonant inventory is organised by where and how the sound is made. Read each row from left to right. The second and fourth sounds in each five-letter group are aspirated: they have a noticeable breath release.</p>
${[
["कण्ठ्य · guttural","क","ख","ग","घ","ङ","ka · kha · ga · gha · ṅa","Back of the mouth / throat"],
["तालव्य · palatal","च","छ","ज","झ","ञ","ca · cha · ja · jha · ña","Tongue near the hard palate"],
["मूर्धन्य · retroflex","ट","ठ","ड","ढ","ण","ṭa · ṭha · ḍa · ḍha · ṇa","Tongue curled back"],
["दन्त्य · dental","त","थ","द","ध","न","ta · tha · da · dha · na","Tongue at the teeth"],
["ओष्ठ्य · labial","प","फ","ब","भ","म","pa · pha · ba · bha · ma","Both lips"]
].map(g=>`<div class="consonant-group"><div class="group-heading"><b>${g[0]}</b><small>${g[7]}</small></div><div class="consonant-letters">${g.slice(1,6).map((c,i)=>`<div><span class="dev">${c}</span><small>${g[6].split(" · ")[i]}</small></div>`).join("")}</div></div>`).join("")}
<h4>Other consonants</h4><div class="consonant-group"><div class="consonant-letters">${[["य","ya"],["र","ra"],["ल","la"],["व","va"],["श","śa"],["ष","ṣa"],["स","sa"],["ह","ha"]].map(x=>`<div><span class="dev">${x[0]}</span><small>${x[1]}</small></div>`).join("")}</div></div>
<div class="info-strip"><b>Three distinctions to practise:</b> क / ख (unaspirated / aspirated), त / ट (dental / retroflex), श / ष / स (three different sibilants).</div>
<p>ङ, ञ and ण occur in the alphabet and in words, but are less common at the beginning of everyday vocabulary.</p>`},
{title:"Vowel signs · मात्राः",intro:"See how a vowel is written when it follows a consonant.",body:`
<p>A consonant letter normally carries an inherent short अ sound. A following vowel changes the consonant's vowel using a sign called a <b>mātrā</b>. Compare the independent vowel with the same vowel joined to क.</p>
<div class="table-wrap"><table class="learning-table"><thead><tr><th>Sound</th><th>Independent</th><th>With क</th><th>Read as</th></tr></thead><tbody>${[
["a","अ","क","ka"],["ā","आ","का","kā"],["i","इ","कि","ki"],["ī","ई","की","kī"],["u","उ","कु","ku"],["ū","ऊ","कू","kū"],["ṛ","ऋ","कृ","kṛ"],["e","ए","के","ke"],["ai","ऐ","कै","kai"],["o","ओ","को","ko"],["au","औ","कौ","kau"]
].map(r=>`<tr><td>${r[0]}</td><td class="dev">${r[1]}</td><td class="dev">${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</tbody></table></div>
<h4>Notice the placement</h4><div class="matra-examples">${[["ा","का","kā"],["ि","कि","ki"],["ी","की","kī"],["ु","कु","ku"],["ू","कू","kū"],["ृ","कृ","kṛ"],["े","के","ke"],["ै","कै","kai"],["ो","को","ko"],["ौ","कौ","kau"]].map(x=>`<div><span class="matra-sign dev">${x[0]}</span><span class="dev">${x[1]}</span><small>${x[2]}</small></div>`).join("")}</div>
<div class="info-strip"><b>Watch out:</b> ि is written to the left of the consonant but read after it: कि = ki, not ik.</div>`},
{title:"Syllables and the inherent अ",intro:"Understand how a consonant combines with its vowel.",body:`
<p>When you see a consonant by itself in ordinary Devanāgarī spelling, it usually includes the inherent vowel अ. Thus क is read <i>ka</i>, not just <i>k</i>. A virāma (्) removes that vowel: क् = k.</p>
<div class="contrast-grid"><div><b>With inherent vowel</b><span class="dev">क · त · म</span><small>ka · ta · ma</small></div><div><b>With virāma</b><span class="dev">क् · त् · म्</span><small>k · t · m</small></div></div>
<p>Join a consonant to a vowel sign to make a syllable: म + ा = मा (mā); प + ि = पि (pi); न + ी = नी (nī).</p>
<h4>Sound it out</h4><div class="practice-chips">${["क","कि","की","कु","कू","के","कै","को","कौ","म","मा","मि","मी","मु","मे"].map(x=>`<span class="practice-chip dev">${x}</span>`).join("")}</div>
<p>Read each item aloud. Do not add an extra vowel after a consonant that has a virāma.</p>`},
{title:"Special signs and conjuncts",intro:"Recognise anusvāra, visarga, virāma and common joined consonants.",body:`
<p>These marks appear frequently in Sanskrit. Learn to identify them visually before trying to master every pronunciation detail.</p>
<div class="table-wrap"><table class="learning-table"><thead><tr><th>Sign</th><th>Name</th><th>Example</th><th>IAST</th><th>Beginner note</th></tr></thead><tbody>
<tr><td class="dev">ं</td><td>Anusvāra</td><td class="dev">अं</td><td>aṃ</td><td>Nasal sound marker; its exact realisation depends on context.</td></tr>
<tr><td class="dev">ः</td><td>Visarga</td><td class="dev">अः</td><td>aḥ</td><td>A breath-like sound after the vowel.</td></tr>
<tr><td class="dev">्</td><td>Virāma</td><td class="dev">क्</td><td>k</td><td>Suppresses the inherent vowel.</td></tr>
<tr><td class="dev">ँ</td><td>Chandrabindu</td><td class="dev">अँ</td><td>ã</td><td>Marks nasalisation; less common in ordinary Sanskrit spelling.</td></tr>
</tbody></table></div>
<h4>Common conjuncts · संयुक्ताक्षराणि</h4><div class="alphabet-grid">${[["क्ष","kṣa","क् + ष"],["त्र","tra","त् + र"],["ज्ञ","jña","ज् + ञ"],["श्र","śra","श् + र"],["क्त","kta","क् + त"],["न्द","nda","न् + द"],["द्ध","ddha","द् + ध"],["स्त","sta","स् + त"],["द्य","dya","द् + य"],["न्त","nta","न् + त"],["म्प","mpa","म् + प"],["र्क","rka","र् + क"]].map(x=>`<div class="sound-tile"><div class="dev">${x[0]}</div><div class="iast">${x[1]}</div><small>${x[2]}</small></div>`).join("")}</div>
<div class="info-strip">A conjunct joins consonants without an intervening vowel. Learn common forms as visual units; later lessons will show how to analyse them.</div>`},
{title:"Pronunciation essentials · उच्चारणम्",intro:"Practise the contrasts that matter most for clear Sanskrit pronunciation.",body:`
<p>Use the following as a first pronunciation guide. IAST is a consistent transliteration system, not English phonetic spelling. The same IAST letter represents the same Sanskrit sound across words.</p>
<div class="pronunciation-list">
<div><b>Vowel length</b><span class="dev">अ / आ · इ / ई · उ / ऊ</span><small>Keep short and long vowels distinct.</small></div>
<div><b>Aspiration</b><span class="dev">क / ख · ग / घ · त / थ</span><small>Aspirated sounds have an audible breath release; they are not simply louder.</small></div>
<div><b>Dental and retroflex</b><span class="dev">त / ट · द / ड · न / ण</span><small>Dental: tongue near the teeth. Retroflex: tongue curls back.</small></div>
<div><b>Sibilants</b><span class="dev">श / ष / स</span><small>Three distinct consonants. Do not merge them into one sound.</small></div>
<div><b>Vocalic ṛ</b><span class="dev">ऋ</span><small>A syllabic r-like vowel; not simply the English “ri”.</small></div>
</div>
<h4>Simple daily drill</h4><ol><li>Read one row of the alphabet slowly.</li><li>Repeat it without looking at IAST.</li><li>Contrast the paired sounds.</li><li>Record yourself and listen for vowel length and aspiration.</li></ol>
<p>Pronunciation varies somewhat across teaching traditions. At this stage, aim for consistent classical Sanskrit distinctions rather than a particular regional accent.</p>`},
{title:"Read syllables and words",intro:"Move from individual letters to familiar short words.",body:`
<p>Read the Devanāgarī first, then use IAST to check. Try covering the transliteration before you begin.</p>
<div class="word-reading-grid">${[
["नमः","namaḥ","salutation; bow"],["गुरुः","guruḥ","teacher"],["फलम्","phalam","fruit"],["जलम्","jalam","water"],["वनम्","vanam","forest"],["मित्रम्","mitram","friend"],["रामः","rāmaḥ","Rāma"],["सीता","sītā","Sītā"],["पुस्तकम्","pustakam","book"],["बालकः","bālakaḥ","boy"],["बालिका","bālikā","girl"],["ज्ञानम्","jñānam","knowledge"]
].map(w=>`<div class="word-read"><span class="dev">${w[0]}</span><span class="iast">${w[1]}</span><small>${w[2]}</small></div>`).join("")}</div>
<div class="info-strip"><b>Reading method:</b> Find the syllables, identify each vowel sign, notice any anusvāra or visarga, then read the whole word smoothly.</div>`},
{title:"Punctuation and reading conventions",intro:"Learn the basic marks that help you read a Sanskrit line.",body:`
<p>Traditional Sanskrit manuscripts and printed editions use several conventions. Modern editions often use Devanāgarī punctuation.</p>
<div class="punctuation-grid"><div><span class="dev">।</span><b>Daṇḍa</b><small>Marks the end of a sentence or metrical line.</small></div><div><span class="dev">॥</span><b>Double daṇḍa</b><small>Often marks the end of a verse or larger unit.</small></div><div><span class="dev">ॐ</span><b>Oṃ</b><small>A sacred syllable, usually treated as a special symbol/word.</small></div><div><span class="dev">ऽ</span><b>Avagraha</b><small>In many editions, indicates the elision of an initial अ after a preceding vowel.</small></div></div>
<p>Spaces between words are useful in modern learning materials. In continuous Sanskrit text, sandhi can make word boundaries less obvious; you will study that later.</p>
<div class="info-strip">Do not try to solve every sandhi while learning the alphabet. First become comfortable reading the written forms.</div>`},
{title:"Starter vocabulary",intro:"Learn a small set of useful words and recognise their written forms.",body:`
<p>These words are selected for early reading practice. The notes are deliberately simple; detailed grammatical analysis belongs to later levels.</p>
<div class="info-strip">Open the searchable vocabulary list below this lesson to review all 25 starter entries.</div>
<p>Try to recognise these without transliteration: <span class="dev inline-dev">रामः · सीता · फलम् · जलम् · पुस्तकम् · पठति · लिखति · गच्छति</span>.</p>
<p>Say each word aloud, then make a flashcard: Devanāgarī on one side, meaning on the other.</p>`},
{title:"Your first graded reading",intro:"Read very short sentences and check your understanding.",body:`
<p>You are now ready to read simple constructed learner sentences. Start with the Devanāgarī, identify familiar words, and make a guess before revealing the word analysis or translation.</p>
<div class="info-strip">Use the graded reader below. It provides word analysis, anvaya (the natural prose order), literal meaning and a comprehension check for each passage.</div>
<p>At this stage, you are learning to read the script and recognise words. Full sentence grammar—case endings, agreement and verb forms—will be taught step by step in Level 2 and Level 3.</p>`}
,{title:"More everyday words",intro:"Expand your first reading vocabulary with familiar nouns and actions.",body:`<h4>Additional words</h4><div class="word-reading-grid">${[["गृहम्","gṛham","house"],["विद्यालयः","vidyālayaḥ","school"],["नदी","nadī","river"],["वृक्षः","vṛkṣaḥ","tree"],["मार्गः","mārgaḥ","road"],["अश्वः","aśvaḥ","horse"],["गजः","gajaḥ","elephant"],["पुष्पम्","puṣpam","flower"],["माता","mātā","mother"],["पिता","pitā","father"],["दिनम्","dinam","day"],["रात्रिः","rātriḥ","night"]].map(w=>`<div class="word-read"><span class="dev">${w[0]}</span><span class="iast">${w[1]}</span><small>${w[2]}</small></div>`).join("")}</div><p>Read each word aloud, identify its syllables, and then cover the IAST to test recognition.</p>`},
{title:"Read your first mini-dialogues",intro:"Use greetings and simple questions in short exchanges.",body:`<h4>Dialogue 1 · constructed learner practice</h4><div class="l2-example"><p><b>A:</b> <span class="dev">नमस्ते।</span> <span class="iast">namaste.</span> — Hello.</p><p><b>B:</b> <span class="dev">नमस्ते। कथम् असि?</span> <span class="iast">namaste. katham asi?</span> — Hello. How are you?</p><p><b>A:</b> <span class="dev">अहं कुशली अस्मि।</span> <span class="iast">ahaṃ kuśalī asmi.</span> — I am well.</p></div><h4>Dialogue 2 · constructed learner practice</h4><div class="l2-example"><p><b>A:</b> <span class="dev">तव नाम किम्?</span> <span class="iast">tava nāma kim?</span> — What is your name?</p><p><b>B:</b> <span class="dev">मम नाम रामः।</span> <span class="iast">mama nāma rāmaḥ.</span> — My name is Rāma.</p></div><p>These are simple teaching dialogues; natural usage can vary by context and register.</p>`}

,{title:"Grammar reference · nouns, verbs and gender",intro:"Begin identifying words by their grammatical form.",body:`<p>In a simple sentence, first look for the finite verb (तिङन्तम्). A noun or adjective is a nominal form (सुबन्तम्); it changes according to case, number and gender. An indeclinable (अव्ययम्) does not decline.</p><div class="l2-example"><div class="dev">बालकः फलम् खादति।</div><b>The boy eats a fruit.</b><p>बालकः = masculine noun, nominative singular; फलम् = neuter noun, accusative singular; खादति = finite verb, third-person singular.</p></div><h4>Three grammatical genders</h4><p>Masculine: देवः. Feminine: लता. Neuter: फलम्. Learn each noun with its gender; do not infer gender from meaning alone.</p><h4>First case functions</h4><p>प्रथमा = subject; द्वितीया = object; तृतीया = instrument; चतुर्थी = recipient; पञ्चमी = source; षष्ठी = relation; सप्तमी = location; सम्बोधन = address.</p><p><a href="#grammarReference">Open the full Grammar Reference</a> for tables and more sentence frames.</p>`},
{title:"Conversational Sanskrit · greetings",intro:"Speak a few useful phrases from the first lesson.",body:`<h4>संवादः · Greetings</h4><div class="l2-example"><p class="dev">नमस्ते। भवतः नाम किम्?</p><b>Hello. What is your name? (polite masculine address)</b><p class="dev">मम नाम रामः।</p><b>My name is Rāma.</b></div><div class="l2-example"><p class="dev">कथम् अस्ति भवान्?</p><b>How are you? (polite masculine address)</b><p class="dev">अहं कुशली अस्मि। धन्यवादः।</p><b>I am well. Thank you.</b></div><p>Useful phrases: कृपया (please); आम् (yes); न (no/not); पुनः वदतु (please repeat); शनैः वदतु (please speak slowly).</p><p>Read aloud, then substitute your own name. These are constructed learning dialogues.</p>`},
{title:"Read words from classical Sanskrit",intro:"Recognise a few familiar words that appear in classical descriptions.",body:`<p>These are vocabulary items and short phrases, not a full quotation.</p><div class="word-reading-grid"><div class="word-read"><span class="dev">मेघः</span><span class="iast">meghaḥ</span><small>cloud · masculine</small></div><div class="word-read"><span class="dev">वनम्</span><span class="iast">vanam</span><small>forest · neuter</small></div><div class="word-read"><span class="dev">नदी</span><span class="iast">nadī</span><small>river · feminine</small></div><div class="word-read"><span class="dev">गिरिः</span><span class="iast">giriḥ</span><small>mountain · masculine</small></div></div><p>These words prepare you for later reading of Kālidāsa’s <i>Meghadūta</i>, where clouds, mountains, rivers and forests are central images.</p>`}

];

const levels=[
["01","Reading the script","Vowels, consonants, vowel signs, syllables, pronunciation and simple reading."],
["02","Building simple sentences","Pronouns, nouns, gender, number and basic present-tense sentences."],
["03","Subanta: noun forms","Cases, numbers, genders, declension patterns and agreement."],
["04","Tiṅanta: verb forms","Roots, persons, numbers, voices and common lakāras."],
["05","How words are built","Sandhi, samāsa, prefixes, kṛdanta and taddhita."],
["06","Understanding sentences","Kārakas, modifiers, clauses, word order and anvaya."],
["07","Reading Sanskrit prose","Graded stories, connected prose and selected classical passages."],
["08","Speaking and writing","Everyday conversation, listening, composition and translation."],
["09","Independent reading","Unfamiliar texts, complex grammar, commentary and interpretation."]
];

const $=id=>document.getElementById(id);
$("unitGrid").innerHTML=lessons.map((l,i)=>`<button class="unit-card" data-unit="${i}"><span class="unit-no">UNIT ${String(i+1).padStart(2,"0")}</span><span class="unit-title">${l.title}</span><span class="unit-desc">${l.intro}</span><span class="unit-state" id="unitState${i}">NOT STARTED</span></button>`).join("");
$("lessonNav").innerHTML=lessons.map((l,i)=>`<button class="lesson-nav" data-lesson="${i}"><span>${String(i+1).padStart(2,"0")}</span>${l.title}</button>`).join("");

let activeLesson=0;
let completed=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel1Done")||"[]"));
function updateProgress(){
 const n=completed.size,p=Math.round(n/lessons.length*100);
 $("progressPercent").textContent=p+"%";$("progressBar").style.width=p+"%";
 $("progressLessons").textContent=`${n} of ${lessons.length} lessons completed`;
 $("lessonStatus").textContent=completed.has(activeLesson)?"COMPLETED":"IN PROGRESS";
 lessons.forEach((_,i)=>{$("unitState"+i).textContent=completed.has(i)?"COMPLETED":(i===activeLesson?"CURRENT":"NOT STARTED");});
 $("markComplete").textContent=completed.has(activeLesson)?"Completed ✓":"Mark this lesson complete ✓";
}
function showLesson(i){
 activeLesson=Math.max(0,Math.min(lessons.length-1,i));
 const l=lessons[activeLesson];$("lessonTitle").textContent=String(activeLesson+1).padStart(2,"0")+" · "+l.title;
 $("lessonIntro").textContent=l.intro;$("lessonContent").innerHTML=l.body;
 document.querySelectorAll(".lesson-nav").forEach(b=>b.classList.toggle("active",Number(b.dataset.lesson)===activeLesson));
 updateProgress();
}
document.querySelectorAll(".lesson-nav").forEach(b=>b.addEventListener("click",()=>showLesson(Number(b.dataset.lesson))));
document.querySelectorAll(".unit-card").forEach(b=>b.addEventListener("click",()=>{showLesson(Number(b.dataset.unit));$("lesson").scrollIntoView({behavior:"smooth"});}));
$("markComplete").addEventListener("click",()=>{completed.add(activeLesson);localStorage.setItem("sanskritPathLevel1Done",JSON.stringify([...completed]));updateProgress();});
$("nextLesson").addEventListener("click",()=>{if(activeLesson<lessons.length-1)showLesson(activeLesson+1);else $("completion").scrollIntoView({behavior:"smooth"});});
showLesson(0);

let iastOn=true;
$("scriptToggle").addEventListener("click",()=>{iastOn=!iastOn;document.body.classList.toggle("hide-iast",!iastOn);$("scriptToggle").textContent=`IAST support: ${iastOn?"on":"off"}`;$("scriptToggle").setAttribute("aria-pressed",String(iastOn));});

document.querySelectorAll("[data-reveal]").forEach(b=>b.addEventListener("click",()=>{const el=$(b.dataset.reveal);el.hidden=!el.hidden;}));

fetch("data/vocabulary-level1.json").then(r=>{if(!r.ok)throw Error("vocabulary unavailable");return r.json();}).then(words=>{
 const grid=$("vocabGrid"),search=$("vocabSearch"),count=$("vocabCount");
 function draw(){const term=search.value.trim().toLowerCase();const filtered=words.filter(w=>(w.dev+" "+w.iast+" "+w.meaning+" "+w.note).toLowerCase().includes(term));count.textContent=`${filtered.length} of ${words.length} words`;grid.innerHTML=filtered.length?filtered.map(w=>`<article class="vocab-card"><div class="word dev">${w.dev}</div><div class="translit iast">${w.iast}</div><div class="meaning">${w.meaning}</div><div class="grammar">${w.note}</div></article>`).join(""):`<div class="no-results">No matching words. Try another spelling or meaning.</div>`;}
 search.addEventListener("input",draw);draw();
}).catch(()=>{$("vocabGrid").innerHTML='<div class="no-results">Vocabulary could not be loaded. Use a local web server or deploy this folder as a static site.</div>';});

fetch("corpus/graded-prose/level1-passages.json").then(r=>{if(!r.ok)throw Error("passages unavailable");return r.json();}).then(passages=>{
 const list=$("passageList"),reader=$("passageReader");
 function show(i){const p=passages[i];list.innerHTML=passages.map((x,j)=>`<button class="passage-btn ${j===i?"active":""}" data-p="${j}"><span>PASSAGE ${String(j+1).padStart(2,"0")}</span>${x.title}</button>`).join("");list.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>show(Number(b.dataset.p))));
 reader.innerHTML=`<div class="passage-level">${p.level} · ORIGINAL LEARNER SENTENCE</div><h3>${p.title}</h3><div class="passage-dev dev">${p.dev}</div><div class="passage-iast iast">${p.iast}</div><div class="passage-actions"><button class="soft-btn" id="pWords">Word analysis</button><button class="soft-btn" id="pAnvaya">Anvaya</button><button class="soft-btn" id="pMeaning">Meaning</button><button class="soft-btn" id="pQuestion">Comprehension</button></div><div id="pReveal"></div>`;
 const reveal=$("pReveal");
 $("pWords").onclick=()=>{reveal.innerHTML=`<div class="passage-reveal"><b>Word-by-word help</b>${p.words.map(w=>`<div class="word-pair"><span class="dev">${w[0]}</span><span>${w[1]}</span></div>`).join("")}</div>`;};
 $("pAnvaya").onclick=()=>{reveal.innerHTML=`<div class="passage-reveal"><b>Anvaya · prose order</b><div class="passage-dev dev">${p.anvaya}</div></div>`;};
 $("pMeaning").onclick=()=>{reveal.innerHTML=`<div class="passage-reveal"><b>Literal meaning</b><p>${p.literal}</p><b>Natural translation</b><p>${p.translation}</p><small>${p.note}</small></div>`;};
 $("pQuestion").onclick=()=>{reveal.innerHTML=`<div class="passage-question"><strong>${p.question}</strong><button class="soft-btn" id="showPAnswer">Reveal answer</button><p id="pAnswer" hidden>${p.answer}</p></div>`;$("showPAnswer").onclick=()=>$("pAnswer").hidden=false;};
 }
 show(0);
}).catch(()=>{$("passageReader").textContent="Graded passages could not be loaded. Run this site through a local web server or static host.";});

fetch("exercises/level1-foundations.json").then(r=>{if(!r.ok)throw Error("quiz unavailable");return r.json();}).then(questions=>{
 let qIndex=0,score=0,answered=false,best=Number(localStorage.getItem("sanskritPathQuizBest")||0);const card=$("quizCard");
 function render(){const q=questions[qIndex];answered=false;card.innerHTML=`<div class="quiz-topline"><span>LEVEL 1 KNOWLEDGE CHECK</span><span>QUESTION ${qIndex+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${qIndex/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" data-index="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback">Choose one answer.</div><button class="quiz-next" id="quizNext" hidden>${qIndex===questions.length-1?"Finish quiz":"Next question →"}</button>`;card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>answer(Number(b.dataset.index))));$("quizNext").addEventListener("click",next);}
 function answer(n){if(answered)return;answered=true;const q=questions[qIndex];card.querySelectorAll(".quiz-option").forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add("correct");else if(i===n)b.classList.add("wrong");});if(n===q.answer)score++;card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;$("quizNext").hidden=false;}
 function next(){if(qIndex<questions.length-1){qIndex++;render();}else{best=Math.max(best,score);localStorage.setItem("sanskritPathQuizBest",String(best));card.innerHTML=`<h3 class="quiz-question">Quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Review the lessons and try again to strengthen recall.</p><button class="quiz-next" id="retryQuiz">Try all ${questions.length} again</button>`;$("retryQuiz").onclick=()=>{qIndex=0;score=0;render();};}}
 render();
}).catch(()=>{$("quizCard").textContent="The exercise bank could not be loaded. Use a local web server or deploy this folder as a static site.";});


// LEVEL 2 COURSE LOGIC
(async function initLevel2(){
 const section=document.getElementById("level2"); if(!section)return;
 const $2=id=>document.getElementById(id);
 let course,questions;
 try{
   const [lr,qr]=await Promise.all([fetch("lessons/level-02-complete.json"),fetch("exercises/level2-sentences.json")]);
   if(!lr.ok||!qr.ok)throw new Error("Level 2 data could not be loaded");
   course=await lr.json();questions=await qr.json();
 }catch(e){$2("l2LessonBody").textContent="Level 2 content could not be loaded. Run the site through a local web server or deploy it to a static host.";return;}
 const units=course.lessons;let active=0;
 const done=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel2Done")||"[]"));
 const nav=$2("l2Nav");
 nav.innerHTML=units.map((u,i)=>`<button class="l2-nav-btn" data-i="${i}"><span>${String(i+1).padStart(2,"0")}</span>${u.title}</button>`).join("");
 function progress(){
  const n=done.size,p=Math.round(n/units.length*100);
  $2("l2Percent").textContent=p+"%";$2("l2ProgressBar").style.width=p+"%";
  $2("l2ProgressText").textContent=`${n} of ${units.length} lessons completed`;
  $2("l2Status").textContent=done.has(active)?"COMPLETED":"IN PROGRESS";
  $2("l2Complete").textContent=done.has(active)?"Completed ✓":"Mark lesson complete ✓";
 }
 function render(i){
  active=Math.max(0,Math.min(units.length-1,i));const u=units[active];
  $2("l2LessonNo").textContent=`LESSON ${String(active+1).padStart(2,"0")}`;
  $2("l2LessonTitle").textContent=u.title;$2("l2LessonIntro").textContent=u.intro;
  $2("l2LessonBody").innerHTML=u.html;
  nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",Number(b.dataset.i)===active));
  $2("l2LessonBody").querySelectorAll("[data-l2-reveal]").forEach(b=>b.addEventListener("click",()=>{$2(b.dataset.l2Reveal).hidden=!$2(b.dataset.l2Reveal).hidden;}));
  progress();
 }
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.i))));
 $2("l2Complete").addEventListener("click",()=>{done.add(active);localStorage.setItem("sanskritPathLevel2Done",JSON.stringify([...done]));progress();});
 $2("l2Next").addEventListener("click",()=>{if(active<units.length-1)render(active+1);else document.querySelector(".sentence-builder").scrollIntoView({behavior:"smooth"});});
 render(0);

 const sentenceMap={
  "रामः":{iast:"rāmaḥ",meaning:"Rāma",person:"third"},
  "सीता":{iast:"sītā",meaning:"Sītā",person:"third"},
  "बालकः":{iast:"bālakaḥ",meaning:"The boy",person:"third"},
  "बालिका":{iast:"bālikā",meaning:"The girl",person:"third"},
  "अहम्":{dev:"अहं",iast:"ahaṃ",meaning:"I",person:"first"},
  "त्वम्":{dev:"त्वं",iast:"tvaṃ",meaning:"You",person:"second"}
 };
 const verbs={
  "पठति":{iast:"paṭhati",meaning:"reads / studies",person:"third"},
  "लिखति":{iast:"likhati",meaning:"writes",person:"third"},
  "खादति":{iast:"khādati",meaning:"eats",person:"third"},
  "पठामि":{iast:"paṭhāmi",meaning:"read / study",person:"first"},
  "लिखसि":{iast:"likhasi",meaning:"write",person:"second"}
 };
 const objects={"फलम्":{iast:"phalam",meaning:"a fruit"},"पुस्तकम्":{iast:"pustakam",meaning:"a book"},"जलम्":{iast:"jalam",meaning:"water"}};
 function build(){
  const s=$2("builderSubject").value,o=$2("builderObject").value,v=$2("builderVerb").value;
  const subj=sentenceMap[s],verb=verbs[v],obj=o?objects[o]:null;
  const valid=subj.person===verb.person;
  $2("builderOutput").textContent=`${subj.dev||s}${obj?" "+o:""} ${v}।`;
  $2("builderIast").textContent=`${subj.iast}${obj?" "+obj.iast:""} ${verb.iast}.`;
  $2("builderMeaning").textContent=`${subj.meaning}${obj?" "+obj.meaning:""} ${verb.meaning}.`;
  $2("builderNote").textContent=valid?"The selected subject and verb person match in this guided example.":"The subject and verb person do not match. Choose a verb form that agrees with the subject. This builder intentionally flags the mismatch rather than presenting it as correct.";
  $2("builderNote").classList.toggle("builder-warning",!valid);
 }
 $2("buildSentence").addEventListener("click",build);build();

 let index=0,score=0,best=Number(localStorage.getItem("sanskritPathLevel2Best")||0);
 const card=$2("l2Quiz");
 function quizRender(){
  const q=questions[index];let answered=false;
  card.innerHTML=`<div class="quiz-topline"><span>LEVEL 2 KNOWLEDGE CHECK</span><span>QUESTION ${index+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${index/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" data-n="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback">Choose one answer.</div><button class="quiz-next" id="l2QuizNext" hidden>${index===questions.length-1?"Finish quiz":"Next question →"}</button>`;
  card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{
   if(answered)return;answered=true;const n=Number(b.dataset.n);
   card.querySelectorAll(".quiz-option").forEach((x,i)=>{x.disabled=true;if(i===q.answer)x.classList.add("correct");else if(i===n)x.classList.add("wrong");});
   if(n===q.answer)score++;
   card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;
   $2("l2QuizNext").hidden=false;
  }));
  $2("l2QuizNext").addEventListener("click",quizNext);
 }
 function quizNext(){
  if(index<questions.length-1){index++;quizRender();return;}
  best=Math.max(best,score);localStorage.setItem("sanskritPathLevel2Best",String(best));
  card.innerHTML=`<h3 class="quiz-question">Level 2 quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Revisit any lesson where you were unsure.</p><button class="quiz-next" id="l2Retry">Try all ${questions.length} again</button>`;
  $2("l2Retry").addEventListener("click",()=>{index=0;score=0;quizRender();});
 }
 quizRender();
})();


// LEVEL 3 SUBANTA COURSE LOGIC
(async function initLevel3(){
 const section=document.getElementById("level3");if(!section)return;
 const $3=id=>document.getElementById(id);
 let course,questions;
 try{
  const [lr,qr]=await Promise.all([fetch("lessons/level-03-complete.json"),fetch("exercises/level3-subanta.json")]);
  if(!lr.ok||!qr.ok)throw Error("Level 3 data could not be loaded");
  course=await lr.json();questions=await qr.json();
 }catch(e){$3("l3LessonBody").textContent="Level 3 data could not be loaded. Run this site through a local web server or deploy it to a static host.";return;}
 const lessons=course.lessons,done=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel3Done")||"[]"));let active=0;
 const nav=$3("l3Nav");
 nav.innerHTML=lessons.map((l,i)=>`<button class="l3-nav-btn" data-i="${i}"><span>${String(i+1).padStart(2,"0")}</span>${l.title}</button>`).join("");
 function progress(){const n=done.size,p=Math.round(n/lessons.length*100);$3("l3Percent").textContent=p+"%";$3("l3ProgressBar").style.width=p+"%";$3("l3ProgressText").textContent=`${n} of ${lessons.length} lessons completed`;$3("l3Status").textContent=done.has(active)?"COMPLETED":"IN PROGRESS";$3("l3Complete").textContent=done.has(active)?"Completed ✓":"Mark lesson complete ✓";}
 function render(i){active=Math.max(0,Math.min(lessons.length-1,i));const l=lessons[active];$3("l3LessonNo").textContent=`LESSON ${String(active+1).padStart(2,"0")}`;$3("l3LessonTitle").textContent=l.title;$3("l3LessonIntro").textContent=l.intro;$3("l3LessonBody").innerHTML=l.html;nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",Number(b.dataset.i)===active));progress();}
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.i))));
 $3("l3Complete").addEventListener("click",()=>{done.add(active);localStorage.setItem("sanskritPathLevel3Done",JSON.stringify([...done]));progress();});
 $3("l3Next").addEventListener("click",()=>{if(active<lessons.length-1)render(active+1);else $3("declensionReference").scrollIntoView({behavior:"smooth"});});
 render(0);
 const cases=course.cases,patterns=course.patterns;
 const patternSel=$3("declensionPattern"),caseSel=$3("declensionCase");
 const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 function drawDeclensions(){
  const p=patterns[patternSel.value],ci=Number(caseSel.value),row=p.rows[ci];
  $3("declensionFocus").innerHTML=`<div class="focus-case"><span>${cases[ci].name} · ${cases[ci].english}</span><b>${cases[ci].function}</b></div><div class="focus-forms">${row.map((f,i)=>`<div><small>${["Singular","Dual","Plural"][i]}</small><span class="dev">${escapeHtml(f)}</span></div>`).join("")}</div><p class="pattern-caption">${escapeHtml(p.label)} · ${p.gender}</p>`;
  $3("declensionFull").innerHTML=`<h3>${escapeHtml(p.label)} — full paradigm</h3><div class="table-wrap"><table class="learning-table declension-table"><thead><tr><th>Case</th><th>Singular</th><th>Dual</th><th>Plural</th></tr></thead><tbody>${p.rows.map((r,i)=>`<tr class="${i===ci?"selected-case":""}"><th>${cases[i].name}<small>${cases[i].english}</small></th>${r.map(f=>`<td class="dev">${escapeHtml(f)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
 }
 patternSel.addEventListener("change",drawDeclensions);caseSel.addEventListener("change",drawDeclensions);drawDeclensions();
 const pronounTables=$3("pronounTables");
 pronounTables.innerHTML=course.pronouns.map(p=>`<article class="pronoun-card"><h3>${escapeHtml(p.title)}</h3><div class="table-wrap"><table class="learning-table"><thead><tr><th>Case</th><th>Singular</th><th>Dual</th><th>Plural</th></tr></thead><tbody>${p.forms.map((r,i)=>`<tr><th>${cases[i].name}</th>${r.map(f=>`<td class="dev">${escapeHtml(f)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></article>`).join("");
 let qi=0,score=0,best=Number(localStorage.getItem("sanskritPathLevel3Best")||0);const card=$3("l3Quiz");
 function quizRender(){const q=questions[qi];let answered=false;card.innerHTML=`<div class="quiz-topline"><span>LEVEL 3 KNOWLEDGE CHECK</span><span>QUESTION ${qi+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${qi/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" data-n="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback">Choose one answer.</div><button class="quiz-next" id="l3QuizNext" hidden>${qi===questions.length-1?"Finish quiz":"Next question →"}</button>`;
  card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{if(answered)return;answered=true;const n=Number(b.dataset.n);card.querySelectorAll(".quiz-option").forEach((x,i)=>{x.disabled=true;if(i===q.answer)x.classList.add("correct");else if(i===n)x.classList.add("wrong");});if(n===q.answer)score++;card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;$3("l3QuizNext").hidden=false;}));
  $3("l3QuizNext").addEventListener("click",quizNext);
 }
 function quizNext(){if(qi<questions.length-1){qi++;quizRender();return;}best=Math.max(best,score);localStorage.setItem("sanskritPathLevel3Best",String(best));card.innerHTML=`<h3 class="quiz-question">Level 3 quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Review the declension tables and retry any difficult areas.</p><button class="quiz-next" id="l3Retry">Try all ${questions.length} again</button>`;$3("l3Retry").addEventListener("click",()=>{qi=0;score=0;quizRender();});}
 quizRender();
})();


// LEVEL 4 TINANTA COURSE LOGIC
(async function initLevel4(){
 const section=document.getElementById("level4");if(!section)return;
 const $4=id=>document.getElementById(id);
 let course,questions;
 try{
  const [lr,qr]=await Promise.all([fetch("lessons/level-04-complete.json"),fetch("exercises/level4-tinanta.json")]);
  if(!lr.ok||!qr.ok)throw Error("Level 4 data could not be loaded");
  course=await lr.json();questions=await qr.json();
 }catch(e){$4("l4LessonBody").textContent="Level 4 data could not be loaded. Run the site through a local web server or deploy it to a static host.";return;}
 const lessons=course.lessons,done=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel4Done")||"[]"));let active=0;
 const nav=$4("l4Nav");
 nav.innerHTML=lessons.map((l,i)=>`<button class="l4-nav-btn" data-i="${i}"><span>${String(i+1).padStart(2,"0")}</span>${l.title}</button>`).join("");
 function progress(){const n=done.size,p=Math.round(n/lessons.length*100);$4("l4Percent").textContent=p+"%";$4("l4ProgressBar").style.width=p+"%";$4("l4ProgressText").textContent=`${n} of ${lessons.length} lessons completed`;$4("l4Status").textContent=done.has(active)?"COMPLETED":"IN PROGRESS";$4("l4Complete").textContent=done.has(active)?"Completed ✓":"Mark lesson complete ✓";}
 function render(i){active=Math.max(0,Math.min(lessons.length-1,i));const l=lessons[active];$4("l4LessonNo").textContent=`LESSON ${String(active+1).padStart(2,"0")}`;$4("l4LessonTitle").textContent=l.title;$4("l4LessonIntro").textContent=l.intro;$4("l4LessonBody").innerHTML=l.html;nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",Number(b.dataset.i)===active));progress();}
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.i))));
 $4("l4Complete").addEventListener("click",()=>{done.add(active);localStorage.setItem("sanskritPathLevel4Done",JSON.stringify([...done]));progress();});
 $4("l4Next").addEventListener("click",()=>{if(active<lessons.length-1)render(active+1);else $4("verbReference").scrollIntoView({behavior:"smooth"});});
 render(0);
 const roots=$4("verbRoot"),lak=$4("verbLakara");
 const personNames=["Third person","Second person","First person"],numberNames=["Singular","Dual","Plural"];
 function drawVerb(){
  const v=course.verbs[roots.value],key=lak.value,forms=v.tables[key],ln=course.lakara_names[key];
  $4("verbParadigm").innerHTML=`<div class="verb-paradigm-head"><div><span>${v.root} · ${v.iast}</span><h3>${v.meaning}</h3><small>${v.pada}</small></div><div class="lakara-tag">${ln[0]}<small>${ln[1]}</small></div></div><div class="table-wrap"><table class="learning-table verb-table"><thead><tr><th>Person</th><th>Singular</th><th>Dual</th><th>Plural</th></tr></thead><tbody>${forms.map((r,i)=>`<tr><th>${personNames[i]}</th>${r.map(f=>`<td class="dev">${f}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="verb-table-note">Read each row from singular to dual to plural. Read the rows from third person to first person.</p>`;
 }
 roots.addEventListener("change",drawVerb);lak.addEventListener("change",drawVerb);drawVerb();
 $4("upasargaGrid").innerHTML=course.upasargas.map(u=>`<article class="upasarga-card"><div class="upasarga-dev">${u[0]}</div><div class="upasarga-iast">${u[1]}</div><p>${u[2]}</p><small>${u[3]}</small></article>`).join("");
 let qi=0,score=0,best=Number(localStorage.getItem("sanskritPathLevel4Best")||0);const card=$4("l4Quiz");
 function quizRender(){const q=questions[qi];let answered=false;card.innerHTML=`<div class="quiz-topline"><span>LEVEL 4 KNOWLEDGE CHECK</span><span>QUESTION ${qi+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${qi/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" data-n="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback">Choose one answer.</div><button class="quiz-next" id="l4QuizNext" hidden>${qi===questions.length-1?"Finish quiz":"Next question →"}</button>`;
  card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{if(answered)return;answered=true;const n=Number(b.dataset.n);card.querySelectorAll(".quiz-option").forEach((x,i)=>{x.disabled=true;if(i===q.answer)x.classList.add("correct");else if(i===n)x.classList.add("wrong");});if(n===q.answer)score++;card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;$4("l4QuizNext").hidden=false;}));
  $4("l4QuizNext").addEventListener("click",quizNext);
 }
 function quizNext(){if(qi<questions.length-1){qi++;quizRender();return;}best=Math.max(best,score);localStorage.setItem("sanskritPathLevel4Best",String(best));card.innerHTML=`<h3 class="quiz-question">Level 4 quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Review the verb tables and try again to strengthen recall.</p><button class="quiz-next" id="l4Retry">Try all ${questions.length} again</button>`;$4("l4Retry").addEventListener("click",()=>{qi=0;score=0;quizRender();});}
 quizRender();
})();


// LEVEL 5 WORD-FORMATION COURSE LOGIC
(async function initLevel5(){
 const section=document.getElementById("level5");if(!section)return;
 const $5=id=>document.getElementById(id);
 let course,questions,formations;
 try{
  const [lr,qr,fr]=await Promise.all([
   fetch("lessons/level-05-complete.json"),
   fetch("exercises/level5-word-formation.json"),
   fetch("data/level5-formations.json")
  ]);
  if(!lr.ok||!qr.ok||!fr.ok)throw new Error("Level 5 files could not be loaded");
  [course,questions,formations]=await Promise.all([lr.json(),qr.json(),fr.json()]);
 }catch(e){$5("l5LessonBody").textContent="Level 5 content could not be loaded. Run the site through a local web server or deploy the complete folder.";return;}
 const lessons=course.lessons,done=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel5Done")||"[]"));let active=0;
 const nav=$5("l5Nav");
 nav.innerHTML=lessons.map((l,i)=>`<button class="l5-nav-btn" type="button" data-i="${i}"><span>${String(i+1).padStart(2,"0")}</span>${l.title}</button>`).join("");
 function progress(){
  const n=done.size,p=Math.round(n/lessons.length*100);
  $5("l5Percent").textContent=p+"%";$5("l5ProgressBar").style.width=p+"%";
  $5("l5ProgressText").textContent=`${n} of ${lessons.length} lessons completed`;
  $5("l5Status").textContent=done.has(active)?"COMPLETED":"IN PROGRESS";
  $5("l5Complete").textContent=done.has(active)?"Completed ✓":"Mark lesson complete ✓";
 }
 function render(i){
  active=Math.max(0,Math.min(lessons.length-1,i));const l=lessons[active];
  $5("l5LessonNo").textContent=`LESSON ${String(active+1).padStart(2,"0")}`;
  $5("l5LessonTitle").textContent=l.title;$5("l5LessonIntro").textContent=l.intro;
  $5("l5LessonBody").innerHTML=l.html;
  nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",Number(b.dataset.i)===active));
  $5("l5LessonBody").querySelectorAll("[data-l5-reveal]").forEach(b=>b.addEventListener("click",()=>{
   const target=$5(b.dataset.l5Reveal);if(target)target.hidden=!target.hidden;
  }));
  progress();
 }
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.i))));
 $5("l5Complete").addEventListener("click",()=>{done.add(active);localStorage.setItem("sanskritPathLevel5Done",JSON.stringify([...done]));progress();});
 $5("l5Next").addEventListener("click",()=>{
  if(active<lessons.length-1){render(active+1);$5("level5").scrollIntoView({behavior:"smooth",block:"start"});}
  else $5("formationSelect").focus();
 });
 function drawFormation(){
  const f=formations[$5("formationSelect").value];if(!f)return;
  $5("formationResult").innerHTML=`<div class="formation-word dev">${f.word}</div><div class="formation-iast">${f.iast}</div><div class="formation-split"><span>Analysis</span><b>${f.split}</b></div><div class="formation-type">${f.type}</div><p class="formation-meaning">${f.meaning}</p><small>${f.note}</small>`;
 }
 $5("formationSelect").addEventListener("change",drawFormation);drawFormation();
 let qi=0,score=0,best=Number(localStorage.getItem("sanskritPathLevel5Best")||0);const card=$5("l5Quiz");
 function quizRender(){
  const q=questions[qi];let answered=false;
  card.innerHTML=`<div class="quiz-topline"><span>LEVEL 5 KNOWLEDGE CHECK</span><span>QUESTION ${qi+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${qi/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" type="button" data-n="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback" aria-live="polite">Choose one answer.</div><button class="quiz-next" type="button" id="l5QuizNext" hidden>${qi===questions.length-1?"Finish quiz":"Next question →"}</button>`;
  card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{
   if(answered)return;answered=true;const n=Number(b.dataset.n);
   card.querySelectorAll(".quiz-option").forEach((x,i)=>{x.disabled=true;if(i===q.answer)x.classList.add("correct");else if(i===n)x.classList.add("wrong");});
   if(n===q.answer)score++;
   card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;
   $5("l5QuizNext").hidden=false;
  }));
  $5("l5QuizNext").addEventListener("click",quizNext);
 }
 function quizNext(){
  if(qi<questions.length-1){qi++;quizRender();return;}
  best=Math.max(best,score);localStorage.setItem("sanskritPathLevel5Best",String(best));
  card.innerHTML=`<h3 class="quiz-question">Level 5 quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Revisit the lessons and try again to strengthen recall.</p><button class="quiz-next" type="button" id="l5Retry">Try all ${questions.length} again</button>`;
  $5("l5Retry").addEventListener("click",()=>{qi=0;score=0;quizRender();});
 }
 quizRender();render(0);
})();



// LEVEL 6 SENTENCE ANALYSIS AND ANVAYA
(async function initLevel6(){
 const section=document.getElementById("level6");if(!section)return;
 const $6=id=>document.getElementById(id);
 let course,questions,sentences;
 try{
  const [lr,qr,sr]=await Promise.all([
   fetch("lessons/level-06-sentence-analysis.json"),
   fetch("exercises/level6-sentence-analysis.json"),
   fetch("data/level6-sentence-lab.json")
  ]);
  if(!lr.ok||!qr.ok||!sr.ok)throw new Error("Level 6 learning data could not be loaded");
  [course,questions,sentences]=await Promise.all([lr.json(),qr.json(),sr.json()]);
 }catch(e){$6("l6LessonBody").textContent="Level 6 data could not be loaded. Run this website through a local web server or deploy the complete folder to your static host.";return;}
 const lessons=course.lessons,done=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel6Done")||"[]"));let active=0;
 const nav=$6("l6Nav");
 nav.innerHTML=lessons.map((l,i)=>`<button class="l6-nav-btn" type="button" data-i="${i}"><span>${String(i+1).padStart(2,"0")}</span>${l.title}</button>`).join("");
 function progress(){
  const n=done.size,p=Math.round(n/lessons.length*100);
  $6("l6Percent").textContent=p+"%";$6("l6ProgressBar").style.width=p+"%";
  $6("l6ProgressText").textContent=`${n} of ${lessons.length} lessons completed`;
  $6("l6Status").textContent=done.has(active)?"COMPLETED":"IN PROGRESS";
  $6("l6Complete").textContent=done.has(active)?"Completed ✓":"Mark lesson complete ✓";
 }
 function render(i){
  active=Math.max(0,Math.min(lessons.length-1,i));const l=lessons[active];
  $6("l6LessonNo").textContent=`LESSON ${String(active+1).padStart(2,"0")}`;
  $6("l6LessonTitle").textContent=l.title;$6("l6LessonIntro").textContent=l.intro;
  $6("l6LessonBody").innerHTML=l.html;
  nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",Number(b.dataset.i)===active));
  progress();
 }
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.i))));
 $6("l6Complete").addEventListener("click",()=>{done.add(active);localStorage.setItem("sanskritPathLevel6Done",JSON.stringify([...done]));progress();});
 $6("l6Next").addEventListener("click",()=>{
  if(active<lessons.length-1){render(active+1);$6("level6").scrollIntoView({behavior:"smooth",block:"start"});}
  else {$6("l6SentenceSelect").focus();$6("l6SentenceSelect").scrollIntoView({behavior:"smooth",block:"center"});}
 });
 function drawSentence(){
  const s=sentences[$6("l6SentenceSelect").value];if(!s)return;
  $6("l6SentenceResult").innerHTML=`<div class="l6-sentence-dev">${s.sentence}</div><div class="l6-sentence-iast">${s.iast}</div><p class="l6-sentence-meaning">${s.translation}</p><div class="l6-role-grid"><div><b>Finite verb · क्रिया</b><span>${s.verb}</span></div><div><b>Subject / agent · कर्ता</b><span>${s.subject}</span></div><div><b>Object · कर्म</b><span>${s.object}</span></div><div><b>Other roles</b><span>${s.other}</span></div></div><div class="l6-anvaya"><small>ANVAYA · PROSE ORDER</small><b>${s.anvaya}</b></div>`;
 }
 $6("l6SentenceSelect").addEventListener("change",drawSentence);drawSentence();
 let qi=0,score=0,best=Number(localStorage.getItem("sanskritPathLevel6Best")||0);const card=$6("l6Quiz");
 function quizRender(){
  const q=questions[qi];let answered=false;
  card.innerHTML=`<div class="quiz-topline"><span>LEVEL 6 KNOWLEDGE CHECK</span><span>QUESTION ${qi+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${qi/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" type="button" data-n="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback" aria-live="polite">Choose one answer.</div><button class="quiz-next" type="button" id="l6QuizNext" hidden>${qi===questions.length-1?"Finish quiz":"Next question →"}</button>`;
  card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{
   if(answered)return;answered=true;const n=Number(b.dataset.n);
   card.querySelectorAll(".quiz-option").forEach((x,i)=>{x.disabled=true;if(i===q.answer)x.classList.add("correct");else if(i===n)x.classList.add("wrong");});
   if(n===q.answer)score++;
   card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;
   $6("l6QuizNext").hidden=false;
  }));
  $6("l6QuizNext").addEventListener("click",quizNext);
 }
 function quizNext(){
  if(qi<questions.length-1){qi++;quizRender();return;}
  best=Math.max(best,score);localStorage.setItem("sanskritPathLevel6Best",String(best));
  card.innerHTML=`<h3 class="quiz-question">Level 6 quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Revisit the lessons and try again to strengthen recall.</p><button class="quiz-next" type="button" id="l6Retry">Try all ${questions.length} again</button>`;
  $6("l6Retry").addEventListener("click",()=>{qi=0;score=0;quizRender();});
 }
 quizRender();render(0);
})();



// LEVEL 7 PROSE READING AND COMPREHENSION
(async function initLevel7(){
 const section=document.getElementById("level7");if(!section)return;
 const $7=id=>document.getElementById(id);
 let course,questions,passages;
 try{
  const [lr,qr,pr]=await Promise.all([
   fetch("lessons/level-07-prose-reading.json"),
   fetch("exercises/level7-prose-reading.json"),
   fetch("data/level7-reading-passages.json")
  ]);
  if(!lr.ok||!qr.ok||!pr.ok)throw new Error("Level 7 learning data could not be loaded");
  [course,questions,passages]=await Promise.all([lr.json(),qr.json(),pr.json()]);
 }catch(e){$7("l7LessonBody").textContent="Level 7 data could not be loaded. Run this website through a local web server or deploy the complete folder to your static host.";return;}
 const lessons=course.lessons,done=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel7Done")||"[]"));let active=0;
 const nav=$7("l7Nav");
 nav.innerHTML=lessons.map((l,i)=>`<button class="l7-nav-btn" type="button" data-i="${i}"><span>${String(i+1).padStart(2,"0")}</span>${l.title}</button>`).join("");
 function progress(){
  const n=done.size,p=Math.round(n/lessons.length*100);
  $7("l7Percent").textContent=p+"%";$7("l7ProgressBar").style.width=p+"%";
  $7("l7ProgressText").textContent=`${n} of ${lessons.length} lessons completed`;
  $7("l7Status").textContent=done.has(active)?"COMPLETED":"IN PROGRESS";
  $7("l7Complete").textContent=done.has(active)?"Completed ✓":"Mark lesson complete ✓";
 }
 function render(i){
  active=Math.max(0,Math.min(lessons.length-1,i));const l=lessons[active];
  $7("l7LessonNo").textContent=`LESSON ${String(active+1).padStart(2,"0")}`;
  $7("l7LessonTitle").textContent=l.title;$7("l7LessonIntro").textContent=l.intro;
  $7("l7LessonBody").innerHTML=l.html;
  nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",Number(b.dataset.i)===active));
  progress();
 }
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.i))));
 $7("l7Complete").addEventListener("click",()=>{done.add(active);localStorage.setItem("sanskritPathLevel7Done",JSON.stringify([...done]));progress();});
 $7("l7Next").addEventListener("click",()=>{
  if(active<lessons.length-1){render(active+1);$7("level7").scrollIntoView({behavior:"smooth",block:"start"});}
  else {$7("l7PassageSelect").focus();$7("l7PassageSelect").scrollIntoView({behavior:"smooth",block:"center"});}
 });
 function drawPassage(){
  const p=passages[$7("l7PassageSelect").value];if(!p)return;
  $7("l7PassageCard").innerHTML=`<div class="l7-passage-title"><span class="section-kicker">${p.level.toUpperCase()} READING</span><h3>${p.title}</h3></div><div class="l7-passage-dev">${p.text}</div><div class="l7-passage-iast">${p.iast}</div>${p.source?`<p class="l7-source-note">${p.source}</p>`:""}`;
  $7("l7Translation").innerHTML=`<h4>Translation</h4><p>${p.translation}</p>`;
  $7("l7Vocabulary").innerHTML=`<h4>Vocabulary</h4><div class="l7-data-table"><table class="learning-table"><tbody>${p.vocabulary.map(([w,m])=>`<tr><td class="dev">${w}</td><td>${m}</td></tr>`).join("")}</tbody></table></div>`;
  $7("l7Grammar").innerHTML=`<h4>Grammar notes</h4><div class="l7-data-table"><table class="learning-table"><tbody>${p.grammar.map(([w,m])=>`<tr><td class="dev">${w}</td><td>${m}</td></tr>`).join("")}</tbody></table></div>`;
  $7("l7Questions").innerHTML=p.questions.map(q=>`<li>${q}</li>`).join("");
  ["l7Translation","l7Vocabulary","l7Grammar"].forEach(id=>{$7(id).hidden=true;});
  [["l7TranslationToggle","Show translation","Hide translation","l7Translation"],["l7VocabToggle","Show vocabulary","Hide vocabulary","l7Vocabulary"],["l7GrammarToggle","Show grammar notes","Hide grammar notes","l7Grammar"]].forEach(([bid,show,hide,pid])=>{$7(bid).textContent=show;});
 }
 function bindReveal(bid,pid,show,hide){
  $7(bid).addEventListener("click",()=>{const panel=$7(pid);panel.hidden=!panel.hidden;$7(bid).textContent=panel.hidden?show:hide;});
 }
 bindReveal("l7TranslationToggle","l7Translation","Show translation","Hide translation");
 bindReveal("l7VocabToggle","l7Vocabulary","Show vocabulary","Hide vocabulary");
 bindReveal("l7GrammarToggle","l7Grammar","Show grammar notes","Hide grammar notes");
 $7("l7PassageSelect").addEventListener("change",drawPassage);drawPassage();
 let qi=0,score=0,best=Number(localStorage.getItem("sanskritPathLevel7Best")||0);const card=$7("l7Quiz");
 function quizRender(){
  const q=questions[qi];let answered=false;
  card.innerHTML=`<div class="quiz-topline"><span>LEVEL 7 KNOWLEDGE CHECK</span><span>QUESTION ${qi+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${qi/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" type="button" data-n="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback" aria-live="polite">Choose one answer.</div><button class="quiz-next" type="button" id="l7QuizNext" hidden>${qi===questions.length-1?"Finish quiz":"Next question →"}</button>`;
  card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{
   if(answered)return;answered=true;const n=Number(b.dataset.n);
   card.querySelectorAll(".quiz-option").forEach((x,i)=>{x.disabled=true;if(i===q.answer)x.classList.add("correct");else if(i===n)x.classList.add("wrong");});
   if(n===q.answer)score++;
   card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;
   $7("l7QuizNext").hidden=false;
  }));
  $7("l7QuizNext").addEventListener("click",quizNext);
 }
 function quizNext(){
  if(qi<questions.length-1){qi++;quizRender();return;}
  best=Math.max(best,score);localStorage.setItem("sanskritPathLevel7Best",String(best));
  card.innerHTML=`<h3 class="quiz-question">Level 7 quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Revisit the lessons and try again to strengthen recall.</p><button class="quiz-next" type="button" id="l7Retry">Try all ${questions.length} again</button>`;
  $7("l7Retry").addEventListener("click",()=>{qi=0;score=0;quizRender();});
 }
 quizRender();render(0);
})();

// Ensure level navigation opens the relevant accordion before scrolling.
document.querySelectorAll('.topbar nav a[href^="#level"]').forEach(link=>{
 link.addEventListener("click",event=>{
  const target=document.querySelector(link.getAttribute("href"));
  const details=target?.closest("details.course-accordion");
  if(details){event.preventDefault();details.open=true;target.scrollIntoView({behavior:"smooth",block:"start"});}
 });
});

// LEVEL 8 CLASSICAL SANSKRIT READING
(async function initLevel8(){
 const section=document.getElementById("level8");if(!section)return;
 const $8=id=>document.getElementById(id);let course,questions,passages;
 try{
  const [lr,qr,pr]=await Promise.all([fetch("lessons/level-08-classical-reading.json"),fetch("exercises/level8-classical-reading.json"),fetch("data/level8-classical-passages.json")]);
  if(!lr.ok||!qr.ok||!pr.ok)throw new Error("Level 8 data could not be loaded");
  [course,questions,passages]=await Promise.all([lr.json(),qr.json(),pr.json()]);
 }catch(e){$8("l8LessonBody").textContent="Level 8 data could not be loaded. Run this website through a local web server or deploy the complete folder to your static host.";return;}
 const lessons=course.lessons,done=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel8Done")||"[]"));let active=0;const nav=$8("l8Nav");
 nav.innerHTML=lessons.map((l,i)=>`<button class="l7-nav-btn" type="button" data-i="${i}"><span>${String(i+1).padStart(2,"0")}</span>${l.title}</button>`).join("");
 function progress(){const n=done.size,p=Math.round(n/lessons.length*100);$8("l8Percent").textContent=p+"%";$8("l8ProgressBar").style.width=p+"%";$8("l8ProgressText").textContent=`${n} of ${lessons.length} lessons completed`;$8("l8Status").textContent=done.has(active)?"COMPLETED":"IN PROGRESS";$8("l8Complete").textContent=done.has(active)?"Completed ✓":"Mark lesson complete ✓";}
 function render(i){active=Math.max(0,Math.min(lessons.length-1,i));const l=lessons[active];$8("l8LessonNo").textContent=`LESSON ${String(active+1).padStart(2,"0")}`;$8("l8LessonTitle").textContent=l.title;$8("l8LessonIntro").textContent=l.intro;$8("l8LessonBody").innerHTML=l.html;nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",Number(b.dataset.i)===active));progress();}
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.i))));
 $8("l8Complete").addEventListener("click",()=>{done.add(active);localStorage.setItem("sanskritPathLevel8Done",JSON.stringify([...done]));progress();});
 $8("l8Next").addEventListener("click",()=>{if(active<lessons.length-1){render(active+1);$8("level8").scrollIntoView({behavior:"smooth",block:"start"});}else{$8("l8PassageSelect").focus();$8("l8PassageSelect").scrollIntoView({behavior:"smooth",block:"center"});}});
 function drawPassage(){const p=passages[$8("l8PassageSelect").value];if(!p)return;$8("l8PassageCard").innerHTML=`<div class="l7-passage-title"><span class="section-kicker">${p.level.toUpperCase()} READING</span><h3>${p.title}</h3></div>${p.text?`<div class="l7-passage-dev">${p.text}</div>`:""}${p.iast?`<div class="l7-passage-iast">${p.iast}</div>`:""}${p.source?`<p class="l7-source-note">${p.source} ${p.sourceUrl?`<a href="${p.sourceUrl}" target="_blank" rel="noopener">Source edition ↗</a>`:""}</p>`:""}`;$8("l8Translation").innerHTML=`<h4>Translation</h4><p>${p.translation}</p>`;$8("l8Vocabulary").innerHTML=`<h4>Vocabulary</h4><div class="l7-data-table"><table class="learning-table"><tbody>${p.vocabulary.map(([w,m])=>`<tr><td class="dev">${w}</td><td>${m}</td></tr>`).join("")}</tbody></table></div>`;$8("l8Grammar").innerHTML=`<h4>Grammar notes</h4><div class="l7-data-table"><table class="learning-table"><tbody>${p.grammar.map(([w,m])=>`<tr><td class="dev">${w}</td><td>${m}</td></tr>`).join("")}</tbody></table></div>`;$8("l8Questions").innerHTML=p.questions.map(q=>`<li>${q}</li>`).join("");["l8Translation","l8Vocabulary","l8Grammar"].forEach(id=>$8(id).hidden=true);[["l8TranslationToggle","Show translation"],["l8VocabToggle","Show vocabulary"],["l8GrammarToggle","Show grammar notes"]].forEach(([id,t])=>$8(id).textContent=t);}
 function reveal(bid,pid,show,hide){$8(bid).addEventListener("click",()=>{const panel=$8(pid);panel.hidden=!panel.hidden;$8(bid).textContent=panel.hidden?show:hide;});}
 reveal("l8TranslationToggle","l8Translation","Show translation","Hide translation");reveal("l8VocabToggle","l8Vocabulary","Show vocabulary","Hide vocabulary");reveal("l8GrammarToggle","l8Grammar","Show grammar notes","Hide grammar notes");$8("l8PassageSelect").addEventListener("change",drawPassage);drawPassage();
 let qi=0,score=0,best=Number(localStorage.getItem("sanskritPathLevel8Best")||0);const card=$8("l8Quiz");
 function quizRender(){const q=questions[qi];let answered=false;card.innerHTML=`<div class="quiz-topline"><span>LEVEL 8 KNOWLEDGE CHECK</span><span>QUESTION ${qi+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${qi/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" type="button" data-n="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback" aria-live="polite">Choose one answer.</div><button class="quiz-next" type="button" id="l8QuizNext" hidden>${qi===questions.length-1?"Finish quiz":"Next question →"}</button>`;card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{if(answered)return;answered=true;const n=Number(b.dataset.n);card.querySelectorAll(".quiz-option").forEach((x,i)=>{x.disabled=true;if(i===q.answer)x.classList.add("correct");else if(i===n)x.classList.add("wrong");});if(n===q.answer)score++;card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;$8("l8QuizNext").hidden=false;}));$8("l8QuizNext").addEventListener("click",quizNext);}
 function quizNext(){if(qi<questions.length-1){qi++;quizRender();return;}best=Math.max(best,score);localStorage.setItem("sanskritPathLevel8Best",String(best));card.innerHTML=`<h3 class="quiz-question">Level 8 quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Review the explanations and try again to strengthen your reading skills.</p><button class="quiz-next" type="button" id="l8Retry">Try all ${questions.length} again</button>`;$8("l8Retry").addEventListener("click",()=>{qi=0;score=0;quizRender();});}
 quizRender();render(0);
})();

// LEVEL 9 AUTHENTIC SANSKRIT TEXTS
(async function initLevel9(){
 const section=document.getElementById("level9");if(!section)return;
 const $9=id=>document.getElementById(id);let course,questions,passages;
 try{const [lr,qr,pr]=await Promise.all([fetch("lessons/level-09-authentic-texts.json"),fetch("exercises/level9-authentic-texts.json"),fetch("data/level9-authentic-passages.json")]);if(!lr.ok||!qr.ok||!pr.ok)throw new Error("Level 9 data could not be loaded");[course,questions,passages]=await Promise.all([lr.json(),qr.json(),pr.json()]);}catch(e){$9("l9LessonBody").textContent="Level 9 data could not be loaded. Run this website through a local web server or deploy the complete folder to your static host.";return;}
 const lessons=course.lessons,done=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel9Done")||"[]"));let active=0;const nav=$9("l9Nav");
 nav.innerHTML=lessons.map((l,i)=>`<button class="l7-nav-btn" type="button" data-i="${i}"><span>${String(i+1).padStart(2,"0")}</span>${l.title}</button>`).join("");
 function progress(){const n=done.size,p=Math.round(n/lessons.length*100);$9("l9Percent").textContent=p+"%";$9("l9ProgressBar").style.width=p+"%";$9("l9ProgressText").textContent=`${n} of ${lessons.length} lessons completed`;$9("l9Status").textContent=done.has(active)?"COMPLETED":"IN PROGRESS";$9("l9Complete").textContent=done.has(active)?"Completed ✓":"Mark lesson complete ✓";}
 function render(i){active=Math.max(0,Math.min(lessons.length-1,i));const l=lessons[active];$9("l9LessonNo").textContent=`LESSON ${String(active+1).padStart(2,"0")}`;$9("l9LessonTitle").textContent=l.title;$9("l9LessonIntro").textContent=l.intro;$9("l9LessonBody").innerHTML=l.html;nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",Number(b.dataset.i)===active));progress();}
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.i))));
 $9("l9Complete").addEventListener("click",()=>{done.add(active);localStorage.setItem("sanskritPathLevel9Done",JSON.stringify([...done]));progress();});
 $9("l9Next").addEventListener("click",()=>{if(active<lessons.length-1){render(active+1);$9("level9").scrollIntoView({behavior:"smooth",block:"start"});}else{$9("l9PassageSelect").focus();$9("l9PassageSelect").scrollIntoView({behavior:"smooth",block:"center"});}});
 function drawPassage(){const p=passages[$9("l9PassageSelect").value];if(!p)return;$9("l9PassageCard").innerHTML=`<div class="l7-passage-title"><span class="section-kicker">${p.level.toUpperCase()}</span><h3>${p.title}</h3></div>${p.text?`<div class="l7-passage-dev">${p.text.replace(/\n/g,"<br>")}</div>`:""}${p.iast?`<div class="l7-passage-iast">${p.iast.replace(/\n/g,"<br>")}</div>`:""}${p.source?`<p class="l7-source-note">${p.source} ${p.sourceUrl?`<a href="${p.sourceUrl}" target="_blank" rel="noopener">Source edition ↗</a>`:""}</p>`:""}`;$9("l9Translation").innerHTML=`<h4>Translation</h4><p>${p.translation}</p>`;$9("l9Vocabulary").innerHTML=`<h4>Vocabulary and forms</h4><div class="l7-data-table"><table class="learning-table"><tbody>${p.vocabulary.map(([w,m])=>`<tr><td class="dev">${w}</td><td>${m}</td></tr>`).join("")}</tbody></table></div>`;$9("l9Grammar").innerHTML=`<h4>Grammar and reading notes</h4><div class="l7-data-table"><table class="learning-table"><tbody>${p.grammar.map(([w,m])=>`<tr><td class="dev">${w}</td><td>${m}</td></tr>`).join("")}</tbody></table></div>`;$9("l9Questions").innerHTML=p.questions.map(q=>`<li>${q}</li>`).join("");["l9Translation","l9Vocabulary","l9Grammar"].forEach(id=>$9(id).hidden=true);[["l9TranslationToggle","Show translation"],["l9VocabToggle","Show vocabulary"],["l9GrammarToggle","Show grammar notes"]].forEach(([id,t])=>$9(id).textContent=t);}
 function reveal(bid,pid,show,hide){$9(bid).addEventListener("click",()=>{const panel=$9(pid);panel.hidden=!panel.hidden;$9(bid).textContent=panel.hidden?show:hide;});}
 reveal("l9TranslationToggle","l9Translation","Show translation","Hide translation");reveal("l9VocabToggle","l9Vocabulary","Show vocabulary","Hide vocabulary");reveal("l9GrammarToggle","l9Grammar","Show grammar notes","Hide grammar notes");$9("l9PassageSelect").addEventListener("change",drawPassage);drawPassage();
 let qi=0,score=0,best=Number(localStorage.getItem("sanskritPathLevel9Best")||0);const card=$9("l9Quiz");
 function quizRender(){const q=questions[qi];let answered=false;card.innerHTML=`<div class="quiz-topline"><span>LEVEL 10 KNOWLEDGE CHECK</span><span>QUESTION ${qi+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${qi/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" type="button" data-n="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback" aria-live="polite">Choose one answer.</div><button class="quiz-next" type="button" id="l9QuizNext" hidden>${qi===questions.length-1?"Finish quiz":"Next question →"}</button>`;card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{if(answered)return;answered=true;const n=Number(b.dataset.n);card.querySelectorAll(".quiz-option").forEach((x,i)=>{x.disabled=true;if(i===q.answer)x.classList.add("correct");else if(i===n)x.classList.add("wrong");});if(n===q.answer)score++;card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;$9("l9QuizNext").hidden=false;}));$9("l9QuizNext").addEventListener("click",quizNext);}
 function quizNext(){if(qi<questions.length-1){qi++;quizRender();return;}best=Math.max(best,score);localStorage.setItem("sanskritPathLevel9Best",String(best));card.innerHTML=`<h3 class="quiz-question">Level 9 quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Review the explanations and try again.</p><button class="quiz-next" type="button" id="l9Retry">Try all ${questions.length} again</button>`;$9("l9Retry").addEventListener("click",()=>{qi=0;score=0;quizRender();});}
 quizRender();render(0);
})();


// LEVEL 10 SUSTAINED SANSKRIT READING
(async function initLevel10(){
 const section=document.getElementById("level10");if(!section)return;
 const $9=id=>document.getElementById(id);let course,questions,passages;
 try{const [lr,qr,pr]=await Promise.all([fetch("lessons/level-10-sustained-reading.json"),fetch("exercises/level10-sustained-reading.json"),fetch("data/level10-sustained-passages.json")]);if(!lr.ok||!qr.ok||!pr.ok)throw new Error("Level 10 data could not be loaded");[course,questions,passages]=await Promise.all([lr.json(),qr.json(),pr.json()]);}catch(e){$9("l10LessonBody").textContent="Level 10 data could not be loaded. Run this website through a local web server or deploy the complete folder to your static host.";return;}
 const lessons=course.lessons,done=new Set(JSON.parse(localStorage.getItem("sanskritPathLevel10Done")||"[]"));let active=0;const nav=$9("l10Nav");
 nav.innerHTML=lessons.map((l,i)=>`<button class="l7-nav-btn" type="button" data-i="${i}"><span>${String(i+1).padStart(2,"0")}</span>${l.title}</button>`).join("");
 function progress(){const n=done.size,p=Math.round(n/lessons.length*100);$9("l10Percent").textContent=p+"%";$9("l10ProgressBar").style.width=p+"%";$9("l10ProgressText").textContent=`${n} of ${lessons.length} lessons completed`;$9("l10Status").textContent=done.has(active)?"COMPLETED":"IN PROGRESS";$9("l10Complete").textContent=done.has(active)?"Completed ✓":"Mark lesson complete ✓";}
 function render(i){active=Math.max(0,Math.min(lessons.length-1,i));const l=lessons[active];$9("l10LessonNo").textContent=`LESSON ${String(active+1).padStart(2,"0")}`;$9("l10LessonTitle").textContent=l.title;$9("l10LessonIntro").textContent=l.intro;$9("l10LessonBody").innerHTML=l.html;nav.querySelectorAll("button").forEach(b=>b.classList.toggle("active",Number(b.dataset.i)===active));progress();}
 nav.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>render(Number(b.dataset.i))));
 $9("l10Complete").addEventListener("click",()=>{done.add(active);localStorage.setItem("sanskritPathLevel10Done",JSON.stringify([...done]));progress();});
 $9("l10Next").addEventListener("click",()=>{if(active<lessons.length-1){render(active+1);$9("level10").scrollIntoView({behavior:"smooth",block:"start"});}else{$9("l10PassageSelect").focus();$9("l10PassageSelect").scrollIntoView({behavior:"smooth",block:"center"});}});
 function drawPassage(){const p=passages[$9("l10PassageSelect").value];if(!p)return;$9("l10PassageCard").innerHTML=`<div class="l7-passage-title"><span class="section-kicker">${p.level.toUpperCase()}</span><h3>${p.title}</h3></div>${p.text?`<div class="l7-passage-dev">${p.text.replace(/\n/g,"<br>")}</div>`:""}${p.iast?`<div class="l7-passage-iast">${p.iast.replace(/\n/g,"<br>")}</div>`:""}${p.source?`<p class="l7-source-note">${p.source} ${p.sourceUrl?`<a href="${p.sourceUrl}" target="_blank" rel="noopener">Source edition ↗</a>`:""}</p>`:""}`;$9("l10Translation").innerHTML=`<h4>Translation</h4><p>${p.translation}</p>`;$9("l10Vocabulary").innerHTML=`<h4>Vocabulary and forms</h4><div class="l7-data-table"><table class="learning-table"><tbody>${p.vocabulary.map(([w,m])=>`<tr><td class="dev">${w}</td><td>${m}</td></tr>`).join("")}</tbody></table></div>`;$9("l10Grammar").innerHTML=`<h4>Grammar and reading notes</h4><div class="l7-data-table"><table class="learning-table"><tbody>${p.grammar.map(([w,m])=>`<tr><td class="dev">${w}</td><td>${m}</td></tr>`).join("")}</tbody></table></div>${p.study_method?`<h4>Independent reading protocol</h4><ol>${p.study_method.map(x=>`<li>${x}</li>`).join("")}</ol>`:""}`;$9("l10Questions").innerHTML=p.questions.map(q=>`<li>${q}</li>`).join("");["l10Translation","l10Vocabulary","l10Grammar"].forEach(id=>$9(id).hidden=true);[["l10TranslationToggle","Show translation"],["l10VocabToggle","Show vocabulary"],["l10GrammarToggle","Show grammar notes"]].forEach(([id,t])=>$9(id).textContent=t);}
 function reveal(bid,pid,show,hide){$9(bid).addEventListener("click",()=>{const panel=$9(pid);panel.hidden=!panel.hidden;$9(bid).textContent=panel.hidden?show:hide;});}
 reveal("l10TranslationToggle","l10Translation","Show translation","Hide translation");reveal("l10VocabToggle","l10Vocabulary","Show vocabulary","Hide vocabulary");reveal("l10GrammarToggle","l10Grammar","Show grammar notes","Hide grammar notes");$9("l10PassageSelect").addEventListener("change",drawPassage);drawPassage();
 let qi=0,score=0,best=Number(localStorage.getItem("sanskritPathLevel10Best")||0);const card=$9("l10Quiz");
 function quizRender(){const q=questions[qi];let answered=false;card.innerHTML=`<div class="quiz-topline"><span>LEVEL 10 KNOWLEDGE CHECK</span><span>QUESTION ${qi+1} / ${questions.length} · BEST ${best}/${questions.length}</span></div><div class="quiz-progress"><div style="width:${qi/questions.length*100}%"></div></div><p class="quiz-question">${q.question}</p><div class="quiz-options">${q.options.map((x,i)=>`<button class="quiz-option" type="button" data-n="${i}">${x}</button>`).join("")}</div><div class="quiz-feedback" aria-live="polite">Choose one answer.</div><button class="quiz-next" type="button" id="l10QuizNext" hidden>${qi===questions.length-1?"Finish quiz":"Next question →"}</button>`;card.querySelectorAll(".quiz-option").forEach(b=>b.addEventListener("click",()=>{if(answered)return;answered=true;const n=Number(b.dataset.n);card.querySelectorAll(".quiz-option").forEach((x,i)=>{x.disabled=true;if(i===q.answer)x.classList.add("correct");else if(i===n)x.classList.add("wrong");});if(n===q.answer)score++;card.querySelector(".quiz-feedback").textContent=(n===q.answer?"Correct. ":"Not quite. ")+q.explanation;$9("l10QuizNext").hidden=false;}));$9("l10QuizNext").addEventListener("click",quizNext);}
 function quizNext(){if(qi<questions.length-1){qi++;quizRender();return;}best=Math.max(best,score);localStorage.setItem("sanskritPathLevel10Best",String(best));card.innerHTML=`<h3 class="quiz-question">Level 10 quiz complete</h3><p class="quiz-feedback">You answered ${score} of ${questions.length} correctly. Your best score is ${best} of ${questions.length}. Review the explanations and try again.</p><button class="quiz-next" type="button" id="l10Retry">Try all ${questions.length} again</button>`;$9("l10Retry").addEventListener("click",()=>{qi=0;score=0;quizRender();});}
 quizRender();render(0);
})();


// Shared grammar reference: loaded once and available from every level.
fetch("data/grammar-reference.json").then(r=>{if(!r.ok)throw Error("grammar reference unavailable");return r.json();}).then(g=>{
 const host=document.getElementById("grammarReferenceContent");if(!host)return;
 const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 host.innerHTML=`<div class="grammar-ref-grid"><article class="grammar-ref-card"><h3>1. Identify the word type</h3>${g.word_types.map(w=>`<section><h4>${esc(w.name)}</h4><p>${esc(w.what)}</p><p><b>How to recognise:</b> ${esc(w.test)}</p><div class="table-wrap"><table class="learning-table"><tbody>${w.examples.map(e=>`<tr><td class="dev">${esc(e[0])}</td><td>${esc(e[1])}</td><td>${esc(e[2])}</td></tr>`).join('')}</tbody></table></div></section>`).join('')}</article><article class="grammar-ref-card"><h3>2. Identify the noun and verb</h3><ol>${g.noun_detection.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><div class="l2-example"><div class="dev">${esc(g.noun_detection.example.sentence)}</div><div>${esc(g.noun_detection.example.translation)}</div>${g.noun_detection.example.analysis.map(a=>`<p><b class="dev">${esc(a[0])}</b> — ${esc(a[1])}</p>`).join('')}</div></article><article class="grammar-ref-card"><h3>3. Grammatical genders</h3>${g.genders.map(x=>`<section><h4>${esc(x.name)}</h4><p>${esc(x.clue)}</p><p>${x.examples.map(e=>`<span class="dev">${esc(e[0])}</span> (${esc(e[1])}: ${esc(e[2])})`).join(' · ')}</p></section>`).join('')}</article><article class="grammar-ref-card"><h3>4. The eight vibhaktis</h3><div class="table-wrap"><table class="learning-table"><thead><tr><th>Case</th><th>Function</th><th>Example</th><th>Meaning</th></tr></thead><tbody>${g.vibhaktis.map(v=>`<tr><td><b>${esc(v[0])}</b><br>${esc(v[1])}</td><td>${esc(v[2])}</td><td class="dev">${esc(v[3])}</td><td>${esc(v[4])}</td></tr>`).join('')}</tbody></table></div></article><article class="grammar-ref-card"><h3>5. One meaning, different sentence frames</h3>${g.sentence_frames.map(f=>`<section><h4>${esc(f.meaning)}</h4>${f.forms.map(a=>`<div class="l2-example"><div class="dev">${esc(a[0])}</div><div class="iast">${esc(a[1])}</div><p>${esc(a[2])}</p></div>`).join('')}<p>${esc(f.note)}</p></section>`).join('')}</article><article class="grammar-ref-card"><h3>6. Cautions when analysing</h3><ul>${g.study_cautions.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article></div>`;
}).catch(()=>{const host=document.getElementById("grammarReferenceContent");if(host)host.textContent="Grammar reference could not be loaded. Run the site through a local web server or static host.";});
