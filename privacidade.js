(() => {
  const key = 'cea.privacidade.v1';
  const id = 'G-FK88FPD8LT';
  const life = 180 * 86400;
  const host = document.querySelector('[data-privacidade]');
  if (!host) return;
  const policy = host.querySelector('a').href;
  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      if (v && v.until > Date.now() && typeof v.stats === 'boolean' && typeof v.fonts === 'boolean') return v;
      localStorage.removeItem(key);
    } catch {}
    return null;
  }
  let choice = read();
  function clearStats() {
    window['ga-disable-' + id] = true;
    for (const name of ['_ga', '_ga_FK88FPD8LT']) {
      for (const suffix of ['', '; Domain=projetocea.com.br']) {
        try { document.cookie = name + '=; Max-Age=0; Path=/' + suffix; } catch {}
      }
    }
  }
  // Eventos complementares apenas nas reportagens, após a autorização de estatísticas.
  function monitorArticle(gtag) {
    const sections = document.querySelectorAll('article .text > section');
    if (!sections.length) return;
    const first = sections[0], last = sections[sections.length - 1];
    const sources = document.querySelector('article .text > #fontes + ol');
    const article = location.pathname.split('/').pop().replace(/^artigo-|\.html$/g, '');
    const allowed = () => choice?.stats && choice.until > Date.now() && !window['ga-disable-' + id];
    function send(name, params) {
      if (allowed()) gtag('event', name, { send_to: id, artigo: article, ...params });
    }

    let next = 25, frame = false;
    function check() {
      frame = false;
      if (!allowed() || document.hidden || next > 100) return;
      const start = first.getBoundingClientRect().top;
      const end = last.getBoundingClientRect().bottom;
      if (end <= start || start >= innerHeight) return;
      const depth = 100 * (innerHeight + 1 - start) / (end - start);
      while (next <= 100 && depth >= next) {
        send('leitura_' + next, { percentual: next });
        next += 25;
      }
    }
    function schedule() {
      if (!frame && next <= 100 && allowed()) {
        frame = true;
        requestAnimationFrame(check);
      }
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    schedule();

    // Somar os intervalos, sem contar novamente ao alternar entre abas.
    let startTime = null, remainder = 0;
    function flush() {
      if (startTime === null) return;
      const now = performance.now();
      const ms = remainder + now - startTime;
      const seconds = Math.floor(ms / 1000);
      remainder = ms % 1000;
      startTime = now;
      if (seconds > 0) send('tempo_artigo', { segundos: seconds, value: seconds });
    }
    function pause() {
      flush();
      startTime = null;
    }
    function resume() {
      if (document.hidden || !document.hasFocus() || !allowed()) return;
      if (startTime === null) startTime = performance.now();
      schedule();
    }
    window.addEventListener('focus', resume);
    window.addEventListener('blur', pause);
    window.addEventListener('pagehide', pause);
    document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
    setInterval(flush, 30000);
    resume();

    function reference(e) {
      if (e.type === 'auxclick' && e.button !== 1) return;
      const link = e.target.closest('a[href]');
      if (!link || !sources.contains(link)) return;
      const url = new URL(link.href);
      send('clique_referencia', {
        referencia: Array.from(sources.querySelectorAll('a[href]')).indexOf(link) + 1,
        link_domain: url.hostname,
        link_url: url.origin + url.pathname
      });
    }
    sources?.addEventListener('click', reference);
    sources?.addEventListener('auxclick', reference);
  }
  function apply(v) {
    if (!v?.stats) clearStats();
    else if (!document.getElementById('cea-ga')) {
      window['ga-disable-' + id] = false;
      window.dataLayer = window.dataLayer || [];
      function gtag() { window.dataLayer.push(arguments); }
      gtag('js', new Date());
      gtag('config', id, { cookie_expires: Math.floor((v.until-Date.now())/1000),
        cookie_update: false, allow_google_signals: false, allow_ad_personalization_signals: false });
      const tag = document.createElement('script');
      tag.id = 'cea-ga';
      tag.async = true;
      tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
      document.head.append(tag);
      monitorArticle(gtag);
    }
    if (v?.fonts && host.hasAttribute('data-fontes') && !document.getElementById('cea-fonts')) {
      const link = document.createElement('link');
      link.id = 'cea-fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap';
      document.head.append(link);
    } else if (!v?.fonts) document.getElementById('cea-fonts')?.remove();
  }
  const css = document.createElement('style');
  css.textContent = `
    #cea-panel {position:fixed;z-index:10000;inset:auto 0 12px;margin:auto;width:min(690px,94vw);max-height:80vh;overflow:auto;background:#fff9ed;color:#431d50;padding:clamp(16px,3vw,24px);border-radius:20px;border:1px solid #d7c7dc;box-shadow:0 6px 44px #28112f45;text-align:left;font:16px/1.45 system-ui}
    #cea-panel h2 {font:700 24px/1.2 Georgia,serif;color:#431d50;margin:0 0 8px}
    #cea-panel p {font:inherit;color:inherit;margin:6px 0 12px}
    #cea-panel a {color:inherit;text-decoration:underline}
    #cea-panel label {display:block;padding:9px 0;cursor:pointer}
    #cea-panel input {width:18px;height:18px;vertical-align:middle;accent-color:#431d50}
    #cea-panel div {display:flex;gap:8px;flex-wrap:wrap}
    #cea-panel button {flex:auto;background:#431d50;color:white;border:2px solid #431d50;padding:10px 14px;min-height:44px;border-radius:24px;font:600 15px system-ui;cursor:pointer}
    #cea-panel button[data-edit] {background:transparent;color:#431d50}
    #cea-panel :focus-visible,[data-privacidade] :focus-visible {outline:3px solid #bf7200;outline-offset:3px}
    [data-privacidade] {display:flex;justify-content:center;gap:12px 24px;flex-wrap:wrap;margin:24px 0}
    [data-privacidade] a,[data-privacidade] button {font:inherit;color:#fff5de;background:none;border:0;text-decoration:underline;cursor:pointer;padding:6px}
    html:has(#cea-panel:not([hidden])) {scroll-padding-bottom:var(--cea-height)}
  `;
  document.head.append(css);
  const panel = document.createElement('section');
  panel.id = 'cea-panel';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby','cea-title');
  panel.innerHTML = `<h2 id="cea-title" tabindex="-1">Sua privacidade no CEA</h2>
    <p>Com sua autorização, usamos cookies do Google Analytics para medir visitas e Google Fonts para exibir fontes externas. Você pode recusar e continuar navegando. <a>Política de privacidade</a></p>
    <section hidden>
      <p>Salvamos suas escolhas neste navegador por 180 dias. Você pode alterá-las no rodapé.</p>
      <label><input type="checkbox" id="cea-stats"> Estatísticas de acesso (Google Analytics)</label>
      <label><input type="checkbox" id="cea-type"> Fontes externas (Google Fonts)</label>
      <button data-save>Salvar preferências</button>
    </section>
    <div><button data-no>Recusar opcionais</button><button data-yes>Aceitar todos</button><button data-edit>Personalizar</button></div>`;
  document.body.append(panel);
  const find = s => panel.querySelector(s);
  find('a').href = policy;
  const edit = document.createElement('button');
  edit.textContent = 'Preferências de cookies';
  host.append(edit);
  const stats = find('#cea-stats'), fonts = find('#cea-type');
  function open(detail) {
    stats.checked = !!choice?.stats;
    fonts.checked = !!choice?.fonts;
    find('section').hidden = !detail;
    find('[data-edit]').hidden = detail;
    panel.hidden = false;
    if (detail) find('h2').focus({preventScroll:true});
  }
  function save(stats, fonts) {
    const reload = choice?.stats && !stats;
    choice = { stats, fonts, until: Date.now()+life*1000 };
    try { localStorage.setItem(key, JSON.stringify(choice)); } catch {}
    panel.hidden = true;
    apply(choice);
    if (reload) location.reload();
  }
  edit.onclick = find('[data-edit]').onclick = () => open(true);
  find('[data-yes]').onclick = () => save(true,true);
  find('[data-no]').onclick = () => save(false,false);
  find('[data-save]').onclick = () => save(stats.checked,fonts.checked);
  panel.onkeydown = e => {
    if (e.key === 'Escape') { panel.hidden = true; edit.focus(); }
  };
  window.addEventListener('storage', e => {
    if (!e.key || e.key === key) {
      choice = read();
      if (!choice?.stats) clearStats();
      location.reload();
    }
  });
  function expire() {
    if (choice && choice.until <= Date.now()) {
      clearStats();
      location.reload();
    }
  }
  window.addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  document.addEventListener('visibilitychange', expire);
  setInterval(expire, 60000);
  apply(choice);
  if (!choice && location.pathname !== new URL(policy).pathname) open(false);
  if (window.ResizeObserver) new ResizeObserver(() => {
    const h = panel.hidden ? 0 : panel.offsetHeight + 24;
    document.documentElement.style.setProperty('--cea-height',h+'px');
    document.body.style.paddingBottom = h+'px';
  }).observe(panel);
})();
