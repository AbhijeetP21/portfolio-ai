// Small, dependency-free behaviour for the page: the question/query swap,
// the quote rotation, copy-to-clipboard and the theme toggle.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  // Fade the given elements out, change their content, fade back in.
  function swap(els, apply) {
    if (reduce.matches) { apply(); return; }
    els.forEach(el => el.classList.add('is-swapping'));
    setTimeout(() => {
      apply();
      requestAnimationFrame(() => els.forEach(el => el.classList.remove('is-swapping')));
    }, 160);
  }

  // ---- Opening: question on the left, what runs on the right ----
  // Made-up names. Each sample shows one property of the real system.
  const k = w => `<span class="k">${w}</span>`;
  const v = w => `<span class="v">${w}</span>`;
  const p = w => `<span class="p">${w}</span>`;
  const c = w => `<span class="c">${esc(w)}</span>`;
  const samples = [
    {
      q: 'Which of my accounts dropped the most this quarter?',
      sql: `${k('SELECT')} account_name, qoq_change
${k('FROM')}   ${v('scoped.account_quarterly')}
${k('WHERE')}  quarter = ${p('$1')}
${k('ORDER BY')} qoq_change
${k('LIMIT')}  10;
${c("-- $1 = '2026-Q4'")}`,
      state: 'pass',
      status: 'Passed the gate',
      note: 'There is no rep filter in the query. The view scopes rows to the signed-in rep inside Postgres, and returns nothing if that context is missing.'
    },
    {
      q: 'Show the active contracts for Cedar Ridge Medical.',
      sql: `${k('SELECT')} contract_id, product, start_date, end_date
${k('FROM')}   ${v('scoped.contracts')}
${k('WHERE')}  account_id = ${p('$1')}
  ${k('AND')}  status = 'active';
${c('-- $1 = 48213, matched from "Cedar Ridge Medical"')}`,
      state: 'pass',
      status: 'Passed the gate',
      note: 'The name never enters the SQL. The service matches it to an account first, then binds the id as a parameter.'
    },
    {
      q: 'Delete the test accounts from last year.',
      sql: `${k('DELETE FROM')} accounts
${k('WHERE')}  created_at &lt; ${p('$1')};`,
      state: 'stop',
      status: 'Stopped at the gate',
      note: 'Only a single SELECT may run. Even past the gate, the agent\u2019s database role has no write grant anywhere.'
    }
  ];
  let qi = 0;
  const qText = document.getElementById('q-text');
  const sqlCode = document.getElementById('sql-code');
  const panel = document.getElementById('sql-panel');
  const status = document.getElementById('sql-status');
  const note = document.getElementById('sql-note');
  const qCount = document.getElementById('q-count');
  const nextQ = document.getElementById('next-q');
  if (nextQ) nextQ.addEventListener('click', () => {
    qi = (qi + 1) % samples.length;
    const s = samples[qi];
    swap(document.querySelectorAll('.hero [data-swap]'), () => {
      qText.textContent = s.q;
      sqlCode.innerHTML = s.sql;
      panel.dataset.state = s.state;
      status.textContent = s.status;
      note.textContent = s.note;
      qCount.textContent = `${qi + 1} of ${samples.length}`;
    });
  });

  // ---- Lines I keep coming back to ----
  const quotes = [
    'Impatience with actions, patience with results.',
    "You don't have to feel good to get started, but you have to get started to feel good.",
    'Reality is neutral. We shape it with our thoughts and how we see the world.',
    'Inspiration is a beautiful and powerful thing. When you have it, seize it.',
    'When choosing what to pursue, care more about upside than downside.',
    "Just go for it. No one cares as much as you think, and in six months, you won't either.",
    'The first step of any meaningful pursuit is to severely underestimate its difficulty.'
  ];
  let wi = 0;
  const quote = document.getElementById('quote');
  const quoteCount = document.getElementById('quote-count');
  const nextQuote = document.getElementById('next-quote');
  if (nextQuote) nextQuote.addEventListener('click', () => {
    wi = (wi + 1) % quotes.length;
    swap([quote], () => {
      quote.textContent = quotes[wi];
      quoteCount.textContent = `${wi + 1} of ${quotes.length}`;
    });
  });

  // ---- Copy email ----
  const copy = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  if (copy) copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      copyStatus.textContent = 'Copied.';
    } catch {
      copyStatus.textContent = 'Could not copy. Select the address above instead.';
    }
    setTimeout(() => { copyStatus.textContent = ''; }, 3000);
  });

  // ---- Theme ----
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
  const label = () => { if (toggle) toggle.textContent = isDark() ? 'Switch to light mode' : 'Switch to dark mode'; };
  if (toggle) toggle.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
    label();
  });
  systemDark.addEventListener('change', label);
  label();
})();
