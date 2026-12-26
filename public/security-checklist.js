// Client-side logic for /tools/security-checklist/. Static file served from 'self' (CSP script-src 'self'); Astro would inline a bundled script, which the CSP blocks.
// No network requests, no cookies, no storage: state lives only in the checkboxes.
  const root = document.querySelector('[data-checklist]');
  if (root) {
    const total = Number(root.dataset.total ?? '12');
    const boxes = Array.from(root.querySelectorAll('input[data-check]'));
    const items = Array.from(root.querySelectorAll('[data-item]'));
    const doneEl = root.querySelector('[data-done]')
    const pctEl = root.querySelector('[data-pct]')
    const bar = root.querySelector('[data-bar]')
    const fill = root.querySelector('[data-bar-fill]')
    const tierEl = root.querySelector('[data-tier]')
    const nextList = root.querySelector('[data-next-list]')
    const complete = root.querySelector('[data-complete]')
    const status = root.querySelector('[data-status]')
    const resetBtn = root.querySelector('[data-reset]')
    const copyBtn = root.querySelector('[data-copy]')
    const form = root.querySelector('[data-form]')
    const PAGE_URL = 'https://proofsift.com/tools/security-checklist/';

    const tierFor = (done) => {
      if (done >= 10) return 'Hardened';
      if (done >= 6) return 'Solid baseline';
      if (done >= 3) return 'Building baseline';
      return 'Getting started';
    };
    const isChecked = (item) => !!item.querySelector('input[data-check]')?.checked;
    const impactOf = (item) => (item.dataset.impact === 'high' ? 'high' : 'medium');
    const labelOf = (item) => item.querySelector('.sc-label-text')?.textContent?.trim() ?? '';
    const guidesOf = (item) =>
      Array.from(item.querySelectorAll('a[data-guide]')).map((a) => ({ href: a.getAttribute('href') ?? '', text: a.textContent?.trim() ?? '' }));

    // Stable sort: high impact first, original checklist order within each impact level.
    const remaining = () => {
      const open = items.filter((it) => !isChecked(it));
      return [...open.filter((it) => impactOf(it) === 'high'), ...open.filter((it) => impactOf(it) === 'medium')];
    };

    const renderNext = () => {
      const open = remaining();
      nextList.replaceChildren();
      for (const it of open) {
        const li = document.createElement('li');
        li.className = 'sc-next-item';
        li.dataset.nextId = it.dataset.id ?? '';
        li.dataset.impact = impactOf(it);

        const tag = document.createElement('span');
        tag.className = 'sc-tag sc-tag-' + impactOf(it);
        tag.textContent = impactOf(it) === 'high' ? 'High impact' : 'Medium impact';
        li.appendChild(tag);

        const action = document.createElement('span');
        action.className = 'sc-next-action';
        action.textContent = it.dataset.action ?? labelOf(it);
        li.appendChild(action);

        const guides = guidesOf(it);
        if (guides.length) {
          const p = document.createElement('span');
          p.className = 'sc-guides';
          p.appendChild(document.createTextNode(guides.length > 1 ? 'Guides: ' : 'Guide: '));
          guides.forEach((g, i) => {
            if (i > 0) p.appendChild(document.createTextNode(' · '));
            const a = document.createElement('a');
            a.setAttribute('href', g.href);
            a.textContent = g.text;
            p.appendChild(a);
          });
          li.appendChild(p);
        }
        nextList.appendChild(li);
      }
      nextList.hidden = open.length === 0;
      complete.hidden = open.length !== 0;
    };

    const render = () => {
      const done = boxes.filter((b) => b.checked).length;
      const pct = Math.round((done / total) * 100);
      doneEl.textContent = String(done);
      pctEl.textContent = String(pct);
      bar.setAttribute('aria-valuenow', String(done));
      bar.setAttribute('aria-valuetext', done + ' of ' + total + ' completed');
      fill.style.width = pct + '%';
      tierEl.textContent = tierFor(done);
      for (const it of items) it.classList.toggle('is-done', isChecked(it));
      renderNext();
    };

    let statusTimer;
    const announce = (msg) => {
      status.textContent = msg;
      if (statusTimer) window.clearTimeout(statusTimer);
      statusTimer = window.setTimeout(() => { status.textContent = ''; }, 4000);
    };

    form.addEventListener('change', (e) => {
      if (e.target instanceof Element && e.target.matches('input[data-check]')) render();
    });
    form.addEventListener('submit', (e) => e.preventDefault());

    resetBtn.addEventListener('click', () => {
      for (const b of boxes) b.checked = false;
      render();
      announce('Checklist reset. 0 of ' + total + ' completed.');
      boxes[0]?.focus();
    });

    const buildSummary = () => {
      const done = boxes.filter((b) => b.checked).length;
      const pct = Math.round((done / total) * 100);
      const lines = [];
      lines.push('ProofSift Personal Security & Privacy Checklist');
      lines.push('Score: ' + done + ' of ' + total + ' completed (' + pct + '%) - Status: ' + tierFor(done));
      lines.push('');
      lines.push('Completed:');
      const completed = items.filter(isChecked);
      if (completed.length === 0) lines.push('- None yet');
      for (const it of completed) lines.push('- ' + labelOf(it));
      lines.push('');
      const open = remaining();
      lines.push('Prioritized next steps:');
      if (open.length === 0) lines.push('- All steps checked');
      open.forEach((it, i) => {
        const guides = guidesOf(it).map((g) => 'https://proofsift.com' + g.href);
        lines.push(i + 1 + '. [' + (impactOf(it) === 'high' ? 'High impact' : 'Medium impact') + '] ' + (it.dataset.action ?? labelOf(it)) + (guides.length ? ' (' + guides.join(', ') + ')' : ''));
      });
      lines.push('');
      lines.push(PAGE_URL);
      return lines.join('\n');
    };

    const fallbackCopy = (text) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.className = 'sc-copy-helper';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = Reflect.get(document, 'execCommand').call(document, 'copy') === true; } catch { ok = false; }
      ta.remove();
      return ok;
    };

    copyBtn.addEventListener('click', async () => {
      const text = buildSummary();
      let ok = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          ok = true;
        }
      } catch { ok = false; }
      if (!ok) ok = fallbackCopy(text);
      if (ok) {
        copyBtn.textContent = 'Copied';
        announce('Summary copied to clipboard.');
        window.setTimeout(() => { copyBtn.textContent = 'Copy summary'; }, 2000);
      } else {
        announce('Could not copy automatically. Please copy the summary manually.');
      }
    });

    render();
  }
