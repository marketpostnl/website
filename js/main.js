/* ==========================================================================
   MarketPost — homepage behaviour (vanilla port of the dc-runtime component)

   Responsibilities:
     • i18n         NL / EN copy swap (data-i18n + dynamic lists)
     • motion       full / reduced / off  → reveal, parallax, process story
     • process      scroll-driven storytelling (full) or click carousel (else)
     • pricing      monthly / yearly toggle with sliding thumb + price animation
     • faq          single-open accordion
     • mobile menu  overlay open / close
   Keep selectors data-* based so the markup stays portable to Odoo.
   ========================================================================== */
(function () {
  'use strict';

  /* ---- translations (verbatim from the source design) ------------------- */
  var TR = {
    nl: {
      skip: 'Naar inhoud', navAria: 'Hoofdnavigatie', menuLabel: 'Menu openen', closeLabel: 'Menu sluiten',
      navProcess: 'Werkwijze', navServices: 'Diensten', navCases: 'Cases', navPricing: 'Pakketten', navIntake: 'Plan intake', intakeFull: 'Plan een gratis intake',
      langLabel: 'Taal', settingsLabel: 'Weergave-instellingen', motionTitle: 'Beweging', motionFull: 'Alles aan', motionReduced: 'Scroll-animaties uit', motionOff: 'Alles uit',
      heroBadge: 'Webdesign voor zzp & klein MKB · Nederland',
      heroL1: 'Scherpe websites', heroL2: 'voor ondernemers', heroL3pre: 'die ', heroL3word: 'vooruit', heroL3suf: ' willen.',
      heroSubA: 'Compleet, snel en zonder gedoe. Inclusief hosting, domein en e-mail. ', heroSubStrong: 'Live binnen 7 werkdagen, vanaf €300.', heroSubB: ' Geen ingewikkelde trajecten, geen verborgen kosten.',
      heroCtaPrimary: 'Plan een gratis intake →', heroCtaSecondary: 'Bekijk pakketten',
      previewAlt: 'Voorbeeld van een moderne website gebouwd door MarketPost', previewUrl: 'jouwbedrijf.nl', previewScore: '100/100 · mobielvriendelijk',
      previewT1: 'Jouw vak,', previewT2: 'online sterk', previewT3: 'neergezet.', previewImg: 'jouw beeld / productfoto', chipL1: 'werkdagen', chipL2: 'tot live',
      marqueeLead: 'Alles inbegrepen, niets om over na te denken',
      chips: ['Hosting', 'Eigen domein', 'Zakelijke e-mail', 'SSL-certificaat', 'Responsive design', 'Basis-SEO', '7 werkdagen live', 'Onderhoud & support'],
      stat1: 'vaste startprijs, geen verrassingen', stat2: 'van intake tot live website', stat2unit: ' dagen', rating: '5,0', stat3: 'gemiddelde klantbeoordeling', stat4: 'mobielvriendelijk & vindbaar',
      dienstenEyebrow: 'Wat je krijgt', dienstenH2: 'Niet alleen mooi. Gebouwd om te werken.', dienstenIntro: 'Design, techniek en beheer in één hand. Wij leveren een complete website én houden alles draaiend, zodat jij je op je vak kunt richten.',
      card1Title: 'Design dat vertrouwen wekt', card1Body: 'Een goede website is niet alleen mooi. Hij straalt ook vertrouwen uit. Wij ontwerpen overzichtelijke, moderne sites die passen bij jouw bedrijf en bezoekers omzetten in klanten.', card1Tag1: 'Maatwerk lay-out', card1Tag2: 'Conversiegericht',
      card2Title: 'Techniek die snel & veilig is', card2Body: 'Snelle, veilige en mobielvriendelijke websites op een sterke basis. Inclusief hosting, domein, SSL en een professioneel e-mailadres.',
      card3Title: 'Kwaliteit tot in de details', card3Body: 'Elke website wordt zorgvuldig getest voordat hij live gaat. Professioneel, betrouwbaar en klaar om mee te groeien.',
      card4Title: 'Beheer & doorlopende zorg', card4Body: 'Met ons service-abonnement regelen we e-mail, domein en hosting volledig. Gaat er iets mis? Wij helpen je snel verder.', card4PerMonth: 'per maand',
      procEyebrow: 'Onze werkwijze', procH2a: 'In vier stappen', procH2b: 'van idee tot live.',
      procPrev: 'Vorige stap', procNext: 'Volgende', procHint: 'Klik op de pijlen om door de stappen te bladeren',
      step1: 'Inventarisatie', step2: 'Structuur & stijl', step3: 'Bouw & inhoud', step4: 'Livegang',
      panel1: 'We starten met een korte intake van zo’n 20 minuten. Samen bespreken we je doelen, wensen en voorbeeldsites, zodat we precies weten waar we naartoe werken.',
      panel2: 'Wij ontwerpen de navigatie en lay-out die bij je bedrijf passen. Jij levert je logo, teksten en basisinformatie aan. Wij maken er een helder geheel van.',
      panel3: 'We vullen de pagina’s, richten je formulieren in en activeren hosting en domein. Alles wordt zorgvuldig opgebouwd en getest op elk apparaat.',
      panel4: 'Binnen 7 werkdagen zetten we je website online en doen we een laatste test. Daarna houden we, als je wilt, alles voor je draaiend.',
      casesEyebrow: 'Recent werk', casesH2: 'Sites die we onlangs live brachten.', beTheNext: 'Word de volgende →',
      cases: [
        { tag: 'Logopedie', desc: 'Logopedie voor beter spreken, verstaan en begrijpen.' },
        { tag: 'Zorgkliniek', desc: 'Professionele ooglidcorrectie, meer aanvragen sinds livegang.' },
        { tag: 'Huisarts', desc: 'Huisartsenpraktijk gevestigd in Beckenried, Zwitserland.' }
      ],
      pricingEyebrow: 'Prijspakketten', pricingH2: 'Heldere pakketten voor elke fase van groei.', pricingIntro: 'Of je nu net begint of klaar bent om op te schalen, kies het pakket dat past. Vaste prijzen, geen verrassingen achteraf.', vanaf: 'vanaf',
      startName: 'Start', startAud: 'zzp & klein', startDesc: 'Voor zzp en kleine bedrijven die snel professioneel online willen.', startCta: 'Kies Start',
      startFeatures: ['Website tot 3 pagina’s', 'Contactformulier', 'Responsive, mobielvriendelijk ontwerp', 'Oplevering binnen 7 werkdagen', '1 revisieronde'],
      groeiName: 'Groei', badge: 'Meest gekozen', groeiDesc: 'Voor bedrijven die willen opschalen en beter gevonden willen worden.', groeiCta: 'Kies Groei',
      groeiFeatures: ['Alles uit Start', 'Website tot 8 pagina’s (incl. diensten & cases)', 'Basis-SEO (meta’s, snelheid, mobiel)', 'Google Analytics 4 ingericht', '2 contentupdates eerste maand', '2 revisierondes'],
      plusName: 'Plus', plusAud: 'max. impact', plusDesc: 'Voor maximale overtuigingskracht en vindbaarheid in jouw regio.', plusCta: 'Kies Plus',
      plusFeatures: ['Alles uit Groei', '1 jaar service-abonnement gratis', 'Website tot 15 pagina’s', 'Tekstoptimalisatie & sterke CTA’s', 'Landingspagina’s per sector of regio', 'SEO eerste 3 maanden + prioriteitssupport'],
      sBadge: 'Service-abonnement', sTitle: 'E-mail, domein en hosting volledig uit handen.', sDesc: 'Wij configureren en beheren je zakelijke e-mail, domeinnaam en hosting. En gaat er iets mis? Dan helpen we je snel verder.',
      sFeat: ['Zakelijk e-mailadres', 'Domein geconfigureerd & verlengd', 'Hosting & SSL geregeld', 'Snelle hulp bij problemen'],
      billingLabel: 'Facturatie', monthly: 'Maandelijks', yearly: 'Jaarlijks −10%', subSubMonth: '/maand · of jaarlijks met 10% korting', subSubYear: '/jaar · = €18 p/m, je bespaart €24', sCta: 'Start service-abonnement', sFine: 'Geen verborgen kosten. Maandelijks opzegbaar.',
      testiEyebrow: 'Ervaringen', testiH2: 'Wat onze klanten over ons zeggen.',
      testi: [
        { q: 'Onze nieuwe website stond binnen een week live en ziet er precies uit zoals we voor ogen hadden. De communicatie verliep van begin tot eind soepel.', role: 'Logopedie' },
        { q: 'Sinds de nieuwe site krijgen we merkbaar meer aanvragen binnen. Alles werkt vlekkeloos op mobiel en we zijn beter vindbaar in Google.', role: 'Ooglidcorrectie' },
        { q: 'Heldere afspraken, snelle oplevering en een ontwerp dat echt bij ons past. Ik raad ze van harte aan.', role: 'Huisartsenpraktijk' }
      ],
      faqH2: 'Veelgestelde vragen',
      faq: [
        { q: 'Wat kost een website precies?', a: 'Een Startpakket begint vanaf €299 voor een complete site tot 3 pagina’s. Daarboven kies je Groei (vanaf €590) of Plus (vanaf €980). De prijs is vast en spreken we vooraf af, zonder verrassingen achteraf.' },
        { q: 'Hoe snel staat mijn website online?', a: 'Standaard binnen 7 werkdagen na onze intake, mits je logo, teksten en basisinformatie op tijd aanlevert. We plannen de oplevering samen in.' },
        { q: 'Wat zit er in het service-abonnement?', a: 'Voor €20 per maand regelen en beheren wij je zakelijke e-mail, domeinnaam, hosting en SSL. Gaat er iets mis, dan lossen we het snel voor je op. Maandelijks opzegbaar of jaarlijks met 10% korting.' },
        { q: 'Kan ik de website later zelf aanpassen?', a: 'Ja. We bouwen op een gebruiksvriendelijk systeem en leggen je uit hoe je teksten en afbeeldingen aanpast. Liever uit handen? Dan doen wij de updates via een contentpakket.' },
        { q: 'Wat heb je van mij nodig om te starten?', a: 'Je logo, je teksten en wat basisinformatie over je bedrijf. Heb je die nog niet? We denken mee over structuur en kunnen tekst voor je optimaliseren in het Plus-pakket.' },
        { q: 'Werken jullie ook buiten Nederland?', a: 'Ja. Onze klanten zitten door heel Nederland en zelfs daarbuiten. Zo bouwden we onlangs een site voor een huisartsenpraktijk in Zwitserland.' }
      ],
      ctaEyebrow: 'Klaar om te beginnen?', ctaH2a: 'Jouw nieuwe website,', ctaH2b: 'live binnen 7 dagen.', ctaP: 'Plan een gratis intake van 20 minuten. We bespreken je wensen en je weet meteen wat het kost, zonder verplichtingen.', ctaPrimary: 'Plan een gratis intake →',
      footerTagline: 'Betaalbare moderne websites voor zzp’ers en kleine bedrijven in heel Nederland. Live binnen 7 werkdagen.',
      colNav: 'Navigatie', home: 'Home', colServices: 'Diensten', svc1: 'Website laten maken', svc2: 'Hosting & domein', svc3: 'E-mail instellen', svc4: 'SSL & beveiliging', colContact: 'Contact', freeCall: 'Gratis gesprek', country: 'Nederland', copyright: '© 2026 MarketPost · Alle rechten voorbehouden', slogan: 'Ontworpen om vertrouwen te wekken.'
    },
    en: {
      skip: 'Skip to content', navAria: 'Main navigation', menuLabel: 'Open menu', closeLabel: 'Close menu',
      navProcess: 'Process', navServices: 'Services', navCases: 'Work', navPricing: 'Pricing', navIntake: 'Book a call', intakeFull: 'Book a free call',
      langLabel: 'Language', settingsLabel: 'Display settings', motionTitle: 'Motion', motionFull: 'All on', motionReduced: 'Scroll animations off', motionOff: 'All off',
      heroBadge: 'Web design for freelancers & small business · Netherlands',
      heroL1: 'Sharp websites', heroL2: 'for businesses', heroL3pre: 'that want to ', heroL3word: 'grow', heroL3suf: '.',
      heroSubA: 'Complete, fast and hassle-free. Hosting, domain and email included. ', heroSubStrong: 'Live within 7 working days, from €300.', heroSubB: ' No complicated projects, no hidden costs.',
      heroCtaPrimary: 'Book a free call →', heroCtaSecondary: 'See pricing',
      previewAlt: 'Example of a modern website built by MarketPost', previewUrl: 'yourbusiness.com', previewScore: '100/100 · mobile-friendly',
      previewT1: 'Your craft,', previewT2: 'beautifully', previewT3: 'online.', previewImg: 'your image / product photo', chipL1: 'working days', chipL2: 'to live',
      marqueeLead: 'Everything included, nothing to worry about',
      chips: ['Hosting', 'Own domain', 'Business email', 'SSL certificate', 'Responsive design', 'Basic SEO', 'Live in 7 days', 'Maintenance & support'],
      stat1: 'fixed starting price, no surprises', stat2: 'from kickoff to live website', stat2unit: ' days', rating: '5.0', stat3: 'average client rating', stat4: 'mobile-friendly & findable',
      dienstenEyebrow: 'What you get', dienstenH2: 'Not just pretty. Built to perform.', dienstenIntro: 'Design, tech and maintenance from one team. We deliver a complete website and keep everything running, so you can focus on your craft.',
      card1Title: 'Design that earns trust', card1Body: 'A good website is not just pretty, it radiates trust. We design clear, modern sites that fit your business and turn visitors into customers.', card1Tag1: 'Custom layout', card1Tag2: 'Conversion-focused',
      card2Title: 'Tech that is fast & secure', card2Body: 'Fast, secure and mobile-friendly websites on a solid foundation. Hosting, domain, SSL and a professional email address included.',
      card3Title: 'Quality in every detail', card3Body: 'Every website is carefully tested before it goes live. Professional, reliable and ready to grow with you.',
      card4Title: 'Maintenance & ongoing care', card4Body: 'With our service plan we fully handle email, domain and hosting. Something wrong? We help you fast.', card4PerMonth: 'per month',
      procEyebrow: 'How we work', procH2a: 'From idea to live', procH2b: 'in four steps.',
      procPrev: 'Previous step', procNext: 'Next', procHint: 'Tap the arrows to browse the steps',
      step1: 'Discovery', step2: 'Structure & style', step3: 'Build & content', step4: 'Go live',
      panel1: 'We start with a short 20-minute kickoff. Together we discuss your goals, wishes and reference sites, so we know exactly where we are headed.',
      panel2: 'We design the navigation and layout that fit your business. You provide your logo, copy and basic info. We turn it into a clear whole.',
      panel3: 'We fill the pages, set up your forms and activate hosting and domain. Everything is carefully built and tested on every device.',
      panel4: 'Within 7 working days we put your site online and run a final test. After that, if you like, we keep everything running for you.',
      casesEyebrow: 'Recent work', casesH2: 'Sites we recently launched.', beTheNext: 'Be the next →',
      cases: [
        { tag: 'Speech therapy', desc: 'Speech therapy for better speaking, listening and understanding.' },
        { tag: 'Clinic', desc: 'Professional eyelid surgery, more enquiries since launch.' },
        { tag: 'GP practice', desc: 'Family doctor practice based in Beckenried, Switzerland.' }
      ],
      pricingEyebrow: 'Pricing', pricingH2: 'Clear packages for every stage of growth.', pricingIntro: 'Whether you are just starting out or ready to scale, choose the package that fits. Fixed prices, no surprises afterwards.', vanaf: 'from',
      startName: 'Start', startAud: 'freelance & small', startDesc: 'For freelancers and small businesses that want a professional site fast.', startCta: 'Choose Start',
      startFeatures: ['Website up to 3 pages', 'Contact form', 'Responsive, mobile-friendly design', 'Delivered within 7 working days', '1 revision round'],
      groeiName: 'Growth', badge: 'Most chosen', groeiDesc: 'For businesses that want to scale and be found more easily.', groeiCta: 'Choose Growth',
      groeiFeatures: ['Everything in Start', 'Website up to 8 pages (incl. services & cases)', 'Basic SEO (meta, speed, mobile)', 'Google Analytics 4 set up', '2 content updates in month one', '2 revision rounds'],
      plusName: 'Plus', plusAud: 'max impact', plusDesc: 'For maximum impact and visibility in your region.', plusCta: 'Choose Plus',
      plusFeatures: ['Everything in Growth', '1 year service plan free', 'Website up to 15 pages', 'Copy optimisation & strong CTAs', 'Landing pages per sector or region', 'SEO for the first 3 months + priority support'],
      sBadge: 'Service plan', sTitle: 'Email, domain and hosting fully off your plate.', sDesc: 'We configure and manage your business email, domain and hosting. And if something breaks? We help you fast.',
      sFeat: ['Business email address', 'Domain configured & renewed', 'Hosting & SSL handled', 'Fast help when issues arise'],
      billingLabel: 'Billing', monthly: 'Monthly', yearly: 'Yearly −10%', subSubMonth: '/month · or yearly with 10% off', subSubYear: '/year · = €18/mo, you save €24', sCta: 'Start service plan', sFine: 'No hidden costs. Cancel monthly.',
      testiEyebrow: 'Reviews', testiH2: 'What our clients say about us.',
      testi: [
        { q: 'Our new website was live within a week and looks exactly as we imagined. Communication was smooth from start to finish.', role: 'Speech therapy' },
        { q: 'Since the new site we get noticeably more enquiries. Everything works flawlessly on mobile and we rank better on Google.', role: 'Eyelid surgery' },
        { q: 'Clear agreements, fast delivery and a design that truly fits us. I highly recommend them.', role: 'GP practice' }
      ],
      faqH2: 'Frequently asked questions',
      faq: [
        { q: 'What does a website cost exactly?', a: 'A Start package begins at €299 for a complete site of up to 3 pages. Above that you choose Growth (from €590) or Plus (from €980). The price is fixed and agreed up front, with no surprises afterwards.' },
        { q: 'How quickly will my website be online?', a: 'Usually within 7 working days after our kickoff, provided you deliver your logo, copy and basic info on time. We plan the delivery together.' },
        { q: 'What is included in the service plan?', a: 'For €20 per month we arrange and manage your business email, domain, hosting and SSL. If something goes wrong, we fix it fast. Cancel monthly or save 10% yearly.' },
        { q: 'Can I edit the website myself later?', a: 'Yes. We build on a user-friendly system and show you how to edit text and images. Prefer to hand it off? We handle updates via a content package.' },
        { q: 'What do you need from me to start?', a: 'Your logo, your copy and some basic information about your business. Do not have it yet? We help with structure and can optimise your copy in the Plus package.' },
        { q: 'Do you also work outside the Netherlands?', a: 'Yes. Our clients are spread across the Netherlands and beyond. We recently built a site for a GP practice in Switzerland.' }
      ],
      ctaEyebrow: 'Ready to start?', ctaH2a: 'Your new website,', ctaH2b: 'live within 7 days.', ctaP: 'Book a free 20-minute call. We discuss your wishes and you know right away what it costs, with no obligations.', ctaPrimary: 'Book a free call →',
      footerTagline: 'Affordable modern websites for freelancers and small businesses across the Netherlands. Live within 7 working days.',
      colNav: 'Navigation', home: 'Home', colServices: 'Services', svc1: 'Website design', svc2: 'Hosting & domain', svc3: 'Email setup', svc4: 'SSL & security', colContact: 'Contact', freeCall: 'Free call', country: 'Netherlands', copyright: '© 2026 MarketPost · All rights reserved', slogan: 'Designed to earn trust.'
    }
  };

  /* language-independent visual metadata for the case + testimonial cards */
  var CASE_META = [
    { name: 'Logopediepraktijk Flapper', url: 'www.logopediepraktijkflapper.nl', hue: '#6aa9c9', off: -30 },
    { name: 'Sorosh Clinics', url: 'soroshclinics.nl', hue: '#c98a6a', off: 18 },
    { name: 'Praktijk Beckenried', url: 'praxisbeckenried.ch', hue: '#7fae8a', off: -12 }
  ];
  var TESTI_META = [
    { initials: 'LF', name: 'Logopediepraktijk Flapper', off: -14 },
    { initials: 'SC', name: 'Sorosh Clinics', off: 22 },
    { initials: 'HB', name: 'Praktijk Beckenried', off: -14 }
  ];

  /* ---- state ------------------------------------------------------------- */
  var prefersReduced = false;
  try { prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var state = {
    lang: 'nl',
    motion: prefersReduced ? 'reduced' : 'full',
    mobile: false,
    a11yOpen: false,
    billing: 'month',
    faqOpen: 0,
    procStep: 0
  };

  /* ---- helpers ----------------------------------------------------------- */
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'style') n.style.cssText = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }

  var root = $('#mp-root');

  /* ---- i18n: static text + aria ----------------------------------------- */
  function applyI18n() {
    var t = TR[state.lang];
    $$('[data-i18n]').forEach(function (n) {
      var v = t[n.getAttribute('data-i18n')];
      if (v != null) n.textContent = v;
    });
    $$('[data-i18n-aria]').forEach(function (n) {
      var v = t[n.getAttribute('data-i18n-aria')];
      if (v != null) n.setAttribute('aria-label', v);
    });
    document.documentElement.setAttribute('lang', state.lang);
  }

  /* ---- dynamic lists ----------------------------------------------------- */
  function renderMarquee() {
    var t = TR[state.lang];
    $$('[data-marquee-set]').forEach(function (set) {
      set.innerHTML = '';
      t.chips.forEach(function (c) {
        set.appendChild(el('span', { class: 'mp-marquee__item' }, [el('span', { 'aria-hidden': 'true' }), c]));
      });
    });
  }

  function renderCases() {
    var t = TR[state.lang];
    var grid = $('[data-case-grid]');
    if (!grid) return;
    grid.innerHTML = '';
    CASE_META.forEach(function (c, i) {
      var shot = el('div', { class: 'mp-case__shot', 'aria-hidden': 'true' }, [
        el('div', { class: 'mp-case__chrome' }, ['#ff5f57', '#febc2e', '#28c840'].map(function (d) {
          return el('span', { style: 'background:' + d });
        })),
        el('div', { class: 'mp-case__mock' }, [
          el('div', { class: 'mp-case__mock-accent', style: 'background:' + c.hue }),
          el('div', { class: 'mp-case__mock-h1' }),
          el('div', { class: 'mp-case__mock-h2' }),
          el('div', { class: 'mp-case__mock-btns' }, [
            el('div', { class: 'mp-case__mock-btn', style: 'background:' + c.hue }),
            el('div', { class: 'mp-case__mock-btn--ghost' })
          ]),
          el('div', { class: 'mp-case__mock-tiles' }, [0, 1, 2].map(function () { return el('div', { class: 'mp-case__mock-tile' }); }))
        ])
      ]);
      var meta = el('div', { class: 'mp-case__meta' }, [
        el('span', { class: 'mp-case__tag' }, [t.cases[i].tag]),
        el('h3', { class: 'mp-case__name' }, [c.name]),
        el('p', { class: 'mp-case__desc' }, [t.cases[i].desc]),
        el('a', { class: 'mp-case__url', href: 'https://' + c.url, target: '_blank', rel: 'noopener noreferrer' }, [c.url + ' ↗'])
      ]);
      var article = el('article', { class: 'mp-case', 'data-reveal': '', 'data-reveal-d': String(i * 90), 'data-parallax': String(c.off) }, [shot, meta]);
      grid.appendChild(article);
    });
  }

  function renderTesti() {
    var t = TR[state.lang];
    var grid = $('[data-testi-grid]');
    if (!grid) return;
    grid.innerHTML = '';
    TESTI_META.forEach(function (m, i) {
      grid.appendChild(el('blockquote', { class: 'mp-quote', 'data-reveal': '', 'data-reveal-d': String(i * 90), 'data-parallax': String(m.off) }, [
        el('div', { class: 'mp-quote__stars', 'aria-hidden': 'true' }, ['★★★★★']),
        el('p', { class: 'mp-quote__text' }, ['“' + t.testi[i].q + '”']),
        el('footer', { class: 'mp-quote__cite' }, [
          el('span', { class: 'mp-quote__avatar', 'aria-hidden': 'true' }, [m.initials]),
          el('span', {}, [
            el('span', { class: 'mp-quote__name' }, [m.name]),
            el('span', { class: 'mp-quote__role' }, [t.testi[i].role])
          ])
        ])
      ]));
    });
  }

  function renderFaq() {
    var t = TR[state.lang];
    var list = $('[data-faq-list]');
    if (!list) return;
    list.innerHTML = '';
    t.faq.forEach(function (f, i) {
      var open = state.faqOpen === i;
      var bid = 'faq-btn-' + i, pid = 'faq-panel-' + i;
      var icon = el('span', { class: 'mp-faq__icon', 'aria-hidden': 'true' }, ['+']);
      var btn = el('button', { id: bid, type: 'button', class: 'mp-faq__btn', 'aria-expanded': String(open), 'aria-controls': pid }, [f.q, icon]);
      var panel = el('div', { id: pid, class: 'mp-faq__panel', role: 'region', 'aria-labelledby': bid }, [
        el('p', { class: 'mp-faq__answer' }, [f.a])
      ]);
      var item = el('div', { class: 'mp-faq__item' + (open ? ' is-open' : ''), 'data-reveal': '' }, [btn, panel]);
      btn.addEventListener('click', function () {
        state.faqOpen = (state.faqOpen === i) ? -1 : i;
        $$('.mp-faq__item', list).forEach(function (it, j) {
          var o = state.faqOpen === j;
          it.classList.toggle('is-open', o);
          $('.mp-faq__btn', it).setAttribute('aria-expanded', String(o));
        });
      });
      list.appendChild(item);
    });
  }

  function renderFeatures() {
    var t = TR[state.lang];
    $$('[data-features]').forEach(function (box) {
      var key = box.getAttribute('data-features');
      var arr = t[key] || [];
      var accent = box.hasAttribute('data-features-accent');
      var isList = box.tagName === 'UL';
      box.innerHTML = '';
      arr.forEach(function (f) {
        var check = el('span', { class: 'mp-check' + (accent ? ' mp-check--accent' : ''), 'aria-hidden': 'true' }, ['✓']);
        box.appendChild(el(isList ? 'li' : 'span', {}, [check, ' ' + f]));
      });
    });
  }

  function renderSubPrice() {
    var t = TR[state.lang];
    var yearly = state.billing === 'year';
    var amount = $('[data-sub-amount]');
    var sub = $('[data-sub-sub]');
    if (amount) amount.textContent = yearly ? '€216' : '€20';
    if (sub) sub.textContent = yearly ? t.subSubYear : t.subSubMonth;
  }

  function renderProcCounter() {
    var c = $('[data-proc-counter]');
    if (c) c.textContent = ('0' + (state.procStep + 1)).slice(-2) + ' / 04';
  }

  function renderDynamic() {
    renderMarquee();
    renderCases();
    renderTesti();
    renderFaq();
    renderFeatures();
    renderSubPrice();
  }

  /* ---- language ---------------------------------------------------------- */
  function setLang(lang) {
    if (state.lang === lang) return;
    state.lang = lang;
    $$('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    applyI18n();
    renderDynamic();
    // re-arm motion so freshly rendered cards/quotes get reveal + parallax hooks
    applyMotion();
  }

  /* ---- motion settings --------------------------------------------------- */
  function setMotion(mode) {
    state.motion = mode;
    state.a11yOpen = false;
    syncMotionButtons();
    syncA11y();
    applyMotion();
  }
  function syncMotionButtons() {
    $$('[data-motion]').forEach(function (b) {
      var on = b.getAttribute('data-motion') === state.motion;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', String(on));
      var chk = $('.a11y__check', b);
      if (chk) chk.textContent = on ? '✓' : '';
    });
  }
  function syncA11y() {
    var wrap = $('[data-a11y]');
    var btn = $('[data-a11y-toggle]');
    if (wrap) wrap.classList.toggle('is-open', state.a11yOpen);
    if (btn) btn.setAttribute('aria-expanded', String(state.a11yOpen));
  }

  /* ---- mobile menu ------------------------------------------------------- */
  function setMobile(open) {
    state.mobile = open;
    var panel = $('[data-mobile-panel]');
    if (panel) panel.classList.toggle('is-open', open);
    $$('[data-mobile-toggle]').forEach(function (b) {
      if (b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', String(open));
    });
  }

  /* ---- billing toggle ---------------------------------------------------- */
  var billingGroup, subAmountEl;
  function setBilling(mode) {
    state.billing = mode;
    $$('[data-bill]').forEach(function (b) {
      var on = b.getAttribute('data-bill') === mode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    renderSubPrice();
    positionToggleThumb();
    animateSubPrice();
  }
  function positionToggleThumb() {
    if (!billingGroup) return;
    var thumb = $('[data-toggle-thumb]', billingGroup);
    var active = $('[data-bill].is-active', billingGroup) || $('[data-bill]', billingGroup);
    if (!thumb || !active) return;
    thumb.style.transition = state.motion === 'off'
      ? 'none'
      : 'transform .34s cubic-bezier(.22,1,.36,1), width .34s cubic-bezier(.22,1,.36,1), opacity .2s ease';
    thumb.style.width = active.offsetWidth + 'px';
    thumb.style.height = active.offsetHeight + 'px';
    thumb.style.top = active.offsetTop + 'px';
    thumb.style.transform = 'translateX(' + (active.offsetLeft - 4) + 'px)';
    thumb.style.opacity = '1';
  }
  function animateSubPrice() {
    if (state.motion === 'off') return;
    if (!subAmountEl || !subAmountEl.animate) return;
    subAmountEl.animate(
      [{ opacity: 0.25, transform: 'translateY(10px) scale(0.92)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }],
      { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }
    );
  }

  /* ---- process carousel (reduced / off) ---------------------------------- */
  var proc;
  function updateProcessCarousel() {
    if (!proc) return;
    var step = state.procStep;
    $$('[data-step-panel]', proc).forEach(function (p, i) {
      p.style.position = 'absolute';
      p.style.transition = 'opacity .45s ease, transform .45s ease';
      p.style.opacity = i === step ? '1' : '0';
      p.style.transform = i === step ? 'translateY(0)' : 'translateY(14px)';
      p.style.pointerEvents = i === step ? 'auto' : 'none';
    });
    $$('[data-step-rail]', proc).forEach(function (r, i) { r.style.opacity = i === step ? '1' : '0.4'; });
    $$('[data-rail-fill]', proc).forEach(function (r, i) { r.style.transform = 'scaleX(' + (i <= step ? 1 : 0) + ')'; });
    var prev = $('[data-proc-prev]', proc);
    var next = $('[data-proc-next]', proc);
    if (prev) { prev.disabled = step === 0; prev.style.opacity = step === 0 ? '0.3' : '1'; prev.style.cursor = step === 0 ? 'default' : 'pointer'; }
    if (next) { next.disabled = step === 3; next.style.opacity = step === 3 ? '0.3' : '1'; next.style.cursor = step === 3 ? 'default' : 'pointer'; }
    renderProcCounter();
  }

  /* ---- motion engine (reveal + parallax + scroll story) ------------------ */
  var io = null, onScroll = null;
  function applyMotion() {
    if (!root) return;
    var mode = state.motion;
    root.setAttribute('data-motion', mode);
    try { document.documentElement.style.scrollBehavior = mode === 'off' ? 'auto' : ''; } catch (e) {}

    // teardown
    if (io) { io.disconnect(); io = null; }
    if (onScroll) { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); onScroll = null; }

    var reveals = $$('[data-reveal]', root);
    var parallax = $$('[data-parallax]', root);
    reveals.forEach(function (e) { e.style.opacity = '1'; e.style.transform = 'none'; e.style.transition = ''; e.style.transitionDelay = ''; });
    parallax.forEach(function (e) { e.style.transform = 'none'; });

    var full = mode === 'full';

    // process: sticky scroll story (full) or static carousel (reduced/off)
    if (proc) {
      var sticky = proc.firstElementChild;
      var stage = $('[data-proc-stage]', proc);
      var controls = $('[data-proc-controls]', proc);
      if (full) {
        proc.style.height = '360vh';
        if (sticky) { sticky.style.position = 'sticky'; sticky.style.top = '0'; sticky.style.height = '100vh'; sticky.style.overflow = 'hidden'; sticky.style.padding = ''; }
        if (stage) stage.style.minHeight = '420px';
        if (controls) controls.style.display = 'none';
        $$('[data-step-panel]', proc).forEach(function (p, i) { p.style.position = 'absolute'; p.style.opacity = i === 0 ? '1' : '0'; p.style.transform = 'none'; p.style.pointerEvents = ''; });
        $$('[data-step-rail]', proc).forEach(function (r, i) { r.style.opacity = i === 0 ? '1' : '0.4'; r.style.cursor = 'default'; });
        $$('[data-rail-fill]', proc).forEach(function (r) { r.style.transform = 'scaleX(0)'; });
      } else {
        proc.style.height = 'auto';
        if (sticky) { sticky.style.position = 'static'; sticky.style.top = ''; sticky.style.height = 'auto'; sticky.style.overflow = 'visible'; sticky.style.padding = '96px 0'; }
        if (stage) { stage.style.minHeight = '420px'; stage.style.overflow = 'hidden'; }
        if (controls) controls.style.display = 'flex';
        updateProcessCarousel();
      }
    }

    // reveal-on-scroll only in full motion
    if (full && 'IntersectionObserver' in window) {
      reveals.forEach(function (e) {
        var scale = e.hasAttribute('data-reveal-scale');
        e.style.opacity = '0';
        e.style.transform = scale ? 'translateY(40px) scale(.97)' : 'translateY(26px)';
        e.style.transition = 'opacity .85s cubic-bezier(.22,1,.36,1), transform .85s cubic-bezier(.22,1,.36,1)';
        e.style.transitionDelay = (parseInt(e.getAttribute('data-reveal-d') || '0', 10)) + 'ms';
      });
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.style.opacity = '1'; en.target.style.transform = 'none'; io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      reveals.forEach(function (e) { io.observe(e); });
    }

    // scroll handler: process progress always when full; parallax + cta when full
    var railFills = $$('[data-rail-fill]', root);
    var rails = $$('[data-step-rail]', root);
    var panels = $$('[data-step-panel]', root);
    var ctaBg = $('[data-cta-bg]', root);
    var cta = $('#contact');
    var panelTransition = mode === 'off' ? 'none' : 'opacity .5s ease, transform .5s ease';

    var ticking = false;
    onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var vh = window.innerHeight;
        if (full) {
          parallax.forEach(function (e) {
            var r = e.getBoundingClientRect();
            var prog = (r.top + r.height / 2 - vh / 2) / vh;
            var speed = parseFloat(e.getAttribute('data-parallax')) || 0;
            e.style.transform = 'translate3d(0,' + (prog * speed).toFixed(1) + 'px,0)';
          });
        }
        if (full && proc) {
          var pr = proc.getBoundingClientRect();
          var total = proc.offsetHeight - vh;
          var p = total > 0 ? (-pr.top) / total : 0;
          p = Math.max(0, Math.min(0.999, p));
          var active = Math.floor(p * 4);
          var local = (p * 4) - active;
          rails.forEach(function (e, i) { e.style.opacity = i === active ? '1' : '0.4'; });
          railFills.forEach(function (e, i) { e.style.transform = 'scaleX(' + (i < active ? 1 : i === active ? local : 0).toFixed(3) + ')'; });
          panels.forEach(function (e, i) {
            var on = i === active;
            e.style.transition = panelTransition;
            e.style.opacity = on ? '1' : '0';
            e.style.transform = on ? 'translateY(0)' : (mode === 'off' ? 'none' : 'translateY(18px)');
          });
        }
        if (full && ctaBg && cta) {
          var cr = cta.getBoundingClientRect();
          var pp = 1 - Math.max(0, Math.min(1, (cr.top + cr.height) / (vh + cr.height)));
          ctaBg.style.transform = 'translateY(' + (pp * -40).toFixed(1) + 'px)';
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  }

  /* ---- wiring ------------------------------------------------------------ */
  function bind() {
    proc = $('#proces');
    billingGroup = $('[data-billing]');
    subAmountEl = $('[data-sub-amount]');

    // language
    $$('[data-lang]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    // motion options
    $$('[data-motion]').forEach(function (b) {
      b.addEventListener('click', function () { setMotion(b.getAttribute('data-motion')); });
    });

    // settings panel toggle + outside click
    var a11yToggle = $('[data-a11y-toggle]');
    if (a11yToggle) a11yToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      state.a11yOpen = !state.a11yOpen;
      syncA11y();
    });
    document.addEventListener('mousedown', function (e) {
      if (!state.a11yOpen) return;
      var w = $('[data-a11y]');
      if (w && !w.contains(e.target)) { state.a11yOpen = false; syncA11y(); }
    });

    // mobile menu
    $$('[data-mobile-toggle]').forEach(function (b) {
      b.addEventListener('click', function () { setMobile(!state.mobile); });
    });
    $$('[data-mobile-link]').forEach(function (a) {
      a.addEventListener('click', function () { setMobile(false); });
    });

    // billing
    $$('[data-bill]').forEach(function (b) {
      b.addEventListener('click', function () { setBilling(b.getAttribute('data-bill')); });
    });

    // process prev / next
    var prev = $('[data-proc-prev]'), next = $('[data-proc-next]');
    if (prev) prev.addEventListener('click', function () { state.procStep = Math.max(0, state.procStep - 1); updateProcessCarousel(); });
    if (next) next.addEventListener('click', function () { state.procStep = Math.min(3, state.procStep + 1); updateProcessCarousel(); });

    // keep thumb aligned on resize
    window.addEventListener('resize', positionToggleThumb);
  }

  function init() {
    bind();
    applyI18n();
    renderDynamic();
    syncMotionButtons();
    applyMotion();
    // thumb needs layout; nudge a few times like the source did
    positionToggleThumb();
    requestAnimationFrame(positionToggleThumb);
    setTimeout(positionToggleThumb, 250);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
