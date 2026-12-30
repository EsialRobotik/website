(() => {
  const $ = (s, r = document) => r.querySelector(s);
  document.documentElement.classList.add('js');

  // Menu sur téléphone
  const bouton = $('.bouton-menu'), menu = $('#menu');
  bouton.addEventListener('click', () => bouton.setAttribute('aria-expanded', menu.classList.toggle('ouvert')));
  const sommaire = $('.docs-menu');
  if (sommaire && matchMedia('(max-width:56rem)').matches) sommaire.open = false;

  // Le menu de la documentation suit le défilement s'il tient en entier à l'écran.
  // Sinon il défile avec la page : jamais de barre de défilement à part.
  const cadre = $('.docs-menu nav');
  if (cadre) {
    const ajuster = () => cadre.parentElement.classList.toggle('suit', cadre.offsetHeight + 110 < innerHeight);
    new ResizeObserver(ajuster).observe(cadre);
    addEventListener('resize', ajuster);
  }

  // Un lien vers une saison repliée l'ouvre
  const deplier = () => { const d = document.getElementById(location.hash.slice(1)); if (d && d.matches('details')) { d.open = true; d.scrollIntoView(); } };
  addEventListener('hashchange', deplier);
  document.querySelectorAll('.saisons a').forEach((a) => a.addEventListener('click', () => { if (a.hash === location.hash) deplier(); }));
  deplier();

  // Vidéos : le lecteur YouTube n'est chargé qu'au clic
  document.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    const v = e.target.closest('[data-video]');
    if (v) {
      e.preventDefault();
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.video}?autoplay=1`;
      f.title = v.textContent.trim();
      f.allow = 'autoplay; encrypted-media; picture-in-picture';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      v.replaceWith(f);
      return;
    }
    const p = e.target.closest('a.photo');
    if (p) {
      e.preventDefault();
      const d = $('.visionneuse');
      $('img', d).src = p.href;
      $('img', d).alt = $('img', p).alt;
      $('p', d).textContent = p.dataset.legende;
      d.showModal();
    }
  });
  document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

  // Recherche : l'index est téléchargé à la première ouverture
  const ouvrir = $('.bouton-recherche'), boite = $('.recherche'), champ = $('#q'), liste = $('.resultats');
  const plat = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();
  const nom = { docs: 'Documentation', carnets: 'Carnet de bord', robots: 'Nos robots', association: "L'association" };
  let index;
  const message = (t) => { liste.textContent = ''; const p = document.createElement('p'); p.textContent = t; liste.append(p); };
  ouvrir.addEventListener('click', async () => {
    boite.showModal(); champ.focus();
    if (index) return;
    try {
      const r = await fetch(ouvrir.dataset.index);
      if (!r.ok) throw new Error(r.status);
      index = (await r.json()).map((p) => ({ ...p, x: p.x.normalize('NFC'), pt: plat(p.t), px: plat(p.x.normalize('NFC')) }));
      chercher();
    } catch { message('La recherche est indisponible. Rechargez la page pour réessayer.'); }
  });
  champ.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('a', liste)?.click(); } });
  champ.addEventListener('input', () => chercher());
  function chercher() {
    if (!index) return;
    const mots = plat(champ.value).split(/\s+/).filter((m) => m.length > 1);
    if (!mots.length) { liste.textContent = ''; return; }
    const trouves = index
      .filter((p) => mots.every((m) => p.pt.includes(m) || p.px.includes(m)))
      .map((p) => ({ p, n: mots.reduce((n, m) => n + (p.pt.includes(m) ? 20 : 0) + Math.min(p.px.split(m).length - 1, 8), 0) + (p.s === 'docs' ? 4 : 0) }))
      .sort((a, b) => b.n - a.n).slice(0, 12);
    if (!trouves.length) { message('Aucun résultat. Essayez un mot plus court.'); return; }
    liste.textContent = '';
    for (const { p } of trouves) {
      const a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('small');
      const i = Math.max(0, p.px.indexOf(mots[0]) - 50);
      a.href = p.u; b.textContent = p.t;
      s.textContent = `${nom[p.s] || ''} : ${i ? '…' : ''}${p.x.slice(i, i + 150).replace(/\s+/g, ' ')}…`;
      a.append(b, s); liste.append(a);
    }
  }
})();
