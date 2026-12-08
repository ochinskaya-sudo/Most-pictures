(function () {
  const works = window.WORKS || [];
  const CATS = ['All', 'Commercials', 'Documentary', 'Animation', 'Film'];
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const credits = (w) => [w.director, w.dop, w.production].filter(Boolean).join(' / ');

  /* ---------- player ---------- */
  function embedUrl(v) {
    if (!v || !v.id) return null;
    switch (v.type) {
      case 'drive': return 'https://drive.google.com/file/d/' + encodeURIComponent(v.id) + '/preview';
      case 'kinescope': return 'https://kinescope.io/embed/' + encodeURIComponent(v.id) + '?autoplay=1';
      case 'youtube': return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?autoplay=1';
      case 'vimeo': return 'https://player.vimeo.com/video/' + encodeURIComponent(v.id) + '?autoplay=1';
      case 'file': return v.id;
    }
    return null;
  }
  const modal = $('#modal'), player = $('#modal-player');
  function openWork(w) {
    $('#modal-title').textContent = w.title;
    $('#modal-credits').textContent = credits(w);
    const url = embedUrl(w.video);
    player.innerHTML = '';
    if (url && w.video.type === 'file') {
      const v = document.createElement('video'); v.src = url; v.controls = true; v.autoplay = true; v.playsInline = true; player.appendChild(v);
    } else if (url) {
      const f = document.createElement('iframe'); f.src = url; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true; player.appendChild(f);
    } else {
      player.textContent = '[ video coming soon ]';
    }
    modal.hidden = false; document.body.style.overflow = 'hidden';
    $('#modal-close').focus();
  }
  function closeModal() { modal.hidden = true; player.innerHTML = ''; document.body.style.overflow = ''; }
  $('#modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  const driveThumb = (w) => (w.video && w.video.type === 'drive' ? `https://drive.google.com/thumbnail?id=${w.video.id}&sz=w1600` : '');
  const thumbOf = (w) => w.thumb || driveThumb(w);

  /* ---------- featured ---------- */
  const feat = works.filter((w) => w.featured).sort((a, b) => a.featured - b.featured).slice(0, 6);
  $('#featured-list').innerHTML = feat.map((w, i) => `
    <button class="feat" data-i="${works.indexOf(w)}">
      <div class="feat__meta">
        <span class="feat__num mono">(${String(i + 1).padStart(2, '0')}) — ${esc(w.category)}</span>
        <span class="feat__title">${esc(w.title)}</span>
        <span class="feat__credits mono">${esc(credits(w)).replace(/ \/ /g, '<br>')}</span>
      </div>
      <div class="feat__media">
        <span class="feat__ph">[ ${esc(w.title)} — still ]</span>
        ${thumbOf(w) ? `<img src="${esc(thumbOf(w))}" alt="" loading="lazy" data-fb="${esc(w.thumb ? driveThumb(w) : '')}" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb='';}else{this.remove();}">` : ''}
        <span class="feat__watch"><svg width="11" height="13" viewBox="0 0 11 13" aria-hidden="true"><path d="M0 0L11 6.5L0 13Z" fill="currentColor"/></svg>Watch</span>
      </div>
    </button>`).join('');

  // slow reveal on scroll
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.2 });
    document.querySelectorAll('.feat').forEach((el) => io.observe(el));
  } else document.querySelectorAll('.feat').forEach((el) => el.classList.add('is-in'));

  /* ---------- archive ---------- */
  let cat = 'All', view = 'list';
  const list = $('#archive-list'), grid = $('#archive-grid'), prev = $('#preview'), prevImg = prev.querySelector('.preview__img');
  function current() { const ws = cat === 'All' ? works : works.filter((w) => w.category === cat); return [...ws.filter((w) => !w.featured), ...ws.filter((w) => w.featured)]; }
  function renderFilters() {
    $('#filters').innerHTML = CATS.map((c) => {
      const n = c === 'All' ? works.length : works.filter((w) => w.category === c).length;
      return `<button data-cat="${c}" class="${c === cat ? 'is-on' : ''}">[ ${c} <sup>${n}</sup> ]</button>`;
    }).join('');
  }
  function renderArchive() {
    const ws = current();
    list.innerHTML = ws.map((w) => `<button class="row" data-i="${works.indexOf(w)}"><span class="row__t">${esc(w.title)}</span><span class="row__c">${esc(credits(w))}</span><span class="row__k">${esc(w.category)}</span></button>`).join('');
    grid.innerHTML = ws.map((w) => `
      <button class="tile" data-i="${works.indexOf(w)}">
        <div class="tile__img" style="${thumbOf(w) ? `background-image:url('${esc(thumbOf(w))}')` : ''}"></div>
        <span class="tile__t">${esc(w.title)}</span>
        <span class="tile__c">${esc(credits(w))}</span>
      </button>`).join('');
  }
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    cat = b.dataset.cat; renderFilters(); renderArchive();
  });
  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => {
    view = b.dataset.view;
    document.querySelectorAll('[data-view]').forEach((x) => x.classList.toggle('is-on', x === b));
    list.hidden = view !== 'list'; grid.hidden = view !== 'grid';
  }));
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-i]'); if (!b) return;
    openWork(works[+b.dataset.i]);
  });

  // hover preview that follows the cursor (like 197historiasilustradas)
  const archive = $('#archive');
  list.addEventListener('mouseover', (e) => {
    const r = e.target.closest('.row'); if (!r) return;
    const w = works[+r.dataset.i];
    if (thumbOf(w)) { prevImg.style.backgroundImage = `url('${thumbOf(w)}')`; prevImg.textContent = ''; }
    else { prevImg.style.backgroundImage = ''; prevImg.textContent = '[ ' + w.title + ' ]'; }
    prev.classList.add('is-on');
  });
  list.addEventListener('mouseleave', () => prev.classList.remove('is-on'));
  list.addEventListener('mousemove', (e) => {
    const box = archive.getBoundingClientRect();
    const x = Math.min(e.clientX - box.left + 28, box.width - prev.offsetWidth - 16);
    const y = e.clientY - box.top - prev.offsetHeight / 2;
    prev.style.transform = `translate(${x}px, ${y}px)`;
  });

  renderFilters(); renderArchive();

  /* ---------- font lab: add ?fonts to the url ---------- */
  if (new URLSearchParams(location.search).has('fonts') || location.hash === '#fonts') {
    const SANS = ['Inter Tight', 'Space Grotesk', 'Archivo', 'Manrope', 'Instrument Sans', 'Schibsted Grotesk', 'Familjen Grotesk', 'Hanken Grotesk', 'Bricolage Grotesque'];
    const MONO = ['IBM Plex Mono', 'DM Mono', 'JetBrains Mono', 'Space Mono', 'Courier Prime', 'Martian Mono', 'Spline Sans Mono', 'Azeret Mono'];
    const fam = SANS.concat(MONO).map((f) => 'family=' + f.replace(/ /g, '+') + ':wght@400;500;600').join('&');
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?' + fam + '&display=swap'; document.head.appendChild(l);
    const box = document.createElement('div'); box.className = 'fontlab';
    box.innerHTML = '<b>Headings</b><select id="fl-s">' + SANS.map((f) => `<option>${f}</option>`).join('') + '</select>' +
      '<b>Typewriter</b><select id="fl-m">' + MONO.map((f) => `<option>${f}</option>`).join('') + '</select>';
    document.body.appendChild(box);
    const apply = () => {
      document.documentElement.style.setProperty('--sans', `'${$('#fl-s').value}', sans-serif`);
      document.documentElement.style.setProperty('--mono', `'${$('#fl-m').value}', monospace`);
    };
    box.addEventListener('change', apply);
  }
})();
