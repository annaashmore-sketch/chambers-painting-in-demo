(function () {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function initStepForm(prefix) {
    const s1 = document.getElementById(prefix + '-step-1');
    if (!s1) return null;
    const steps = [s1, document.getElementById(prefix + '-step-2'), document.getElementById(prefix + '-step-3'), document.getElementById(prefix + '-step-4')];
    const nameIn = document.getElementById(prefix + '-name');
    const phoneIn = document.getElementById(prefix + '-phone');
    const errN = document.getElementById(prefix + '-err-name');
    const errP = document.getElementById(prefix + '-err-phone');
    const sum = document.getElementById(prefix + '-summary');
    const p1 = document.getElementById(prefix + '-p1');
    const p2 = document.getElementById(prefix + '-p2');
    const p3 = document.getElementById(prefix + '-p3');

    function show(n) {
      steps.forEach((el, i) => { if (el) el.classList.toggle('active', i + 1 === n); });
      if (p1) p1.classList.toggle('on', n >= 1);
      if (p2) p2.classList.toggle('on', n >= 2);
      if (p3) p3.classList.toggle('on', n >= 3);
    }
    const n1 = document.getElementById(prefix + '-next-1');
    const n2 = document.getElementById(prefix + '-next-2');
    const c1 = document.getElementById(prefix + '-choice-book');
    const c2 = document.getElementById(prefix + '-choice-contact');
    const rst = document.getElementById(prefix + '-reset');

    if (n1) n1.addEventListener('click', () => {
      if (!nameIn.value.trim()) { errN.classList.add('show'); nameIn.focus(); return; }
      errN.classList.remove('show'); show(2); phoneIn.focus();
    });
    if (n2) n2.addEventListener('click', () => {
      if (!phoneIn.value.trim()) { errP.classList.add('show'); phoneIn.focus(); return; }
      errP.classList.remove('show'); show(3);
    });
    function finish(ch) {
      sum.textContent = 'Thanks, ' + nameIn.value.trim() + '. You picked "' + ch + '" using ' + phoneIn.value.trim() + '.';
      show(4);
    }
    if (c1) c1.addEventListener('click', () => finish('Book My Free Estimate'));
    if (c2) c2.addEventListener('click', () => finish('Just Contact Me'));
    if (rst) rst.addEventListener('click', () => { nameIn.value = ''; phoneIn.value = ''; errN.classList.remove('show'); errP.classList.remove('show'); show(1); });
    return { reset: () => { nameIn.value = ''; phoneIn.value = ''; errN.classList.remove('show'); errP.classList.remove('show'); show(1); } };
  }

  const mCtrl = initStepForm('modal');
  initStepForm('inline');
  const dlg = document.getElementById('estimate-dialog');
  document.querySelectorAll('[data-open-estimate]').forEach(b => b.addEventListener('click', () => { if (mCtrl) mCtrl.reset(); if (dlg) dlg.showModal(); }));
  const closeDlg = document.getElementById('modal-close');
  const doneDlg = document.getElementById('modal-done-close');
  if (closeDlg && dlg) closeDlg.addEventListener('click', () => dlg.close());
  if (doneDlg && dlg) doneDlg.addEventListener('click', () => dlg.close());

  // 4-Slide Homepage Carousel
  const slides = document.querySelectorAll('.story-slide');
  const dots = document.querySelectorAll('.slide-dot');
  const prevBtn = document.getElementById('slide-prev');
  const nextBtn = document.getElementById('slide-next');
  const pauseBtn = document.getElementById('slide-pause');
  let curSlide = 0, paused = true;

  function goSlide(i) {
    if (!slides.length) return;
    curSlide = (i + slides.length) % slides.length;
    slides.forEach((s, idx) => s.classList.toggle('active', idx === curSlide));
    dots.forEach((d, idx) => { d.classList.toggle('active', idx === curSlide); d.setAttribute('aria-selected', idx === curSlide ? 'true' : 'false'); });
  }
  dots.forEach((d, i) => d.addEventListener('click', () => goSlide(i)));
  if (prevBtn) prevBtn.addEventListener('click', () => goSlide(curSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goSlide(curSlide + 1));
  if (pauseBtn) pauseBtn.addEventListener('click', () => { paused = !paused; pauseBtn.textContent = paused ? 'Play Slides' : 'Pause Slides'; });
  if (slides.length) setInterval(() => { if (!paused) goSlide(curSlide + 1); }, 6500);

  // Slide 2: Service Tabs with Matching Real GC Testimonials
  const svcData = [{"name":"Commercial & Industrial Painting","short":"Large-scale interior and exterior painting for plants, hospitals, campuses, federal buildings, and corporate offices.","url":"service-commercial-industrial.html","photo":"assets/corporate-lobby.jpg","author":"Ted Smith","source":"Gray Construction","text":"The work done by Chambers Painting was excellent. Qualities that stood out were safe work performance, quality workmanship, and site coordination. Your team was great to work with. We hope to do more successful work together in the future."},{"name":"Specialty & High-Performance Coatings","short":"Antimicrobial hospital coatings, electrostatic machinery painting, chemical-resistant systems, and low-VOC finishes.","url":"service-specialty-coatings.html","photo":"assets/hospital-wing.jpg","author":"Eddie Corbett Jr.","source":"Corbett Construction Co., Inc.","text":"I highly recommend Mike Chambers and Chambers Painting. They have a reputation for getting the job done and the flexibility to work in any environment from Hospital renovations to exterior restoration."},{"name":"Industrial Epoxy Flooring","short":"Heavy-duty resinous and epoxy floor coatings engineered for forklifts, chemical washdowns, and clean walkways.","url":"service-epoxy-flooring.html","photo":"assets/warehouse-epoxy.jpg","author":"Richard B. Banta Jr.","source":"Banta CMC, LLC","text":"Chambers Painting continues to be one of our 'go to' subcontractors. A lot of companies can boast quality, timeliness, and a fair price, but few can provide all of those simultaneously capping it with great customer service. Chambers Painting has done this on every one of my projects. Thanks and keep up the great work."},{"name":"Dustless Sandblasting","short":"Owned in-house dustless sandblasting system safe for structural steel, masonry, concrete, and even wood.","url":"service-dustless-sandblasting.html","photo":"assets/logistics-exterior.jpg","author":"Frank Avis","source":"Director of Operations, Abel Construction Company Inc.","text":"Chambers Painting has always been a viable source for any and all projects within the vast assortment of markets that Abel Construction operates within and someone we can call, on a moment's notice, when required for emergency response to our client's needs. From Owners, Office Staff, and Field Staff, they continue to operate in a professional manner, meeting our needs and our clients with expertise and quality performance. We look forward to many years of a continued working relationship."},{"name":"Lead Removal & Encapsulation","short":"EPA-certified lead paint removal and encapsulation for federal courthouses, historic schools, and public buildings.","url":"service-lead-encapsulation.html","photo":"assets/courthouse-lobby.jpg","author":"Kelly B Holcomb Jr.","source":"Wehr Constructors","text":"The best painting contractor in the region. From the office staff to the field they are the best I've ever worked with. They are true Christian teammates"},{"name":"Vinyl Wall Coverings & Murals","short":"Commercial Type II vinyl wall coverings, dry-erase wall-talkers, branded murals, and specialty faux finishes.","url":"service-wall-coverings.html","photo":"assets/conference-corridor.jpg","author":"Richard B. Banta Jr.","source":"Banta CMC, LLC","text":"Chambers Painting continues to be one of our 'go to' subcontractors. A lot of companies can boast quality, timeliness, and a fair price, but few can provide all of those simultaneously capping it with great customer service. Chambers Painting has done this on every one of my projects. Thanks and keep up the great work."}];
  const svcBtns = document.querySelectorAll('[data-slide2-svc]');
  svcBtns.forEach((b, i) => b.addEventListener('click', () => {
    const item = svcData[i];
    if (!item) return;
    svcBtns.forEach((x, idx) => x.classList.toggle('active', idx === i));
    document.getElementById('slide2-photo').src = item.photo;
    document.getElementById('slide2-short').textContent = item.short;
    document.getElementById('slide2-quote').textContent = '"' + item.text + '"';
    document.getElementById('slide2-author').textContent = item.author + ' · ' + item.source;
    const lnk = document.getElementById('slide2-link');
    lnk.href = item.url; lnk.textContent = 'See ' + item.name;
  }));

  // Interactive Industrial Warehouse Epoxy Floor Studio (Auto-rotates until tapped!)
  const floorMask = document.getElementById('epoxy-floor-mask');
  if (floorMask) {
    const coatings = [
      { hex: '#286BB5', dot: '#0752A4', name: 'Chambers Cobalt Epoxy', spec: 'High-Build Chemical-Resistant Resin' },
      { hex: '#7D8B99', dot: '#64748B', name: 'Industrial Steel Slate', spec: 'Heavy Forklift Abrasion-Guard' },
      { hex: '#E3B24C', dot: '#F0B854', name: 'Safety Gold High-Vis', spec: 'High-Visibility Logistics Zone' },
      { hex: '#DCE8F0', dot: '#CBD5E1', name: 'Cleanroom Gloss White', spec: 'Light-Reflective Antimicrobial Epoxy' },
      { hex: '#4C7A64', dot: '#2E664C', name: 'Plant Forest Epoxy', spec: 'Oil & Washdown Urethane Topcoat' },
      { hex: '#4B525C', dot: '#333A44', name: 'Heavy-Duty Charcoal', spec: 'Manufacturing Bay Matte Urethane' }
    ];
    let idx = 0, manual = false, stripesOn = true;
    const btns = document.querySelectorAll('[data-epoxy-chip]');
    const pill = document.getElementById('epoxy-auto-pill');
    const cName = document.getElementById('epoxy-color-name');
    const bTxt = document.getElementById('epoxy-badge-text');
    const bDot = document.getElementById('epoxy-badge-dot');
    const roller = document.getElementById('epoxy-roller');
    const stripesEl = document.getElementById('osha-stripes');
    const stripeBtn = document.getElementById('toggle-stripes-btn');

    function setEpoxy(i, byUser) {
      if (byUser) { manual = true; if (pill) pill.style.display = 'none'; }
      idx = i;
      const c = coatings[i];
      floorMask.setAttribute('fill', c.hex);
      if (cName) cName.textContent = c.name;
      if (bTxt) bTxt.textContent = c.name + ' · ' + c.spec;
      if (bDot) bDot.style.background = c.dot;
      btns.forEach((b, k) => b.classList.toggle('active', k === i));
      if (roller) {
        roller.style.background = c.dot;
        roller.classList.remove('sweeping'); void roller.offsetWidth; roller.classList.add('sweeping');
      }
    }
    btns.forEach((b, i) => b.addEventListener('click', () => setEpoxy(i, true)));
    if (stripeBtn && stripesEl) {
      stripeBtn.addEventListener('click', () => {
        stripesOn = !stripesOn;
        stripesEl.setAttribute('opacity', stripesOn ? '0.9' : '0');
        stripeBtn.textContent = stripesOn ? 'Hide OSHA Safety Aisle Stripes' : 'Add OSHA Safety Aisle Stripes';
      });
    }
    setInterval(() => {
      if (!manual && curSlide === 0) setEpoxy((idx + 1) % coatings.length, false);
    }, 2600);
  }

  // Gallery Filter
  const fBtns = document.querySelectorAll('[data-work-filter]');
  const wCards = document.querySelectorAll('[data-work-cat]');
  fBtns.forEach(b => b.addEventListener('click', () => {
    const cat = b.getAttribute('data-work-filter');
    fBtns.forEach(x => x.classList.toggle('active', x === b));
    wCards.forEach(c => { c.style.display = (cat === 'all' || c.getAttribute('data-work-cat') === cat) ? '' : 'none'; });
  }));
})();