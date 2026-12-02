/* =====================================================================
   EF5560 — Personal Study Notebook (notes_pad.js)
   - Draggable & resizable minimalist panel
   - Right-click selected text anywhere -> clip to notebook with source tag
   - Category tags (考点摘录 / 英文生词 / 疑问待查 / A4 备忘)
   - Optional Web Speech voice input, search, copy all, export .md
   - Persisted in StudyApp state.notes (auto-backed up in .json & AI .md)
   ===================================================================== */

(function (global) {
  'use strict';

  const CATS = [
    { key: 'all', label: '全部' },
    { key: 'point', label: '考点摘录' },
    { key: 'vocab', label: '英文生词' },
    { key: 'doubt', label: '疑问待查' },
    { key: 'a4', label: 'A4 备忘' }
  ];

  let activeFilter = 'all';
  let searchQuery = '';
  let editingId = null;
  let pendingClipText = '';
  let recognition = null;
  let isRecording = false;

  function getNotes() {
    const st = global.StudyApp && global.StudyApp.getState ? global.StudyApp.getState() : null;
    if (!st) return [];
    if (!Array.isArray(st.notes)) st.notes = [];
    return st.notes;
  }

  function saveNotes() {
    if (global.StudyApp && global.StudyApp.saveState) global.StudyApp.saveState();
    updateNotesBadge();
  }

  function esc(str) {
    return global.Workbench ? global.Workbench.escHtml(str) : String(str || '').replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function getCurrentSourceContext() {
    const titleEl = document.getElementById('win-title');
    const slideEl = document.getElementById('slide-pdf-lbl');
    const viewActive = document.querySelector('.app-pane.active');
    const viewId = viewActive ? viewActive.id : '';
    if (viewId === 'view-learn' && slideEl && slideEl.offsetParent !== null) {
      return slideEl.textContent.trim();
    }
    return titleEl ? titleEl.textContent.trim().slice(0, 48) : 'EF5560';
  }

  function updateNotesBadge() {
    const cnt = getNotes().length;
    const topBadge = document.getElementById('np-top-count');
    const hdrBadge = document.getElementById('np-total-badge');
    if (topBadge) topBadge.textContent = String(cnt);
    if (hdrBadge) hdrBadge.textContent = cnt + ' 条';
  }

  function openNotepad(prefillText, prefillSource) {
    const win = document.getElementById('notepad-win');
    if (!win) return;
    win.classList.add('open');
    win.setAttribute('aria-hidden', 'false');
    if (typeof prefillText === 'string') {
      editingId = null;
      const ta = document.getElementById('np-input');
      const srcInp = document.getElementById('np-source-inp');
      if (ta) { ta.value = prefillText; ta.focus(); }
      if (srcInp) srcInp.value = prefillSource || getCurrentSourceContext();
    } else {
      const srcInp = document.getElementById('np-source-inp');
      if (srcInp && !srcInp.value) srcInp.value = getCurrentSourceContext();
    }
    renderNotesList();
  }

  function closeNotepad() {
    const win = document.getElementById('notepad-win');
    if (!win) return;
    win.classList.remove('open');
    win.setAttribute('aria-hidden', 'true');
    stopVoiceInput();
  }

  function toggleNotepad() {
    const win = document.getElementById('notepad-win');
    if (!win) return;
    if (win.classList.contains('open')) closeNotepad();
    else openNotepad();
  }

  function addNoteQuick(text, cat, source) {
    const clean = String(text || '').trim();
    if (!clean) return;
    const notes = getNotes();
    notes.unshift({
      id: 'note-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      cat: cat || 'point',
      source: source || getCurrentSourceContext(),
      text: clean,
      createdAt: new Date().toISOString()
    });
    saveNotes();
    renderNotesList();
    if (global.StudyApp && global.StudyApp.setStatus) {
      global.StudyApp.setStatus('已添加到笔记本（共 ' + notes.length + ' 条）');
    }
  }

  function saveNoteFromComposer() {
    const ta = document.getElementById('np-input');
    const catSel = document.getElementById('np-cat-sel');
    const srcInp = document.getElementById('np-source-inp');
    if (!ta) return;
    const text = ta.value.trim();
    if (!text) return;
    const cat = catSel ? catSel.value : 'point';
    const src = (srcInp && srcInp.value.trim()) || getCurrentSourceContext();
    const notes = getNotes();

    if (editingId) {
      const idx = notes.findIndex(function (n) { return n.id === editingId; });
      if (idx >= 0) {
        notes[idx].text = text;
        notes[idx].cat = cat;
        notes[idx].source = src;
        notes[idx].updatedAt = new Date().toISOString();
      }
      editingId = null;
      const saveBtn = document.getElementById('np-save-btn');
      if (saveBtn) saveBtn.textContent = '保存笔记';
    } else {
      notes.unshift({
        id: 'note-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        cat: cat,
        source: src,
        text: text,
        createdAt: new Date().toISOString()
      });
    }
    ta.value = '';
    if (srcInp) srcInp.value = getCurrentSourceContext();
    saveNotes();
    renderNotesList();
  }

  function renderNotesList() {
    updateNotesBadge();
    const listEl = document.getElementById('np-list');
    const catBar = document.getElementById('np-cat-tabs');
    if (!listEl) return;

    if (catBar) {
      const allNotes = getNotes();
      catBar.innerHTML = CATS.map(function (c) {
        const cnt = c.key === 'all' ? allNotes.length : allNotes.filter(function (n) { return n.cat === c.key; }).length;
        return '<button class="w98-btn sm' + (activeFilter === c.key ? ' active-depress' : '') + '" data-np-f="' + c.key + '">' + c.label + ' (' + cnt + ')</button>';
      }).join('');
      catBar.querySelectorAll('[data-np-f]').forEach(function (b) {
        b.onclick = function () { activeFilter = b.getAttribute('data-np-f'); renderNotesList(); };
      });
    }

    const q = searchQuery.trim().toLowerCase();
    const items = getNotes().filter(function (n) {
      if (activeFilter !== 'all' && n.cat !== activeFilter) return false;
      if (!q) return true;
      return ((n.text || '') + ' ' + (n.source || '')).toLowerCase().indexOf(q) !== -1;
    });

    if (!items.length) {
      listEl.innerHTML = '<div class="np-empty">暂无笔记。你可以直接在这里输入，或<b>选中网页任意文字后右键「添加到笔记本」</b>，随时整理考点与 A4 手写备忘。</div>';
      return;
    }

    const catMap = { point: '考点摘录', vocab: '英文生词', doubt: '疑问待查', a4: 'A4 备忘' };
    listEl.innerHTML = items.map(function (n) {
      const ts = (n.updatedAt || n.createdAt || '').slice(5, 16).replace('T', ' ');
      return '<div class="np-item" data-np-id="' + esc(n.id) + '">' +
        '<div class="np-item-hdr">' +
          '<span class="np-cat-pill cat-' + esc(n.cat || 'point') + '">' + esc(catMap[n.cat] || '考点摘录') + '</span>' +
          '<span class="np-src">' + esc(n.source || '') + '</span>' +
          '<span class="np-time">' + esc(ts) + '</span>' +
        '</div>' +
        '<div class="np-item-body">' + (global.Workbench ? global.Workbench.formatRichText(n.text) : esc(n.text)) + '</div>' +
        '<div class="np-item-acts">' +
          '<button class="w98-btn sm" data-np-edit="' + esc(n.id) + '">编辑</button>' +
          '<button class="w98-btn sm" data-np-del="' + esc(n.id) + '">删除</button>' +
        '</div>' +
      '</div>';
    }).join('');

    listEl.querySelectorAll('[data-np-edit]').forEach(function (b) {
      b.onclick = function () {
        const id = b.getAttribute('data-np-edit');
        const note = getNotes().find(function (x) { return x.id === id; });
        if (!note) return;
        editingId = id;
        const ta = document.getElementById('np-input');
        const catSel = document.getElementById('np-cat-sel');
        const srcInp = document.getElementById('np-source-inp');
        const saveBtn = document.getElementById('np-save-btn');
        if (ta) { ta.value = note.text; ta.focus(); }
        if (catSel) catSel.value = note.cat || 'point';
        if (srcInp) srcInp.value = note.source || '';
        if (saveBtn) saveBtn.textContent = '更新笔记';
      };
    });

    listEl.querySelectorAll('[data-np-del]').forEach(function (b) {
      b.onclick = function () {
        const id = b.getAttribute('data-np-del');
        const st = global.StudyApp.getState();
        st.notes = (st.notes || []).filter(function (x) { return x.id !== id; });
        if (editingId === id) editingId = null;
        saveNotes();
        renderNotesList();
      };
    });
  }

  function buildNotesMarkdown() {
    const notes = getNotes();
    const catMap = { point: '考点摘录', vocab: '英文生词', doubt: '疑问待查', a4: 'A4 备忘' };
    let md = '# EF5560 Personal Study Notes\n\n';
    if (!notes.length) return md + '（暂无笔记）\n';
    notes.forEach(function (n, i) {
      md += '### ' + (i + 1) + '. [' + (catMap[n.cat] || '笔记') + '] ' + (n.source || '') + '\n';
      md += n.text + '\n\n';
    });
    return md;
  }

  function copyAllNotesText() {
    const md = buildNotesMarkdown();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(md).then(function () {
        if (global.StudyApp) global.StudyApp.setStatus('已复制全部笔记本内容到剪贴板');
      });
    }
  }

  function exportNotesMarkdown() {
    const md = buildNotesMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'EF5560_My_Notes_' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '.md';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 100);
  }

  function stopVoiceInput() {
    if (recognition && isRecording) {
      try { recognition.stop(); } catch (e) {}
    }
    isRecording = false;
    const vBtn = document.getElementById('np-voice-btn');
    if (vBtn) { vBtn.classList.remove('active-depress'); vBtn.textContent = '语音输入'; }
  }

  function toggleVoiceInput() {
    const SpeechRec = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SpeechRec) {
      alert('当前浏览器不支持原生语音识别（建议使用 Chrome / Edge）。');
      return;
    }
    if (isRecording) { stopVoiceInput(); return; }
    recognition = new SpeechRec();
    recognition.lang = 'zh-CN';
    recognition.continuous = true;
    recognition.interimResults = false;
    const vBtn = document.getElementById('np-voice-btn');
    recognition.onstart = function () {
      isRecording = true;
      if (vBtn) { vBtn.classList.add('active-depress'); vBtn.textContent = '停止录音'; }
    };
    recognition.onresult = function (ev) {
      const ta = document.getElementById('np-input');
      if (!ta) return;
      for (let i = ev.resultIndex; i < ev.results.length; i++) {
        if (ev.results[i].isFinal) {
          ta.value = (ta.value ? ta.value + ' ' : '') + ev.results[i][0].transcript;
        }
      }
    };
    recognition.onerror = stopVoiceInput;
    recognition.onend = stopVoiceInput;
    try { recognition.start(); } catch (e) { stopVoiceInput(); }
  }

  function initNotepadDragResize() {
    const win = document.getElementById('notepad-win');
    const handle = document.getElementById('np-drag-handle');
    if (!win || !handle) return;

    handle.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || e.target.closest('button')) return;
      const rect = win.getBoundingClientRect();
      const sx = e.clientX, sy = e.clientY;
      const ol = rect.left, ot = rect.top;
      win.style.right = 'auto';
      win.style.bottom = 'auto';
      win.style.left = Math.round(ol) + 'px';
      win.style.top = Math.round(ot) + 'px';
      win.classList.add('dragging-panel');

      const onMove = function (ev) {
        const nl = Math.max(8, Math.min(window.innerWidth - 220, ol + (ev.clientX - sx)));
        const nt = Math.max(8, Math.min(window.innerHeight - 100, ot + (ev.clientY - sy)));
        win.style.left = Math.round(nl) + 'px';
        win.style.top = Math.round(nt) + 'px';
      };
      const onUp = function () {
        win.classList.remove('dragging-panel');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });

    const resizer = win.querySelector('[data-np-resize]');
    if (resizer) {
      resizer.addEventListener('pointerdown', function (e) {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        const rect = win.getBoundingClientRect();
        const sx = e.clientX, sy = e.clientY;
        win.style.right = 'auto';
        win.style.bottom = 'auto';
        win.style.left = Math.round(rect.left) + 'px';
        win.style.top = Math.round(rect.top) + 'px';
        win.classList.add('dragging-panel');

        const onMove = function (ev) {
          const nw = Math.max(320, Math.min(window.innerWidth - rect.left - 10, rect.width + (ev.clientX - sx)));
          const nh = Math.max(320, Math.min(window.innerHeight - rect.top - 10, rect.height + (ev.clientY - sy)));
          win.style.width = Math.round(nw) + 'px';
          win.style.height = Math.round(nh) + 'px';
        };
        const onUp = function () {
          win.classList.remove('dragging-panel');
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    }
  }

  function initContextMenu() {
    const menu = document.getElementById('note-ctx-menu');
    const quickBtn = document.getElementById('ctx-quick-add');
    const editBtn = document.getElementById('ctx-edit-add');
    if (!menu) return;

    function hideMenu() { menu.classList.remove('open'); }

    document.addEventListener('contextmenu', function (e) {
      if (e.target.closest('input, textarea, #notepad-win')) { hideMenu(); return; }
      const sel = (window.getSelection ? String(window.getSelection()) : '').trim();
      if (!sel) { hideMenu(); return; }
      e.preventDefault();
      pendingClipText = sel;
      menu.style.left = Math.min(e.clientX, window.innerWidth - 220) + 'px';
      menu.style.top = Math.min(e.clientY, window.innerHeight - 90) + 'px';
      menu.classList.add('open');
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('#note-ctx-menu')) hideMenu();
    });

    if (quickBtn) {
      quickBtn.onclick = function () {
        hideMenu();
        if (pendingClipText) addNoteQuick(pendingClipText, 'point', getCurrentSourceContext());
        pendingClipText = '';
      };
    }
    if (editBtn) {
      editBtn.onclick = function () {
        hideMenu();
        openNotepad(pendingClipText, getCurrentSourceContext());
        pendingClipText = '';
      };
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    const searchInp = document.getElementById('np-search');
    if (searchInp) searchInp.oninput = function (e) { searchQuery = e.target.value; renderNotesList(); };
    const ta = document.getElementById('np-input');
    if (ta) {
      ta.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          saveNoteFromComposer();
        }
      });
    }
    initNotepadDragResize();
    initContextMenu();
    updateNotesBadge();
  });

  global.openNotepad = openNotepad;
  global.closeNotepad = closeNotepad;
  global.toggleNotepad = toggleNotepad;
  global.saveNoteFromComposer = saveNoteFromComposer;
  global.copyAllNotesText = copyAllNotesText;
  global.exportNotesMarkdown = exportNotesMarkdown;
  global.toggleVoiceInput = toggleVoiceInput;
  global.updateNotesBadge = updateNotesBadge;
  global.renderNotesList = renderNotesList;
})(window);
