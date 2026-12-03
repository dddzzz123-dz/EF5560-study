/* =====================================================================
   EF5560_Study_OS.exe — Main Application Controller
   CityU EF5560: FinTech and AI in Finance (Sem A 2026/27)
   ===================================================================== */

const COURSE_CONFIG = {
  code: 'EF5560',
  title: 'FinTech and AI in Finance',
  // 待在 Canvas 最终确认考试日期后可一键修改（示例占位：CityU Sem A 期末周）
  examDateISO: '2026-12-14T09:30:00+08:00',
  examDateConfirmed: false
};

const STORAGE_KEY = 'ef5560_study_os_v1';

const DEFAULT_STATE = {
  version: '1.0',
  course: 'EF5560',
  updatedAt: '',
  prefs: {
    theme: 'light',
    fontScale: 100,
    langMode: 'bi',
    bionicReading: false,
    splits: {
      learn: { h: 270, v: 52 },
      exercises: { h: 275, v: 46 },
      exam: { h: 255, v: 48 }
    },
    guideSeen: false
  },
  learnDone: {},
  mcqAnswers: {},
  saDrafts: {},
  calcDrafts: {},
  mockHistory: [],
  mistakes: [],
  notes: [],
  a4Checked: {},
  prepChecklist: {}
};

const SLIDE_PDF_META = {
  1: { path: 'resources/slides/Lec01_Data_and_Vibe_Coding.pdf', pages: 58, imgDir: 'resources/slide_imgs/lec01' },
  2: { path: 'resources/slides/Lec02_Regression_Vibe_Coding.pdf', pages: 56, imgDir: 'resources/slide_imgs/lec02' },
  3: { path: 'resources/slides/Lec03_Linear_Machine_Learning.pdf', pages: 54, imgDir: 'resources/slide_imgs/lec03' },
  4: { path: 'resources/slides/Lec04_Nonlinear_Machine_Learning.pdf', pages: 56, imgDir: 'resources/slide_imgs/lec04' },
  5: { path: 'resources/slides/Lec05_Interpretable_Machine_Learning_and_Portfolio_Decisions.pdf', pages: 54, imgDir: 'resources/slide_imgs/lec05' },
  6: { path: 'resources/slides/Lec06_FinTech_Overview_and_Blockchain.pdf', pages: 54, imgDir: 'resources/slide_imgs/lec06' },
  7: { path: 'resources/slides/Lec07_Bitcoin_and_Ethereum.pdf', pages: 54, imgDir: 'resources/slide_imgs/lec07' },
  8: { path: 'resources/slides/Lec08_DeFi_NFT_and_RWA.pdf', pages: 54, imgDir: 'resources/slide_imgs/lec08' },
  9: { path: 'resources/slides/Lec09_Stablecoins_and_CBDCs.pdf', pages: 54, imgDir: 'resources/slide_imgs/lec09' },
  10: { path: 'resources/slides/Lec10_Payment_Systems.pdf', pages: 54, imgDir: 'resources/slide_imgs/lec10' },
  11: { path: 'resources/slides/Lec11_Lending_and_Crowdfunding.pdf', pages: 54, imgDir: 'resources/slide_imgs/lec11' },
  12: { path: 'resources/slides/Lec12_Robo_Cybersecurity_and_RegTech.pdf', pages: 40, imgDir: 'resources/slide_imgs/lec12' }
};

let state = loadState();
let currentView = 'learn';
let currentLectureId = 'lec01';
let currentCheckIdx = 0;
let currentSlidePage = 1;
let slidePaneVisible = true;
let slideSyncEnabled = true;
let _syncScrollLockUntil = 0;
let _notesSyncTimer = null;
let currentLessonId = null;
let currentExId = null;
let exFilter = 'all';
let currentExamPaper = 'A';
let currentExamMode = 'practice';
let currentExamQId = null;
let mistakeFilter = 'all';
let resFilter = 'all';
let refTab = 'formulas';
let refSearch = '';
let refAllExpanded = false;
let tourStep = 0;

/* ===================== STATE PERSISTENCE ===================== */
function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    const merged = Object.assign(deepClone(DEFAULT_STATE), parsed);
    merged.prefs = Object.assign(deepClone(DEFAULT_STATE.prefs), parsed.prefs || {});
    merged.prefs.splits = Object.assign(deepClone(DEFAULT_STATE.prefs.splits), (parsed.prefs && parsed.prefs.splits) || {});
    return merged;
  } catch (e) {
    return deepClone(DEFAULT_STATE);
  }
}

function saveState() {
  state.updatedAt = new Date().toISOString();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) { /* quota fallback */ }
  updateMistakeBadge();
}

function setStatus(msg) {
  const el = document.getElementById('win-status-msg');
  if (el) el.textContent = msg;
}

/* ===================== HELPERS ===================== */
function getAllLectures() {
  const b1 = window.EF5560_LECTURES_BLOCK1 || [];
  const b2 = window.EF5560_LECTURES_BLOCK2 || [];
  return b1.concat(b2);
}

function getAllLessons() {
  const b1 = window.EF5560_LESSONS_BLOCK1 || [];
  const b2 = window.EF5560_LESSONS_BLOCK2 || [];
  return b1.concat(b2);
}

function getAllInclass() {
  return window.EF5560_INCLASS_BANK || [];
}

function getExamQuestions(paper) {
  const ex = window.EF5560_PRACTICE_EXAMS || { A: [], B: [] };
  return paper === 'B' ? (ex.B || []) : (ex.A || []);
}

function addMistake(rec) {
  const idx = state.mistakes.findIndex(function (m) { return m.id === rec.id; });
  if (idx >= 0) {
    state.mistakes[idx] = Object.assign(state.mistakes[idx], rec);
  } else {
    state.mistakes.unshift(rec);
  }
  saveState();
}

function updateMistakeBadge() {
  const b = document.getElementById('mistake-badge');
  if (b) b.textContent = String((state.mistakes || []).length);
}

/* ===================== VIEW ROUTING ===================== */
function switchView(viewName) {
  currentView = viewName;
  closeFloatingWorkbench();
  document.querySelectorAll('.app-pane').forEach(function (p) {
    p.classList.toggle('active', p.id === 'view-' + viewName);
  });
  document.querySelectorAll('.tb-app').forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-view') === viewName);
  });

  const meta = {
    learn: { icon: '', title: 'FinTech & AI in Finance · Knowledge Map & Study' },
    exercises: { icon: '', title: 'In-Class Question Bank · 76 Official Items' },
    exam: { icon: '', title: 'Practice Examinations · Paper A & Paper B' },
    mistakes: { icon: '', title: 'Mistake Review Log & AI Study Export' },
    prep: { icon: '', title: 'Exam Preparation & Double-Sided A4 Blueprint' },
    downloads: { icon: '', title: 'Course Materials & Official PDF Archive' },
    vocab: { icon: '', title: 'Formulas, Key Distinctions & Glossary' }
  };
  const info = meta[viewName] || meta.learn;
  const iconEl = document.getElementById('win-icon');
  if (iconEl) iconEl.textContent = info.icon;
  document.getElementById('win-title').textContent = info.title;

  if (viewName === 'learn') renderLearnView();
  else if (viewName === 'exercises') renderExercisesView();
  else if (viewName === 'exam') renderExamView();
  else if (viewName === 'mistakes') renderMistakesView();
  else if (viewName === 'prep') renderPrepView();
  else if (viewName === 'downloads') renderDownloadsView();
  else if (viewName === 'vocab') renderRefView();
}

/* ===================== MODULE 1: SYSTEMATIC LEARNING (12 LECTURE GUIDES) ===================== */
function renderLearnView() {
  const lectures = getAllLectures();
  const lessons = getAllLessons();
  if (!lectures.length) return;
  if (!currentLectureId || !lectures.some(function (l) { return l.id === currentLectureId; })) {
    currentLectureId = lectures[0].id;
  }

  const activeLec = lectures.find(function (l) { return l.id === currentLectureId; }) || lectures[0];
  const lecIdx = lectures.findIndex(function (l) { return l.id === activeLec.id; });
  const lecChecks = lessons.filter(function (u) { return u.classNum === activeLec.classNum && u.check; });
  if (currentCheckIdx >= lecChecks.length) currentCheckIdx = 0;

  // Left Sidebar: Clean 12-Lecture Syllabus grouped by Block 1 & Block 2
  const treeEl = document.getElementById('syllabus-tree');
  const blocks = [
    { key: 'Block 1', label: 'Block 1 · AI & ML in Finance (Class 01–05)' },
    { key: 'Block 2', label: 'Block 2 · FinTech & Digital Finance (Class 06–12)' }
  ];

  let html = '';
  blocks.forEach(function (blk) {
    html += '<div class="block-hdr">' + blk.label + '</div>';
    lectures.filter(function (l) { return l.block === blk.key; }).forEach(function (lec) {
      const checks = lessons.filter(function (u) { return u.classNum === lec.classNum; });
      const doneCnt = checks.filter(function (u) { return state.learnDone[u.id]; }).length;
      const isAct = lec.id === activeLec.id;
      const star = lec.priority ? '<span style="color:var(--amber);">★</span> ' : '';
      const allOk = checks.length > 0 && doneCnt === checks.length;
      html += '<button class="tree-file-btn' + (isAct ? ' active' : '') + '" data-lec-id="' + lec.id + '" title="' + Workbench.escHtml(lec.titleEn + ' · ' + lec.titleZh) + '">' +
        '<span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' +
          star + '<b>Class ' + String(lec.classNum).padStart(2, '0') + '</b> · ' + Workbench.escHtml(lec.titleEn) +
        '</span>' +
        (allOk ? '<span class="ok-tag">✓</span>' : '<span class="wk-folder-cnt">' + doneCnt + '/' + checks.length + '</span>') +
      '</button>';
    });
  });
  treeEl.innerHTML = html;

  treeEl.querySelectorAll('[data-lec-id]').forEach(function (btn) {
    btn.onclick = function () { selectLecture(btn.getAttribute('data-lec-id')); };
  });

  // Update progress & address bar
  const totalDone = lessons.filter(function (l) { return state.learnDone[l.id]; }).length;
  document.getElementById('learn-prog-text').textContent = '随堂检核 ' + totalDone + '/' + lessons.length;
  document.getElementById('learn-addr').textContent = activeLec.block + ' · Class ' + String(activeLec.classNum).padStart(2, '0') + ' · ' + (activeLec.slidesRef || '');
  document.getElementById('win-title').textContent = 'Class ' + String(activeLec.classNum).padStart(2, '0') + ' · ' + activeLec.titleEn;

  // Render English-First Systematic Lecture Guide (slides-faithful, ADHD-friendly, clickable jump nav)
  const docEl = document.getElementById('learn-doc');
  const lm = state.prefs.langMode || 'bi';
  const bionicOn = Boolean(state.prefs.bionicReading);
  const isPureEn = lm === 'en';
  const isPureZh = lm === 'zh';

  function fmtEn(txt) {
    return txt ? Workbench.formatStudyEn(txt, bionicOn) : '';
  }

  const mainHeading = isPureZh
    ? ('Class ' + String(activeLec.classNum).padStart(2, '0') + ' · ' + activeLec.titleZh)
    : ('Class ' + String(activeLec.classNum).padStart(2, '0') + ': ' + activeLec.titleEn);

  let docHtml = '<div class="doc-inner doc-calm">' +
    '<div class="doc-title-bar">' +
      '<h1>' + Workbench.escHtml(mainHeading) + '</h1>' +
      '<span class="doc-kicker">' + Workbench.escHtml(activeLec.block + ' · ' + (activeLec.slidesRef || '')) +
        (!isPureEn && !isPureZh ? ' · ' + Workbench.escHtml(activeLec.titleZh) : '') + '</span>' +
    '</div>';

  // Layer 1: Lecture Question (English-First)
  const qEn = activeLec.lectureQuestionEn || activeLec.lectureQuestion;
  const qZh = activeLec.lectureQuestion;
  if (qEn || qZh) {
    docHtml += '<div class="lec-q-card">' +
      '<div class="lec-q-lbl">' + (isPureZh ? '本讲核心问题' : 'Core Question') + '</div>' +
      '<div class="lec-q-text">' + (isPureZh ? Workbench.formatRichText(qZh) : fmtEn(qEn)) + '</div>' +
      (!isPureEn && !isPureZh && qZh ? '<div class="zh-sub" style="margin-top:6px;">' + Workbench.formatRichText(qZh) + '</div>' : '') +
    '</div>';
  }

  // Layer 2: Visual Slide Storyboard (for slide-anchored lectures like Class 01) OR Clickable Slide-Section Jump Bar
  const secs = activeLec.sections || [];
  const hasStoryboard = secs.some(function (s) { return typeof s.slideStart === 'number'; });
  if (hasStoryboard) {
    const totalS = activeLec.totalSlides || (SLIDE_PDF_META[activeLec.classNum] && SLIDE_PDF_META[activeLec.classNum].pages) || 58;
    docHtml += '<div class="slide-sb-wrap">' +
      '<div class="slide-sb-hdr">' +
        '<span class="slide-sb-title">Slide Storyboard · 点击色块同步翻页原版课件并定位讲义 (' + totalS + ' Slides)</span>' +
        '<span class="slide-sb-legend"><span><i class="slide-sb-qdot"></i>含关联原题 / 模拟真题</span></span>' +
      '</div>' +
      '<div class="slide-sb-track">' +
        secs.map(function (sec, i) {
          const s1 = sec.slideStart || 1;
          const s2 = sec.slideEnd || s1;
          const span = Math.max(1, s2 - s1 + 1);
          const hasQ = Boolean(sec.linkedQuestions && sec.linkedQuestions.length);
          const rawH = isPureZh ? (sec.heading || sec.headingEn) : (sec.headingEn || sec.heading);
          const shortH = String(rawH || '').replace(/^\d+\.\s*/, '');
          const pLbl = s1 === s2 ? ('S' + s1) : ('S' + s1 + '–' + s2);
          return '<button class="slide-sb-seg' + (i === 0 ? ' active' : '') + '" style="--seg-flex:' + Math.min(span, 14) + ';" data-sb-idx="' + i + '" data-sb-page="' + s1 + '" title="' + Workbench.escHtml(pLbl + ' · ' + shortH) + '">' +
            '<span class="slide-sb-pages"><span>' + pLbl + '</span>' + (hasQ ? '<i class="slide-sb-qdot" title="本段含关联原题"></i>' : '') + '</span>' +
            '<span class="slide-sb-name">' + Workbench.escHtml(shortH) + '</span>' +
          '</button>';
        }).join('') +
      '</div>' +
    '</div>';
  } else if (secs.length) {
    docHtml += '<div class="kchain-wrap">' +
      '<div class="kchain-lbl">' + (isPureZh ? '本讲章节快速跳转（点击直达）' : 'Slide Sections · Click to Jump') + '</div>' +
      '<div class="kchain-bar">' +
        secs.map(function (sec, i) {
          const rawH = isPureZh ? (sec.heading || sec.headingEn) : (sec.headingEn || sec.heading);
          const shortH = String(rawH || '').replace(/^\d+\.\s*/, '');
          return '<button class="kchain-step" data-jump-sec="lec-sec-' + i + '"><span class="kchain-num">' + (i + 1) + '</span><span>' + Workbench.escHtml(shortH) + '</span></button>';
        }).join('') +
        (activeLec.examTraps && activeLec.examTraps.length
          ? '<button class="kchain-step trap-chip" data-jump-sec="lec-traps-sec"><span>' + (isPureZh ? '高频易错点' : 'Exam Traps') + '</span></button>'
          : '') +
      '</div>' +
    '</div>';
  }

  // Layer 3–5: Slide-Complementary Sections (Concise Takeaways + Keep in Mind + Inline Bilingual Formulas + Linked Official Qs + Hover Chinese Dock)
  secs.forEach(function (sec, idx) {
    const hEn = sec.headingEn || sec.heading;
    const hZh = sec.heading || sec.headingEn;
    const heading = isPureZh ? hZh : hEn;
    const parasEn = (sec.paragraphsEn && sec.paragraphsEn.length) ? sec.paragraphsEn : sec.paragraphs;
    const parasZh = sec.paragraphs || [];
    const bulsEn = (sec.bulletsEn && sec.bulletsEn.length) ? sec.bulletsEn : sec.bullets;
    const bulsZh = sec.bullets || [];
    const zhGloss = sec.zhSummary || parasZh.join(' ') || '';

    docHtml += '<section class="lec-sec" id="lec-sec-' + idx + '"' + (!isPureEn && !isPureZh && zhGloss ? ' data-zh-gloss="' + Workbench.escHtml(zhGloss) + '"' : '') + '>' +
      '<div class="lec-sec-hdr-row">' +
        '<h2 class="lec-sec-h">' + Workbench.escHtml(heading) + '</h2>' +
      '</div>';

    if (sec.slidePins && sec.slidePins.length) {
      docHtml += '<div class="slide-pin-row">' +
        sec.slidePins.map(function (pin) {
          return '<button class="slide-pin-btn" data-slide-jump="' + pin.p + '" title="点击在左侧原版课件跳至第 ' + pin.p + ' 页">' + Workbench.escHtml(pin.lbl) + ' ↗</button>';
        }).join('') +
      '</div>';
    }

    // Concise slide-complementary takeaways (preferred when authored, avoids duplicating slide text!)
    if (!isPureZh && sec.takeawaysEn && sec.takeawaysEn.length) {
      docHtml += '<ul class="adhd-bullets">' + sec.takeawaysEn.map(function (t) {
        return '<li>' + fmtEn(t) + '</li>';
      }).join('') + '</ul>';
    } else if (isPureZh) {
      parasZh.forEach(function (p) { docHtml += '<div class="lec-p">' + Workbench.formatRichText(p) + '</div>'; });
      if (bulsZh && bulsZh.length) {
        docHtml += '<ul class="adhd-bullets">' + bulsZh.map(function (b) { return '<li>' + Workbench.formatRichText(b) + '</li>'; }).join('') + '</ul>';
      }
    } else {
      (parasEn || []).forEach(function (p) { docHtml += '<div class="lec-p">' + fmtEn(p) + '</div>'; });
      if (bulsEn && bulsEn.length) {
        docHtml += '<ul class="adhd-bullets">' + bulsEn.map(function (b) { return '<li>' + fmtEn(b) + '</li>'; }).join('') + '</ul>';
      }
    }

    // Signature Professor "KEEP IN MIND" Spotlight (extracted directly from Prof. Feng's slides)
    if (sec.keepInMind && sec.keepInMind.length) {
      docHtml += '<div class="kim-box">' +
        '<div class="kim-hdr"><span class="kim-badge">Keep in Mind</span><span class="kim-sub">教授原版课件强调要点</span></div>' +
        '<ul class="kim-list">' + sec.keepInMind.map(function (k) {
          return '<li>' + (isPureZh ? Workbench.formatRichText(k) : fmtEn(k)) + '</li>';
        }).join('') + '</ul>' +
      '</div>';
    }

    if (sec.formula && (sec.formula.en || sec.formula.zh)) {
      docHtml += '<div class="math-box">' +
        (sec.formula.en ? '<div class="math-expr">' + sec.formula.en + '</div>' : '') +
        (!isPureEn && sec.formula.zh ? '<div class="math-expr-zh">' + sec.formula.zh + '</div>' : '') +
      '</div>';
    }

    const activeTable = (isPureEn && sec.tableEn) ? sec.tableEn : sec.table;
    if (activeTable && activeTable.headers && activeTable.rows) {
      docHtml += '<div class="lec-table-wrap"><table class="lec-table"><thead><tr>' +
        activeTable.headers.map(function (th) { return '<th>' + Workbench.escHtml(th) + '</th>'; }).join('') +
        '</tr></thead><tbody>' +
        activeTable.rows.map(function (row) {
          return '<tr>' + row.map(function (cell) { return '<td>' + Workbench.formatRichText(cell) + '</td>'; }).join('') + '</tr>';
        }).join('') +
        '</tbody></table></div>';
    }

    if (sec.callout && !(sec.keepInMind && sec.keepInMind.length)) {
      docHtml += '<div class="lec-callout">' + Workbench.formatRichText(sec.callout) + '</div>';
    }

    if (sec.linkedQuestions && sec.linkedQuestions.length) {
      docHtml += '<div class="linked-q-row">' +
        '<div class="linked-q-hdr">Related Official Questions · 本段对应课件原题 / 模拟真题（点击直接对照课件作答）</div>' +
        '<div class="linked-q-list">' +
          sec.linkedQuestions.map(function (lq) {
            return '<button class="linked-q-btn" data-lq-kind="' + Workbench.escHtml(lq.kind) + '" data-lq-id="' + Workbench.escHtml(lq.id) + '">' +
              '<span class="linked-q-badge">' + Workbench.escHtml(lq.badge) + '</span>' +
              '<span>' + Workbench.escHtml(lq.title) + ' →</span>' +
            '</button>';
          }).join('') +
        '</div>' +
      '</div>';
    }

    docHtml += '</section>';
  });

  // Layer 6: Exam Traps
  if (activeLec.examTraps && activeLec.examTraps.length) {
    docHtml += '<div class="lec-traps" id="lec-traps-sec">' +
      '<div class="lec-traps-h">' + (isPureZh ? '本讲最容易考错的点' : 'Exam Traps · 高频易错点') + '</div>' +
      '<ol>' + activeLec.examTraps.map(function (t) {
        return '<li>' + Workbench.formatRichText(t) + '</li>';
      }).join('') + '</ol>' +
    '</div>';
  }

  // Transition to Next Lecture
  if (activeLec.nextBridge) {
    const nextLec = lecIdx < lectures.length - 1 ? lectures[lecIdx + 1] : null;
    docHtml += '<div class="lec-bridge">' +
      '<div class="lec-bridge-txt"><b>' + (isPureEn ? 'Next Lecture Connection: ' : '与下一讲的连接：') + '</b>' + Workbench.formatRichText(activeLec.nextBridge) + '</div>' +
      (nextLec ? '<button class="w98-btn sm accent" id="lec-next-bridge-btn">进入 Class ' + String(nextLec.classNum).padStart(2, '0') + ' →</button>' : '') +
    '</div>';
  }

  // Layer 7: Optional Classroom Context (Collapsed by default per CONTENT_MIGRATION_RULES.md)
  if (activeLec.classroomContext && activeLec.classroomContext.length) {
    docHtml += '<details class="lec-context">' +
      '<summary>' + (isPureEn ? 'Optional Classroom Context (Illustrative Only · Click to Expand)' : '课堂背景与辅助理解例子（仅作直观补充，非正式课件证据 · 点击展开）') + '</summary>' +
      '<div class="lec-context-body">' +
        activeLec.classroomContext.map(function (c) {
          return '<div>· ' + Workbench.formatRichText(c) + '</div>';
        }).join('') +
      '</div>' +
    '</details>';
  }

  // Inline CTA to open In-Lecture Checks (3 official checks per lecture)
  const lecDoneCnt = lecChecks.filter(function (u) { return state.learnDone[u.id]; }).length;
  const allLecDone = lecChecks.length > 0 && lecDoneCnt === lecChecks.length;
  if (lecChecks.length) {
    docHtml += '<div class="inline-check-cta">' +
      '<div>' +
        '<b>' + (allLecDone ? '✓ 本讲全部 ' + lecChecks.length + ' 道随堂检核已通过' : '完成本讲阅读？练习本讲随堂检核（已完成 ' + lecDoneCnt + '/' + lecChecks.length + '）') + '</b>' +
        '<div style="font-size:0.9em; color:var(--ink-2); margin-top:2px;">默认停靠在左侧（不遮挡讲义），支持自由拖拽位置与调节大小。</div>' +
      '</div>' +
      '<button class="w98-btn primary" id="inline-open-wb-btn">' + (allLecDone ? '复盘本讲检核' : '开始随堂检核 →') + '</button>' +
    '</div>';
  }

  docHtml += '</div>'; // close .doc-inner
  docEl.innerHTML = docHtml;
  docEl.scrollTop = 0;

  // Bind Slide Storyboard segments (syncs PDF page + scrolls notes)
  docEl.querySelectorAll('[data-sb-idx]').forEach(function (btn) {
    btn.onclick = function () {
      const idx = btn.getAttribute('data-sb-idx');
      const pg = parseInt(btn.getAttribute('data-sb-page'), 10) || 1;
      docEl.querySelectorAll('[data-sb-idx]').forEach(function (x) { x.classList.toggle('active', x === btn); });
      _syncScrollLockUntil = Date.now() + 800;
      jumpToSlide(activeLec.classNum, pg, { fromNotes: true });
      const target = document.getElementById('lec-sec-' + idx);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.classList.remove('jump-highlight');
        void target.offsetWidth;
        target.classList.add('jump-highlight');
      }
    };
  });

  // Bind per-section Slide Pin pills (jumps embedded PDF straight to exact slide)
  docEl.querySelectorAll('[data-slide-jump]').forEach(function (btn) {
    btn.onclick = function () {
      const pg = parseInt(btn.getAttribute('data-slide-jump'), 10) || 1;
      _syncScrollLockUntil = Date.now() + 800;
      jumpToSlide(activeLec.classNum, pg, { fromNotes: true });
    };
  });

  // Two-way sync: scrolling Notes automatically turns the Slide PDF on the left
  docEl.onscroll = function () {
    if (!slideSyncEnabled || !slidePaneVisible || Date.now() < _syncScrollLockUntil) return;
    if (_notesSyncTimer) clearTimeout(_notesSyncTimer);
    _notesSyncTimer = setTimeout(function () {
      if (!slideSyncEnabled || !slidePaneVisible || Date.now() < _syncScrollLockUntil) return;
      const docRect = docEl.getBoundingClientRect();
      const threshold = docRect.top + 130;
      let activeIdx = 0;
      (activeLec.sections || []).forEach(function (s, i) {
        const el = document.getElementById('lec-sec-' + i);
        if (el && el.getBoundingClientRect().top <= threshold) activeIdx = i;
      });
      const sec = (activeLec.sections || [])[activeIdx];
      if (!sec || typeof sec.slideStart !== 'number') return;
      docEl.querySelectorAll('[data-sb-idx]').forEach(function (x) {
        x.classList.toggle('active', Number(x.getAttribute('data-sb-idx')) === activeIdx);
      });
      const sEnd = sec.slideEnd || sec.slideStart;
      if (currentSlidePage < sec.slideStart || currentSlidePage > sEnd) {
        syncSlideViewer(activeLec.classNum, sec.slideStart);
      }
    }, 260);
  };

  // Bind Linked Official Question pills (mounts exact In-Class / Exam A / Exam B / Check question right beside the slide!)
  docEl.querySelectorAll('[data-lq-kind]').forEach(function (btn) {
    btn.onclick = function () {
      openLinkedQuestion(btn.getAttribute('data-lq-kind'), btn.getAttribute('data-lq-id'));
    };
  });

  // Sync embedded PDF viewer to this lecture (starts at Slide 1 on lecture change)
  syncSlideViewer(activeLec.classNum, currentSlidePage);

  // Bind clickable slide-section quick-jump buttons
  docEl.querySelectorAll('[data-jump-sec]').forEach(function (btn) {
    btn.onclick = function () {
      const target = document.getElementById(btn.getAttribute('data-jump-sec'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        target.classList.remove('jump-highlight');
        void target.offsetWidth;
        target.classList.add('jump-highlight');
      }
    };
  });

  // Hover-to-Reveal Non-Blocking Chinese Gloss Dock (zero layout shift, zero text overlap!)
  const zhDock = document.getElementById('zh-hover-dock');
  const zhDockText = document.getElementById('zh-dock-text');
  if (zhDock && zhDockText) {
    const showDock = !isPureEn && !isPureZh;
    zhDock.style.display = showDock ? 'flex' : 'none';
    zhDock.classList.remove('has-note');
    zhDockText.textContent = '鼠标移至任意英文小节，此处即时显示精炼中文释义（不遮挡正文）';
    if (showDock) {
      docEl.querySelectorAll('[data-zh-gloss]').forEach(function (secEl) {
        const showGloss = function () {
          const g = secEl.getAttribute('data-zh-gloss');
          if (!g) return;
          zhDock.classList.add('has-note');
          zhDockText.innerHTML = Workbench.formatRichText(g);
        };
        secEl.addEventListener('mouseenter', showGloss);
        secEl.addEventListener('focusin', showGloss);
      });
    }
  }

  const inlineOpenBtn = document.getElementById('inline-open-wb-btn');
  if (inlineOpenBtn) inlineOpenBtn.onclick = openFloatingWorkbench;
  const nextBridgeBtn = document.getElementById('lec-next-bridge-btn');
  if (nextBridgeBtn && lecIdx < lectures.length - 1) {
    nextBridgeBtn.onclick = function () { selectLecture(lectures[lecIdx + 1].id); };
  }

  // Update launcher pill & drawer header
  const fabBtn = document.getElementById('open-float-wb-btn');
  const floatTitle = document.getElementById('float-wb-title');
  if (floatTitle) {
    floatTitle.textContent = '随堂检核 · Class ' + String(activeLec.classNum).padStart(2, '0') + ' (' + lecDoneCnt + '/' + lecChecks.length + ')';
  }
  if (fabBtn) {
    fabBtn.style.display = lecChecks.length ? 'inline-flex' : 'none';
    fabBtn.classList.toggle('is-done', allLecDone);
    const lblSpan = fabBtn.querySelector('span:last-child');
    if (lblSpan) lblSpan.textContent = '随堂检核 ' + lecDoneCnt + '/' + lecChecks.length;
  }

  // Mount 3-check switcher + active check inside #learn-wb-host
  const wbHost = document.getElementById('learn-wb-host');
  if (wbHost && lecChecks.length) {
    wbHost.innerHTML = '<div class="wb-check-tabs" id="wb-check-tabs">' +
      lecChecks.map(function (u, i) {
        const isD = Boolean(state.learnDone[u.id]);
        return '<button class="wb-check-tab' + (i === currentCheckIdx ? ' active' : '') + (isD ? ' done' : '') + '" data-chk-idx="' + i + '">检核 ' + (i + 1) + (isD ? ' ✓' : '') + '</button>';
      }).join('') +
    '</div><div id="wb-check-inner" style="flex:1; min-height:0; display:flex; flex-direction:column; overflow:hidden;"></div>';

    wbHost.querySelectorAll('[data-chk-idx]').forEach(function (b) {
      b.onclick = function () {
        currentCheckIdx = parseInt(b.getAttribute('data-chk-idx'), 10) || 0;
        renderLearnView();
        openFloatingWorkbench();
      };
    });

    const activeUnit = lecChecks[currentCheckIdx] || lecChecks[0];
    Workbench.mount({
      hostEl: document.getElementById('wb-check-inner'),
      question: activeUnit.check,
      langMode: state.prefs.langMode || 'bi',
      sourceLabel: '系统学习 · Class ' + String(activeLec.classNum).padStart(2, '0'),
      showQuestionStem: true,
      onComplete: function (passed) {
        if (passed) {
          state.learnDone[activeUnit.id] = true;
          saveState();
          renderLearnView();
          openFloatingWorkbench();
          setStatus('已完成随堂检核：Class ' + String(activeLec.classNum).padStart(2, '0') + ' 检核 ' + (currentCheckIdx + 1));
        }
      },
      onMistake: addMistake,
      onNext: currentCheckIdx < lecChecks.length - 1
        ? function () { currentCheckIdx++; renderLearnView(); openFloatingWorkbench(); }
        : (lecIdx < lectures.length - 1 ? function () { closeFloatingWorkbench(); selectLecture(lectures[lecIdx + 1].id); } : null)
    });
  }
}

function openFloatingWorkbench() {
  const panel = document.getElementById('floating-wb-panel');
  if (!panel) return;
  panel.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
}

function closeFloatingWorkbench() {
  const panel = document.getElementById('floating-wb-panel');
  if (!panel) return;
  panel.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
}

function initFloatingWorkbenchDragResize() {
  const panel = document.getElementById('floating-wb-panel');
  const handle = document.getElementById('float-wb-drag-handle');
  const dockBtn = document.getElementById('dock-float-wb-btn');
  if (!panel || !handle) return;

  let dockedSide = 'left';

  function updateDockLabel() {
    if (dockBtn) dockBtn.textContent = dockedSide === 'left' ? '移到右侧' : '移到左侧';
  }

  if (dockBtn) {
    dockBtn.onclick = function (e) {
      e.stopPropagation();
      const w = panel.getBoundingClientRect().width || 420;
      panel.style.top = '56px';
      panel.style.height = (window.innerHeight - 114) + 'px';
      if (dockedSide === 'left') {
        dockedSide = 'right';
        panel.style.left = Math.max(10, Math.round(window.innerWidth - w - 14)) + 'px';
      } else {
        dockedSide = 'left';
        panel.style.left = '14px';
      }
      updateDockLabel();
    };
  }

  // Drag panel by header bar
  handle.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 || e.target.closest('button')) return;
    const rect = panel.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const origLeft = rect.left;
    const origTop = rect.top;
    panel.classList.add('dragging-panel');

    const onMove = function (ev) {
      const nextLeft = Math.max(8, Math.min(window.innerWidth - Math.min(rect.width, 220), origLeft + (ev.clientX - startX)));
      const nextTop = Math.max(8, Math.min(window.innerHeight - 120, origTop + (ev.clientY - startY)));
      panel.style.left = Math.round(nextLeft) + 'px';
      panel.style.top = Math.round(nextTop) + 'px';
    };
    const onUp = function () {
      panel.classList.remove('dragging-panel');
      const r = panel.getBoundingClientRect();
      dockedSide = (r.left + r.width / 2) > window.innerWidth / 2 ? 'right' : 'left';
      updateDockLabel();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  });

  // Resize panel by right / bottom / bottom-right handles
  panel.querySelectorAll('[data-wb-resize]').forEach(function (resizer) {
    resizer.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      const mode = resizer.getAttribute('data-wb-resize');
      const rect = panel.getBoundingClientRect();
      const startX = e.clientX;
      const startY = e.clientY;
      panel.classList.add('dragging-panel');

      const onMove = function (ev) {
        if (mode === 'r' || mode === 'br') {
          const nextW = Math.max(310, Math.min(window.innerWidth - rect.left - 10, rect.width + (ev.clientX - startX)));
          panel.style.width = Math.round(nextW) + 'px';
        }
        if (mode === 'b' || mode === 'br') {
          const nextH = Math.max(280, Math.min(window.innerHeight - rect.top - 52, rect.height + (ev.clientY - startY)));
          panel.style.height = Math.round(nextH) + 'px';
        }
      };
      const onUp = function () {
        panel.classList.remove('dragging-panel');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
  });
}

function selectLecture(lecId, secIdx) {
  currentLectureId = lecId;
  currentCheckIdx = 0;
  currentSlidePage = 1;
  const lec = getAllLectures().find(function (l) { return l.id === lecId; });
  if (lec && typeof secIdx === 'number' && lec.sections && lec.sections[secIdx] && lec.sections[secIdx].slideStart) {
    currentSlidePage = lec.sections[secIdx].slideStart;
  }
  if (typeof secIdx === 'number' && Number.isFinite(secIdx)) {
    _syncScrollLockUntil = Date.now() + 1000;
    _slideLockUntil = Date.now() + 1000;
    _lastSyncedSecIdx = secIdx;
  }
  closeFloatingWorkbench();
  renderLearnView();
  if (typeof secIdx === 'number' && Number.isFinite(secIdx)) {
    setTimeout(function () {
      const docEl = document.getElementById('learn-doc');
      const el = document.getElementById('lec-sec-' + secIdx);
      if (docEl && el) {
        docEl.scrollTo({ top: Math.max(0, el.offsetTop - 14), behavior: 'smooth' });
        el.classList.remove('jump-highlight');
        void el.offsetWidth;
        el.classList.add('jump-highlight');
        docEl.querySelectorAll('[data-sb-idx]').forEach(function (x) {
          x.classList.toggle('active', Number(x.getAttribute('data-sb-idx')) === secIdx);
        });
      }
    }, 80);
  }
}

let _lastSlidePdfKey = '';
let _lastDeckClass = null;
let _slideLockUntil = 0;
let _slideDeckScrollTimer = null;
let _lastSyncedSecIdx = -1;

function findSectionIdxForSlide(classNum, pageNum) {
  const lec = getAllLectures().find(function (l) { return l.classNum === classNum; });
  if (!lec || !lec.sections) return -1;
  let matchIdx = -1;
  for (let i = 0; i < lec.sections.length; i++) {
    const s = lec.sections[i];
    if (typeof s.slideStart === 'number') {
      const sEnd = s.slideEnd || s.slideStart;
      if (pageNum >= s.slideStart && pageNum <= sEnd) return i;
      if (pageNum >= s.slideStart) matchIdx = i;
    }
  }
  return matchIdx;
}

function updateSlideBarUI(classNum, pg, totalPages) {
  const meta = SLIDE_PDF_META[classNum];
  const lbl = document.getElementById('slide-pdf-lbl');
  const inp = document.getElementById('slide-page-inp');
  const ext = document.getElementById('slide-pdf-ext');
  if (lbl) lbl.textContent = 'Lec' + String(classNum).padStart(2, '0') + ' · Slide ' + pg + ' / ' + totalPages;
  if (inp) { inp.max = String(totalPages); inp.value = String(pg); }
  if (ext && meta) ext.href = meta.path + '#page=' + pg;

  const deck = document.getElementById('slide-deck-scroll');
  if (deck) {
    deck.querySelectorAll('.slide-card').forEach(function (c) {
      c.classList.toggle('active-slide', Number(c.getAttribute('data-slide-num')) === pg);
    });
  }
}

function scrollNotesToSectionForSlide(classNum, pg) {
  const matchIdx = findSectionIdxForSlide(classNum, pg);
  if (matchIdx < 0 || matchIdx === _lastSyncedSecIdx) return;
  _lastSyncedSecIdx = matchIdx;
  const docEl = document.getElementById('learn-doc');
  if (docEl) {
    docEl.querySelectorAll('[data-sb-idx]').forEach(function (x) {
      x.classList.toggle('active', Number(x.getAttribute('data-sb-idx')) === matchIdx);
    });
  }
  const target = document.getElementById('lec-sec-' + matchIdx);
  if (target) {
    _syncScrollLockUntil = Date.now() + 750;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.classList.remove('jump-highlight');
    void target.offsetWidth;
    target.classList.add('jump-highlight');
  }
}

function syncSlideViewer(classNum, pageNum, opts) {
  const meta = SLIDE_PDF_META[classNum];
  const split = document.getElementById('study-split');
  const wrap = document.getElementById('slide-pdf-wrap');
  const toggleBtn = document.getElementById('toggle-slide-pane-btn');
  if (!meta || !split || !wrap) return;

  const pg = Math.max(1, Math.min(meta.pages, Number(pageNum) || 1));
  currentSlidePage = pg;

  split.classList.toggle('pdf-hidden', !slidePaneVisible);
  if (toggleBtn) toggleBtn.classList.toggle('active-depress', slidePaneVisible);
  updateSlideBarUI(classNum, pg, meta.pages);

  // Mode A: Native Scrollable Slide Deck (true two-way scroll sync, zero flicker!)
  if (meta.imgDir) {
    if (_lastDeckClass !== classNum || !document.getElementById('slide-deck-scroll')) {
      _lastDeckClass = classNum;
      _lastSlidePdfKey = '';
      _lastSyncedSecIdx = -1;
      let cardsHtml = '';
      for (let i = 1; i <= meta.pages; i++) {
        const pStr = String(i).padStart(2, '0');
        cardsHtml += '<figure class="slide-card' + (i === pg ? ' active-slide' : '') + '" data-slide-num="' + i + '">' +
          '<img loading="' + (i <= 4 ? 'eager' : 'lazy') + '" src="' + meta.imgDir + '/p' + pStr + '.webp" alt="Slide ' + i + '" title="点击放大查看全屏高清页" data-zoom-slide="' + i + '" />' +
          '<figcaption><span>Slide ' + pStr + ' / ' + meta.pages + '</span><span style="opacity:0.7;">点击放大 ⤢</span></figcaption>' +
        '</figure>';
      }
      wrap.innerHTML = '<div class="slide-deck-scroll" id="slide-deck-scroll">' + cardsHtml + '</div>';

      const deck = document.getElementById('slide-deck-scroll');
      deck.querySelectorAll('[data-zoom-slide]').forEach(function (img) {
        img.onclick = function () {
          openSlideLightbox(classNum, Number(img.getAttribute('data-zoom-slide')) || 1);
        };
      });
      deck.addEventListener('scroll', function () {
        if (Date.now() < _slideLockUntil) return;
        if (_slideDeckScrollTimer) clearTimeout(_slideDeckScrollTimer);
        _slideDeckScrollTimer = setTimeout(function () {
          if (Date.now() < _slideLockUntil) return;
          const dRect = deck.getBoundingClientRect();
          const midY = dRect.top + dRect.height * 0.35;
          let bestPg = currentSlidePage;
          let bestDist = Infinity;
          deck.querySelectorAll('.slide-card').forEach(function (card) {
            const r = card.getBoundingClientRect();
            const cMid = (r.top + r.bottom) / 2;
            const dist = Math.abs(cMid - midY);
            if (dist < bestDist) {
              bestDist = dist;
              bestPg = Number(card.getAttribute('data-slide-num')) || 1;
            }
          });
          if (bestPg !== currentSlidePage) {
            currentSlidePage = bestPg;
            updateSlideBarUI(classNum, bestPg, meta.pages);
            if (slideSyncEnabled) {
              scrollNotesToSectionForSlide(classNum, bestPg);
            }
          }
        }, 90);
      });
    }

    if (!(opts && opts.skipDeckScroll)) {
      const deck = document.getElementById('slide-deck-scroll');
      const card = deck && deck.querySelector('.slide-card[data-slide-num="' + pg + '"]');
      if (card) {
        _slideLockUntil = Date.now() + 750;
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    return;
  }

  // Mode B: Fallback to embedded PDF iframe for classes without rendered slide images
  _lastDeckClass = null;
  const key = meta.path + '#' + pg;
  if (key === _lastSlidePdfKey && wrap.querySelector('iframe')) return;
  _lastSlidePdfKey = key;

  const url = meta.path + '?p=' + pg + '#page=' + pg + '&view=FitH';
  wrap.innerHTML = '<iframe id="slide-pdf-frame" class="slide-pdf-frame" title="Original Lecture Slides PDF" src="' + url + '"></iframe>';
}

function jumpToSlide(classNum, pageNum, opts) {
  if (!slidePaneVisible) slidePaneVisible = true;
  syncSlideViewer(classNum, pageNum, opts);
  // Two-way sync: turning Slide via ←/→ or page input automatically scrolls Notes to the matching section
  if (slideSyncEnabled && !(opts && opts.fromNotes)) {
    _lastSyncedSecIdx = -1;
    scrollNotesToSectionForSlide(classNum, currentSlidePage);
  }
}

let _lbClass = 1;
let _lbPage = 1;

function openSlideLightbox(classNum, pageNum) {
  const meta = SLIDE_PDF_META[classNum];
  const lb = document.getElementById('slide-lightbox');
  const img = document.getElementById('slide-lb-img');
  const title = document.getElementById('slide-lb-title');
  if (!meta || !meta.imgDir || !lb || !img) return;
  _lbClass = classNum;
  _lbPage = Math.max(1, Math.min(meta.pages, Number(pageNum) || 1));
  const pStr = String(_lbPage).padStart(2, '0');
  img.src = meta.imgDir + '/p' + pStr + '.webp';
  if (title) title.textContent = 'Lec' + String(classNum).padStart(2, '0') + ' · Slide ' + _lbPage + ' / ' + meta.pages;
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
}

function closeSlideLightbox() {
  const lb = document.getElementById('slide-lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
}

function openLinkedQuestion(kind, id) {
  let q = null;
  let srcLbl = '关联原题';
  if (kind === 'inclass') {
    q = getAllInclass().find(function (x) { return x.id === id; });
    srcLbl = '随堂原题 · ' + (q ? (q.source || '') : '');
  } else if (kind === 'examA') {
    q = getExamQuestions('A').find(function (x) { return x.id === id; });
    srcLbl = '模拟卷 A · ' + (q ? (q.shortLabel || '') : '');
  } else if (kind === 'examB') {
    q = getExamQuestions('B').find(function (x) { return x.id === id; });
    srcLbl = '模拟卷 B · ' + (q ? (q.shortLabel || '') : '');
  } else if (kind === 'check') {
    const u = getAllLessons().find(function (x) { return x.id === id; });
    if (u && u.check) {
      q = u.check;
      srcLbl = '本讲随堂检核 · ' + (u.shortTitle || '');
    }
  }
  if (!q) return;

  const floatTitle = document.getElementById('float-wb-title');
  if (floatTitle) floatTitle.textContent = srcLbl + ' · ' + (q.titleEn || q.titleZh || '');

  const wbHost = document.getElementById('learn-wb-host');
  if (!wbHost) return;
  wbHost.innerHTML = '<div style="flex:1; min-height:0; display:flex; flex-direction:column; overflow:hidden;" id="wb-linked-inner"></div>';
  Workbench.mount({
    hostEl: document.getElementById('wb-linked-inner'),
    question: q,
    langMode: state.prefs.langMode || 'bi',
    sourceLabel: srcLbl,
    showQuestionStem: true,
    onComplete: function () { saveState(); },
    onMistake: addMistake,
    onNext: null
  });
  openFloatingWorkbench();
}

function initSlideSplitter() {
  const sp = document.getElementById('slide-splitter');
  const pane = document.getElementById('slide-pdf-pane');
  const container = document.getElementById('study-split');
  if (!sp || !pane || !container) return;

  sp.ondblclick = function () { pane.style.setProperty('--slide-w', '46%'); };
  sp.onpointerdown = function (e) {
    if (e.button !== 0) return;
    const startX = e.clientX;
    const startW = pane.getBoundingClientRect().width;
    const totalW = container.getBoundingClientRect().width || 1000;
    sp.classList.add('dragging');
    document.body.classList.add('dragging-h', 'dragging-slide');

    const onMove = function (ev) {
      const w = Math.max(280, Math.min(totalW * 0.72, startW + (ev.clientX - startX)));
      pane.style.setProperty('--slide-w', Math.round(w) + 'px');
    };
    const onUp = function () {
      sp.classList.remove('dragging');
      document.body.classList.remove('dragging-h', 'dragging-slide');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };
}

function selectLesson(unitId) {
  const lessons = getAllLessons();
  const u = lessons.find(function (x) { return x.id === unitId; });
  if (u) {
    currentLectureId = 'lec' + String(u.classNum).padStart(2, '0');
    const sameCls = lessons.filter(function (x) { return x.classNum === u.classNum && x.check; });
    const ci = sameCls.findIndex(function (x) { return x.id === u.id; });
    currentCheckIdx = ci >= 0 ? ci : 0;
  }
  closeFloatingWorkbench();
  renderLearnView();
}

/* ===================== MODULE 2: IN-CLASS QUESTION BANK ===================== */
function isQuestionDone(q) {
  if (q.type === 'mcq') return Boolean(state.mcqAnswers[q.id] && state.mcqAnswers[q.id].correct);
  if (q.type === 'short_answer') return Boolean(state.saDrafts[q.id] && state.saDrafts[q.id].status === 'mastered');
  if (q.type === 'calculation') return Boolean(state.calcDrafts[q.id] && state.calcDrafts[q.id].passed);
  return false;
}

function renderExercisesView() {
  const bank = getAllInclass();
  if (!bank.length) return;

  const chips = [
    { key: 'all', label: '全部 (' + bank.length + ')' },
    { key: 'b1', label: 'Block 1 (ML)' },
    { key: 'b2', label: 'Block 2 (FinTech)' },
    { key: 'mcq', label: '选择题 MCQ' },
    { key: 'sa', label: '简答题 SA' },
    { key: 'calc', label: '计算题 Calc' },
    { key: 'todo', label: '未完成' }
  ];
  const chipBar = document.getElementById('ex-filter-chips');
  chipBar.innerHTML = chips.map(function (c) {
    return '<button class="w98-btn sm' + (exFilter === c.key ? ' active-depress' : '') + '" data-exf="' + c.key + '">' + c.label + '</button>';
  }).join('');
  chipBar.querySelectorAll('[data-exf]').forEach(function (b) {
    b.onclick = function () { exFilter = b.getAttribute('data-exf'); renderExercisesView(); };
  });

  const filtered = bank.filter(function (q) {
    if (exFilter === 'b1') return q.block === 'Block 1';
    if (exFilter === 'b2') return q.block === 'Block 2';
    if (exFilter === 'mcq') return q.type === 'mcq';
    if (exFilter === 'sa') return q.type === 'short_answer';
    if (exFilter === 'calc') return q.type === 'calculation';
    if (exFilter === 'todo') return !isQuestionDone(q);
    return true;
  });

  const doneCnt = bank.filter(isQuestionDone).length;
  document.getElementById('ex-prog-text').textContent = '已完成 ' + doneCnt + '/' + bank.length;

  const listEl = document.getElementById('ex-sidebar-list');
  if (!filtered.length) {
    listEl.innerHTML = '<div style="padding:10px; font-size:13px; color:#666;">当前筛选条件下暂无题目。</div>';
    return;
  }
  if (!currentExId || !filtered.some(function (q) { return q.id === currentExId; })) {
    currentExId = filtered[0].id;
  }

  const typeLabels = { mcq: 'MCQ', short_answer: 'SA', calculation: 'Calc' };
  const typeCls = { mcq: 'mcq', short_answer: 'sa', calculation: 'calc' };

  listEl.innerHTML = filtered.map(function (q, i) {
    const isAct = q.id === currentExId;
    const done = isQuestionDone(q);
    return '<button class="tree-file-btn' + (isAct ? ' active' : '') + '" data-ex-id="' + q.id + '">' +
      '<span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' +
        '<span class="type-chip ' + typeCls[q.type] + '">' + typeLabels[q.type] + '</span>' +
        '<b>' + Workbench.escHtml(q.lecTag || ('Q' + (i + 1))) + '</b> ' + Workbench.escHtml(q.titleZh || q.titleEn) +
      '</span>' +
      (done ? '<span class="ok-tag">✓</span>' : '') +
    '</button>';
  }).join('');

  listEl.querySelectorAll('[data-ex-id]').forEach(function (b) {
    b.onclick = function () { currentExId = b.getAttribute('data-ex-id'); renderExercisesView(); };
  });

  const activeQ = filtered.find(function (q) { return q.id === currentExId; }) || filtered[0];
  const curIdx = filtered.findIndex(function (q) { return q.id === activeQ.id; });
  document.getElementById('ex-source-badge').textContent = (activeQ.source || '') + (activeQ.block ? ' · ' + activeQ.block : '');

  // Render top problem stem
  const probEl = document.getElementById('ex-problem-body');
  const langMode = state.prefs.langMode || 'bi';
  probEl.innerHTML = '<div class="doc-title-bar">' +
    '<h1>' + Workbench.escHtml(langMode === 'en' ? activeQ.titleEn : (activeQ.titleZh + ' ｜ ' + activeQ.titleEn)) + '</h1>' +
    '<span class="doc-kicker">' + Workbench.escHtml(activeQ.source || '') + '</span>' +
  '</div>' +
  Workbench.renderBiText(activeQ.stemEn, activeQ.stemZh, langMode) +
  (activeQ.tableHtml ? activeQ.tableHtml : '');
  probEl.scrollTop = 0;

  // Mount bottom workbench
  Workbench.mount({
    hostEl: document.getElementById('ex-wb-host'),
    question: activeQ,
    langMode: langMode,
    sourceLabel: '随堂题库 · ' + (activeQ.source || ''),
    showQuestionStem: false,
    onComplete: function () { renderExercisesView(); },
    onMistake: addMistake,
    onNext: curIdx < filtered.length - 1 ? function () { currentExId = filtered[curIdx + 1].id; renderExercisesView(); } : null
  });
}

/* ===================== MODULE 3: PRACTICE EXAMS A & B ===================== */
function setExamMode(mode) {
  currentExamMode = mode;
  document.querySelectorAll('#exam-mode-toggle button').forEach(function (b) {
    b.classList.toggle('active-depress', b.getAttribute('data-mode') === mode);
  });
  const splitEl = document.getElementById('exam-split');
  const mockEl = document.getElementById('mock-shell');
  if (mode === 'timed') {
    splitEl.style.display = 'none';
    mockEl.style.display = 'flex';
    document.getElementById('exam-status-pill').textContent = '2小时限时模考模式';
    MockExam.openLobby(mockEl, currentExamPaper);
  } else {
    mockEl.style.display = 'none';
    splitEl.style.display = 'flex';
    renderExamView();
  }
}

function renderExamView() {
  if (currentExamMode === 'timed') {
    setExamMode('timed');
    return;
  }
  const qs = getExamQuestions(currentExamPaper);
  if (!qs.length) return;

  document.getElementById('exam-pdf-link').href = currentExamPaper === 'B'
    ? 'resources/exams/practice_exam_B.pdf'
    : 'resources/exams/practice_exam_A.pdf';
  document.getElementById('exam-tree-cap').textContent = 'Practice Exam ' + currentExamPaper + ' (22 题 / 100 分)';
  document.getElementById('exam-status-pill').textContent = 'Paper ' + currentExamPaper + ' · 逐题精练';

  if (!currentExamQId || !qs.some(function (q) { return q.id === currentExamQId; })) {
    currentExamQId = qs[0].id;
  }

  // Group sidebar by Section A / B / C
  const sbEl = document.getElementById('exam-sidebar-list');
  const secs = [
    { key: 'A', label: 'Section A · MCQ (Q1–Q16, 40分)' },
    { key: 'B', label: 'Section B · Short Answer (Q1–Q4, 40分)' },
    { key: 'C', label: 'Section C · Calculation (Q1–Q2, 20分)' }
  ];
  let sbHtml = '';
  secs.forEach(function (s) {
    sbHtml += '<div class="block-hdr">' + s.label + '</div>';
    qs.filter(function (q) { return q.section === s.key; }).forEach(function (q) {
      const isAct = q.id === currentExamQId;
      const done = isQuestionDone(q);
      const wrong = q.type === 'mcq' && state.mcqAnswers[q.id] && state.mcqAnswers[q.id].submitted && !state.mcqAnswers[q.id].correct;
      sbHtml += '<button class="tree-file-btn' + (isAct ? ' active' : '') + '" data-exam-qid="' + q.id + '">' +
        '<span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><b>' + q.shortLabel + '</b> ' + Workbench.escHtml(q.titleZh || q.titleEn) + '</span>' +
        (done ? '<span class="ok-tag">✓</span>' : (wrong ? '<span class="err-tag">✕</span>' : '<span style="font-size:11px;opacity:0.7;">' + q.marks + 'm</span>')) +
      '</button>';
    });
  });
  sbEl.innerHTML = sbHtml;
  sbEl.querySelectorAll('[data-exam-qid]').forEach(function (b) {
    b.onclick = function () { currentExamQId = b.getAttribute('data-exam-qid'); renderExamView(); };
  });

  const activeQ = qs.find(function (q) { return q.id === currentExamQId; }) || qs[0];
  const curIdx = qs.findIndex(function (q) { return q.id === activeQ.id; });

  // English-First authentic exam paper + collapsible Chinese translation
  const probEl = document.getElementById('exam-problem-body');
  probEl.innerHTML = '' +
    '<div class="doc-title-bar">' +
      '<h1>Practice Exam ' + currentExamPaper + ' · Section ' + activeQ.section + ' · ' + Workbench.escHtml(activeQ.shortLabel) + '</h1>' +
      '<span class="doc-kicker">' + Workbench.escHtml(activeQ.block) + ' · ' + activeQ.marks + ' marks</span>' +
    '</div>' +
    '<div class="exam-paper">' +
      '<div>' + Workbench.formatRichText(activeQ.stemEn) + '<span class="ep-mark">(' + activeQ.marks + ' marks)</span></div>' +
      (activeQ.tableHtml ? activeQ.tableHtml : '') +
    '</div>' +
    '<div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">' +
      '<button class="w98-btn sm" id="exam-toggle-zh-btn">展开中文题干</button>' +
      '<span style="font-size:12px; opacity:0.75;">模拟卷默认英文优先，还原真实英文考场阅读体验</span>' +
    '</div>' +
    '<div class="exam-paper zh-paper" id="exam-zh-box" style="display:none;">' +
      '<b>中文题干对照：</b><br>' + Workbench.formatRichText(activeQ.stemZh || '') +
    '</div>';
  probEl.scrollTop = 0;

  const tzhBtn = probEl.querySelector('#exam-toggle-zh-btn');
  const zhBox = probEl.querySelector('#exam-zh-box');
  if (tzhBtn && zhBox) {
    tzhBtn.onclick = function () {
      const open = zhBox.style.display === 'none';
      zhBox.style.display = open ? 'block' : 'none';
      tzhBtn.textContent = open ? '收起中文题干' : '展开中文题干';
    };
  }

  // Mount bottom workbench (English options in practice mode with bilingual explanation)
  Workbench.mount({
    hostEl: document.getElementById('exam-wb-host'),
    question: activeQ,
    langMode: 'bi',
    sourceLabel: '模拟卷 ' + currentExamPaper,
    showQuestionStem: false,
    onComplete: function () { renderExamView(); },
    onMistake: addMistake,
    onNext: curIdx < qs.length - 1 ? function () { currentExamQId = qs[curIdx + 1].id; renderExamView(); } : null
  });
}

/* ===================== MODULE 4: MISTAKES LOG (EVENT VIEWER) ===================== */
function renderMistakesView() {
  const filters = [
    { key: 'all', label: '全部 (' + state.mistakes.length + ')' },
    { key: 'Block 1', label: 'Block 1' },
    { key: 'Block 2', label: 'Block 2' },
    { key: 'mcq', label: '选择题' },
    { key: 'short_answer', label: '简答题' },
    { key: 'calculation', label: '计算题' },
    { key: '模拟卷 A', label: '模拟卷 A' },
    { key: '模拟卷 B', label: '模拟卷 B' }
  ];
  const fBar = document.getElementById('mistake-filters');
  fBar.innerHTML = filters.map(function (f) {
    return '<button class="w98-btn sm' + (mistakeFilter === f.key ? ' active-depress' : '') + '" data-mf="' + f.key + '">' + f.label + '</button>';
  }).join('');
  fBar.querySelectorAll('[data-mf]').forEach(function (b) {
    b.onclick = function () { mistakeFilter = b.getAttribute('data-mf'); renderMistakesView(); };
  });

  const rows = state.mistakes.filter(function (m) {
    if (mistakeFilter === 'all') return true;
    if (mistakeFilter === 'Block 1' || mistakeFilter === 'Block 2') return m.block === mistakeFilter;
    if (mistakeFilter === 'mcq' || mistakeFilter === 'short_answer' || mistakeFilter === 'calculation') return m.type === mistakeFilter;
    return (m.source || '').indexOf(mistakeFilter) !== -1;
  });

  const listEl = document.getElementById('mistakes-list');
  if (!rows.length) {
    listEl.innerHTML = '<div class="concept-box"><strong>当前暂无错题记录</strong><p>在「系统学习」、「随堂题库」或「模拟真题」中答错选择题/计算题，或在简答题中点击「记入错题日志」，都会自动收录于此，方便考前集中复盘并一键导出给 AI 分析。</p></div>';
    return;
  }

  let html = '<table class="ev-table"><thead><tr><th>来源 / 板块</th><th>题型</th><th>题目</th><th>你的作答 / 错选</th><th>正确答案 / 遗漏要点</th><th>操作</th></tr></thead><tbody>';
  const typeMap = { mcq: '选择题', short_answer: '简答题', calculation: '计算题' };
  rows.forEach(function (m) {
    html += '<tr>' +
      '<td><b>' + Workbench.escHtml(m.source) + '</b><br><small>' + Workbench.escHtml(m.block) + '</small></td>' +
      '<td><span class="type-chip ' + (m.type === 'short_answer' ? 'sa' : (m.type === 'calculation' ? 'calc' : 'mcq')) + '">' + (typeMap[m.type] || m.type) + '</span></td>' +
      '<td><b>' + Workbench.escHtml(m.title) + '</b></td>' +
      '<td style="max-width:220px; word-break:break-word;">' + Workbench.escHtml(m.userAnswer) + '</td>' +
      '<td style="max-width:280px; word-break:break-word;">' + Workbench.escHtml(m.correctAnswer) + '</td>' +
      '<td style="white-space:nowrap;">' +
        '<button class="w98-btn sm accent" data-redo-id="' + Workbench.escHtml(m.id) + '" data-redo-src="' + Workbench.escHtml(m.source) + '">去重做</button> ' +
        '<button class="w98-btn sm" data-del-mistake="' + Workbench.escHtml(m.id) + '">已攻克移出</button>' +
      '</td>' +
    '</tr>';
  });
  html += '</tbody></table>';
  listEl.innerHTML = html;

  listEl.querySelectorAll('[data-del-mistake]').forEach(function (b) {
    b.onclick = function () {
      const id = b.getAttribute('data-del-mistake');
      state.mistakes = state.mistakes.filter(function (m) { return m.id !== id; });
      saveState();
      renderMistakesView();
    };
  });

  listEl.querySelectorAll('[data-redo-id]').forEach(function (b) {
    b.onclick = function () {
      const id = b.getAttribute('data-redo-id');
      const src = b.getAttribute('data-redo-src') || '';
      if (src.indexOf('模拟卷 A') !== -1) {
        currentExamPaper = 'A'; currentExamMode = 'practice'; currentExamQId = id;
        switchView('exam');
      } else if (src.indexOf('模拟卷 B') !== -1) {
        currentExamPaper = 'B'; currentExamMode = 'practice'; currentExamQId = id;
        switchView('exam');
      } else if (getAllInclass().some(function (q) { return q.id === id; })) {
        exFilter = 'all'; currentExId = id;
        switchView('exercises');
      } else {
        const les = getAllLessons().find(function (l) { return l.check && l.check.id === id; });
        if (les) { currentLessonId = les.id; switchView('learn'); }
      }
    };
  });
}

/* ===================== MODULE 5: EXAM PREP ===================== */
function renderPrepView() {
  const ref = window.EF5560_REF_DATA || {};
  const checks = ref.prepChecklist || [];

  let html = '<div class="cpl-grid">';

  // Left Column: Rules + Timeline
  html += '<div class="cpl-col">' +
    '<fieldset class="win-group"><legend>EF5560 官方期末考试规则与物品清单</legend>' +
      '<div class="cpl-info">' +
        '<div><b>考试形式：</b>2 小时线下闭卷手写考试（14 页试题册，所有答案直接写在试卷指定区域，期末占总评 <b>40%</b>）。</div>' +
        '<div><b>唯一允许携带辅助材料：</b><b>1 张双面 A4 手写笔记纸</b>（One double-sided A4 sheet of handwritten notes）。请在纸张正面顶角写明 <b>Seat Number</b> 与 <b>Student ID</b>，考后随试卷一并上交。</div>' +
        '<div><b>严禁携带：</b>任何打印资料、教材、电子设备或生成式 AI 工具。</div>' +
        '<div><b>计算器与日期提醒：</b>两套模拟卷封面均未列计算器，且 Section C1 明确注明 <code>An exact fraction is acceptable</code>，平时请练习手算分数与心算；最终计算器政策、考试日期及座位号请以 <b>Canvas 官方公告</b> 为准，并留意回看 <b>12 月 6 日 TA Tutorial</b> 录屏。</div>' +
      '</div>' +
    '</fieldset>' +

    '<fieldset class="win-group"><legend>2 小时考场时间分配建议（120 分钟）</legend>' +
      '<div class="timeline-bar">' +
        '<div class="tl-seg s1">Sec A (16 MCQ)<br>35–40 分钟</div>' +
        '<div class="tl-seg s2">Sec C (2 Calc)<br>25–30 分钟</div>' +
        '<div class="tl-seg s3">Sec B (4 SA)<br>45–50 分钟</div>' +
        '<div class="tl-seg s4">复查<br>5–10m</div>' +
      '</div>' +
      '<div style="font-size:0.9em; line-height:1.6;">建议在完成 Section A 选择题后<b>先做 Section C 计算题</b>（头脑最清醒时稳拿 20 分步骤分），再集中精力完成 Section B 四道简答题（每小问按要点分条作答），最后预留 5–10 分钟核对答题格与 A4 纸学号。</div>' +
    '</fieldset>' +
  '</div>';

  // Right Column: Pre-Exam Checklist + Self-Organize A4 Note
  html += '<div class="cpl-col">' +
    '<fieldset class="win-group"><legend>考前自查清单</legend><div class="win-checklist">';

  checks.forEach(function (c) {
    const ck = Boolean(state.prepChecklist[c.id]);
    html += '<div class="win-ck' + (ck ? ' checked' : '') + '" data-prep-ck="' + c.id + '">' +
      '<span class="win-ck-box">' + (ck ? '✓' : '') + '</span>' +
      '<div><b>' + Workbench.escHtml(c.title) + '</b><br><small style="opacity:0.85;">' + Workbench.escHtml(c.desc) + '</small></div>' +
    '</div>';
  });

  html += '</div></fieldset>' +
    '<fieldset class="win-group"><legend>双面 A4 手写笔记说明</legend>' +
      '<div class="cpl-info">' +
        '<div>建议结合自己的「错题日志」与「术语与公式」模块，按个人薄弱点亲手整理 1 张双面 A4 手写纸（正面可整理 Block 1 核心公式与例题骨架，背面整理 Block 2 商业机制与易混辨析）。</div>' +
        '<div style="opacity:0.78;">本站暂不提供 AI 排版小抄模板，后续如有优质手写参考版本再行补充。</div>' +
      '</div>' +
    '</fieldset>' +
  '</div>';

  html += '</div>';
  const canvas = document.getElementById('prep-canvas');
  canvas.innerHTML = html;

  canvas.querySelectorAll('[data-prep-ck]').forEach(function (el) {
    el.onclick = function () {
      const id = el.getAttribute('data-prep-ck');
      state.prepChecklist[id] = !state.prepChecklist[id];
      saveState();
      renderPrepView();
    };
  });
}

/* ===================== MODULE 6: DOWNLOADS CENTER ===================== */
function renderDownloadsView() {
  const items = (window.EF5560_REF_DATA && window.EF5560_REF_DATA.resources) || [];
  const cats = [
    { key: 'all', label: '全部资料 (' + items.length + ')' },
    { key: 'exams', label: '大纲与官方模拟卷' },
    { key: 'b1', label: 'Block 1 课件 (Class 01–05)' },
    { key: 'b2', label: 'Block 2 课件 (Class 06–12)' },
    { key: 'guides', label: '双语题解参考' }
  ];
  const fBar = document.getElementById('res-filters');
  fBar.innerHTML = cats.map(function (c) {
    return '<button class="w98-btn sm' + (resFilter === c.key ? ' active-depress' : '') + '" data-rf="' + c.key + '">' + c.label + '</button>';
  }).join('');
  fBar.querySelectorAll('[data-rf]').forEach(function (b) {
    b.onclick = function () { resFilter = b.getAttribute('data-rf'); renderDownloadsView(); };
  });

  const filtered = items.filter(function (it) { return resFilter === 'all' || it.cat === resFilter; });
  document.getElementById('res-count-box').textContent = '共 ' + filtered.length + ' 份资料';

  const groups = [
    { key: 'exams', title: '课程大纲与官方模拟卷（Paper A / B）' },
    { key: 'guides', title: '双语随堂题解参考' },
    { key: 'b1', title: 'Block 1 · AI & ML in Finance 原版课件 (Class 01–05)' },
    { key: 'b2', title: 'Block 2 · FinTech & Digital Finance 原版课件 (Class 06–12)' }
  ];

  let html = '';
  groups.forEach(function (g) {
    const gItems = filtered.filter(function (it) { return it.cat === g.key; });
    if (!gItems.length) return;
    html += '<div class="res-group-hdr">' + g.title + '</div>';
    html += '<table class="ev-table"><thead><tr><th>类型</th><th>文件名称</th><th>说明</th><th>大小 / 页数</th><th>操作</th></tr></thead><tbody>';
    gItems.forEach(function (it) {
      html += '<tr>' +
        '<td><span class="res-ext' + (it.isTemplate ? ' tpl' : '') + '">' + Workbench.escHtml(it.ext || 'PDF') + '</span></td>' +
        '<td><b>' + Workbench.escHtml(it.name) + '</b></td>' +
        '<td>' + Workbench.escHtml(it.desc) + '</td>' +
        '<td style="white-space:nowrap;">' + Workbench.escHtml(it.meta) + '</td>' +
        '<td style="white-space:nowrap;">' +
          '<a class="w98-btn sm res-link-btn" href="' + Workbench.escHtml(it.path) + '" target="_blank">在线预览</a> ' +
          '<a class="w98-btn sm accent" href="' + Workbench.escHtml(it.path) + '" download style="text-decoration:none;">下载</a>' +
        '</td>' +
      '</tr>';
    });
    html += '</tbody></table>';
  });

  document.getElementById('resources-list').innerHTML = html;
}

/* ===================== MODULE 7: FORMULAS, DISTINCTIONS & VOCAB ===================== */
function renderRefView() {
  const ref = window.EF5560_REF_DATA || {};
  const q = refSearch.trim().toLowerCase();
  const canvas = document.getElementById('ref-canvas');

  if (refTab === 'formulas') {
    const list = (ref.formulas || []).filter(function (f) {
      if (!q) return true;
      return (f.name + f.block + f.lec + f.vars + f.example + f.trap).toLowerCase().indexOf(q) !== -1;
    });
    canvas.innerHTML = '<div class="cardfile-grid">' + list.map(function (f, idx) {
      return '<div class="cf-card' + (refAllExpanded ? ' flipped' : '') + '" data-cf-flip="1">' +
        '<div class="cf-head" style="--cf-color:' + (f.block === 'Block 1' ? '#000080' : '#006644') + ';">' +
          '<span>#' + (idx + 1) + ' ' + Workbench.escHtml(f.block) + '</span><span>' + Workbench.escHtml(f.lec) + '</span>' +
        '</div>' +
        '<div class="cf-body">' +
          '<div class="cf-en">' + Workbench.escHtml(f.name) + '</div>' +
          '<div class="math-expr" style="padding:6px 8px; background:rgba(128,128,128,0.06); border-radius:6px;">' + (f.formulaHtmlEn || f.formulaHtml) + '</div>' +
          (f.formulaHtmlZh ? '<div class="math-expr-zh">' + f.formulaHtmlZh + '</div>' : '') +
          '<div class="cf-back">' +
            '<div><b>变量含义：</b>' + Workbench.formatRichText(f.vars) + '</div>' +
            '<div><b>数字示例：</b>' + Workbench.formatRichText(f.example) + '</div>' +
            '<div style="color:#B45309;"><b>扣分提醒：</b>' + Workbench.formatRichText(f.trap) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('') + '</div>';
  } else if (refTab === 'distinctions') {
    const list = (ref.distinctions || []).filter(function (d) {
      if (!q) return true;
      return (d.left + d.right + d.lec + d.pattern + d.rule).toLowerCase().indexOf(q) !== -1;
    });
    canvas.innerHTML = '<div class="cardfile-grid">' + list.map(function (d, idx) {
      return '<div class="cf-card' + (refAllExpanded ? ' flipped' : '') + '" data-cf-flip="1">' +
        '<div class="cf-head" style="--cf-color:#8B4513;"><span>易混辨析 #' + (idx + 1) + '</span><span>' + Workbench.escHtml(d.lec) + '</span></div>' +
        '<div class="cf-body">' +
          '<div class="dist-vs"><span>' + Workbench.escHtml(d.left) + '</span><span class="dist-neq">≠</span><span>' + Workbench.escHtml(d.right) + '</span></div>' +
          '<div class="cf-back">' +
            '<div><b>常见出题方式：</b>' + Workbench.formatRichText(d.pattern) + '</div>' +
            '<div><b>判断要点：</b>' + Workbench.formatRichText(d.rule) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('') + '</div>';
  } else {
    const list = (ref.glossary || []).filter(function (g) {
      if (!q) return true;
      return (g.en + g.zh + g.lec + g.ctx).toLowerCase().indexOf(q) !== -1;
    });
    canvas.innerHTML = '<div class="cardfile-grid">' + list.map(function (g) {
      return '<div class="cf-card' + (refAllExpanded ? ' flipped' : '') + '" data-cf-flip="1">' +
        '<div class="cf-head" style="--cf-color:#2B4C7E;"><span>' + Workbench.escHtml(g.lec) + '</span><span>点击翻卡</span></div>' +
        '<div class="cf-body">' +
          '<div class="cf-en">' + Workbench.escHtml(g.en) + '</div>' +
          '<div class="cf-back">' +
            '<div style="font-weight:800;">' + Workbench.escHtml(g.zh) + '</div>' +
            '<div style="font-size:0.92em; opacity:0.9;"><b>考题语境：</b>' + Workbench.escHtml(g.ctx) + '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('') + '</div>';
  }

  canvas.querySelectorAll('[data-cf-flip]').forEach(function (card) {
    card.onclick = function () { card.classList.toggle('flipped'); };
  });
}

/* ===================== THEME, FONT SCALE, FOCUS MODE, SPLITTERS ===================== */
function applyPrefs() {
  const isDark = state.prefs.theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  const tBtn = document.getElementById('theme-toggle-btn');
  if (tBtn) tBtn.textContent = isDark ? '浅色' : '深色';

  const scale = Math.max(80, Math.min(150, Number(state.prefs.fontScale) || 100));
  state.prefs.fontScale = scale;
  document.documentElement.style.setProperty('--fs', String(scale / 100));
  const fBtn = document.getElementById('fs-reset-btn');
  if (fBtn) fBtn.textContent = scale + '%';

  // Apply persisted splits
  ['learn', 'exercises', 'exam'].forEach(function (v) {
    const sp = (state.prefs.splits && state.prefs.splits[v]) || { h: 270, v: 50 };
    const tree = document.querySelector('[data-view-split="' + v + '"] .tree-pane');
    const doc = document.querySelector('[data-work-v="' + v + '"] .doc-pane');
    if (tree && sp.h) tree.style.setProperty('--tree-w', sp.h + 'px');
    if (doc && sp.v) doc.style.setProperty('--doc-pct', sp.v + '%');
  });

  // Apply langMode buttons across both System Learning and In-Class Bank
  document.querySelectorAll('#learn-lang-toggle button, #ex-lang-toggle button').forEach(function (b) {
    b.classList.toggle('active-depress', b.getAttribute('data-lang') === (state.prefs.langMode || 'bi'));
  });
  const bioBtn = document.getElementById('adhd-bionic-btn');
  if (bioBtn) bioBtn.classList.toggle('active-depress', Boolean(state.prefs.bionicReading));
}

function toggleTheme() {
  state.prefs.theme = state.prefs.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyPrefs();
}

function adjustFontScale(delta) {
  const next = delta === 0 ? 100 : Math.max(80, Math.min(150, (state.prefs.fontScale || 100) + delta));
  state.prefs.fontScale = next;
  saveState();
  applyPrefs();
}

function toggleFocusMode(forceOff) {
  const active = forceOff ? false : !document.body.classList.contains('focus-mode');
  document.body.classList.toggle('focus-mode', active);
  const btn = document.getElementById('focus-mode-btn');
  if (btn) btn.textContent = active ? '退出专注' : '全屏专注';

  if (active) {
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  } else {
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }
}

function resetSplits() {
  state.prefs.splits = deepClone(DEFAULT_STATE.prefs.splits);
  document.querySelectorAll('.explorer-split').forEach(function (s) { s.classList.remove('tree-hidden'); });
  saveState();
  applyPrefs();
  setStatus('已恢复默认左右与上下分栏比例。');
}

function initSplitters() {
  document.querySelectorAll('.win-split-h').forEach(function (sp) {
    const viewKey = sp.getAttribute('data-split-h');
    sp.ondblclick = function () {
      state.prefs.splits[viewKey].h = DEFAULT_STATE.prefs.splits[viewKey].h;
      saveState(); applyPrefs();
    };
    sp.onpointerdown = function (e) {
      const container = sp.closest('.explorer-split');
      const tree = container.querySelector('.tree-pane');
      const startX = e.clientX;
      const startW = tree.getBoundingClientRect().width;
      sp.classList.add('dragging');
      document.body.classList.add('dragging-h');
      const onMove = function (ev) {
        const w = Math.max(160, Math.min(520, Math.round(startW + (ev.clientX - startX))));
        tree.style.setProperty('--tree-w', w + 'px');
        state.prefs.splits[viewKey].h = w;
      };
      const onUp = function () {
        sp.classList.remove('dragging');
        document.body.classList.remove('dragging-h');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        saveState();
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    };
  });

  document.querySelectorAll('.win-split-v').forEach(function (sp) {
    const viewKey = sp.getAttribute('data-split-v');
    sp.ondblclick = function () {
      state.prefs.splits[viewKey].v = DEFAULT_STATE.prefs.splits[viewKey].v;
      saveState(); applyPrefs();
    };
    sp.onpointerdown = function (e) {
      const container = sp.closest('.work-vertical');
      const doc = container.querySelector('.doc-pane');
      const rect = container.getBoundingClientRect();
      sp.classList.add('dragging');
      document.body.classList.add('dragging-v');
      const onMove = function (ev) {
        const pct = Math.max(20, Math.min(78, Math.round(((ev.clientY - rect.top) / rect.height) * 100)));
        doc.style.setProperty('--doc-pct', pct + '%');
        state.prefs.splits[viewKey].v = pct;
      };
      const onUp = function () {
        sp.classList.remove('dragging');
        document.body.classList.remove('dragging-v');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        saveState();
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    };
  });
}

/* ===================== MENUS, TRAY COUNTDOWN & CARE BALLOON ===================== */
function toggleStartMenu() {
  document.getElementById('start-menu').classList.toggle('open');
  document.getElementById('start-btn').classList.toggle('open');
}
function closeStartMenu() {
  document.getElementById('start-menu').classList.remove('open');
  document.getElementById('start-btn').classList.remove('open');
}
function toggleProgressMenu() {
  document.getElementById('progress-dropdown').classList.toggle('open');
  document.getElementById('progress-menu-btn').classList.toggle('open');
}
function closeProgressMenu() {
  document.getElementById('progress-dropdown').classList.remove('open');
  document.getElementById('progress-menu-btn').classList.remove('open');
}

function updateTrayClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('tray-clock').textContent = hh + ':' + mm;

  const target = new Date(COURSE_CONFIG.examDateISO);
  const diffMs = target.getTime() - now.getTime();
  const pill = document.getElementById('countdown-pill');
  if (!Number.isFinite(diffMs) || diffMs <= 0) {
    pill.textContent = 'EF5560 复习中';
  } else {
    const days = Math.floor(diffMs / 86400000);
    const hrs = Math.floor((diffMs % 86400000) / 3600000);
    pill.textContent = '距考试 ' + days + '天' + hrs + '时';
  }
}

function openTrayBalloon() {
  const now = new Date();
  const hr = now.getHours();
  const min = now.getMinutes();
  const isLateNight = (hr >= 23) || (hr < 5) || (hr === 5 && min <= 30);

  const lessons = getAllLessons();
  const doneLessons = lessons.filter(function (l) { return state.learnDone[l.id]; }).length;
  const a4Cnt = Object.values(state.a4Checked || {}).filter(Boolean).length;
  const titleEl = document.getElementById('tray-balloon-title');
  const msgEl = document.getElementById('tray-balloon-msg');

  let extra = COURSE_CONFIG.examDateConfirmed ? '' : '<br><small style="opacity:0.8;">（倒计时为期末周占位参考，请在「考前准备」核对 Canvas 最终考试时间）</small>';
  if (isLateNight) {
    titleEl.textContent = '🌙 深夜复习关怀';
    msgEl.innerHTML = '现在已过 23:00，EF5560 闭卷考试很看重概念辨析清晰度与手算准确度，建议早点休息，明天精力充沛时效率更高！' + extra;
  } else {
    titleEl.textContent = '💡 EF5560 备考进度提示';
    let advice = '建议按 Block 1 → Block 2 顺序推进系统学习，每节随堂检核巩固核心概念。';
    if (doneLessons >= 15 && a4Cnt < 4) {
      advice = '你已完成 ' + doneLessons + '/' + lessons.length + ' 节讲义，可以开始在「考前准备」中着手规划双面 A4 手写笔记了。';
    } else if (doneLessons >= 25 && !(state.mockHistory && state.mockHistory.length)) {
      advice = '讲义进度很稳！建议抽 2 小时进入「模拟真题」体验一次 Paper A 全真限时模考。';
    }
    msgEl.innerHTML = '当前系统学习进度：<b>' + doneLessons + '/' + lessons.length + '</b> 节，错题日志：<b>' + state.mistakes.length + '</b> 条。<br>' + advice + extra;
  }
  document.getElementById('tray-balloon').classList.add('open');
}

/* ===================== 6-STEP FIRST-VISIT OVERLAY WIZARD ===================== */
const TOUR_STEPS = [
  {
    target: null,
    heading: '欢迎使用 EF5560 Study Desk',
    desc: '本系统专为香港城市大学 EF5560（FinTech and AI in Finance）期末闭卷考试打造，涵盖 12 讲原版课件联动精读、76 道官方随堂题与 Paper A/B 全真模拟考。',
    tip: '免责声明：本网站内容、随堂题双语解析与模拟卷 A/B 参考答案均基于 Canvas 公开课件经 AI 辅助整理生成，仅供复习参考；如有任何理解歧义或细节出入，请一律以教授原版课件、Canvas 官方公告及 TA 讲解为准。'
  },
  {
    target: '#slide-pdf-pane',
    heading: '原版 Slides 联动预览与点击放大',
    desc: '左侧直接呈现教授原版课件，与右侧精读讲义双向滚动联动；点击任意一页课件可全屏高清放大，也可拖动分隔条调节宽度或一键隐藏。',
    tip: '顶栏「目录」按钮可随时折叠最左侧章节栏，留出更宽敞的阅读空间。'
  },
  {
    target: '#learn-doc',
    heading: '精炼互补讲义 + 悬停中文速览 + 笔记本',
    desc: '右侧采用英文优先 + Keep in Mind 重点高亮 + 内联双语公式 + 关联官方原题；鼠标移到任意小节，底部即时显示中文释义；选中任意文字右键即可摘录进个人笔记本。',
    tip: '点击右下角「随堂检核」可随时呼出可拖拽/缩放的作答台，按 Esc 关闭。'
  },
  {
    target: '.win-taskbar',
    heading: '底部 7 大复习模块与倒计时托盘',
    desc: '按复习动线依次排列：系统学习 → 随堂题库 → 模拟真题 (支持 2 小时限时模考) → 错题日志 → 考前准备 → 资料下载 → 术语与公式。',
    tip: '点击右下角倒计时图标可随时查看备考建议。'
  },
  {
    target: '.win-menubar',
    heading: '护眼深色模式、全局字号与全屏专注',
    desc: '顶部工具栏可一键切换深色模式、调节 80%–150% 全局字号，以及开启「全屏专注模式」（自动隐藏顶栏，同时保留底部模块栏方便切换）。',
    tip: '按 Esc 键可随时退出全屏专注模式。'
  },
  {
    target: '#progress-menu-btn',
    heading: '跨电脑进度备份与 AI 复盘导出',
    desc: '所有学习进度、简答草稿、错题日志与 A4 勾选均实时保存在浏览器本地。点击「进度存取」可导出 .json 备份文件，或导出 .md 复盘报告发给 AI 教练定制冲刺计划。',
    tip: '随时可点击顶部「指引」重新查看本向导。祝你期末顺利！'
  }
];

function openTour(stepIdx) {
  tourStep = stepIdx || 0;
  if (currentView !== 'learn') switchView('learn');
  renderTourStep();
}

function renderTourStep() {
  const ov = document.getElementById('tour-overlay');
  const ring = document.getElementById('tour-ring');
  const card = document.getElementById('tour-card');
  const s = TOUR_STEPS[tourStep];
  ov.classList.add('open');
  ov.setAttribute('aria-hidden', 'false');

  document.getElementById('tour-step-badge').textContent = '第 ' + (tourStep + 1) + ' 步 / 共 ' + TOUR_STEPS.length + ' 步';
  document.getElementById('tour-heading').textContent = s.heading;
  document.getElementById('tour-desc').textContent = s.desc;
  document.getElementById('tour-tip').textContent = s.tip;
  document.getElementById('tour-prev-btn').disabled = tourStep === 0;
  document.getElementById('tour-next-btn').textContent = tourStep === TOUR_STEPS.length - 1 ? '开始复习 ✓' : '下一步 ▶';

  if (!s.target) {
    ov.classList.add('centered');
    ring.style.display = 'none';
    card.style.left = '50%';
    card.style.top = '50%';
    card.style.transform = 'translate(-50%, -50%)';
  } else {
    ov.classList.remove('centered');
    const el = document.querySelector(s.target);
    if (el) {
      const r = el.getBoundingClientRect();
      ring.style.display = 'block';
      ring.style.top = Math.max(0, r.top - 3) + 'px';
      ring.style.left = Math.max(0, r.left - 3) + 'px';
      ring.style.width = (r.width + 6) + 'px';
      ring.style.height = (r.height + 6) + 'px';

      card.style.transform = 'none';
      const cw = Math.min(410, window.innerWidth - 24);
      let left = r.left + 12;
      let top = r.bottom + 14;
      if (top + 260 > window.innerHeight) top = Math.max(12, r.top - 255);
      if (left + cw > window.innerWidth - 12) left = window.innerWidth - cw - 12;
      if (left < 12) left = 12;
      card.style.left = left + 'px';
      card.style.top = top + 'px';
    }
  }
}

function closeTour() {
  const ov = document.getElementById('tour-overlay');
  ov.classList.remove('open');
  ov.setAttribute('aria-hidden', 'true');
  state.prefs.guideSeen = true;
  saveState();
}

/* ===================== JSON BACKUP & AI MARKDOWN EXPORT ===================== */
function getDateStamp() {
  const d = new Date();
  return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 100);
}

function exportJsonBackup() {
  saveState();
  const fname = 'EF5560_Progress_Backup_' + getDateStamp() + '.json';
  downloadFile(fname, JSON.stringify(state, null, 2), 'application/json');
  setStatus('已导出进度备份：' + fname);
}

function triggerImportJson() {
  const inp = document.getElementById('import-json-file');
  if (inp) { inp.value = ''; inp.click(); }
}

function handleImportJsonFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function () {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (parsed.course !== 'EF5560') {
        alert('文件校验失败：该备份文件不属于 EF5560 课程。');
        return;
      }
      state = Object.assign(deepClone(DEFAULT_STATE), parsed);
      state.prefs = Object.assign(deepClone(DEFAULT_STATE.prefs), parsed.prefs || {});
      state.prefs.splits = Object.assign(deepClone(DEFAULT_STATE.prefs.splits), (parsed.prefs && parsed.prefs.splits) || {});
      saveState();
      applyPrefs();
      if (typeof window.renderNotesList === 'function') window.renderNotesList();
      switchView(currentView);
      setStatus('已成功恢复 EF5560 历史进度备份！');
    } catch (e) {
      alert('导入失败：JSON 文件格式无效。');
    }
  };
  reader.readAsText(file);
}

function buildAiMarkdownReport() {
  const lessons = getAllLessons();
  const doneL = lessons.filter(function (l) { return state.learnDone[l.id]; }).length;
  const bank = getAllInclass();
  const doneEx = bank.filter(isQuestionDone).length;

  let md = '# EF5560 FinTech and AI in Finance — 个人备考复盘报告\n\n';
  md += '> 请你作为我的 CityU EF5560 课程复习教练，根据以下我的学习进度、模拟考成绩与错题记录，帮我诊断薄弱知识点，列出需要重点补强的公式与易混辨析，并给出考前双面 A4 手写笔记的针对性补充建议。\n\n';
  md += '## 1. 总体复习进度\n';
  md += '- 生成时间：' + new Date().toLocaleString() + '\n';
  md += '- 系统学习进度：' + doneL + ' / ' + lessons.length + ' 节\n';
  md += '- 随堂题库进度：' + doneEx + ' / ' + bank.length + ' 题\n';
  md += '- 当前错题日志：' + state.mistakes.length + ' 条\n\n';

  if (state.mockHistory && state.mockHistory.length) {
    md += '## 2. 限时模考历史成绩\n';
    state.mockHistory.forEach(function (h, i) {
      md += (i + 1) + '. Paper ' + h.paper + '（' + h.date.slice(0, 10) + '）：总分 **' + h.total + '/100**（Sec A: ' + h.secA + '/40，Sec B: ' + h.secB + '/40，Sec C: ' + h.secC + '/20）\n';
    });
    md += '\n';
  }

  md += '## 3. 错题与薄弱点明细\n';
  if (!state.mistakes.length) {
    md += '当前暂无错题记录。\n';
  } else {
    state.mistakes.forEach(function (m, i) {
      md += '### ' + (i + 1) + '. [' + m.source + ' · ' + m.block + '] ' + m.title + '\n';
      md += '- 题型：' + m.type + '\n';
      md += '- 我的作答/错选：' + m.userAnswer + '\n';
      md += '- 正确答案/遗漏要点：' + m.correctAnswer + '\n';
      if (m.note) md += '- 核心解析摘录：' + m.note + '\n';
      md += '\n';
    });
  }

  if (state.notes && state.notes.length) {
    md += '## 4. 个人笔记本摘录（共 ' + state.notes.length + ' 条）\n';
    state.notes.forEach(function (n, i) {
      md += (i + 1) + '. [' + (n.source || 'EF5560') + '] ' + n.text + '\n';
    });
    md += '\n';
  }
  return md;
}

function exportMarkdownReport() {
  const md = buildAiMarkdownReport();
  const fname = 'EF5560_AI_Review_Report_' + getDateStamp() + '.md';
  downloadFile(fname, md, 'text/markdown;charset=utf-8');
  setStatus('已导出 AI 复盘报告：' + fname);
}

function copyAiPrompt() {
  const md = buildAiMarkdownReport();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(md).then(function () {
      setStatus('已复制 AI 复盘提示词到剪贴板！可直接粘贴给任意 AI 教练。');
    });
  } else {
    exportMarkdownReport();
  }
}

function resetAllProgress() {
  if (!confirm('确认重置全部 EF5560 本地学习进度、草稿、错题与模考记录？此操作不可撤销。')) return;
  state = deepClone(DEFAULT_STATE);
  state.prefs.guideSeen = true;
  saveState();
  applyPrefs();
  switchView('learn');
  setStatus('已重置全部本地学习进度。');
}

/* ===================== BOOTSTRAP ===================== */
document.addEventListener('DOMContentLoaded', function () {
  applyPrefs();
  updateMistakeBadge();
  initSplitters();
  updateTrayClock();
  setInterval(updateTrayClock, 15000);

  // Taskbar navigation
  document.querySelectorAll('.tb-app').forEach(function (btn) {
    btn.onclick = function () { switchView(btn.getAttribute('data-view')); };
  });

  // Directory collapse/expand buttons (inside each module's toolbar & tree header so they work in Focus Mode too!)
  document.querySelectorAll('[data-toggle-tree]').forEach(function (btn) {
    btn.onclick = function () {
      const viewKey = btn.getAttribute('data-toggle-tree');
      const split = document.querySelector('[data-view-split="' + viewKey + '"]');
      if (!split) return;
      const hidden = split.classList.toggle('tree-hidden');
      document.querySelectorAll('.explorer-toolbar [data-toggle-tree="' + viewKey + '"]').forEach(function (tb) {
        tb.classList.toggle('active-depress', !hidden);
      });
    };
  });
  const resetSplitBtn = document.getElementById('reset-split-btn');
  if (resetSplitBtn) resetSplitBtn.onclick = resetSplits;
  document.getElementById('focus-mode-btn').onclick = function () { toggleFocusMode(); };
  document.getElementById('open-guide-btn').onclick = function () { openTour(0); };
  document.getElementById('theme-toggle-btn').onclick = toggleTheme;
  document.getElementById('fs-dec-btn').onclick = function () { adjustFontScale(-10); };
  document.getElementById('fs-reset-btn').onclick = function () { adjustFontScale(0); };
  document.getElementById('fs-inc-btn').onclick = function () { adjustFontScale(10); };

  // Learn controls: Answer Workbench, Bionic, Slide Viewer & Prev/Next
  const openFloatBtn = document.getElementById('open-float-wb-btn');
  if (openFloatBtn) openFloatBtn.onclick = openFloatingWorkbench;
  const closeFloatBtn = document.getElementById('close-float-wb-btn');
  if (closeFloatBtn) closeFloatBtn.onclick = closeFloatingWorkbench;
  const bioBtn = document.getElementById('adhd-bionic-btn');
  if (bioBtn) {
    bioBtn.onclick = function () {
      state.prefs.bionicReading = !state.prefs.bionicReading;
      saveState();
      applyPrefs();
      if (currentView === 'learn') renderLearnView();
    };
  }
  const slideToggleBtn = document.getElementById('toggle-slide-pane-btn');
  if (slideToggleBtn) {
    slideToggleBtn.onclick = function () {
      slidePaneVisible = !slidePaneVisible;
      const lec = getAllLectures().find(function (l) { return l.id === currentLectureId; }) || getAllLectures()[0];
      if (lec) syncSlideViewer(lec.classNum, currentSlidePage);
    };
  }
  const slideSyncBtn = document.getElementById('slide-sync-btn');
  if (slideSyncBtn) {
    slideSyncBtn.onclick = function () {
      slideSyncEnabled = !slideSyncEnabled;
      slideSyncBtn.classList.toggle('active-depress', slideSyncEnabled);
      slideSyncBtn.textContent = slideSyncEnabled ? '双向联动' : '联动已暂停';
    };
  }
  const slidePrevBtn = document.getElementById('slide-prev-btn');
  if (slidePrevBtn) {
    slidePrevBtn.onclick = function () {
      const lec = getAllLectures().find(function (l) { return l.id === currentLectureId; }) || getAllLectures()[0];
      if (lec) jumpToSlide(lec.classNum, currentSlidePage - 1);
    };
  }
  const slideNextBtn = document.getElementById('slide-next-btn');
  if (slideNextBtn) {
    slideNextBtn.onclick = function () {
      const lec = getAllLectures().find(function (l) { return l.id === currentLectureId; }) || getAllLectures()[0];
      if (lec) jumpToSlide(lec.classNum, currentSlidePage + 1);
    };
  }
  const slidePageInp = document.getElementById('slide-page-inp');
  if (slidePageInp) {
    slidePageInp.onchange = function () {
      const lec = getAllLectures().find(function (l) { return l.id === currentLectureId; }) || getAllLectures()[0];
      if (lec) jumpToSlide(lec.classNum, parseInt(slidePageInp.value, 10) || 1);
    };
  }
  // Slide Lightbox controls
  const lbEl = document.getElementById('slide-lightbox');
  const lbClose = document.getElementById('slide-lb-close');
  const lbPrev = document.getElementById('slide-lb-prev');
  const lbNext = document.getElementById('slide-lb-next');
  if (lbClose) lbClose.onclick = closeSlideLightbox;
  if (lbPrev) lbPrev.onclick = function () { openSlideLightbox(_lbClass, _lbPage - 1); };
  if (lbNext) lbNext.onclick = function () { openSlideLightbox(_lbClass, _lbPage + 1); };
  if (lbEl) {
    lbEl.addEventListener('click', function (e) {
      if (e.target === lbEl) closeSlideLightbox();
    });
  }

  initSlideSplitter();
  initFloatingWorkbenchDragResize();
  document.getElementById('learn-prev-btn').onclick = function () {
    const all = getAllLectures();
    const idx = all.findIndex(function (l) { return l.id === currentLectureId; });
    if (idx > 0) selectLecture(all[idx - 1].id);
  };
  document.getElementById('learn-next-btn').onclick = function () {
    const all = getAllLectures();
    const idx = all.findIndex(function (l) { return l.id === currentLectureId; });
    if (idx >= 0 && idx < all.length - 1) selectLecture(all[idx + 1].id);
  };

  // Exercises Prev/Next & Lang toggle
  document.getElementById('ex-prev-btn').onclick = function () {
    const btns = Array.from(document.querySelectorAll('#ex-sidebar-list [data-ex-id]'));
    const idx = btns.findIndex(function (b) { return b.getAttribute('data-ex-id') === currentExId; });
    if (idx > 0) { currentExId = btns[idx - 1].getAttribute('data-ex-id'); renderExercisesView(); }
  };
  document.getElementById('ex-next-btn').onclick = function () {
    const btns = Array.from(document.querySelectorAll('#ex-sidebar-list [data-ex-id]'));
    const idx = btns.findIndex(function (b) { return b.getAttribute('data-ex-id') === currentExId; });
    if (idx >= 0 && idx < btns.length - 1) { currentExId = btns[idx + 1].getAttribute('data-ex-id'); renderExercisesView(); }
  };
  document.querySelectorAll('#learn-lang-toggle button, #ex-lang-toggle button').forEach(function (b) {
    b.onclick = function () {
      state.prefs.langMode = b.getAttribute('data-lang');
      saveState();
      applyPrefs();
      if (currentView === 'learn') renderLearnView();
      else if (currentView === 'exercises') renderExercisesView();
    };
  });

  // Exam controls
  document.querySelectorAll('#exam-mode-toggle button').forEach(function (b) {
    b.onclick = function () { setExamMode(b.getAttribute('data-mode')); };
  });
  document.querySelectorAll('#exam-paper-toggle button').forEach(function (b) {
    b.onclick = function () {
      currentExamPaper = b.getAttribute('data-paper');
      document.querySelectorAll('#exam-paper-toggle button').forEach(function (x) {
        x.classList.toggle('active-depress', x.getAttribute('data-paper') === currentExamPaper);
      });
      currentExamQId = null;
      if (currentExamMode === 'practice') renderExamView();
      else setExamMode('timed');
    };
  });
  document.getElementById('exam-prev-btn').onclick = function () {
    const qs = getExamQuestions(currentExamPaper);
    const idx = qs.findIndex(function (q) { return q.id === currentExamQId; });
    if (idx > 0) { currentExamQId = qs[idx - 1].id; renderExamView(); }
  };
  document.getElementById('exam-next-btn').onclick = function () {
    const qs = getExamQuestions(currentExamPaper);
    const idx = qs.findIndex(function (q) { return q.id === currentExamQId; });
    if (idx >= 0 && idx < qs.length - 1) { currentExamQId = qs[idx + 1].id; renderExamView(); }
  };

  // Mistakes export/import buttons
  document.getElementById('export-copy-ai-btn').onclick = copyAiPrompt;
  document.getElementById('export-md-btn').onclick = exportMarkdownReport;
  document.getElementById('export-json-btn').onclick = exportJsonBackup;
  document.getElementById('import-json-btn').onclick = triggerImportJson;
  document.getElementById('import-json-file').onchange = function (e) { handleImportJsonFile(e.target.files[0]); };

  // Ref / Cardfile tabs & search
  document.querySelectorAll('#ref-subtabs button').forEach(function (b) {
    b.onclick = function () {
      refTab = b.getAttribute('data-tab');
      document.querySelectorAll('#ref-subtabs button').forEach(function (x) {
        x.classList.toggle('active-depress', x.getAttribute('data-tab') === refTab);
      });
      renderRefView();
    };
  });
  document.getElementById('ref-search-inp').oninput = function (e) { refSearch = e.target.value; renderRefView(); };
  document.getElementById('ref-expand-all-btn').onclick = function () {
    refAllExpanded = !refAllExpanded;
    document.getElementById('ref-expand-all-btn').textContent = refAllExpanded ? '全部收起' : '全部展开';
    renderRefView();
  };

  // Tray balloon
  document.getElementById('countdown-pill').onclick = function () {
    const b = document.getElementById('tray-balloon');
    if (b.classList.contains('open')) b.classList.remove('open');
    else openTrayBalloon();
  };
  document.getElementById('tray-balloon-close').onclick = function () {
    document.getElementById('tray-balloon').classList.remove('open');
  };

  // Tour controls
  document.getElementById('tour-close-btn').onclick = closeTour;
  document.getElementById('tour-skip-btn').onclick = closeTour;
  document.getElementById('tour-prev-btn').onclick = function () { if (tourStep > 0) { tourStep--; renderTourStep(); } };
  document.getElementById('tour-next-btn').onclick = function () {
    if (tourStep < TOUR_STEPS.length - 1) { tourStep++; renderTourStep(); }
    else closeTour();
  };

  // Global keyboard shortcuts (Esc closes lightbox / workbench / focus mode / tour; arrows step lightbox)
  document.addEventListener('keydown', function (e) {
    const lbEl = document.getElementById('slide-lightbox');
    if (lbEl && lbEl.classList.contains('open')) {
      if (e.key === 'Escape') { closeSlideLightbox(); return; }
      if (e.key === 'ArrowLeft') { openSlideLightbox(_lbClass, _lbPage - 1); return; }
      if (e.key === 'ArrowRight') { openSlideLightbox(_lbClass, _lbPage + 1); return; }
      return;
    }
    if (e.key === 'Escape') {
      const npWin = document.getElementById('notepad-win');
      if (npWin && npWin.classList.contains('open') && typeof window.closeNotepad === 'function') { window.closeNotepad(); return; }
      if (document.getElementById('tour-overlay').classList.contains('open')) { closeTour(); return; }
      const floatPanel = document.getElementById('floating-wb-panel');
      if (floatPanel && floatPanel.classList.contains('open')) { closeFloatingWorkbench(); return; }
      if (document.body.classList.contains('focus-mode')) { toggleFocusMode(true); return; }
      closeStartMenu();
      closeProgressMenu();
      document.getElementById('tray-balloon').classList.remove('open');
      return;
    }
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (document.getElementById('tour-overlay').classList.contains('open')) return;
    const hostMap = { learn: 'learn-wb-host', exercises: 'ex-wb-host', exam: 'exam-wb-host' };
    const hostId = hostMap[currentView];
    if (hostId && !(currentView === 'exam' && currentExamMode === 'timed')) {
      if (currentView === 'learn') {
        const floatPanel = document.getElementById('floating-wb-panel');
        if (!floatPanel || !floatPanel.classList.contains('open')) return;
      }
      const host = document.getElementById(hostId);
      if (host && typeof host._mcqKeyHandler === 'function') host._mcqKeyHandler(e);
    }
  });

  // Close popups on outside click
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#start-menu') && !e.target.closest('#start-btn')) closeStartMenu();
    if (!e.target.closest('#progress-menu-wrap')) closeProgressMenu();
  });

  // Sync fullscreen exit
  document.addEventListener('fullscreenchange', function () {
    if (!document.fullscreenElement && document.body.classList.contains('focus-mode')) {
      document.body.classList.remove('focus-mode');
      document.getElementById('focus-mode-btn').textContent = '全屏专注';
    }
  });

  // Initial render (lands directly on SVG Tree Mind-Map)
  switchView('learn');
  if (!state.prefs.guideSeen) {
    setTimeout(function () { openTour(0); }, 250);
  }
});

window.StudyApp = {
  getState: function () { return state; },
  saveState: saveState,
  setStatus: setStatus,
  addMistake: addMistake,
  setExamMode: setExamMode
};
window.switchView = switchView;
window.selectLesson = selectLesson;
window.selectLecture = selectLecture;
window.openFloatingWorkbench = openFloatingWorkbench;
window.closeFloatingWorkbench = closeFloatingWorkbench;
window.toggleFocusMode = toggleFocusMode;
window.toggleStartMenu = toggleStartMenu;
window.closeStartMenu = closeStartMenu;
window.toggleProgressMenu = toggleProgressMenu;
window.closeProgressMenu = closeProgressMenu;
window.exportJsonBackup = exportJsonBackup;
window.triggerImportJson = triggerImportJson;
window.exportMarkdownReport = exportMarkdownReport;
window.resetAllProgress = resetAllProgress;
