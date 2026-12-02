/* =====================================================================
   EF5560_Study_OS.exe — Non-Programming Interactive Workbench
   Engine A: MCQ (Bilingual Distractor Elimination + Keyboard Shortcuts)
   Engine B: Short Answer (Draft + Rubric Self-Check + Soft Keyword Hints)
   Engine C: Calculation (Working + CalcGrader + Step-by-Step Walkthrough)
   ===================================================================== */

(function (global) {
  'use strict';

  const DISCLAIMER_TEXT = '注：以上参考解析由 AI 依据 EF5560 原始课件辅助整理，仅供复习参考；若有出入请以教授原版课件、Canvas 公告及 TA 讲解为准。';

  function escHtml(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichText(text) {
    let s = escHtml(text);
    // Render LaTeX-style braced subscripts & superscripts: P_{t-1}, Mom_{4,6}, r_{i,t}, 10^{-6}, ∑_{k=1}^K
    s = s.replace(/([A-Za-z0-9\)\u0370-\u03FF\u2211\u220F]+)_\{([^}]+)\}/g, '$1<sub>$2</sub>');
    s = s.replace(/([A-Za-z0-9\)\u0370-\u03FF\u2211\u220F]+)\^\{([^}]+)\}/g, '$1<sup>$2</sup>');
    // Render inline math superscripts: p^e, r^e, 10^6, R^2, </sub>^K
    s = s.replace(/([A-Za-z0-9\)\u0370-\u03FF]|<\/sub>)\^([A-Za-z0-9\-]+)/g, '$1<sup>$2</sup>');
    // Render single-character math subscripts: R_f, P_t, W_0, w_i, r_m, s_i, h_1
    s = s.replace(/\b([A-Za-z\u0370-\u03FF])_([0-9]|[tijknfm])\b/g, '$1<sub>$2</sub>');
    return s.replace(/\n/g, '<br>');
  }

  const KW_TERMS_RE = /\b(adjusted series|adjusted prices?|unadjusted|stock split|cash dividend|ex-dividend|relative-value|dollar[- ]neutral|business hypothesis|look-ahead bias|survivorship bias|data leakage|filing date|release date|fiscal period end|frozen (?:investment )?universe|common calendar|training data|validation(?: data| error| set)?|test (?:set|data|evaluation|period)|out-of-sample|OOS R²|OOS|standard error|p-value|chronological split|forward selection|Ridge|LASSO|Elastic Net|PCR|PLS|Principal Component|Partial Least Squares|cross-sectional|regression trees?|Random Forests?|gradient boosting|neural networks?|hidden units?|ReLU|early stopping|drop-to-zero|response curves?|partial dependence|Sharpe(?: ratio)?|transaction costs?|turnover|maximum drawdown|drawdown|compounded wealth|arithmetic mean|CAPM|blockchain|private key|public key|digital signature|smart contracts?|AMM|staking|halving|TVL|double-counting|outside capital|NFT|RWA|tokenized|custody|segregation|collateral(?:ization)?|liquidation|utilization|stablecoins?|CBDC|e-CNY|two-tier|redemption|arbitrage|interchange|MDR|BNPL|expected credit loss|ECL|PD|LGD|first-loss|calibration|AUC|all-or-nothing|robo-advisers?|break-even AUM|willingness|capacity for loss|CIA triad|operational resilience|ransomware|segregated backups?|RegTech|sanctions screening|LLM)\b/gi;
  const KW_WARN_RE = /\b(does not|do not|cannot|never|not a|not|only|must|before|without)\b/gi;
  const KW_NUM_RE = /(\$[\d,.]+[kmbtKMBT]?|[+\-−]?\d+(?:\.\d+)?%|\b\d+-for-\d+\b|\b\d+\/\d+\b|\b(?:19|20)\d{2}\b|\b\d{2,}\b)/g;

  function applyHighlightSegment(seg, bionicOn) {
    if (!seg) return '';
    if (bionicOn) {
      return seg.replace(/\b([A-Za-z]{3,})\b/g, function (word) {
        const cut = Math.max(1, Math.ceil(word.length * 0.44));
        return '<b class="bio">' + word.slice(0, cut) + '</b>' + word.slice(cut);
      });
    }
    // Highlight numbers, key exam terms, and negation/causal anchors
    let out = seg.replace(KW_TERMS_RE, '<strong class="kw-term">$1</strong>');
    out = out.replace(KW_WARN_RE, '<strong class="kw-warn">$1</strong>');
    out = out.replace(KW_NUM_RE, '<span class="kw-num">$1</span>');
    return out;
  }

  function highlightHtmlSafe(htmlStr, bionicOn) {
    // Split on HTML tags so we only highlight text nodes, never tag attributes or entities
    const parts = htmlStr.split(/(<[^>]+>)/g);
    let inStrong = false;
    return parts.map(function (part) {
      if (part.charAt(0) === '<') {
        if (/^<(?:strong|b|span|mark)\b/i.test(part)) inStrong = true;
        else if (/^<\/(?:strong|b|span|mark)>/i.test(part)) inStrong = false;
        return part;
      }
      if (inStrong) return part;
      return applyHighlightSegment(part, bionicOn);
    }).join('');
  }

  /**
   * ADHD-friendly English study text formatter:
   * - Splits multi-sentence paragraphs into crisp 1-sentence lines
   * - Highlights key exam terms, numbers, and negation anchors (or Bionic Reading when enabled)
   */
  function formatStudyEn(text, bionicOn) {
    if (!text) return '';
    const rich = formatRichText(text);
    // Split into lines on explicit <br> first, then split multi-sentence lines
    const rawLines = rich.split(/<br>/g).map(function (x) { return x.trim(); }).filter(Boolean);
    const sentences = [];
    rawLines.forEach(function (line) {
      // Avoid splitting inside abbreviations like "vs." or "e.g." or "U.S."
      const chunks = line.replace(/\b(vs|e\.g|i\.e|U\.S|No)\./gi, '$1§').split(/([.!?])\s+(?=[A-Z(])/);
      if (chunks.length <= 1) {
        sentences.push(line.replace(/§/g, '.'));
      } else {
        for (let i = 0; i < chunks.length; i += 2) {
          const piece = (chunks[i] + (chunks[i + 1] || '')).replace(/§/g, '.').trim();
          if (piece) sentences.push(piece);
        }
      }
    });

    if (sentences.length <= 1) {
      return highlightHtmlSafe(sentences[0] || rich, bionicOn);
    }
    return '<ul class="adhd-bullets">' + sentences.map(function (s) {
      return '<li>' + highlightHtmlSafe(s, bionicOn) + '</li>';
    }).join('') + '</ul>';
  }

  /**
   * Render bilingual block according to langMode ('bi' | 'zh' | 'en')
   */
  function renderBiText(en, zh, langMode) {
    const mode = langMode || 'bi';
    if (mode === 'en') {
      return '<div class="bi-block"><div class="bi-en">' + formatRichText(en) + '</div></div>';
    }
    if (mode === 'zh') {
      return '<div class="bi-block"><div class="bi-zh" style="border-top:none;">' + formatRichText(zh || en) + '</div></div>';
    }
    return '<div class="bi-block">' +
      '<div class="bi-en"><span class="bi-tag">EN</span>' + formatRichText(en) + '</div>' +
      (zh ? '<div class="bi-zh"><span class="bi-tag cn">中</span>' + formatRichText(zh) + '</div>' : '') +
      '</div>';
  }

  /**
   * Check whether a draft contains any soft keywords (advisory only)
   */
  function matchesKeywords(draftText, keywords) {
    if (!draftText || !keywords || !keywords.length) return false;
    const low = draftText.toLowerCase();
    for (let i = 0; i < keywords.length; i++) {
      const kw = String(keywords[i]).toLowerCase().trim();
      if (kw && low.indexOf(kw) !== -1) return true;
    }
    return false;
  }

  /**
   * Main entry point to mount any question into a workbench host element.
   * opts: {
   *   hostEl: HTMLElement,
   *   question: Object,
   *   langMode: 'bi' | 'zh' | 'en',
   *   sourceLabel: string,
   *   showQuestionStem?: boolean, // true when mounted inside System Learning bottom pane
   *   onComplete?: (passed: boolean, payload?: Object) => void,
   *   onMistake?: (record: Object) => void,
   *   onNext?: () => void
   * }
   */
  function mountWorkbench(opts) {
    const host = opts.hostEl;
    const q = opts.question;
    if (!host || !q) return;

    const langMode = opts.langMode || 'bi';
    if (q.type === 'mcq') {
      renderMcqEngine(host, q, langMode, opts);
    } else if (q.type === 'short_answer') {
      renderShortAnswerEngine(host, q, langMode, opts);
    } else if (q.type === 'calculation') {
      renderCalcEngine(host, q, langMode, opts);
    }
  }

  /* ===================== ENGINE A: MCQ ===================== */
  function renderMcqEngine(host, q, langMode, opts) {
    const state = global.StudyApp.getState();
    const saved = state.mcqAnswers[q.id] || null;
    let selected = saved ? saved.selected : null;
    let submitted = Boolean(saved && saved.submitted);
    let hintOpen = false;

    function draw() {
      const letters = ['A', 'B', 'C', 'D'];
      const marksBadge = q.marks ? ' · ' + q.marks + ' 分' : '';
      let html = '' +
        '<div class="wb-header">' +
          '<div class="wb-title">选择题' + marksBadge + ' <span style="font-weight:400;opacity:0.7;">(1-4 / A-D，Enter 提交)</span></div>' +
          '<div class="wb-actions">' +
            (q.hint ? '<button class="w98-btn sm" id="wb-hint-btn">💡 思路提示</button>' : '') +
            (!submitted
              ? '<button class="w98-btn sm primary" id="wb-submit-btn"' + (selected ? '' : ' disabled') + '>✓ 提交答案</button>'
              : '<button class="w98-btn sm" id="wb-retry-btn">🔄 重新作答</button>') +
            (opts.onNext ? '<button class="w98-btn sm accent" id="wb-next-btn">下一题 ▶</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="wb-sheet">';

      if (opts.showQuestionStem) {
        html += '<div style="margin-bottom:4px;">' + renderBiText(q.stemEn, q.stemZh, langMode) + '</div>';
      }

      if (hintOpen && q.hint) {
        html += '<div class="hint-drawer"><b>💡 思路提示：</b>' + formatRichText(q.hint) + '</div>';
      }

      // Options
      html += '<div class="mcq-list">';
      q.options.forEach(function (opt, idx) {
        const key = opt.key || letters[idx];
        let cls = 'mcq-opt';
        if (submitted) {
          if (key === q.answer) cls += ' correct';
          else if (key === selected && selected !== q.answer) cls += ' wrong';
        } else if (key === selected) {
          cls += ' selected';
        }
        const showEn = langMode !== 'zh';
        const showZh = langMode !== 'en' && opt.zh;
        html += '<button class="' + cls + '" data-mcq-key="' + key + '"' + (submitted ? ' disabled' : '') + '>' +
          '<span class="mcq-key">' + key + '</span>' +
          '<div class="mcq-opt-body">' +
            (showEn ? '<div class="mcq-opt-en">' + formatRichText(opt.en) + '</div>' : '') +
            (showZh ? '<div class="mcq-opt-zh">' + formatRichText(opt.zh) + '</div>' : '') +
          '</div>' +
        '</button>';
      });
      html += '</div>';

      // Feedback & Bilingual Distractor Elimination
      if (submitted) {
        const isCorrect = selected === q.answer;
        html += '<div class="res-banner ' + (isCorrect ? 'pass' : 'fail') + '">' +
          '<span>' + (isCorrect
            ? '✅ 回答正确！正确答案：' + q.answer
            : '❌ 回答有误（你的选择：' + selected + ' ｜ 正确答案：' + q.answer + '）— 已自动记入错题日志') + '</span>' +
          '<span>' + (isCorrect ? '已掌握' : '<button class="w98-btn sm" id="wb-view-mistakes-btn">查看错题日志</button>') + '</span>' +
        '</div>';

        html += '<div class="analysis-box">';
        html += '<div class="analysis-sec-lbl">📌 核心逻辑（Why ' + q.answer + ' is Correct）</div>';
        html += renderBiText(q.whyCorrectEn || '', q.whyCorrectZh || '', langMode);

        if (q.distractors && q.distractors.length) {
          html += '<div class="analysis-sec-lbl">🔍 干扰项排除（Why Other Options Fail）</div>';
          q.distractors.forEach(function (d) {
            html += '<div class="distractor-row"><b>' + escHtml(d.key) + '：</b>' +
              (langMode !== 'zh' && d.en ? '<span>' + formatRichText(d.en) + '</span>' : '') +
              (langMode === 'bi' && d.en && d.zh ? '<br>' : '') +
              (langMode !== 'en' && d.zh ? '<span style="opacity:0.9;">' + formatRichText(d.zh) + '</span>' : '') +
            '</div>';
          });
        }
        html += '<div class="analysis-disclaimer">' + DISCLAIMER_TEXT + '</div>';
        html += '</div>';
      }

      html += '</div>';
      host.innerHTML = html;

      // Bind events
      const hintBtn = host.querySelector('#wb-hint-btn');
      if (hintBtn) hintBtn.onclick = function () { hintOpen = !hintOpen; draw(); };

      host.querySelectorAll('[data-mcq-key]').forEach(function (btn) {
        btn.onclick = function () {
          if (submitted) return;
          selected = btn.getAttribute('data-mcq-key');
          draw();
        };
      });

      const subBtn = host.querySelector('#wb-submit-btn');
      if (subBtn) {
        subBtn.onclick = function () {
          if (!selected) return;
          submitted = true;
          const isCorrect = selected === q.answer;
          const prev = state.mcqAnswers[q.id] || { attempts: 0 };
          state.mcqAnswers[q.id] = {
            selected: selected,
            correct: isCorrect,
            submitted: true,
            attempts: (prev.attempts || 0) + 1
          };
          global.StudyApp.saveState();
          if (!isCorrect && opts.onMistake) {
            opts.onMistake({
              id: q.id,
              source: opts.sourceLabel || q.source || '随堂题库',
              block: q.block || 'Block 1',
              type: 'mcq',
              title: q.titleZh || q.titleEn || q.id,
              userAnswer: selected,
              correctAnswer: q.answer,
              note: q.whyCorrectZh || q.whyCorrectEn || '',
              addedAt: new Date().toISOString()
            });
          }
          if (opts.onComplete) opts.onComplete(isCorrect, { selected: selected });
          draw();
        };
      }

      const retryBtn = host.querySelector('#wb-retry-btn');
      if (retryBtn) {
        retryBtn.onclick = function () {
          selected = null;
          submitted = false;
          if (state.mcqAnswers[q.id]) {
            state.mcqAnswers[q.id].submitted = false;
            state.mcqAnswers[q.id].selected = null;
            global.StudyApp.saveState();
          }
          draw();
        };
      }

      const nextBtn = host.querySelector('#wb-next-btn');
      if (nextBtn && opts.onNext) nextBtn.onclick = opts.onNext;

      const vmBtn = host.querySelector('#wb-view-mistakes-btn');
      if (vmBtn) vmBtn.onclick = function () { global.switchView('mistakes'); };
    }

    // Store active keyboard handler on host so app.js can route 1-4 / A-D / Enter safely
    host._mcqKeyHandler = function (e) {
      if (submitted) return;
      const k = e.key.toUpperCase();
      const map = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', 'A': 'A', 'B': 'B', 'C': 'C', 'D': 'D' };
      if (map[k]) {
        selected = map[k];
        draw();
      } else if (e.key === 'Enter' && selected) {
        const subBtn = host.querySelector('#wb-submit-btn');
        if (subBtn) subBtn.click();
      }
    };

    draw();
  }

  /* ===================== ENGINE B: SHORT ANSWER ===================== */
  function renderShortAnswerEngine(host, q, langMode, opts) {
    host._mcqKeyHandler = null;
    const state = global.StudyApp.getState();
    if (!state.saDrafts[q.id]) {
      state.saDrafts[q.id] = { parts: {}, checkedPoints: [], revealed: false, status: '' };
    }
    const draft = state.saDrafts[q.id];
    if (!draft.parts) draft.parts = {};
    if (!Array.isArray(draft.checkedPoints)) draft.checkedPoints = [];

    let hintOpen = false;
    const parts = q.parts && q.parts.length ? q.parts : [{ key: 'a', labelEn: q.stemEn || 'Your Answer', labelZh: q.stemZh || '请作答', marks: q.marks || 10 }];

    function getAllDraftText() {
      return Object.keys(draft.parts).map(function (k) { return draft.parts[k] || ''; }).join('\n');
    }

    function draw() {
      const marksBadge = q.marks ? ' · ' + q.marks + ' 分' : '';
      let html = '' +
        '<div class="wb-header">' +
          '<div class="wb-title">简答题' + marksBadge + '</div>' +
          '<div class="wb-actions">' +
            (q.hint ? '<button class="w98-btn sm" id="wb-hint-btn">💡 思路提示</button>' : '') +
            (!draft.revealed
              ? '<button class="w98-btn sm primary" id="wb-reveal-btn">✓ 完成作答，展开评分要点核对</button>'
              : '<button class="w98-btn sm" id="wb-hide-btn">隐藏参考答案</button>') +
            (opts.onNext ? '<button class="w98-btn sm accent" id="wb-next-btn">下一题 ▶</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="wb-sheet">';

      if (opts.showQuestionStem) {
        html += renderBiText(q.stemEn, q.stemZh, langMode);
      }

      if (hintOpen && q.hint) {
        html += '<div class="hint-drawer"><b>💡 思路提示：</b>' + formatRichText(q.hint) + '</div>';
      }

      // Draft inputs per part (always blank by default, neutral placeholder, zero spoilers)
      parts.forEach(function (p) {
        const val = draft.parts[p.key] || '';
        const wordCnt = val.trim() ? val.trim().split(/\s+/).length : 0;
        const charCnt = val.length;
        html += '<div class="sa-part">' +
          '<div class="sa-part-hdr">' +
            '<span>' + (p.key ? '(' + p.key + ') ' : '') + escHtml(langMode === 'zh' ? (p.labelZh || p.labelEn) : p.labelEn) + '</span>' +
            (p.marks ? '<span class="ep-mark">(' + p.marks + ' marks)</span>' : '') +
          '</div>' +
          (langMode === 'bi' && p.labelZh && p.labelZh !== p.labelEn ? '<div style="font-size:0.9em;opacity:0.85;">' + escHtml(p.labelZh) + '</div>' : '') +
          '<textarea class="sa-ta" data-sa-part="' + escHtml(p.key) + '" placeholder="在此输入你的思路或英文要点（支持中英文混合草稿，自动保存）...">' + escHtml(val) + '</textarea>' +
          '<div class="sa-meta"><span>自动保存至本地</span><span class="sa-cnt" data-cnt-for="' + escHtml(p.key) + '">' + charCnt + ' 字符 · ' + wordCnt + ' 词</span></div>' +
        '</div>';
      });

      // Revealed Reference Answer + Rubric Checklist
      if (draft.revealed) {
        const combinedDraft = getAllDraftText();
        html += '<div class="analysis-box">';
        html += '<div class="analysis-sec-lbl">📖 参考范例（EN 英文考场范例 + CN 中文分点拆解）</div>';
        html += renderBiText(q.modelAnswerEn || '', q.modelAnswerZh || '', langMode);

        if (q.rubric && q.rubric.length) {
          let earnedPts = 0;
          let totalPts = 0;
          q.rubric.forEach(function (r, idx) {
            totalPts += (r.points || 2);
            if (draft.checkedPoints.indexOf(idx) !== -1) earnedPts += (r.points || 2);
          });
          html += '<div class="analysis-sec-lbl">☑️ 得分要点自检清单（已自评：' + earnedPts + ' / ' + totalPts + ' 分；蓝色徽标仅为关键词软提示，勾选权完全由你决定）</div>';
          html += '<div class="rubric-list">';
          q.rubric.forEach(function (r, idx) {
            const checked = draft.checkedPoints.indexOf(idx) !== -1;
            const hit = matchesKeywords(combinedDraft, r.keywords);
            html += '<div class="rubric-item' + (checked ? ' checked' : '') + '" data-rubric-idx="' + idx + '">' +
              '<span class="win-ck-box">' + (checked ? '✓' : '') + '</span>' +
              '<div style="flex:1;">' +
                '<span class="rubric-pts">[' + (r.points || 2) + '分]</span> ' +
                '<span>' + formatRichText(r.text) + '</span>' +
                (hit ? '<span class="kw-badge">检测到相关表述</span>' : '') +
              '</div>' +
            '</div>';
          });
          html += '</div>';
        }

        html += '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">' +
          '<button class="w98-btn primary" id="wb-sa-pass-btn">✅ 要点已掌握（标为通过）</button>' +
          '<button class="w98-btn warn" id="wb-sa-mistake-btn">🩹 尚有遗漏（记入错题日志）</button>' +
        '</div>';

        if (draft.status === 'mastered') {
          html += '<div class="res-banner pass"><span>✅ 已标记为掌握！</span></div>';
        } else if (draft.status === 'review') {
          html += '<div class="res-banner info"><span>🩹 已记入错题日志（保留了你的草稿与未勾选要点），可在「错题日志」中集中复盘。</span></div>';
        }
        html += '<div class="analysis-disclaimer">' + DISCLAIMER_TEXT + '</div>';
        html += '</div>';
      }

      html += '</div>';
      host.innerHTML = html;

      // Bind textarea auto-save without re-rendering
      host.querySelectorAll('[data-sa-part]').forEach(function (ta) {
        ta.oninput = function () {
          const pk = ta.getAttribute('data-sa-part');
          draft.parts[pk] = ta.value;
          global.StudyApp.saveState();
          const cntEl = host.querySelector('[data-cnt-for="' + pk + '"]');
          if (cntEl) {
            const wc = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
            cntEl.textContent = ta.value.length + ' 字符 · ' + wc + ' 词';
          }
        };
      });

      const hintBtn = host.querySelector('#wb-hint-btn');
      if (hintBtn) hintBtn.onclick = function () { hintOpen = !hintOpen; draw(); };

      const revBtn = host.querySelector('#wb-reveal-btn');
      if (revBtn) revBtn.onclick = function () { draft.revealed = true; global.StudyApp.saveState(); draw(); };

      const hideBtn = host.querySelector('#wb-hide-btn');
      if (hideBtn) hideBtn.onclick = function () { draft.revealed = false; global.StudyApp.saveState(); draw(); };

      host.querySelectorAll('[data-rubric-idx]').forEach(function (el) {
        el.onclick = function () {
          const idx = parseInt(el.getAttribute('data-rubric-idx'), 10);
          const pos = draft.checkedPoints.indexOf(idx);
          if (pos === -1) draft.checkedPoints.push(idx);
          else draft.checkedPoints.splice(pos, 1);
          global.StudyApp.saveState();
          draw();
        };
      });

      const passBtn = host.querySelector('#wb-sa-pass-btn');
      if (passBtn) {
        passBtn.onclick = function () {
          draft.status = 'mastered';
          global.StudyApp.saveState();
          if (opts.onComplete) opts.onComplete(true, { status: 'mastered' });
          draw();
        };
      }

      const misBtn = host.querySelector('#wb-sa-mistake-btn');
      if (misBtn) {
        misBtn.onclick = function () {
          draft.status = 'review';
          global.StudyApp.saveState();
          const missed = (q.rubric || []).filter(function (_, idx) {
            return draft.checkedPoints.indexOf(idx) === -1;
          }).map(function (r) { return r.text; });
          if (opts.onMistake) {
            opts.onMistake({
              id: q.id,
              source: opts.sourceLabel || q.source || '随堂题库',
              block: q.block || 'Block 1',
              type: 'short_answer',
              title: q.titleZh || q.titleEn || q.id,
              userAnswer: getAllDraftText().slice(0, 300) || '(未填写草稿)',
              correctAnswer: missed.length ? '未勾选要点：' + missed.join('；') : '需复习参考答案',
              note: q.modelAnswerZh || q.modelAnswerEn || '',
              addedAt: new Date().toISOString()
            });
          }
          if (opts.onComplete) opts.onComplete(false, { status: 'review' });
          draw();
        };
      }

      const nextBtn = host.querySelector('#wb-next-btn');
      if (nextBtn && opts.onNext) nextBtn.onclick = opts.onNext;
    }

    draw();
  }

  /* ===================== ENGINE C: CALCULATION ===================== */
  function renderCalcEngine(host, q, langMode, opts) {
    host._mcqKeyHandler = null;
    const state = global.StudyApp.getState();
    if (!state.calcDrafts[q.id]) {
      state.calcDrafts[q.id] = { working: '', inputs: {}, checked: false, passed: false, checkedPoints: [] };
    }
    const draft = state.calcDrafts[q.id];
    if (!draft.inputs) draft.inputs = {};
    if (!Array.isArray(draft.checkedPoints)) draft.checkedPoints = [];

    let hintOpen = false;
    let stepsOpen = Boolean(draft.checked);

    function draw() {
      const marksBadge = q.marks ? ' · ' + q.marks + ' 分' : '';
      let html = '' +
        '<div class="wb-header">' +
          '<div class="wb-title">计算题' + marksBadge + ' <span style="font-weight:400;opacity:0.7;">(支持小数 / 百分比 / 分数 a/b)</span></div>' +
          '<div class="wb-actions">' +
            (q.hint ? '<button class="w98-btn sm" id="wb-hint-btn">💡 思路提示</button>' : '') +
            '<button class="w98-btn sm primary" id="wb-grade-calc-btn">✓ 核对数值与演算步骤</button>' +
            (opts.onNext ? '<button class="w98-btn sm accent" id="wb-next-btn">下一题 ▶</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="wb-sheet">';

      if (opts.showQuestionStem) {
        html += renderBiText(q.stemEn, q.stemZh, langMode);
      }

      if (hintOpen && q.hint) {
        html += '<div class="hint-drawer"><b>💡 思路提示：</b>' + formatRichText(q.hint) + '</div>';
      }

      // Working area
      html += '<div class="sa-part">' +
        '<div class="sa-part-hdr"><span>① 演算步骤草稿（考场要求 Show your working）</span></div>' +
        '<textarea class="sa-ta" id="wb-calc-working" placeholder="在此列写公式与代入步骤（如 Step 1: ... Step 2: ...）...">' + escHtml(draft.working || '') + '</textarea>' +
      '</div>';

      // Numeric fields
      let allPass = true;
      let results = [];
      if (q.fields && q.fields.length) {
        html += '<div class="calc-inputs-grid">';
        q.fields.forEach(function (f) {
          const val = draft.inputs[f.key] !== undefined ? draft.inputs[f.key] : '';
          let res = null;
          if (draft.checked) {
            res = global.CalcGrader.gradeNumericField(val, f);
            results.push({ field: f, res: res });
            if (!res.passed) allPass = false;
          }
          html += '<div class="calc-field">' +
            '<label for="cf-' + escHtml(f.key) + '">' + escHtml(f.label) + '</label>' +
            '<input class="calc-inp" id="cf-' + escHtml(f.key) + '" data-calc-key="' + escHtml(f.key) + '" value="' + escHtml(val) + '" placeholder="' + escHtml(f.placeholder || '输入数值、百分比或分数...') + '" />' +
            (res ? '<div class="calc-fb ' + (res.passed ? 'pass' : 'fail') + '">' + escHtml(res.message) + '</div>' : '') +
          '</div>';
        });
        html += '</div>';
      }

      if (draft.checked) {
        html += '<div class="res-banner ' + (allPass ? 'pass' : 'fail') + '">' +
          '<span>' + (allPass
            ? '✅ 全部数值计算通过！请对照下方分步演算确认步骤写法无遗漏。'
            : '❌ 部分数值有偏差，请对照下方分步演算检查公式或单位。') + '</span>' +
          '<button class="w98-btn sm" id="wb-toggle-steps-btn">' + (stepsOpen ? '收起分步演算' : '展开分步演算') + '</button>' +
        '</div>';

        if (stepsOpen) {
          html += '<div class="analysis-box">';
          html += '<div class="analysis-sec-lbl">📐 标准分步演算（Step-by-Step Working）</div>';
          html += renderBiText(q.stepsEn || '', q.stepsZh || '', langMode);

          if (q.commonTrap) {
            html += '<div class="dist-box"><div class="dist-box-h">⚠️ 常见扣分点提醒</div><p>' + formatRichText(q.commonTrap) + '</p></div>';
          }

          if (q.rubric && q.rubric.length) {
            html += '<div class="analysis-sec-lbl">☑️ 文字解读与步骤自检要点</div>';
            html += '<div class="rubric-list">';
            q.rubric.forEach(function (r, idx) {
              const checked = draft.checkedPoints.indexOf(idx) !== -1;
              html += '<div class="rubric-item' + (checked ? ' checked' : '') + '" data-rubric-idx="' + idx + '">' +
                '<span class="win-ck-box">' + (checked ? '✓' : '') + '</span>' +
                '<div style="flex:1;"><span class="rubric-pts">[' + (r.points || 2) + '分]</span> ' + formatRichText(r.text) + '</div>' +
              '</div>';
            });
            html += '</div>';
          }

          html += '<div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:4px;">' +
            '<button class="w98-btn sm warn" id="wb-calc-mistake-btn">🩹 记入错题日志</button>' +
          '</div>';
          html += '<div class="analysis-disclaimer">' + DISCLAIMER_TEXT + '</div>';
          html += '</div>';
        }
      }

      html += '</div>';
      host.innerHTML = html;

      // Bind events
      const workTa = host.querySelector('#wb-calc-working');
      if (workTa) {
        workTa.oninput = function () {
          draft.working = workTa.value;
          global.StudyApp.saveState();
        };
      }

      host.querySelectorAll('[data-calc-key]').forEach(function (inp) {
        inp.oninput = function () {
          draft.inputs[inp.getAttribute('data-calc-key')] = inp.value;
          global.StudyApp.saveState();
        };
      });

      const hintBtn = host.querySelector('#wb-hint-btn');
      if (hintBtn) hintBtn.onclick = function () { hintOpen = !hintOpen; draw(); };

      const gradeBtn = host.querySelector('#wb-grade-calc-btn');
      if (gradeBtn) {
        gradeBtn.onclick = function () {
          draft.checked = true;
          stepsOpen = true;
          let okAll = true;
          const wrongSummary = [];
          (q.fields || []).forEach(function (f) {
            const val = draft.inputs[f.key] || '';
            const res = global.CalcGrader.gradeNumericField(val, f);
            if (!res.passed) {
              okAll = false;
              wrongSummary.push(f.label + ': 填 ' + (val || '空') + ' (参考 ' + f.display + ')');
            }
          });
          draft.passed = okAll;
          global.StudyApp.saveState();
          if (!okAll && opts.onMistake) {
            opts.onMistake({
              id: q.id,
              source: opts.sourceLabel || q.source || '随堂题库',
              block: q.block || 'Block 1',
              type: 'calculation',
              title: q.titleZh || q.titleEn || q.id,
              userAnswer: wrongSummary.join('；'),
              correctAnswer: (q.fields || []).map(function (f) { return f.label + '=' + f.display; }).join('；'),
              note: q.stepsZh || q.stepsEn || '',
              addedAt: new Date().toISOString()
            });
          }
          if (opts.onComplete) opts.onComplete(okAll, { inputs: draft.inputs });
          draw();
        };
      }

      const toggleStepsBtn = host.querySelector('#wb-toggle-steps-btn');
      if (toggleStepsBtn) toggleStepsBtn.onclick = function () { stepsOpen = !stepsOpen; draw(); };

      host.querySelectorAll('[data-rubric-idx]').forEach(function (el) {
        el.onclick = function () {
          const idx = parseInt(el.getAttribute('data-rubric-idx'), 10);
          const pos = draft.checkedPoints.indexOf(idx);
          if (pos === -1) draft.checkedPoints.push(idx);
          else draft.checkedPoints.splice(pos, 1);
          global.StudyApp.saveState();
          draw();
        };
      });

      const misBtn = host.querySelector('#wb-calc-mistake-btn');
      if (misBtn) {
        misBtn.onclick = function () {
          if (opts.onMistake) {
            opts.onMistake({
              id: q.id,
              source: opts.sourceLabel || q.source || '随堂题库',
              block: q.block || 'Block 1',
              type: 'calculation',
              title: q.titleZh || q.titleEn || q.id,
              userAnswer: JSON.stringify(draft.inputs),
              correctAnswer: (q.fields || []).map(function (f) { return f.label + '=' + f.display; }).join('；'),
              note: q.stepsZh || q.stepsEn || '',
              addedAt: new Date().toISOString()
            });
          }
          global.StudyApp.setStatus('已将此计算题加入错题日志。');
        };
      }

      const nextBtn = host.querySelector('#wb-next-btn');
      if (nextBtn && opts.onNext) nextBtn.onclick = opts.onNext;
    }

    draw();
  }

  global.Workbench = {
    mount: mountWorkbench,
    renderBiText: renderBiText,
    escHtml: escHtml,
    formatRichText: formatRichText,
    formatStudyEn: formatStudyEn,
    DISCLAIMER_TEXT: DISCLAIMER_TEXT
  };
})(window);
