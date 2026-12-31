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
  const internalKey='cea.interno.v1';
  function internal(){
    try { return localStorage.getItem(internalKey)==='1'; } catch { return true; }
  }
  let choice = read();
  const allowed=()=>choice?.stats && choice.until>Date.now() && !internal() && !window['ga-disable-'+id];
  function monitorCollection(gtag){
    const dictionary=location.pathname.endsWith('/dicionario.html');
    if(!dictionary && !location.pathname.endsWith('/fichas.html')) return;
    const emit=(name,item)=>{
      if(item && allowed()) gtag('event',name,{send_to:id,item_name:item.hash?.slice(1)||item.id});
    };
    if(dictionary){
      const list=document.querySelector('#lista');

      function linked(){
        const entry=list?.querySelector('details[open]');
        if(entry && location.hash===encodeURI('#'+entry.id))emit('abrir_verbete',entry);
      }
      linked();
      window.addEventListener('hashchange',()=>requestAnimationFrame(linked));
      list?.addEventListener('click',e=>{
        const entry=e.target.closest('summary')?.parentElement;
        if(entry && !entry.open) requestAnimationFrame(()=>{if(entry.open)emit('abrir_verbete',entry)});
      });
    }else{
      let previous;
      function ficha(){
        const current=document.querySelector('.tabs a[aria-current="true"]');
        if(current && current!==previous)emit('ver_ficha',current);
        previous=current;
      }
      ficha();
      window.addEventListener('hashchange',()=>requestAnimationFrame(ficha));
    }
  }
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
    const sections = document.querySelectorAll('article .text > section[id^=tema]');
    if (!sections.length) return;
    const first = sections[0], last = sections[sections.length - 1];
    const sources = document.querySelector('article .text > #fontes + ol');
    const article = location.pathname.split('/').pop().replace(/^artigo-|\.html$/g, '');

    function send(name, params) {
      if (allowed()) gtag('event', name, { send_to: id, artigo: article, ...params });
    }

    document.addEventListener('cea-share',e=>{
      if(['nativo','copiar_link'].includes(e.detail))send('share',{method:e.detail,content_type:'article',item_id:article});
    });
    const marks=new Set();
    let frame=false,complete=false;
    function check(){
      frame=false;
      if(!allowed() || document.hidden || !document.hasFocus())return;
      const start=first.getBoundingClientRect().top, end=last.getBoundingClientRect().bottom;
      if(end<=start)return;
      for(const mark of [25,50,75,100]){
        const y=start+(end-start)*mark/100;
        if(!marks.has(mark) && y>=0 && y<=innerHeight+1){
          marks.add(mark);
          send('leitura_'+mark,{percentual:mark});
        }
      }
      if(!complete && marks.size===4 && visibleMs+(startTime===null?0:performance.now()-startTime)>=30000 && end>=0 && end<=innerHeight+1){
        complete=true;
        send('leitura_concluida',{segundos:Math.floor((visibleMs+(startTime===null?0:performance.now()-startTime))/1000)});
      }
    }
    function schedule(){
      if(!frame && allowed()){frame=true;requestAnimationFrame(check)}
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    schedule();

    // Somar os intervalos, sem contar novamente ao alternar entre abas.
    let startTime = null, remainder = 0, visibleMs=0;
    function flush() {
      if (startTime === null) return;
      const now = performance.now();
      visibleMs+=now-startTime;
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
    setInterval(()=>{flush();schedule()}, 30000);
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
  // Duas liberações manuais independentes. Nunca inferir aprovação pelo ads.txt.
  const adsenseApproved = false;
  const consentValidated = false;
  const adsEnabled = adsenseApproved && consentValidated;
  const isBlog = /^\/pages\/(blog|artigo-[a-z0-9-]+)\.html$/.test(location.pathname);
  let adsStarted = false;
  function mayAdvertise() {
    return adsEnabled && isBlog && location.hostname === 'projetocea.com.br' &&
      choice?.ads === true && choice.until > Date.now();
  }

  function startAds() {
    if (!mayAdvertise() || adsStarted || !window.IntersectionObserver) return;
    const grid = document.querySelector('.vitrine .grade');
    const end = document.querySelector('article [data-posicao="fim-artigo"]');
    if (!grid && !end?.previousElementSibling) return;
    adsStarted = true;
    const client = 'ca-pub-8819390444301819';
    const slots = {
      capa: { adSlot: '5069279528', adFormat: 'auto', fullWidthResponsive: 'true' },
      interno: { adSlot: '6222102763', adFormat: 'fluid', adLayout: 'in-article' },
      final: { adSlot: '2851356479', adFormat: 'auto', fullWidthResponsive: 'true' },
      feed: { adSlot: '2443116188', adFormat: 'fluid', adLayoutKey: '-g2+12-2u-m6+1ge' }
    };
    let authorized = false;
    const placements = [];
    let changes;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const box = entry.target;
        if (!entry.isIntersecting || !authorized || !mayAdvertise() || box.hidden ||
            !box.clientWidth || box.querySelector('ins')) continue;
        observer.unobserve(box);
        const unit = document.createElement('ins');
        unit.className = 'adsbygoogle';
        unit.style.display = 'block';
        Object.assign(unit.dataset, { adClient: client }, slots[box.dataset.slot]);
        box.append(unit);
        try { (window.adsbygoogle ||= []).push({}); }
        catch { box.hidden = true; }
      }
    }, { rootMargin: '200px' });

    function place(after, slot, box = document.createElement('aside')) {
      box.className = 'publicidade';
      box.setAttribute('aria-label','Publicidade');
      box.textContent = 'Publicidade';
      box.dataset.slot = slot;
      box.hidden = true;
      after.after(box);
      placements.push(box);
    }
    function refresh() {
      const filtered = grid?.querySelector('.chamada[hidden]');
      placements.forEach(box => {
        box.hidden = !authorized || !!filtered;
        if (!box.hidden && !box.querySelector('ins')) observer.observe(box);
      });
    }
    function prepare() {
      if (grid) {
        const cards = [...grid.querySelectorAll('.chamada')];
        if (cards.length >= 2) place(cards[1], 'capa', document.querySelector('[data-posicao="apos-lista"]') || undefined);
        for (let i = 5; i < cards.length - 1; i += 6) place(cards[i], 'feed');
        changes = new MutationObserver(refresh);
        cards.forEach(card => changes.observe(card, {attributeFilter:['hidden']}));
      } else {
        const sections = [...document.querySelectorAll('article .text > section')];
        const total = sections.reduce((n, el) => n + el.textContent.length, 0);
        if (sections.length >= 4 && total >= 3000) {
          let count = 0;
          const index = sections.findIndex(el => (count += el.textContent.length) >= total * .4);
          place(sections[Math.min(index, sections.length - 3)], 'interno');
        }
        place(end.previousElementSibling, 'final', end);
      }
    }
    // A autorização local permite consultar a CMP. Sem resposta conclusiva, nenhum bloco.
    const fc = window.googlefc ||= {};
    (fc.callbackQueue ||= []).push({ CONSENT_API_READY: () => {
      if (typeof window.__tcfapi !== 'function') return;
      window.__tcfapi('addEventListener', 2, (data, ok) => {
        const european = data?.gdprApplies === true;
        if (european && typeof fc.showRevocationMessage === 'function') {
          revoke.hidden = false;
          revoke.onclick = () => { panel.hidden = true; fc.showRevocationMessage(); };
        }
        const permit = ok && mayAdvertise() && data?.cmpStatus === 'loaded' &&
          (data.gdprApplies === false || (european && data.tcString &&
            ['tcloaded','useractioncomplete'].includes(data.eventStatus) &&
            data.vendor?.consents?.[755] === true && data.purpose?.consents?.[1] === true));
        if (!permit && authorized) {
          authorized = false;
          observer.disconnect();
          changes?.disconnect();
          placements.forEach(box => { box.hidden = true; box.replaceChildren(); if (box !== end) box.remove(); });
          placements.length = 0;
          return;
        }
        if (permit && !authorized) {
          authorized = true;
          prepare();
          refresh();
        }
      });
    }});
    const tag = document.createElement('script');
    tag.async = true;
    tag.crossOrigin = 'anonymous';
    tag.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + client;
    document.head.append(tag);
  }

  function apply(v) {
    startAds();
    if (!v?.stats || internal()) clearStats();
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
      monitorCollection(gtag);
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
    .publicidade[data-slot] {grid-column:1/-1;min-width:0;margin:24px auto;width:100%;text-align:center;font:13px/2 Arial,sans-serif;color:#514554;border-top:1px solid #dacdd1;padding-top:8px}
    .publicidade[hidden], [data-privacidade] [hidden] {display:none!important}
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
      <label><input type="checkbox" id="cea-ads"> Publicidade no blog (Google AdSense)</label>
      <p id="cea-ad-info"></p>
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
  const ads = find('#cea-ads');
  ads.disabled = !adsEnabled;
  find('#cea-ad-info').textContent = adsEnabled
    ? 'Ao permitir, o blog poderá carregar o AdSense e solicitar escolhas adicionais do Google.'
    : 'Publicidade desativada. Nenhuma autorização para anúncios será registrada.';
  if (adsEnabled) find('p').prepend('O blog também usa o Google AdSense para exibir publicidade opcional. ');
  const revoke = document.createElement('button');
  revoke.hidden = true;
  revoke.textContent = 'Gerenciar consentimento do Google';
  host.append(revoke);
  function open(detail) {
    ads.checked = adsEnabled && choice?.ads === true;
    stats.checked = !!choice?.stats;
    fonts.checked = !!choice?.fonts;
    find('section').hidden = !detail;
    find('[data-edit]').hidden = detail;
    panel.hidden = false;
    if (detail) find('h2').focus({preventScroll:true});
  }
  function save(stats, fonts, advertising = false) {
    const allowAds = adsEnabled && advertising === true;
    const reload = (choice?.stats && !stats) || (adsStarted && !allowAds);
    choice = { stats, fonts, ads: allowAds, until: Date.now()+life*1000 };
    try { localStorage.setItem(key, JSON.stringify(choice)); } catch {}
    panel.hidden = true;
    apply(choice);
    if (reload) location.reload();
  }
  edit.onclick = find('[data-edit]').onclick = () => open(true);
  find('[data-yes]').onclick = () => save(true,true,true);
  find('[data-no]').onclick = () => save(false,false);
  find('[data-save]').onclick = () => save(stats.checked,fonts.checked,ads.checked);
  panel.onkeydown = e => {
    if (e.key === 'Escape') { panel.hidden = true; edit.focus(); }
  };
  window.addEventListener('storage', e => {
    if (!e.key || e.key === key || e.key===internalKey) {
      choice = read();
      if (!choice?.stats || internal()) clearStats();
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
