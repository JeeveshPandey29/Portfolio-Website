/**
 * GenAI Lab — JavaScript
 * Handles: theme sync, mobile menu, reading progress,
 *          back-to-top, TOC, copy-code, search, filters
 */

/* =============================================
   1. THEME TOGGLE (mirrors script.js pattern)
   ============================================= */
function setupThemeToggle() {
  const buttons = document.querySelectorAll('#theme-toggle, #theme-toggle-mobile');
  const stored  = localStorage.getItem('theme') || 'light';
  if (stored === 'dark') document.body.classList.add('dark-theme');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      const current = document.body.classList.contains('dark-theme') ? 'dark' : 'light';
      localStorage.setItem('theme', current);
    });
  });
}

/* =============================================
   2. MOBILE MENU
   ============================================= */
function setupMobileMenu() {
  const toggle    = document.getElementById('menu-toggle');
  const menu      = document.getElementById('mobile-menu');
  const menuIcon  = document.querySelector('.menu-icon');
  const closeIcon = document.querySelector('.close-icon');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('hidden');
      menuIcon  && menuIcon.classList.toggle('hidden');
      closeIcon && closeIcon.classList.toggle('hidden');
    });
  }
}

/* =============================================
   3. READING PROGRESS BAR
   ============================================= */
function setupReadingProgress() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled   = window.scrollY;
    const pct        = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
    bar.style.width  = Math.min(pct, 100) + '%';
  }, { passive: true });
}

/* =============================================
   4. BACK TO TOP
   ============================================= */
function setupBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =============================================
   5. TABLE OF CONTENTS — auto-generate + highlight
   ============================================= */
function setupTOC() {
  const tocList  = document.getElementById('toc-list');
  const content  = document.getElementById('article-body');
  if (!tocList || !content) return;

  const headings = content.querySelectorAll('h2, h3');
  if (headings.length === 0) return;

  headings.forEach((h, i) => {
    if (!h.id) h.id = 'heading-' + i;
    const li  = document.createElement('li');
    li.className = h.tagName === 'H3' ? 'toc-h3' : '';
    const a   = document.createElement('a');
    a.href    = '#' + h.id;
    a.textContent = h.textContent;
    a.addEventListener('click', e => {
      e.preventDefault();
      document.getElementById(h.id).scrollIntoView({ behavior: 'smooth' });
    });
    li.appendChild(a);
    tocList.appendChild(li);
  });

  // Highlight active heading on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const link = tocList.querySelector('a[href="#' + entry.target.id + '"]');
      if (link) link.classList.toggle('toc-active', entry.isIntersecting);
    });
  }, { rootMargin: '0px 0px -70% 0px', threshold: 0 });

  headings.forEach(h => observer.observe(h));
}

/* =============================================
   6. COPY CODE BUTTONS
   ============================================= */
function setupCopyCode() {
  document.querySelectorAll('.btn-copy-code').forEach(btn => {
    btn.addEventListener('click', async () => {
      const wrapper = btn.closest('.code-block-wrapper');
      const pre     = wrapper ? wrapper.querySelector('pre') : null;
      if (!pre) return;

      const text = pre.textContent || '';
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = '✓ Copied';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy';
          btn.classList.remove('copied');
        }, 2000);
      } catch {
        btn.textContent = 'Error';
      }
    });
  });
}

/* =============================================
   7. BLOG / DOC SEARCH
   ============================================= */
function setupSearch() {
  const input    = document.getElementById('search-input');
  const cards    = document.querySelectorAll('[data-searchable]');
  const noResult = document.getElementById('no-results');
  if (!input || cards.length === 0) return;

  function filterCards() {
    const query = input.value.trim().toLowerCase();
    const liveCards = document.querySelectorAll('[data-searchable]');
    let visible = 0;

    liveCards.forEach(card => {
      const text = (card.getAttribute('data-searchable') || card.textContent).toLowerCase();
      const show = !query || text.includes(query);
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    if (noResult) noResult.classList.toggle('visible', visible === 0);
  }

  input.addEventListener('input', filterCards);
}

/* =============================================
   8. TAG / CATEGORY FILTER
   ============================================= */
function setupTagFilter() {
  const filterBtns = document.querySelectorAll('.btn-tag-filter');
  const cards      = document.querySelectorAll('[data-tags]');
  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const tag = btn.getAttribute('data-tag');
      const liveCards = document.querySelectorAll('[data-tags]');
      liveCards.forEach(card => {
        if (tag === 'all') {
          card.style.display = '';
        } else {
          const tags = (card.getAttribute('data-tags') || '').split(',').map(t => t.trim());
          card.style.display = tags.includes(tag) ? '' : 'none';
        }
      });
    });
  });
}

/* =============================================
   9. MARKDOWN QUALITY CHECKER (JS Demo)
   ============================================= */
function setupQualityChecker() {
  const runBtn    = document.getElementById('run-checker');
  const textarea  = document.getElementById('checker-input');
  const resultsEl = document.getElementById('checker-results');
  if (!runBtn || !textarea || !resultsEl) return;

  runBtn.addEventListener('click', () => {
    const md = textarea.value;
    const issues = lintMarkdown(md);
    renderCheckerResults(issues, resultsEl);
  });
}

function lintMarkdown(md) {
  const issues = [];
  const lines  = md.split('\n');

  // 1. Check for H1 (should have exactly one)
  const h1s = lines.filter(l => /^#\s/.test(l));
  if (h1s.length === 0) issues.push({ level: 'error',   msg: 'Missing H1 title. Every document needs a top-level heading.' });
  if (h1s.length > 1)   issues.push({ level: 'warning', msg: `Found ${h1s.length} H1 headings. Use only one H1 per document.` });

  // 2. Heading hierarchy
  let prevLevel = 0;
  lines.forEach((line, i) => {
    const m = line.match(/^(#{1,6})\s/);
    if (m) {
      const level = m[1].length;
      if (level > prevLevel + 1 && prevLevel !== 0) {
        issues.push({ level: 'warning', msg: `Line ${i+1}: Heading jumps from H${prevLevel} to H${level}. Avoid skipping heading levels.` });
      }
      prevLevel = level;
    }
  });

  // 3. Long sentences (>35 words)
  lines.forEach((line, i) => {
    if (line.startsWith('#') || line.startsWith('```') || line.startsWith('|')) return;
    const words = line.trim().split(/\s+/).filter(Boolean);
    if (words.length > 35) {
      issues.push({ level: 'warning', msg: `Line ${i+1}: Long sentence (~${words.length} words). Consider splitting for readability.` });
    }
  });

  // 4. Passive voice signals
  const passivePatterns = /\b(is being|was being|were being|has been|have been|had been|will be|would be|is done|was done|are done|were done)\b/i;
  lines.forEach((line, i) => {
    if (passivePatterns.test(line)) {
      issues.push({ level: 'info', msg: `Line ${i+1}: Possible passive voice detected. Prefer active voice.` });
    }
  });

  // 5. Missing Prerequisites section
  if (md.length > 200 && !/prerequisite/i.test(md)) {
    issues.push({ level: 'warning', msg: 'No "Prerequisites" section found. Technical guides should state requirements upfront.' });
  }

  // 6. Missing code blocks for commands
  if (/\$\s|npm |pip |curl |git /.test(md) && !md.includes('```')) {
    issues.push({ level: 'warning', msg: 'Commands detected outside code blocks. Wrap CLI commands in fenced code blocks.' });
  }

  // 7. Duplicate headings
  const headings = lines.filter(l => /^#{1,6}\s/.test(l)).map(l => l.replace(/^#+\s/, '').toLowerCase().trim());
  const dupes    = headings.filter((h, i) => headings.indexOf(h) !== i);
  if (dupes.length > 0) {
    issues.push({ level: 'error', msg: `Duplicate headings found: "${dupes[0]}". Each heading must be unique.` });
  }

  // 8. Very short document
  const wordCount = md.split(/\s+/).filter(Boolean).length;
  if (wordCount < 50 && md.trim().length > 0) {
    issues.push({ level: 'info', msg: `Document is very short (${wordCount} words). Technical docs typically need more detail.` });
  }

  // 9. All good check
  if (issues.length === 0 && md.trim().length > 0) {
    issues.push({ level: 'success', msg: 'No major issues found. Document passes basic quality checks.' });
  }

  if (md.trim().length === 0) {
    issues.push({ level: 'info', msg: 'Enter some Markdown content above to run the quality check.' });
  }

  return issues;
}

function renderCheckerResults(issues, container) {
  container.textContent = '';
  const icons = { error: '✕', warning: '⚠', success: '✓', info: 'ℹ' };
  issues.forEach(issue => {
    const div = document.createElement('div');
    div.className = 'checker-result-item ' + issue.level;

    const iconSpan = document.createElement('span');
    iconSpan.style.fontWeight = '700';
    iconSpan.style.flexShrink = '0';
    iconSpan.textContent = icons[issue.level] || 'ℹ';

    const msgSpan = document.createElement('span');
    msgSpan.textContent = issue.msg;

    div.appendChild(iconSpan);
    div.appendChild(msgSpan);
    container.appendChild(div);
  });
}

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof feather !== 'undefined') feather.replace();

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  setupThemeToggle();
  setupMobileMenu();
  setupReadingProgress();
  setupBackToTop();
  setupTOC();
  setupCopyCode();
  setupSearch();
  setupTagFilter();
  setupQualityChecker();
});
