(function () {
  const P = window.PROFILE, D = window.PROJECTS.filter(p => p.published !== false);
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- helpers ---------- */
  const glow = $('#glow');
  if (glow) addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });

  function countUp(el) {
    const t = el.textContent, m = t.match(/-?\d[\d,]*\.?\d*/);
    if (!m || still) return;
    const num = parseFloat(m[0].replace(/,/g, '')), dec = (m[0].split('.')[1] || '').length, comma = m[0].includes(',');
    const pre = t.slice(0, m.index), suf = t.slice(m.index + m[0].length), t0 = performance.now(), dur = 1300;
    const fmt = v => comma ? v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec);
    (function tick(now) {
      const k = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - k, 4);
      el.textContent = pre + fmt(num * e) + suf;
      if (k < 1) requestAnimationFrame(tick);
    })(t0);
  }
  const nio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); nio.unobserve(e.target); } }), { threshold: .6 });

  // real screenshot if provided, otherwise a neutral placeholder (screenshots are never recoloured)
  const media = p => p.image
    ? `<span class="media"><img src="${esc(p.image)}" alt="${esc(p.title)} — dashboard preview" loading="lazy"></span>`
    : `<span class="media"><span class="ph"><span class="k">${esc(p.kicker)}</span><span class="c">${esc(p.title)}</span></span></span>`;

  const linkLabel = l => l.type === 'github' ? 'GitHub' : l.type === 'dashboard' ? 'Live Dashboard' : (l.label || 'Link');
  const order = { github: 0, dashboard: 1, other: 2 };
  const buttons = p => [`<a class="btn sm primary" href="project.html?id=${p.id}">Case Study</a>`]
    .concat([...p.links].sort((a, b) => order[a.type] - order[b.type]).map(l => l.url && l.url !== '#'
      ? `<a class="btn sm ghost" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(linkLabel(l))} ↗</a>`
      : '')).join('');

  document.querySelectorAll('[data-github]').forEach(a => a.href = P.links.github);
  document.querySelectorAll('[data-linkedin]').forEach(a => a.href = P.links.linkedin);
  document.querySelectorAll('[data-telegram]').forEach(a => a.href = P.links.telegram);
  const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- HOME ---------- */
  const grid = $('#grid');
  if (grid) {
    $('#who-name').textContent = P.name; $('#who-role').textContent = P.role;
    $('#tagline').textContent = P.tagline;
    $('#skills').innerHTML = [P.skills.slice(0,6),P.skills.slice(6)].map(row => `<div class="chip-row">${row.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</div>`).join('');
    $('#cta').firstElementChild.insertAdjacentHTML('afterend', P.cv ? `<a class="btn ghost" href="${esc(P.cv)}" download>↓ Download CV</a>` : `<span class="btn ghost off" aria-disabled="true" title="CV not added yet">↓ Download CV</span>`);

    const sizeSkills = () => $('#skills').style.setProperty('--cta-width', $('#cta').getBoundingClientRect().width + 'px'); new ResizeObserver(sizeSkills).observe($('#cta')); sizeSkills();
    const tools = new Set(D.flatMap(p => p.stack)), cats = [...new Set(D.map(p => p.category))];
    [[D.length, 'projects'], [cats.length, 'domains'], ['8+', 'years in international industry']]
      .forEach(([n, l], i) => { $('#stats').children[i].innerHTML = `<b data-n>${n}</b><span>${l}</span>`; });
    $('#count').textContent = D.length + ' projects';

    const fb = $('#filters');
    ['All', ...cats].forEach((c, i) => { const b = document.createElement('button'); b.className = 'f' + (i ? '' : ' on'); b.textContent = c; b.dataset.c = c; fb.appendChild(b); });

    grid.innerHTML = D.map(p => `
      <article class="card" data-cat="${esc(p.category)}" data-q="${esc((p.title + ' ' + p.summary + ' ' + p.stack.join(' ') + ' ' + p.category).toLowerCase())}">
        <div class="card-media">${media(p)}</div>
        <div class="card-body">
          <div class="kick">${esc(p.kicker)}</div>
          <h3><a class="stretch" href="project.html?id=${p.id}">${esc(p.title)}</a></h3>
          <p>${esc(p.summary)}</p>
          <div class="metric"><b data-n>${esc(p.metric.value)}</b><span>${esc(p.metric.label)}</span></div>
          <div class="stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
          <div class="btns">${buttons(p)}</div>
        </div>
      </article>`).join('');

    grid.querySelectorAll('.card').forEach((c, i) => {
      c.style.transitionDelay = (i % 3) * 70 + 'ms';
      c.addEventListener('mousemove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); });
    });

    let cat = 'All', q = '';
    const apply = () => {
      let n = 0;
      grid.querySelectorAll('.card').forEach(c => {
        const ok = (cat === 'All' || c.dataset.cat === cat) && (!q || c.dataset.q.includes(q));
        c.classList.toggle('hide', !ok); if (ok) { n++; c.classList.add('in'); c.style.transitionDelay = '0ms'; }
      });
      $('#empty').style.display = n ? 'none' : 'block';
      $('#count').textContent = n + (n === 1 ? ' project' : ' projects');
    };
    fb.addEventListener('click', e => { const b = e.target.closest('.f'); if (!b) return; fb.querySelectorAll('.f').forEach(x => x.classList.remove('on')); b.classList.add('on'); cat = b.dataset.c; apply(); });
    const inp = $('#q'); document.querySelectorAll('a[href$="#projects"]').forEach(a => a.addEventListener('click', () => { cat='All'; q=''; inp.value=''; fb.querySelectorAll('.f').forEach(b=>b.classList.toggle('on',b.dataset.c==='All')); apply(); })); inp.addEventListener('input', () => { q = inp.value.trim().toLowerCase(); apply(); });
    addEventListener('keydown', e => { if (e.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) { e.preventDefault(); inp.focus(); } if (e.key === 'Escape') inp.blur(); });

    /* ---------- SHOWCASE: real projects, auto-rotate, pause on hover ---------- */
    const feat = D.filter(p => p.featured);
    const show = $('#show');
    $('#featured-label').textContent = `Featured projects · ${feat.length} of ${D.length}`;
    if (show && feat.length) {
      const DUR = 6500;
      let cur = 0, elapsed = 0, paused = false, swapTimer, last = performance.now();
      const slides = $('#slides'), tabs = $('#tabs'), info = $('#show-info');
      slides.innerHTML = feat.map(p => `<div class="slide">${media(p)}</div>`).join('');
      tabs.innerHTML = feat.map((p, i) => `<button class="tab" data-i="${i}" aria-label="Show ${esc(p.title)}">${esc(p.short || p.title)}<i></i></button>`).join('');
      const S = [...slides.children], T = [...tabs.children];
      const set = (i, instant) => {
        cur = (i + feat.length) % feat.length; elapsed = 0;
        S.forEach((s, k) => s.classList.toggle('on', k === cur));
        T.forEach((t, k) => { t.classList.toggle('on', k === cur); t.setAttribute('aria-pressed', String(k === cur)); t.querySelector('i').style.width = '0'; });
        const p = feat[cur];
        const fill = () => {
          $('#s-kick').textContent = p.kicker; $('#s-title').textContent = p.title;
          $('#s-val').textContent = p.metric.value; $('#s-lab').textContent = p.metric.label;
          $('#show-count').textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(feat.length).padStart(2, '0');
          $('#show-link').href = 'project.html?id=' + p.id; $('#show-case').href = $('#show-link').href; $('#show-case').setAttribute('aria-label','View case study: '+p.title); $('#show-link').setAttribute('aria-label', 'Open case study: ' + p.title);
          info.classList.remove('swap');
        };
        clearTimeout(swapTimer); if (instant || still) fill(); else { info.classList.add('swap'); swapTimer = setTimeout(fill, 220); }
      };
      tabs.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) set(+b.dataset.i); });
      show.addEventListener('mouseenter', () => paused = true);
      show.addEventListener('mouseleave', () => paused = false);
      show.addEventListener('focusin', () => paused = true);
      show.addEventListener('focusout', () => paused = false);
      show.addEventListener('keydown', e => { if (e.key === 'ArrowRight') set(cur + 1); if (e.key === 'ArrowLeft') set(cur - 1); });
      set(0, true);
      (function loop(now) {
        const dt = now - last; last = now;
        if (!paused && !document.hidden && !still && dt < 200) {
          elapsed += dt; T[cur].querySelector('i').style.width = Math.min(elapsed / DUR, 1) * 100 + '%';
          if (elapsed >= DUR) set(cur + 1);
        }
        requestAnimationFrame(loop);
      })(last);
    }

    /* ---------- ENERGY WAVE: soft additive light plumes (cinematic, not an equalizer) ---------- */
    const cv = $('#eq');
    if (cv && cv.offsetParent !== null) {
      const cs = getComputedStyle(document.documentElement);
      const rgb = h => { h = h.trim().replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
      const C = { core: rgb(cs.getPropertyValue('--amber')), flame: rgb(cs.getPropertyValue('--flame')), flare: rgb(cs.getPropertyValue('--flare')), cold: rgb(cs.getPropertyValue('--edge')) };
      const ctx = cv.getContext('2d');
      // pre-rendered soft sprites: radial falloff, no hard edges
      const sprite = c => { const s = document.createElement('canvas'); s.width = s.height = 128; const g = s.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        [[0, 1], [.2, .8], [.45, .42], [.72, .12], [1, 0]].forEach(([o, a]) => r.addColorStop(o, `rgba(${c},${a})`)); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return s; };
      const SP = { core: sprite(C.core), flame: sprite(C.flame), flare: sprite(C.flare), cold: sprite(C.cold) };
      const sstep = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
      let W, H, mx = -999, t = 0, glowX = 0;
      const FLOOR = 40;
      const size = () => { const dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
      size(); addEventListener('resize', size);
      addEventListener('mousemove', e => { mx = e.clientX; });
      // one soft plume: tall half above the floor, short fade below (light spills, it is not mirrored)
      const plume = (s, x, w, h, a) => {
        if (a <= .003 || h < 2) return; ctx.globalAlpha = Math.min(1, a);
        const fy = H - FLOOR;
        const HK = 1.75; h *= HK;
        ctx.drawImage(s, 0, 0, 128, 64, x - w, fy - h, w * 2, h);           // upward body
        ctx.drawImage(s, 0, 64, 128, 64, x - w, fy, w * 2, h * .3);         // short spill below
      };
      const field = (x, k) => {              // flowing energy field, not per-bar sines
        const f1 = Math.sin(x * .016 - t * 1.05 + 1.4 * Math.sin(t * .31 + k)), f2 = Math.sin(x * .043 + t * 1.6 + k * 2.1), f3 = Math.sin(x * .007 + t * .42);
        return Math.min(1, Math.max(0, .5 + .27 * f1 + .15 * f2 + .2 * f3));
      };
      function frame() {
        t += .016; ctx.clearRect(0, 0, W, H); ctx.globalCompositeOperation = 'lighter';
        const maxH = H - FLOOR - 16, cx = W / 2;
        glowX += ((mx - glowX) * .06);
        // cold atmospheric glow at the edges only (never overlaps the warm light)
        for (const side of [0, 1]) {
          const x0 = side ? W : 0, dir = side ? -1 : 1;
          for (let i = 0; i < 4; i++) {
            const x = x0 + dir * (W * (.008 + i * .03)), br = .5 + .5 * Math.sin(t * .8 + i * 1.7 + side * 2);
            plume(SP.cold, x, W * .055, maxH * (.6 + .4 * br), .36 * (1 - i * .2));
          }
        }
        // warm plumes
        const step = 9;
        for (let x = step / 2; x < W; x += step) {
          const d = Math.abs(x - cx) / W;                                  // 0 centre .. .5 edge
          const env = 1 - sstep(.24, .385, d);                              // warm light fades out before the cold zone
          if (env <= 0) continue;
          let v = field(x, 0); v = Math.pow(v, 1.35) * (.9 + .1 * Math.sin(t * (2 + (x / step % 5) * .6) + x));
          const near = Math.max(0, 1 - Math.abs(x - glowX) / 220); v = Math.min(1, v + near * near * .35);
          const swell = .5 + .5 * (1 - sstep(0, .38, d));                   // taller towards the centre
          const h = (.2 + .8 * v) * maxH * swell, a = env * (.35 + .65 * v);
          plume(SP.flare, x, 30, h * 1.05, .17 * a);                        // periphery #FF7548
          plume(SP.flame, x, 15, h * .9, .34 * a);                         // main flame #FF691B
          plume(SP.core, x + Math.sin(t + x) * 2, 7, h * .5, .5 * a * (.6 + .4 * field(x, 3)));   // hot core #FFB347
        }
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
        if (!still) requestAnimationFrame(frame);
      }
      frame();
    }
  }

  /* ---------- CASE STUDY ---------- */
  const root = $('#case');
  if (root) {
    const id = new URLSearchParams(location.search).get('id');
    const i = D.findIndex(p => p.id === id), p = D[i];
    if (!p) { root.innerHTML = '<p class="lead" style="margin:80px 0">Project not found. <a class="crumb" href="index.html">← Back to all projects</a></p>'; }
    else {
      document.title = p.title + ' — ' + P.name;
      const c = p.case || {}, li = a => `<ul>${(a || []).map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
      root.innerHTML = `
        <a class="crumb" href="index.html#projects">← All projects</a>
        <div class="case-hero rv"><span class="eyebrow">${esc(p.kicker)}</span>
          <h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p>
          <div class="hero-cta">${p.links.length ? [...p.links].sort((a, b) => order[a.type] - order[b.type]).map((l, k) => l.url && l.url !== '#' ? `<a class="btn ${k ? 'ghost' : 'primary'}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(linkLabel(l))} ↗</a>` : '').join('') : ''}</div></div>
        <div class="case-media rv">${media(p)}</div>
        ${c.extraImage ? `<div class="case-media rv">${media({title: p.title + " — Customer Engagement Analytics", image: c.extraImage})}</div>` : ''}
        <div class="kpis rv"><div class="kpi"><b data-n>${esc(p.metric.value)}</b><span>${esc(p.metric.label)}</span></div>
          <div class="kpi"><b style="font-size:22px;line-height:1.5;color:var(--text)">${p.stack.map(esc).join('<br>')}</b><span>stack</span></div></div>
        ${c.pipeline ? `<div class="panel rv" style="margin-bottom:20px"><h4>Pipeline</h4><div class="flow">${c.pipeline.map((n, k) => `${k ? '<span class="arrow">→</span>' : ''}<span class="node">${esc(n)}</span>`).join('')}</div></div>` : ''}
        ${c.bars ? `<div class="panel rv" style="margin-bottom:20px"><h4>Conversion rate, %</h4><div class="abbar">${[c.bars.a, c.bars.b].map(b => `<div class="row"><em>${esc(b.label)}</em><div class="track"><div class="fill" data-w="${b.value / 5.2 * 100}"></div></div><b>${b.value}%</b></div>`).join('')}</div></div>` : ''}
        <div class="cols rv"><div class="panel"><h4>Problem</h4><p>${esc(c.problem || '')}</p></div><div class="panel"><h4>Approach</h4>${li(c.approach)}</div></div>
        <div class="panel rv"><h4>Findings</h4>${li(c.findings)}</div>
        <div class="next rv">${D[i - 1] ? `<a href="project.html?id=${D[i - 1].id}"><small>← Previous</small>${esc(D[i - 1].title)}</a>` : '<span style="flex:1"></span>'}${D[i + 1] ? `<a href="project.html?id=${D[i + 1].id}"><small>Next →</small>${esc(D[i + 1].title)}</a>` : '<span style="flex:1"></span>'}</div>`;
      setTimeout(() => root.querySelectorAll('.fill').forEach(f => f.style.width = f.dataset.w + '%'), 400);
    }
  }

  document.querySelectorAll('.rv,.card').forEach(el => io.observe(el));
  document.querySelectorAll('[data-n]').forEach(el => nio.observe(el));
})();
