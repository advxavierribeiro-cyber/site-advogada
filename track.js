/* Medição de contatos (GA4) — Xavier Ribeiro & Ribeiro
   Eventos: whatsapp_click, phone_click, email_click, directions_click, generate_lead (formulário).
   Carregado em todas as páginas por <script defer src="/track.js"></script>. */
(function () {
  var GA_ID = 'G-SXJ5SG24K1';
  if (!/^G-[A-Z0-9]+$/.test(GA_ID) || false) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID, { anonymize_ip: true });

  function page() { return location.pathname + location.hash; }
  function send(name, extra) {
    var p = { page_location: location.href, page_path: page(), transport_type: 'beacon' };
    for (var k in extra) p[k] = extra[k];
    gtag('event', name, p);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var label = (a.textContent || '').trim().slice(0, 60) || a.className || 'link';
    if (/wa\.me|api\.whatsapp\.com|whatsapp:/i.test(h)) send('whatsapp_click', { link_text: label });
    else if (/^tel:/i.test(h)) send('phone_click', { link_text: label });
    else if (/^mailto:/i.test(h)) send('email_click', { link_text: label });
    else if (/google\.[^/]+\/maps|maps\.app\.goo\.gl|g\.page|goo\.gl\/maps/i.test(h)) send('directions_click', { link_text: label });
  }, true);

  document.addEventListener('submit', function (e) {
    var f = e.target;
    var assunto = f.elements && f.elements.assunto ? f.elements.assunto.value : '';
    send('generate_lead', { method: 'formulario_whatsapp', lead_subject: String(assunto).slice(0, 60) });
  }, true);
})();
