(function () {
  'use strict';

  const { EXERCISES, QUOTES } = window.GratitudeData;
  const { loadState, saveState } = window.GratitudeStorage;

  const $ = (id) => document.getElementById(id);

  let data = loadState();
  let month = new Date().getMonth();
  let year = new Date().getFullYear();
  let editing = null;
  let reading = null;
  let quoteIndex = 0;

  function todayKey() {
    const d = new Date();
    return (
      d.getFullYear() +
      '-' +
      String(d.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(d.getDate()).padStart(2, '0')
    );
  }

  function parseDateKey(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function toUtcDayMs(str) {
    const [y, m, d] = str.split('-').map(Number);
    return Date.UTC(y, m - 1, d);
  }

  function formatDate(str) {
    return parseDateKey(str).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function splitPoints(body) {
    return String(body || '')
      .split(/(?:\r?\n|\\n)+/)
      .map((line) => line.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, '').trim())
      .filter(Boolean);
  }

  function generateId() {
    return String(Date.now()) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function getTodayExercise(dateStr) {
    const dayIndex = Math.floor(toUtcDayMs(dateStr) / 86400000);
    return EXERCISES[dayIndex % EXERCISES.length];
  }

  function calculateStreak(todayStr) {
    const dates = Object.keys(data.days)
      .filter((key) => /^\d{4}-\d{2}-\d{2}$/.test(key) && Boolean(data.days[key]?.completed))
      .sort();

    let best = 0;
    let run = 0;
    let prevMs = null;

    dates.forEach((dateStr) => {
      const ms = toUtcDayMs(dateStr);
      run = prevMs !== null && ms - prevMs === 86400000 ? run + 1 : 1;
      best = Math.max(best, run);
      prevMs = ms;
    });

    const cur = parseDateKey(todayStr);
    if (!data.days[todayStr]?.completed) {
      cur.setDate(cur.getDate() - 1);
    }

    let current = 0;
    while (true) {
      const key =
        cur.getFullYear() +
        '-' +
        String(cur.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(cur.getDate()).padStart(2, '0');
      if (!data.days[key]?.completed) break;
      current++;
      cur.setDate(cur.getDate() - 1);
    }

    return { dates, best, current };
  }

  function buildCalendarHtml(refDate, todayStr) {
    const y = refDate.getFullYear();
    const m = refDate.getMonth();
    const firstWeekday = new Date(y, m, 1).getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();

    let html =
      '<div class="cal">' +
      ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
        .map((dayName) => '<small class="muted">' + dayName + '</small>')
        .join('');

    for (let i = 0; i < firstWeekday; i++) {
      html += '<span></span>';
    }

    for (let dayNum = 1; dayNum <= daysInMonth; dayNum++) {
      const dateStr =
        y + '-' + String(m + 1).padStart(2, '0') + '-' + String(dayNum).padStart(2, '0');
      const isDone = Boolean(data.days[dateStr]?.completed);
      const isToday = dateStr === todayStr;
      const cls = ['day', isDone ? 'done' : '', isToday ? 'today' : '']
        .filter(Boolean)
        .join(' ');
      const title = formatDate(dateStr) + (isDone ? ' · Practised' : '');
      html += '<div class="' + cls + '" title="' + escapeHtml(title) + '">' + dayNum + '</div>';
    }

    return html + '</div>';
  }

  function renderQuote() {
    const q = QUOTES[quoteIndex % QUOTES.length];
    $('quote-source').textContent = q.book + ' · ' + q.kind;
    $('quote').textContent = '“' + q.text + '”';
    $('quote-note').textContent = q.note;
  }

  function renderPracticeState() {
    const t = todayKey();
    const ex = getTodayExercise(t);
    $('today-label').textContent = new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    $('journal-date').textContent = formatDate(t);
    $('category').textContent = ex[0];
    $('exercise-title').textContent = ex[1];
    $('exercise-desc').textContent = ex[2];
    $('exercise-prompt').textContent = ex[3];

    const feedbackEl = $('practice-feedback');
    if (data.days[t]?.completed) {
      $('practice-answer').value = data.days[t].answer || '';
      $('complete').disabled = true;
      $('complete').textContent = 'Practice completed ✓';
      feedbackEl.classList.remove('is-warning');
      feedbackEl.textContent = 'Beautiful! You have shown up for yourself today. 💜';
    } else {
      $('complete').disabled = false;
      $('complete').textContent = "Complete today's practice ✓";
      if (!feedbackEl.classList.contains('is-warning')) {
        feedbackEl.textContent = '';
      }
    }
  }

  function render() {
    const t = todayKey();
    const st = calculateStreak(t);

    $('streak').textContent = st.current;
    $('best').textContent = st.best;
    $('total').textContent = st.dates.length;

    $('mini-calendar').innerHTML = buildCalendarHtml(new Date(), t);
    $('month-title').textContent = new Date(year, month, 1).toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric'
    });
    $('full-calendar').innerHTML = buildCalendarHtml(new Date(year, month, 1), t);

    const monthPrefix = year + '-' + String(month + 1).padStart(2, '0') + '-';
    $('month-count').textContent = Object.keys(data.days).filter(
      (key) => key.startsWith(monthPrefix) && Boolean(data.days[key]?.completed)
    ).length;

    const elapsed = st.dates.length
      ? Math.max(1, Math.floor((toUtcDayMs(t) - toUtcDayMs(st.dates[0])) / 86400000) + 1)
      : 0;
    $('consistency').textContent = elapsed
      ? Math.min(100, Math.round((st.dates.length / elapsed) * 100)) + '%'
      : '0%';

    renderQuote();

    $('quote-library').innerHTML = QUOTES.map(
      (q) =>
        '<article class="quote-tile">' +
        '<span class="tag">' + escapeHtml(q.book) + '</span>' +
        '<p>' + escapeHtml(q.text) + '</p>' +
        '<small class="muted">' + escapeHtml(q.kind) + ' · ' + escapeHtml(q.note) + '</small>' +
        '</article>'
    ).join('');

    renderPracticeState();
  }

  function renderEntries() {
    const query = $('journal-search').value.trim().toLowerCase();
    const filter = $('journal-filter').value;
    const sort = $('journal-sort').value;
    const now = new Date();

    const list = data.entries.filter((entry) => {
      const text = ((entry.title || '') + ' ' + (entry.body || '')).toLowerCase();
      if (query && !text.includes(query)) return false;

      if (filter !== 'all' && entry.date) {
        const d = parseDateKey(entry.date);
        if (filter === 'month' && (d.getMonth() !== now.getMonth() || d.getFullYear() !== now.getFullYear())) {
          return false;
        }
        if (filter === 'year' && d.getFullYear() !== now.getFullYear()) {
          return false;
        }
      }
      return true;
    });

    list.sort((a, b) => {
      const aKey = a.created || a.date || '';
      const bKey = b.created || b.date || '';
      return sort === 'newest' ? bKey.localeCompare(aKey) : aKey.localeCompare(bKey);
    });

    const isFiltered = Boolean(query) || filter !== 'all';
    if (isFiltered) {
      $('entry-count').textContent = list.length + ' of ' + data.entries.length + ' topics';
    } else {
      $('entry-count').textContent =
        data.entries.length + (data.entries.length === 1 ? ' topic' : ' topics');
    }

    const noResultsEl = $('no-results');
    if (list.length === 0) {
      noResultsEl.textContent =
        data.entries.length === 0
          ? 'No gratitude topics saved yet. Create your first gratitude list above.'
          : 'No journal entries match that search. Try another word or date filter.';
      noResultsEl.classList.remove('hidden');
    } else {
      noResultsEl.classList.add('hidden');
    }

    $('entries').innerHTML = list
      .map((entry) => {
        const points = splitPoints(entry.body);
        const dateLabel = entry.date ? formatDate(entry.date) : '';
        return (
          '<article class="entry list">' +
          '<div class="entry-date">' + escapeHtml(dateLabel) + '</div>' +
          '<div>' +
          '<div class="entry-title">' + escapeHtml(entry.title || 'A gratitude topic') + '</div>' +
          '<ul class="entry-points-preview">' +
          points.slice(0, 4).map((pt) => '<li>' + escapeHtml(pt) + '</li>').join('') +
          '</ul>' +
          (points.length > 4
            ? '<small class="muted">+' + (points.length - 4) + ' more points</small>'
            : '') +
          '<div class="entry-actions">' +
          '<button type="button" class="btn soft" data-open="' + escapeHtml(entry.id) + '">Read full list ↗</button>' +
          '<button type="button" class="btn outline" data-edit="' + escapeHtml(entry.id) + '">Edit</button>' +
          '<button type="button" class="btn outline" data-del="' + escapeHtml(entry.id) + '">Delete</button>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renumberPoints() {
    const inputs = [...$('gratitude-points').querySelectorAll('.gratitude-point')];
    inputs.forEach((input, idx) => {
      const num = idx + 1;
      input.placeholder = 'Gratitude point ' + num;
      input.setAttribute('aria-label', 'Gratitude point ' + num);
    });
  }

  function addPoint(value = '') {
    const wrap = document.createElement('div');
    wrap.className = 'row point-row';

    const count = $('gratitude-points').children.length + 1;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'gratitude-point';
    input.placeholder = 'Gratitude point ' + count;
    input.value = value;
    input.setAttribute('aria-label', 'Gratitude point ' + count);

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'btn outline point-remove';
    removeBtn.textContent = '✕';
    removeBtn.title = 'Remove this point';
    removeBtn.setAttribute('aria-label', 'Remove gratitude point ' + count);
    removeBtn.onclick = () => {
      wrap.remove();
      renumberPoints();
    };

    wrap.append(input, removeBtn);
    $('gratitude-points').append(wrap);
  }

  function getPoints() {
    return [...$('gratitude-points').querySelectorAll('.gratitude-point')]
      .map((input) => input.value.trim())
      .filter(Boolean);
  }

  function resetEditor() {
    editing = null;
    $('editor-heading').textContent = 'Create a gratitude topic';
    $('save-entry').textContent = 'Save gratitude list ✨';
    $('cancel-edit').style.display = 'none';
    $('journal-title').value = '';
    $('gratitude-points').innerHTML = '';
    addPoint();
  }

  function setJournalFeedback(message, isWarning = false) {
    const el = $('journal-feedback');
    el.classList.toggle('is-warning', isWarning);
    el.textContent = message;
  }

  function editEntry(id) {
    const entry = data.entries.find((x) => x.id === id);
    if (!entry) return;

    editing = id;
    setJournalFeedback('');
    $('editor-heading').textContent = 'Edit gratitude topic';
    $('save-entry').textContent = 'Update gratitude list';
    $('cancel-edit').style.display = 'inline-block';
    $('journal-title').value = entry.title || '';
    $('gratitude-points').innerHTML = '';

    const points = splitPoints(entry.body);
    (points.length ? points : ['']).forEach((pt) => addPoint(pt));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeReader() {
    $('reader').classList.add('hidden');
    reading = null;
  }

  function openEntry(id) {
    const entry = data.entries.find((x) => x.id === id);
    if (!entry) return;

    reading = id;
    $('reader-title').textContent = entry.title || 'A moment of gratitude';
    $('reader-date').textContent = entry.date ? formatDate(entry.date) : '';
    $('reader-body').innerHTML = splitPoints(entry.body)
      .map((pt) => '<li>' + escapeHtml(pt) + '</li>')
      .join('');
    $('reader').classList.remove('hidden');
  }

  function deleteEntry(id) {
    if (!window.confirm('Delete this journal entry permanently?')) return;
    data.entries = data.entries.filter((x) => x.id !== id);
    saveState(data);

    if (reading === id) {
      closeReader();
    }
    if (editing === id) {
      resetEditor();
      setJournalFeedback('');
    }
    renderEntries();
    render();
  }

  function navigateTo(pageName) {
    ['home', 'practice', 'journal', 'calendar', 'quotes'].forEach((sectionId) => {
      $(sectionId).classList.toggle('hidden', sectionId !== pageName);
    });

    document.querySelectorAll('.nav button[data-page]').forEach((btn) => {
      const isActive = btn.dataset.page === pageName;
      btn.classList.toggle('active', isActive);
      if (isActive) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    render();
    if (pageName === 'journal') {
      renderEntries();
    }
  }

  // Expose page() globally to preserve compatibility with any external calls.
  window.page = navigateTo;

  // Navigation bindings
  document.querySelectorAll('.nav button[data-page]').forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });

  document.querySelectorAll('[data-nav-target]').forEach((btn) => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.navTarget));
  });

  // Daily practice handlers
  $('complete').addEventListener('click', () => {
    const t = todayKey();
    const answer = $('practice-answer').value.trim();
    const feedbackEl = $('practice-feedback');

    if (!answer) {
      feedbackEl.classList.add('is-warning');
      feedbackEl.textContent = 'Please write what you are grateful for today before completing your practice.';
      $('practice-answer').focus();
      return;
    }

    const ex = getTodayExercise(t);
    data.days[t] = {
      completed: true,
      answer,
      exercise: ex[1],
      completedAt: new Date().toISOString()
    };

    if (saveState(data)) {
      feedbackEl.classList.remove('is-warning');
      feedbackEl.textContent = 'Beautiful! You have shown up for yourself today. 💜';
      render();
    }
  });

  $('practice-answer').addEventListener('input', () => {
    const t = todayKey();
    if (data.days[t]?.completed) {
      data.days[t].answer = $('practice-answer').value;
      saveState(data);
    }
  });

  // Quotes
  $('next-quote').addEventListener('click', () => {
    quoteIndex = (quoteIndex + 1) % QUOTES.length;
    renderQuote();
  });

  // Journal editor & list handlers
  $('add-point').addEventListener('click', () => addPoint());

  $('new-entry').addEventListener('click', () => {
    resetEditor();
    setJournalFeedback('');
    $('journal-title').focus();
    $('journal-title').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  $('save-entry').addEventListener('click', () => {
    const title = $('journal-title').value.trim();
    const points = getPoints();

    if (!title) {
      setJournalFeedback('Please give this gratitude list a topic or title.', true);
      $('journal-title').focus();
      return;
    }

    if (!points.length) {
      setJournalFeedback('Add at least one gratitude point before saving.', true);
      return;
    }

    const body = points.map((pt) => '• ' + pt).join('\n');

    if (editing) {
      const entry = data.entries.find((x) => x.id === editing);
      if (entry) {
        entry.title = title;
        entry.body = body;
        entry.updated = new Date().toISOString();
      }
      setJournalFeedback('Your gratitude list has been updated. ✨');
    } else {
      data.entries.push({
        id: generateId(),
        date: todayKey(),
        created: new Date().toISOString(),
        title,
        body
      });
      setJournalFeedback('Your gratitude list has been saved. ✨');
    }

    saveState(data);
    resetEditor();
    renderEntries();
    render();
  });

  $('cancel-edit').addEventListener('click', () => {
    resetEditor();
    setJournalFeedback('');
  });

  $('entries').addEventListener('click', (event) => {
    const btn = event.target.closest('button');
    if (!btn) return;
    if (btn.dataset.open) openEntry(btn.dataset.open);
    if (btn.dataset.edit) editEntry(btn.dataset.edit);
    if (btn.dataset.del) deleteEntry(btn.dataset.del);
  });

  $('journal-search').addEventListener('input', renderEntries);
  $('journal-filter').addEventListener('change', renderEntries);
  $('journal-sort').addEventListener('change', renderEntries);

  // Reader modal handlers
  $('reader').addEventListener('click', (event) => {
    if (event.target === $('reader')) closeReader();
  });
  $('close-reader').addEventListener('click', closeReader);
  $('reader-edit').addEventListener('click', () => {
    const id = reading;
    closeReader();
    editEntry(id);
  });
  $('reader-delete').addEventListener('click', () => {
    if (reading) deleteEntry(reading);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('reader').classList.contains('hidden')) {
      closeReader();
    }
  });

  // Calendar navigation
  $('prev').addEventListener('click', () => {
    month--;
    if (month < 0) {
      month = 11;
      year--;
    }
    render();
  });

  $('next').addEventListener('click', () => {
    month++;
    if (month > 11) {
      month = 0;
      year++;
    }
    render();
  });

  // Register offline Service Worker when served over HTTP(S)
  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./service-worker.js').catch((err) => {
        console.warn('Service worker registration failed:', err);
      });
    });
  }

  resetEditor();
  render();
  renderEntries();
})();
