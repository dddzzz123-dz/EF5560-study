/* =====================================================================
   EF5560_Study_OS.exe — 2-Hour Timed Mock Exam Engine (Paper A & B)
   Closed-book simulation: 120:00 countdown, 22-question navigation grid,
   auto-grading for Section A (40m) + Section C numerics, interactive
   rubric self-scoring for Section B (40m) & C interpretations, scorecard,
   and one-click bulk import of missed items to Event Viewer mistake log.
   ===================================================================== */

(function (global) {
  'use strict';

  let session = null;
  let timerId = null;

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return h > 0 ? (pad(h) + ':' + pad(m) + ':' + pad(r)) : (pad(m) + ':' + pad(r));
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function getPaperQuestions(paperKey) {
    const exams = global.EF5560_PRACTICE_EXAMS || {};
    return paperKey === 'B' ? (exams.B || []) : (exams.A || []);
  }

  function renderLobby(shellEl, defaultPaper) {
    stopTimer();
    const state = global.StudyApp.getState();
    const hist = state.mockHistory || [];

    let html = '' +
      '<div class="scroll-canvas">' +
        '<div class="doc-title-bar"><h1>⏱️ 2 小时全真限时模考（Practice Exam A / B）</h1><span class="doc-kicker">120 分钟 · 22 题 · 满分 100 分</span></div>' +
        '<div class="cpl-info" style="margin-bottom:12px;">' +
          '<b>模考规则说明：</b>点击开始后启动 <b>120:00</b> 倒计时，自动隐藏全部解析、思路提示与中文翻译，还原英文闭卷考场体验。' +
          '交卷后系统将自动批改 <b>Section A（40 分）</b> 与 <b>Section C 计算数值</b>，并弹出 <b>Section B（40 分）评分要点自检清单</b> 完成总分估分，支持一键将错题批量导入「错题日志」。' +
        '</div>' +
        '<div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:16px;">' +
          '<button class="w98-btn primary" id="mock-start-a">▶ 开始 Practice Exam A 限时模考 (120分钟)</button>' +
          '<button class="w98-btn accent" id="mock-start-b">▶ 开始 Practice Exam B 限时模考 (120分钟)</button>' +
          '<button class="w98-btn" id="mock-back-practice">返回逐题精练模式</button>' +
        '</div>';

    if (hist.length) {
      html += '<div class="doc-sec-h">📊 历史模考成绩记录</div>';
      html += '<table class="ev-table"><thead><tr><th>试卷</th><th>交卷时间</th><th>用时</th><th>Sec A (40)</th><th>Sec B (40)</th><th>Sec C (20)</th><th>总分 / 100</th></tr></thead><tbody>';
      hist.slice().reverse().forEach(function (h) {
        html += '<tr>' +
          '<td><b>Paper ' + h.paper + '</b></td>' +
          '<td>' + h.date.replace('T', ' ').slice(0, 16) + '</td>' +
          '<td>' + formatMMSS(h.durationSec) + '</td>' +
          '<td>' + h.secA + '</td>' +
          '<td>' + h.secB + '</td>' +
          '<td>' + h.secC + '</td>' +
          '<td><b>' + h.total + ' / 100</b></td>' +
        '</tr>';
      });
      html += '</tbody></table>';
    } else {
      html += '<div class="concept-box"><strong>暂无模考记录</strong><p>建议完成 Block 1 与 Block 2 系统学习后，选一个安静的 2 小时时段进行一次全真限时模拟。</p></div>';
    }

    html += '</div>';
    shellEl.innerHTML = html;

    shellEl.querySelector('#mock-start-a').onclick = function () { startSession(shellEl, 'A'); };
    shellEl.querySelector('#mock-start-b').onclick = function () { startSession(shellEl, 'B'); };
    shellEl.querySelector('#mock-back-practice').onclick = function () { global.StudyApp.setExamMode('practice'); };
  }

  function startSession(shellEl, paperKey) {
    stopTimer();
    const qs = getPaperQuestions(paperKey);
    session = {
      paper: paperKey,
      questions: qs,
      currentIdx: 0,
      startedAt: Date.now(),
      remainingSec: 7200,
      phase: 'taking', // 'taking' | 'grading_b' | 'report'
      answers: {}, // qId -> { selected?, parts?, working?, inputs? }
      flagged: {},
      rubricChecked: {}, // qId -> [indices]
      savedToHistory: false,
      importedMistakes: false
    };

    timerId = setInterval(function () {
      if (!session || session.phase !== 'taking') return;
      session.remainingSec--;
      const tEl = shellEl.querySelector('#mock-timer-val');
      if (tEl) {
        tEl.textContent = '⏱️ ' + formatMMSS(session.remainingSec);
        if (session.remainingSec <= 600) tEl.classList.add('urgent');
      }
      if (session.remainingSec <= 0) {
        stopTimer();
        submitExam(shellEl);
      }
    }, 1000);

    renderTaking(shellEl);
  }

  function isAnswered(q) {
    const a = session.answers[q.id];
    if (!a) return false;
    if (q.type === 'mcq') return Boolean(a.selected);
    if (q.type === 'short_answer') {
      return a.parts && Object.values(a.parts).some(function (v) { return String(v || '').trim().length > 0; });
    }
    if (q.type === 'calculation') {
      return (a.working && a.working.trim().length > 0) ||
        (a.inputs && Object.values(a.inputs).some(function (v) { return String(v || '').trim().length > 0; }));
    }
    return false;
  }

  function renderTaking(shellEl) {
    const q = session.questions[session.currentIdx];
    const ans = session.answers[q.id] || (session.answers[q.id] = { parts: {}, inputs: {}, working: '' });
    const esc = global.Workbench.escHtml;
    const fmt = global.Workbench.formatRichText;

    let answeredCnt = 0;
    session.questions.forEach(function (item) { if (isAnswered(item)) answeredCnt++; });

    let navHtml = '';
    const groups = [
      { label: 'Section A · MCQ (40分)', sec: 'A' },
      { label: 'Section B · Short Answer (40分)', sec: 'B' },
      { label: 'Section C · Calculation (20分)', sec: 'C' }
    ];
    groups.forEach(function (g) {
      navHtml += '<div class="mock-nav-sec">' + g.label + '</div><div class="mock-grid">';
      session.questions.forEach(function (item, idx) {
        if (item.section !== g.sec) return;
        let cls = 'mock-q-pill';
        if (idx === session.currentIdx) cls += ' current';
        else if (session.flagged[item.id]) cls += ' flagged';
        else if (isAnswered(item)) cls += ' answered';
        navHtml += '<button class="' + cls + '" data-mock-idx="' + idx + '">' + item.shortLabel + '</button>';
      });
      navHtml += '</div>';
    });

    let bodyHtml = '<div class="exam-paper">' +
      '<div style="display:flex; justify-content:space-between; align-items:baseline; border-bottom:1px solid #CCC; padding-bottom:6px; margin-bottom:10px;">' +
        '<b>Section ' + q.section + ' · ' + esc(q.shortLabel) + '</b>' +
        '<span class="ep-mark">(' + q.marks + ' marks)</span>' +
      '</div>' +
      '<div>' + fmt(q.stemEn) + '</div>' +
      (q.tableHtml ? q.tableHtml : '') +
    '</div>';

    if (q.type === 'mcq') {
      bodyHtml += '<div class="mcq-list">';
      q.options.forEach(function (opt) {
        const cls = 'mcq-opt' + (ans.selected === opt.key ? ' selected' : '');
        bodyHtml += '<button class="' + cls + '" data-mock-opt="' + opt.key + '">' +
          '<span class="mcq-key">' + opt.key + '</span>' +
          '<div class="mcq-opt-body"><div class="mcq-opt-en">' + fmt(opt.en) + '</div></div>' +
        '</button>';
      });
      bodyHtml += '</div>';
    } else if (q.type === 'short_answer') {
      (q.parts || []).forEach(function (p) {
        const val = (ans.parts && ans.parts[p.key]) || '';
        bodyHtml += '<div class="sa-part" style="margin-bottom:8px;">' +
          '<div class="sa-part-hdr"><span>(' + p.key + ') ' + esc(p.labelEn) + '</span><span class="ep-mark">(' + p.marks + ' marks)</span></div>' +
          '<textarea class="sa-ta" data-mock-sa="' + p.key + '" placeholder="Write your answer here...">' + esc(val) + '</textarea>' +
        '</div>';
      });
    } else if (q.type === 'calculation') {
      bodyHtml += '<div class="sa-part" style="margin-bottom:8px;">' +
        '<div class="sa-part-hdr"><span>Show your working &amp; interpretation</span></div>' +
        '<textarea class="sa-ta" id="mock-calc-work" placeholder="Show your working step by step...">' + esc(ans.working || '') + '</textarea>' +
      '</div>';
      bodyHtml += '<div class="calc-inputs-grid">';
      (q.fields || []).forEach(function (f) {
        const val = (ans.inputs && ans.inputs[f.key]) || '';
        bodyHtml += '<div class="calc-field"><label>' + esc(f.label) + '</label>' +
          '<input class="calc-inp" data-mock-calc="' + f.key + '" value="' + esc(val) + '" placeholder="' + esc(f.placeholder || '') + '" /></div>';
      });
      bodyHtml += '</div>';
    }

    shellEl.innerHTML = '' +
      '<div class="mock-topbar">' +
        '<div><b>🧪 Practice Exam ' + session.paper + ' — 全真闭卷限时模式</b> · 已答 ' + answeredCnt + ' / ' + session.questions.length + ' 题</div>' +
        '<div style="display:flex; align-items:center; gap:8px;">' +
          '<span class="mock-timer' + (session.remainingSec <= 600 ? ' urgent' : '') + '" id="mock-timer-val">⏱️ ' + formatMMSS(session.remainingSec) + '</span>' +
          '<button class="w98-btn sm" id="mock-flag-btn">' + (session.flagged[q.id] ? '★ 取消不确定标记' : '☆ 标记不确定') + '</button>' +
          '<button class="w98-btn sm primary" id="mock-submit-btn">📤 交卷并批改</button>' +
          '<button class="w98-btn sm warn" id="mock-abort-btn">退出模考</button>' +
        '</div>' +
      '</div>' +
      '<div class="mock-body">' +
        '<aside class="mock-nav-pane">' +
          '<div style="font-size:12px; color:#555;">图例：蓝=当前 · 绿=已答 · 黄=不确定</div>' +
          navHtml +
        '</aside>' +
        '<div class="mock-main">' +
          bodyHtml +
          '<div style="display:flex; justify-content:space-between; margin-top:14px;">' +
            '<button class="w98-btn" id="mock-prev-q"' + (session.currentIdx === 0 ? ' disabled' : '') + '>◀ 上一题</button>' +
            '<button class="w98-btn accent" id="mock-next-q"' + (session.currentIdx === session.questions.length - 1 ? ' disabled' : '') + '>下一题 ▶</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    // Bind navigation
    shellEl.querySelectorAll('[data-mock-idx]').forEach(function (b) {
      b.onclick = function () {
        session.currentIdx = parseInt(b.getAttribute('data-mock-idx'), 10);
        renderTaking(shellEl);
      };
    });
    shellEl.querySelector('#mock-prev-q').onclick = function () { if (session.currentIdx > 0) { session.currentIdx--; renderTaking(shellEl); } };
    shellEl.querySelector('#mock-next-q').onclick = function () { if (session.currentIdx < session.questions.length - 1) { session.currentIdx++; renderTaking(shellEl); } };
    shellEl.querySelector('#mock-flag-btn').onclick = function () {
      session.flagged[q.id] = !session.flagged[q.id];
      renderTaking(shellEl);
    };
    shellEl.querySelector('#mock-abort-btn').onclick = function () {
      if (confirm('确定要放弃本次限时模考并返回吗？')) {
        stopTimer();
        session = null;
        renderLobby(shellEl);
      }
    };
    shellEl.querySelector('#mock-submit-btn').onclick = function () {
      if (confirm('确认交卷并进入批改与自检估分？当前已作答 ' + answeredCnt + ' / ' + session.questions.length + ' 题。')) {
        submitExam(shellEl);
      }
    };

    // Bind inputs
    shellEl.querySelectorAll('[data-mock-opt]').forEach(function (b) {
      b.onclick = function () {
        ans.selected = b.getAttribute('data-mock-opt');
        renderTaking(shellEl);
      };
    });
    shellEl.querySelectorAll('[data-mock-sa]').forEach(function (ta) {
      ta.oninput = function () { ans.parts[ta.getAttribute('data-mock-sa')] = ta.value; };
    });
    const cw = shellEl.querySelector('#mock-calc-work');
    if (cw) cw.oninput = function () { ans.working = cw.value; };
    shellEl.querySelectorAll('[data-mock-calc]').forEach(function (inp) {
      inp.oninput = function () { ans.inputs[inp.getAttribute('data-mock-calc')] = inp.value; };
    });
  }

  function submitExam(shellEl) {
    stopTimer();
    session.durationSec = Math.max(1, 7200 - session.remainingSec);
    session.phase = 'grading_b';
    renderSelfGrading(shellEl);
  }

  function computeScores() {
    let secA = 0;
    let secB = 0;
    let secC = 0;
    let b1Correct = 0, b1Total = 0, b2Correct = 0, b2Total = 0;
    const missedItems = [];

    session.questions.forEach(function (q) {
      const a = session.answers[q.id] || {};
      if (q.section === 'A') {
        const ok = a.selected === q.answer;
        if (ok) secA += q.marks;
        if (q.block === 'Block 1') { b1Total++; if (ok) b1Correct++; }
        else { b2Total++; if (ok) b2Correct++; }
        if (!ok) {
          missedItems.push({
            id: q.id,
            source: '模拟卷 ' + session.paper,
            block: q.block,
            type: 'mcq',
            title: q.shortLabel + ' ' + (q.titleZh || q.titleEn),
            userAnswer: a.selected || '未选',
            correctAnswer: q.answer,
            note: q.whyCorrectZh || q.whyCorrectEn || '',
            addedAt: new Date().toISOString()
          });
        }
      } else if (q.section === 'B') {
        const checked = session.rubricChecked[q.id] || [];
        let pts = 0;
        const missedRubric = [];
        (q.rubric || []).forEach(function (r, idx) {
          if (checked.indexOf(idx) !== -1) pts += (r.points || 2);
          else missedRubric.push(r.text);
        });
        pts = Math.min(q.marks, pts);
        secB += pts;
        if (pts < q.marks * 0.8) {
          const draftStr = a.parts ? Object.values(a.parts).join(' / ').slice(0, 260) : '(未作答)';
          missedItems.push({
            id: q.id,
            source: '模拟卷 ' + session.paper,
            block: q.block,
            type: 'short_answer',
            title: q.shortLabel + ' ' + (q.titleZh || q.titleEn),
            userAnswer: draftStr || '(未作答)',
            correctAnswer: '自评 ' + pts + '/' + q.marks + ' 分；漏选要点：' + (missedRubric.join('；') || '无'),
            note: q.modelAnswerZh || q.modelAnswerEn || '',
            addedAt: new Date().toISOString()
          });
        }
      } else if (q.section === 'C') {
        // Numeric auto-grade (6 marks) + rubric interpretation (4 marks)
        const fields = q.fields || [];
        let numPass = 0;
        const wrongNums = [];
        fields.forEach(function (f) {
          const val = (a.inputs && a.inputs[f.key]) || '';
          const res = global.CalcGrader.gradeNumericField(val, f);
          if (res.passed) numPass++;
          else wrongNums.push(f.label + '=' + (val || '空') + ' (参考 ' + f.display + ')');
        });
        const numPts = fields.length ? Math.round((numPass / fields.length) * 6 * 2) / 2 : 0;
        const checked = session.rubricChecked[q.id] || [];
        let rubPts = 0;
        (q.rubric || []).forEach(function (r, idx) {
          if (checked.indexOf(idx) !== -1) rubPts += (r.points || 2);
        });
        const totalC = Math.min(q.marks, numPts + Math.min(4, rubPts));
        secC += totalC;
        if (totalC < q.marks * 0.8) {
          missedItems.push({
            id: q.id,
            source: '模拟卷 ' + session.paper,
            block: q.block,
            type: 'calculation',
            title: q.shortLabel + ' ' + (q.titleZh || q.titleEn),
            userAnswer: wrongNums.join('；') || '数值正确，文字解读待完善',
            correctAnswer: fields.map(function (f) { return f.label + '=' + f.display; }).join('；'),
            note: q.stepsZh || q.stepsEn || '',
            addedAt: new Date().toISOString()
          });
        }
      }
    });

    return {
      secA: Math.round(secA * 10) / 10,
      secB: Math.round(secB * 10) / 10,
      secC: Math.round(secC * 10) / 10,
      total: Math.round((secA + secB + secC) * 10) / 10,
      b1Acc: b1Total ? Math.round((b1Correct / b1Total) * 100) : 0,
      b2Acc: b2Total ? Math.round((b2Correct / b2Total) * 100) : 0,
      b1Str: b1Correct + '/' + b1Total,
      b2Str: b2Correct + '/' + b2Total,
      missedItems: missedItems
    };
  }

  function renderSelfGrading(shellEl) {
    const esc = global.Workbench.escHtml;
    const fmt = global.Workbench.formatRichText;
    const scores = computeScores();

    let html = '' +
      '<div class="mock-topbar">' +
        '<div><b>📋 交卷批改：Section A 已自动判分 (' + scores.secA + '/40) · 请勾选 Section B &amp; C 得分要点</b></div>' +
        '<button class="w98-btn sm primary" id="mock-finish-grade-btn">✅ 生成最终模考成绩单</button>' +
      '</div>' +
      '<div class="scroll-canvas">';

    session.questions.filter(function (q) { return q.section === 'B' || q.section === 'C'; }).forEach(function (q) {
      const a = session.answers[q.id] || {};
      const checked = session.rubricChecked[q.id] || [];
      html += '<div class="sa-part" style="margin-bottom:12px;">' +
        '<div class="sa-part-hdr"><span>Section ' + q.section + ' · ' + esc(q.shortLabel) + '：' + esc(q.titleZh || q.titleEn) + '</span><span class="ep-mark">(' + q.marks + ' marks)</span></div>';

      if (q.section === 'B') {
        const userText = (q.parts || []).map(function (p) {
          return '(' + p.key + ') ' + ((a.parts && a.parts[p.key]) || '(未填写)');
        }).join('\n');
        html += '<div class="concept-box"><strong>你的作答：</strong><p>' + fmt(userText) + '</p></div>';
        html += global.Workbench.renderBiText(q.modelAnswerEn || '', q.modelAnswerZh || '', 'bi');
      } else {
        html += '<div class="concept-box"><strong>数值自动核对结果：</strong><p>';
        (q.fields || []).forEach(function (f) {
          const val = (a.inputs && a.inputs[f.key]) || '';
          const res = global.CalcGrader.gradeNumericField(val, f);
          html += esc(f.label) + '：填 <b>' + esc(val || '空') + '</b> → ' + esc(res.message) + '<br>';
        });
        html += '</p></div>';
        html += global.Workbench.renderBiText(q.stepsEn || '', q.stepsZh || '', 'bi');
      }

      if (q.rubric && q.rubric.length) {
        html += '<div class="rubric-list">';
        q.rubric.forEach(function (r, idx) {
          const isCk = checked.indexOf(idx) !== -1;
          html += '<div class="rubric-item' + (isCk ? ' checked' : '') + '" data-sg-qid="' + q.id + '" data-sg-idx="' + idx + '">' +
            '<span class="win-ck-box">' + (isCk ? '✓' : '') + '</span>' +
            '<div style="flex:1;"><span class="rubric-pts">[' + (r.points || 2) + '分]</span> ' + fmt(r.text) + '</div>' +
          '</div>';
        });
        html += '</div>';
      }
      html += '</div>';
    });

    html += '<div style="margin-top:10px;"><button class="w98-btn primary" id="mock-finish-grade-btn-btm">✅ 确认自检估分，生成最终成绩单</button></div>';
    html += '</div>';
    shellEl.innerHTML = html;

    shellEl.querySelectorAll('[data-sg-qid]').forEach(function (el) {
      el.onclick = function () {
        const qid = el.getAttribute('data-sg-qid');
        const idx = parseInt(el.getAttribute('data-sg-idx'), 10);
        if (!session.rubricChecked[qid]) session.rubricChecked[qid] = [];
        const pos = session.rubricChecked[qid].indexOf(idx);
        if (pos === -1) session.rubricChecked[qid].push(idx);
        else session.rubricChecked[qid].splice(pos, 1);
        renderSelfGrading(shellEl);
      };
    });

    const goReport = function () {
      session.phase = 'report';
      const sc = computeScores();
      if (!session.savedToHistory) {
        const st = global.StudyApp.getState();
        st.mockHistory.push({
          paper: session.paper,
          date: new Date().toISOString(),
          durationSec: session.durationSec,
          secA: sc.secA,
          secB: sc.secB,
          secC: sc.secC,
          total: sc.total
        });
        global.StudyApp.saveState();
        session.savedToHistory = true;
      }
      renderScorecard(shellEl, sc);
    };
    shellEl.querySelector('#mock-finish-grade-btn').onclick = goReport;
    shellEl.querySelector('#mock-finish-grade-btn-btm').onclick = goReport;
  }

  function renderScorecard(shellEl, sc) {
    const esc = global.Workbench.escHtml;
    let html = '' +
      '<div class="mock-topbar">' +
        '<div><b>🏆 Practice Exam ' + session.paper + ' 模考成绩单</b></div>' +
        '<div style="display:flex; gap:6px;">' +
          '<button class="w98-btn sm primary" id="mock-import-mistakes"' + (session.importedMistakes || !sc.missedItems.length ? ' disabled' : '') + '>' +
            (session.importedMistakes ? '✓ 已批量导入错题日志' : '🩹 一键导入 ' + sc.missedItems.length + ' 道错题/丢分题至错题日志') +
          '</button>' +
          '<button class="w98-btn sm" id="mock-return-lobby">返回模考主页</button>' +
        '</div>' +
      '</div>' +
      '<div class="scroll-canvas">' +
        '<div class="score-grid">' +
          '<div class="score-tile"><div class="st-val">' + sc.total + ' / 100</div><div class="st-lbl">综合估分总分</div></div>' +
          '<div class="score-tile"><div class="st-val">' + sc.secA + ' / 40</div><div class="st-lbl">Section A (自动判分)</div></div>' +
          '<div class="score-tile"><div class="st-val">' + sc.secB + ' / 40</div><div class="st-lbl">Section B (自检估分)</div></div>' +
          '<div class="score-tile"><div class="st-val">' + sc.secC + ' / 20</div><div class="st-lbl">Section C (数值+自检)</div></div>' +
          '<div class="score-tile"><div class="st-val">' + sc.b1Acc + '% (' + sc.b1Str + ')</div><div class="st-lbl">Block 1 选择题正确率</div></div>' +
          '<div class="score-tile"><div class="st-val">' + sc.b2Acc + '% (' + sc.b2Str + ')</div><div class="st-lbl">Block 2 选择题正确率</div></div>' +
          '<div class="score-tile"><div class="st-val">' + formatMMSS(session.durationSec) + '</div><div class="st-lbl">本次模考用时</div></div>' +
        '</div>';

    if (sc.missedItems.length) {
      html += '<div class="doc-sec-h">🔍 本次错题与丢分大题清单（' + sc.missedItems.length + ' 题）</div>';
      html += '<table class="ev-table"><thead><tr><th>题目</th><th>板块</th><th>你的作答</th><th>参考答案 / 遗漏要点</th></tr></thead><tbody>';
      sc.missedItems.forEach(function (m) {
        html += '<tr><td><b>' + esc(m.title) + '</b></td><td>' + esc(m.block) + '</td><td>' + esc(m.userAnswer) + '</td><td>' + esc(m.correctAnswer) + '</td></tr>';
      });
      html += '</tbody></table>';
    } else {
      html += '<div class="res-banner pass"><span>🎉 本次模考表现非常出色，无明显失分项！</span></div>';
    }

    html += '<div class="analysis-disclaimer" style="margin-top:10px;">' + global.Workbench.DISCLAIMER_TEXT + '</div>';
    html += '</div>';
    shellEl.innerHTML = html;

    const impBtn = shellEl.querySelector('#mock-import-mistakes');
    if (impBtn) {
      impBtn.onclick = function () {
        sc.missedItems.forEach(function (item) { global.StudyApp.addMistake(item); });
        session.importedMistakes = true;
        global.StudyApp.setStatus('已批量导入 ' + sc.missedItems.length + ' 道错题至错题日志。');
        renderScorecard(shellEl, sc);
      };
    }
    shellEl.querySelector('#mock-return-lobby').onclick = function () {
      session = null;
      renderLobby(shellEl);
    };
  }

  global.MockExam = {
    openLobby: function (shellEl, defaultPaper) {
      if (session && session.phase === 'taking') {
        renderTaking(shellEl);
      } else {
        renderLobby(shellEl, defaultPaper);
      }
    },
    isActive: function () { return Boolean(session && session.phase === 'taking'); }
  };
})(window);
