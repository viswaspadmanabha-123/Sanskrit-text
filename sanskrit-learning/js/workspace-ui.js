/* Sanskrit Study Workspace: persistent course navigation + tabbed work areas.
   Existing lesson/data scripts keep their original IDs; this file only rearranges the UI. */
(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const host = $('#workspacePanelHost');
  if (!host) return;

  const createStage = (id, title, subtitle, tabs, existingRoot=null) => {
    const stage = existingRoot || document.createElement('section');
    stage.classList.add('workspace-stage');
    stage.dataset.stage = id;
    stage.hidden = true;
    const panels = document.createElement('div');
    panels.className = 'workspace-panels';
    const tabDefs = [];
    tabs.forEach((tab, index) => {
      const panel = document.createElement('section');
      panel.className = 'workspace-tab-panel';
      panel.dataset.panel = tab.key;
      panel.id = `panel-${id}-${tab.key}`;
      panel.hidden = true;
      panels.appendChild(panel);
      tabDefs.push({ ...tab, panel, index });
    });
    stage.appendChild(panels);
    host.appendChild(stage);
    stage._tabs = tabDefs;
    stage._title = title;
    stage._subtitle = subtitle;
    return stage;
  };

  const addTabBar = stage => {
    const bar = document.createElement('div');
    bar.className = 'workspace-tabs';
    const label = document.createElement('span'); label.className='workspace-tabs-label'; label.textContent='WORKSPACE'; stage.insertBefore(label, stage.firstChild);
    bar.setAttribute('role', 'tablist');
    bar.setAttribute('aria-label', `${stage._title} workspace sections`);
    stage._tabs.forEach(tab => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'workspace-tab';
      button.textContent = tab.label;
      button.dataset.tab = tab.key;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-controls', tab.panel.id);
      button.addEventListener('click', () => activateTab(stage, tab.key));
      bar.appendChild(button);
      tab.button = button;
    });
    stage._bar = bar;
    stage.insertBefore(bar, label.nextSibling);
  };

  const activateTab = (stage, key) => {
    if (!stage || !stage._tabs) return;
    stage._tabs.forEach(tab => {
      const active = tab.key === key;
      tab.panel.hidden = !active;
      tab.button?.classList.toggle('active', active);
      tab.button?.setAttribute('aria-selected', String(active));
      tab.button?.setAttribute('tabindex', active ? '0' : '-1');
    });
    stage.dataset.activeTab = key;
    if (stage._bar) stage._bar.hidden = stage._tabs.length < 2;
  };

  const appendNodes = (panel, nodes) => nodes.filter(Boolean).forEach(node => panel.appendChild(node));
  const take = (root, selectors) => selectors.map(sel => $(sel, root)).filter(Boolean);

  // Level 1: split the long page into four compact workspaces.
  const main = $('body > main');
  const sourceRoot = $('#upanishadLearning');
  const footer = $('body > footer');
  const stages = new Map();

  const l1 = createStage('1', 'Level 1 · Complete beginner', 'Build confidence with Devanāgarī, sounds, syllables and your first sentences.', [
    {key:'lesson',label:'Study'}, {key:'overview',label:'Overview'}, {key:'practice',label:'Practice'}, {key:'reader',label:'Read'}
  ]);
  appendNodes(l1._tabs[0].panel, take(main, ['#lesson']));
  appendNodes(l1._tabs[1].panel, take(main, ['.hero','.progress-section','.method-section','#completion']));
  appendNodes(l1._tabs[2].panel, take(main, ['.lab-section','#vocabulary','#practice']));
  appendNodes(l1._tabs[3].panel, take(main, ['#reading']));
  stages.set('1', l1); addTabBar(l1); activateTab(l1, 'lesson');

  const configs = {
    2:{title:'Level 2 · Building sentences',desc:'Move from individual words to simple Sanskrit sentence patterns.',lesson:['.level2-hero','.level2-progress-card','.l2-heading','.l2-layout','.level2-finish'],practice:['.sentence-builder','.l2-practice']},
    3:{title:'Level 3 · Subanta and noun forms',desc:'Understand how nouns, pronouns and adjectives express case, number and gender.',lesson:['.level3-hero','.level3-progress-card','.l3-layout','.level3-finish'],reference:['.declension-reference','.pronoun-reference'],practice:['.l3-practice']},
    4:{title:'Level 4 · Tiṅanta and verb forms',desc:'Study roots, stems, person, number and the main beginner lakāras.',lesson:['.level4-hero','.level4-progress-card','.l4-heading','.l4-layout','.level4-finish'],reference:['.verb-reference','.upasarga-reference'],practice:['.l4-practice']},
    5:{title:'Level 5 · Word formation',desc:'Explore how Sanskrit forms words and builds meaning from roots and suffixes.',lesson:['.level5-hero','.level5-progress-card','.l5-layout','.level5-finish'],reference:['.word-formation-lab'],practice:['.l5-practice']},
    6:{title:'Level 6 · Sentence analysis',desc:'Bring morphology and syntax together to understand complete sentences.',lesson:['.level6-hero','.level6-progress-card','.l6-layout','.level6-finish'],practice:['.sentence-lab','.l6-practice']},
    7:{title:'Level 7 · Prose reading',desc:'Read connected prose and follow grammatical relationships across sentences.',lesson:['.level7-hero','.level7-progress-card','.l7-layout','.level7-finish'],reader:['.graded-reader'],practice:['.l7-practice']},
    8:{title:'Level 8 · Classical reading',desc:'Work with longer classical-style passages and more complex syntax.',lesson:['.level7-hero','.level7-progress-card','.l7-layout','.level7-finish'],reader:['.graded-reader'],practice:['.l7-practice']},
    9:{title:'Level 9 · Authentic texts',desc:'Apply your reading method to selected traditional Sanskrit texts.',lesson:['.level7-hero','.level7-progress-card','.l7-layout','.level7-finish'],reader:['.graded-reader'],practice:['.l7-practice']},
    10:{title:'Level 10 · Independent reading',desc:'Develop a sustained reading practice and produce reasoned translations.',lesson:['.level7-hero','.level7-progress-card','.l7-layout','.level7-finish'],reader:['.graded-reader'],practice:['.l7-practice']}
  };

  for (let n=2;n<=10;n++) {
    const root = $(`#level${n}`);
    const cfg = configs[n];
    if (!root || !cfg) continue;
    const tabKeys = ['lesson', ...(cfg.reference?.length?['reference']:[]), ...(cfg.reader?.length?['reader']:[]), 'practice'];
    const labels = {lesson:'Study',reference:'Reference',reader:'Read',practice:'Practice'};
    const accordion = root.closest('.course-accordion');
    const stage = createStage(String(n), cfg.title, cfg.desc, tabKeys.map(key=>({key,label:labels[key]})), root);
    cfg.lesson.forEach(sel=>appendNodes(stage._tabs[0].panel, take(root,[sel])));
    let ti=1;
    if (cfg.reference?.length) { cfg.reference.forEach(sel=>appendNodes(stage._tabs[ti].panel,take(root,[sel]))); ti++; }
    if (cfg.reader?.length) { cfg.reader.forEach(sel=>appendNodes(stage._tabs[ti].panel,take(root,[sel]))); ti++; }
    cfg.practice.forEach(sel=>appendNodes(stage._tabs[ti].panel,take(root,[sel])));
    stages.set(String(n),stage); addTabBar(stage); activateTab(stage,'lesson');
    if (accordion) accordion.remove();
  }

  // Source-based learning: preserve the actual library-driven controls and IDs,
  // but separate the study pathway, reading/analysis and quiz into tabs.
  if (sourceRoot) {
    const sourceStage = createStage('source','Source-based Sanskrit learning','Study actual entries from the embedded Upanishads and companion-text library.',[
      {key:'reading',label:'Read & analyse'}, {key:'pathway',label:'Learning pathway'}, {key:'quiz',label:'Vocabulary quiz'}
    ], sourceRoot);
    // Keep the source identity and controls in one compact workspace header.
    const sourceHero = take(sourceRoot,['.source-learning-hero']);
    appendNodes(sourceStage._tabs[0].panel,take(sourceRoot,['.source-learning-controls','#sourceSearchResults','#sourceStatus','#sourceMantraCard']));
    appendNodes(sourceStage._tabs[1].panel,take(sourceRoot,['.source-pathway']));
    appendNodes(sourceStage._tabs[2].panel,take(sourceRoot,['.source-quiz',':scope > p.source-attribution']));
    sourceHero.forEach(node=>sourceStage.insertBefore(node,sourceStage.firstChild));
    stages.set('source',sourceStage); addTabBar(sourceStage); activateTab(sourceStage,'reading');
  }

  // Embed the exact companion reading application as a separate workspace view.
  const libraryStage = createStage('library','Upanishad text library','Open the full text-reading experience with its own Read / Wheels views and display controls.',[]);
  const libraryPanel = libraryStage.querySelector('.workspace-panels');
  const frameWrap = document.createElement('div');
  frameWrap.className = 'library-frame-wrap';
  const frame = document.createElement('iframe');
  frame.src = '../upanishads/';
  frame.name = 'upanishadLibraryFrame';
  frame.title = 'Full Upanishads and companion texts reading application';
  frame.loading = 'lazy';
  frame.setAttribute('allow','clipboard-read; clipboard-write');
  frameWrap.appendChild(frame); libraryPanel.appendChild(frameWrap);
  stages.set('library',libraryStage);

  // Move the original main element's remaining content out of the old long page.
  if (main) main.remove();

  // Re-target the source deep-link to the embedded library instead of navigating away.
  const deepLink = $('a.source-deep-link');
  if (deepLink) deepLink.target = 'upanishadLibraryFrame';

  // Build a compact navigation rail. It is the course outline, not another long page.
  const sidebar = $('#studySidebar');
  const lessonNavHost = document.createElement('div');
  lessonNavHost.id = 'sidebarLessonNav';
  lessonNavHost.className = 'sidebar-lesson-nav';
  lessonNavHost.hidden = true;
  lessonNavHost.innerHTML = '<div class="sidebar-section-label">LESSONS IN THIS LEVEL</div><div class="sidebar-lesson-items"></div>';
  const lessonNavItems = $('.sidebar-lesson-items', lessonNavHost);
  const levelNavIds = {1:'lessonNav',2:'l2Nav',3:'l3Nav',4:'l4Nav',5:'l5Nav',6:'l6Nav',7:'l7Nav',8:'l8Nav',9:'l9Nav',10:'l10Nav'};
  if (sidebar) {
    const divider = $('.sidebar-divider', sidebar);
    sidebar.insertBefore(lessonNavHost, divider || null);
    // Remove the third, duplicated navigation column from each lesson layout.
    $$('.lesson-sidebar,.l2-sidebar,.l3-sidebar,.l4-sidebar,.l5-sidebar,.l6-sidebar,.l7-sidebar').forEach(el => el.classList.add('lesson-nav-relocated'));
    const buttons = $$('.sidebar-stage',sidebar);
    buttons.forEach(button=>button.addEventListener('click',()=>showStage(button.dataset.stage)));
  }

  function showStage(id) {
    const stage=stages.get(String(id)); if(!stage)return;
    stages.forEach((item,key)=>item.hidden=key!==String(id));
    if(id!=='library')lastCourseStage=String(id);
    $$('.sidebar-stage').forEach(button=>{
      const active=button.dataset.stage===String(id);
      button.classList.toggle('active',active);
      button.setAttribute('aria-current',active?'page':'false');
    });
    // One navigation hierarchy: course level -> lesson within that level -> workspace tab.
    const navId = levelNavIds[String(id)];
    const navNode = navId ? document.getElementById(navId) : null;
    if (lessonNavItems) lessonNavItems.replaceChildren();
    if (navNode && lessonNavItems) {
      lessonNavItems.appendChild(navNode);
      lessonNavHost.hidden = false;
      lessonNavHost.dataset.level = String(id);
    } else {
      lessonNavHost.hidden = true;
      lessonNavHost.dataset.level = '';
    }
    const title=$('#workspaceTitle'), subtitle=$('#workspaceSubtitle'), crumb=$('#workspaceCrumb');
    if(title)title.textContent=stage._title;
    if(subtitle)subtitle.textContent=stage._subtitle;
    if(crumb)crumb.textContent=id==='library'?'TEXT LIBRARY':id==='source'?'SOURCE-BASED LEARNING':`LEARNING PATH  /  LEVEL ${String(id).padStart(2,'0')}`;
    const topLibrary=$('#topLibrary'), topLearning=$('#topLearning');
    topLibrary?.classList.toggle('active',id==='library');
    topLearning?.classList.toggle('active',id!=='library');
    document.body.classList.toggle('library-view',id==='library');
    $('#studySidebar')?.classList.remove('open');
    $('#sidebarScrim')?.classList.remove('show');
    if (id==='library' && frame.contentWindow) { /* lazy iframe remains mounted */ }
    window.scrollTo({top:0,behavior:'auto'});
  }

  // Top-level segmented switch and mobile drawer.
  let lastCourseStage='1';
  $('#topLearning')?.addEventListener('click',()=>showStage(lastCourseStage));
  $('#topLibrary')?.addEventListener('click',()=>showStage('library'));
  $('.source-deep-link')?.addEventListener('click',()=>showStage('library'));
  const toggleSidebar=()=>{
    const open=sidebar?.classList.toggle('open');
    $('#sidebarScrim')?.classList.toggle('show',!!open);
  };
  $('#sidebarToggle')?.addEventListener('click',toggleSidebar);
  $('#sidebarScrim')?.addEventListener('click',toggleSidebar);

  // Theme preference uses the same localStorage key as the Upanishads page.
  const applyTheme=()=>{
    let theme='auto'; try{theme=localStorage.getItem('theme')||'auto';}catch(e){}
    document.documentElement.classList.toggle('dark',theme==='dark');
    document.documentElement.classList.toggle('light',theme==='light');
    const button=$('#themeToggle'); if(button)button.textContent=theme==='dark'?'☾ Dark':theme==='light'?'☀ Light':'◐ Auto';
  };
  applyTheme();
  $('#themeToggle')?.addEventListener('click',()=>{
    let theme='auto';try{theme=localStorage.getItem('theme')||'auto';}catch(e){}
    const next=theme==='auto'?'dark':theme==='dark'?'light':'auto';
    try{localStorage.setItem('theme',next);}catch(e){}
    applyTheme();
  });

  // If an existing lesson button moves focus to an item in another tab, reveal that tab.
  document.addEventListener('focusin',event=>{
    const panel=event.target.closest('.workspace-tab-panel[hidden]');
    if(!panel)return;
    const stage=panel.closest('.workspace-stage');
    const key=panel.dataset.panel;
    if(stage)activateTab(stage,key);
  });
  document.addEventListener('click',event=>{
    const anchor=event.target.closest('a[href^="#"]');
    if(!anchor)return;
    const target=document.getElementById(decodeURIComponent(anchor.getAttribute('href').slice(1)));
    const panel=target?.closest('.workspace-tab-panel[hidden]');
    if(panel){const stage=panel.closest('.workspace-stage');if(stage)activateTab(stage,panel.dataset.panel);}
  },true);

  // At the end of a prose course, the existing Next control moves the learner to its reader.
  document.addEventListener('click',event=>{
    const button=event.target.closest('button[id$="Next"]');
    const match=button?.id.match(/^l(7|8|9|10)Next$/);
    if(!match)return;
    const level=match[1];
    window.setTimeout(()=>{
      const nav=document.getElementById(`l${level}Nav`);
      if(!nav)return;
      const entries=[...nav.querySelectorAll('button,a,[role=button]')];
      const active=nav.querySelector('.active,[aria-current="step"]');
      if(active && entries.length && entries[entries.length-1]===active){
        const stage=stages.get(level);if(stage && stage._tabs.some(tab=>tab.key==='reader'))activateTab(stage,'reader');
      }
    },80);
  },true);

  // Restore the last course workspace, but never force the embedded library on first visit.
  let initial='1';
  try{const saved=localStorage.getItem('sanskritWorkspaceStage');if(saved&&stages.has(saved))initial=saved;}catch(e){}
  if(initial==='library')initial='1';
  showStage(initial);
  $$('.sidebar-stage').forEach(button=>button.addEventListener('click',()=>{
    try{localStorage.setItem('sanskritWorkspaceStage',button.dataset.stage);}catch(e){}
  }));
})();
