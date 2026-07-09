// ============================================
// SCENT SELECTOR — Fashion Forward Perfume Platform
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ─── DATA ───
  const perfumeData = [
    {
      id: 1, name: 'Noir Intense', brand: 'Maison Noir',
      notes: ['Bergamot', 'Black Pepper', 'Leather', 'Oud', 'Amber'],
      rating: 4.8, price: 28500, description: 'Глубокий и чувственный восточный аромат с древесными нотами. Идеален для вечерних выходов.',
      topNotes: ['Bergamot', 'Black Pepper'], heartNotes: ['Leather', 'Oud'], baseNotes: ['Amber', 'Musk'],
      category: 'evening', skinType: ['normal', 'dry'], season: 'winter',
      image: null
    },
    {
      id: 2, name: 'Fleur de Nuit', brand: 'L\'Atelier Paris',
      notes: ['Rose', 'Jasmine', 'Sandalwood', 'Vanilla', 'Musk'],
      rating: 4.6, price: 22000, description: 'Нежный цветочный аромат с теплыми ванильными нотами. Для романтических вечеров.',
      topNotes: ['Rose', 'Jasmine'], heartNotes: ['Sandalwood'], baseNotes: ['Vanilla', 'Musk'],
      category: 'romantic', skinType: ['normal', 'oily'], season: 'spring',
      image: null
    },
    {
      id: 3, name: 'Citrus Wave', brand: 'Oceanic Scents',
      notes: ['Lemon', 'Grapefruit', 'Mint', 'Sea Salt', 'White Musk'],
      rating: 4.4, price: 14500, description: 'Свежий цитрусовый аромат с морскими аккордами. Для активного дня и спорта.',
      topNotes: ['Lemon', 'Grapefruit'], heartNotes: ['Mint', 'Sea Salt'], baseNotes: ['White Musk'],
      category: 'sport', skinType: ['normal', 'oily'], season: 'summer',
      image: null
    },
    {
      id: 4, name: 'Gourmand Délice', brand: 'Sucre Parfums',
      notes: ['Caramel', 'Cocoa', 'Hazelnut', 'Whipped Cream', 'Tonka'],
      rating: 4.7, price: 19500, description: 'Сладкий гурманский аромат с нотами карамели и какао. Для ценителей десертных ароматов.',
      topNotes: ['Caramel', 'Hazelnut'], heartNotes: ['Cocoa'], baseNotes: ['Whipped Cream', 'Tonka'],
      category: 'gourmand', skinType: ['dry'], season: 'autumn',
      image: null
    },
    {
      id: 5, name: 'Bois Mystique', brand: 'Forêt Noire',
      notes: ['Cedar', 'Pine', 'Vetiver', 'Smoke', 'Labdanum'],
      rating: 4.5, price: 26000, description: 'Смолистый лесной аромат с дымными нотами. Для уверенных в себе личностей.',
      topNotes: ['Cedar', 'Pine'], heartNotes: ['Vetiver', 'Smoke'], baseNotes: ['Labdanum'],
      category: 'evening', skinType: ['normal', 'dry'], season: 'winter',
      image: null
    },
    {
      id: 6, name: 'Soleil Blanc', brand: 'Côte d\'Azur',
      notes: ['Coconut', 'Tiare Flower', 'Sunscreen', 'White Floral', 'Amber'],
      rating: 4.3, price: 17500, description: 'Солнечный пляжный аромат с кокосом и тиаре. Летний отдых в каждом флаконе.',
      topNotes: ['Coconut', 'Tiare Flower'], heartNotes: ['Sunscreen', 'White Floral'], baseNotes: ['Amber'],
      category: 'sport', skinType: ['normal', 'oily'], season: 'summer',
      image: null
    },
    {
      id: 7, name: 'Cuir de Russie', brand: 'Heritage Parfums',
      notes: ['Birch', 'Leather', 'Tobacco', 'Honey', 'Patchouli'],
      rating: 4.9, price: 34000, description: 'Классический кожаный аромат с табачными нотами. Вневременная элегантность.',
      topNotes: ['Birch', 'Tobacco'], heartNotes: ['Leather', 'Honey'], baseNotes: ['Patchouli'],
      category: 'evening', skinType: ['dry'], season: 'autumn',
      image: null
    },
    {
      id: 8, name: 'Aqua Vitae', brand: 'Pure Elements',
      notes: ['Green Tea', 'Cucumber', 'Aloe', 'Bergamot', 'Musk'],
      rating: 4.2, price: 12000, description: 'Легкий акватический аромат с зеленым чаем. Ежедневная свежесть.',
      topNotes: ['Green Tea', 'Bergamot'], heartNotes: ['Cucumber', 'Aloe'], baseNotes: ['Musk'],
      category: 'sport', skinType: ['oily'], season: 'summer',
      image: null
    },
    {
      id: 9, name: 'Ambre Narguilé', brand: 'Oriental Tales',
      notes: ['Amber', 'Vanilla', 'Honey', 'Rum', 'Cinnamon'],
      rating: 4.7, price: 23000, description: 'Теплый янтарный аромат с пряными нотами. Для уютных вечеров.',
      topNotes: ['Cinnamon', 'Rum'], heartNotes: ['Honey', 'Amber'], baseNotes: ['Vanilla'],
      category: 'romantic', skinType: ['dry'], season: 'autumn',
      image: null
    },
    {
      id: 10, name: 'Vétiver Écarlate', brand: 'Terre Rare',
      notes: ['Grapefruit', 'Cardamom', 'Vetiver', 'Cedar', 'Leather'],
      rating: 4.6, price: 25000, description: 'Современный ветиверовый аромат с пряным акцентом. Для городских авантюристов.',
      topNotes: ['Grapefruit', 'Cardamom'], heartNotes: ['Vetiver'], baseNotes: ['Cedar', 'Leather'],
      category: 'evening', skinType: ['normal'], season: 'winter',
      image: null
    },
    {
      id: 11, name: 'Rose Rebelle', brand: 'Jardin Interdit',
      notes: ['Blackcurrant', 'Pink Pepper', 'Rose', 'Patchouli', 'Incense'],
      rating: 4.8, price: 31000, description: 'Бунтарская роза с черной смородиной и ладаном. Вызов традициям.',
      topNotes: ['Blackcurrant', 'Pink Pepper'], heartNotes: ['Rose'], baseNotes: ['Patchouli', 'Incense'],
      category: 'romantic', skinType: ['normal', 'dry'], season: 'spring',
      image: null
    },
    {
      id: 12, name: 'Matcha Meditation', brand: 'Zen Fragrances',
      notes: ['Matcha', 'Rice', 'Milk', 'Almond', 'White Chocolate'],
      rating: 4.4, price: 16500, description: 'Спокойный аромат матча с молочными нотами. Медитация в каждом вдохе.',
      topNotes: ['Matcha', 'Almond'], heartNotes: ['Rice', 'Milk'], baseNotes: ['White Chocolate'],
      category: 'gourmand', skinType: ['normal', 'dry'], season: 'spring',
      image: null
    }
  ];

  const blogPosts = [
    { tag: 'ТРЕНДЫ', title: '5 главных ароматических трендов 2026', excerpt: 'От молекулярной парфюмерии до реконструкции винтажных композиций — рассказываем о главных направлениях сезона.', author: 'Екатерина Волкова', date: '12.06.2026' },
    { tag: 'ХРАНЕНИЕ', title: 'Как правильно хранить духи: гид', excerpt: 'Свет, температура и влажность — три врага вашего парфюма. Узнайте, как продлить жизнь любимым ароматам.', author: 'Александр Морозов', date: '08.06.2026' },
    { tag: 'ГИД', title: 'Сочетание ароматов: слоининг', excerpt: 'Техника наслаивания парфюмов для создания уникального шлейфа. Правила и лучшие комбинации.', author: 'Мария Петрова', date: '01.06.2026' },
    { tag: 'ВЫБОР', title: 'Ароматы для офиса и деловых встреч', excerpt: 'Как не переборщить с парфюмом в рабочей обстановке. Подборка сдержанных и элегантных композиций.', author: 'Дмитрий Ковалев', date: '25.05.2026' }
  ];

  const timelineData = [
    { year: 1889, title: 'Jicky — первый современный парфюм', desc: 'Guerlain создает Jicky, объединив натуральные и синтетические компоненты. Этот аромат стал революцией и положил начало современной парфюмерии.' },
    { year: 1921, title: 'Chanel No. 5 — легенда рождается', desc: 'Эрнест Бо создает для Габриэль Шанель альдегидный аромат, который изменил представление о женственности. До сих пор самый узнаваемый парфюм в мире.' },
    { year: 1966, title: 'Eau Sauvage — свежесть в мужской парфюмерии', desc: 'Christian Dior выпускает Eau Sauvage с революционной нотой дигидромирценола. Новый стандарт мужской свежести.' },
    { year: 1977, title: 'Opium — восточная роскошь', desc: 'Yves Saint Laurent создает Opium, броский восточный аромат, ставший символом 80-х годов. Скандальный и желанный.' },
    { year: 1990, title: 'Acqua di Giò — аромат средиземноморья', desc: 'Giorgio Armani выпускает Acqua di Giò, задавший новый тренд на морские и свежие ароматы. Бестселлер на десятилетия.' },
    { year: 2010, title: 'Aventus — нишевая революция', desc: 'Creed Aventus меняет правила игры, показывая, что независимые бренды могут конкурировать с гигантами. Начало эры нишевой парфюмерии.' },
    { year: 2024, title: 'AI-парфюмерия — ароматы будущего', desc: 'Искусственный интеллект начинает создавать молекулярные композиции, недоступные человеческому обонянию. Новая эра персонализации.' }
  ];

  const priceData = [
    { name: 'Noir Intense', brand: 'Maison Noir', size: '50ml', ru: '28 500 ₽', link: '#' },
    { name: 'Fleur de Nuit', brand: "L'Atelier Paris", size: '50ml', ru: '22 000 ₽', link: '#' },
    { name: 'Citrus Wave', brand: 'Oceanic Scents', size: '100ml', ru: '14 500 ₽', link: '#' },
    { name: 'Cuir de Russie', brand: 'Heritage Parfums', size: '50ml', ru: '34 000 ₽', link: '#' },
    { name: 'Rose Rebelle', brand: 'Jardin Interdit', size: '75ml', ru: '31 000 ₽', link: '#' }
  ];

  // ─── MOBILE NAV ───
  const burger = document.querySelector('.nav-burger');
  const navLinks = document.querySelector('.nav-links');
  if (burger && navLinks) {
    burger.addEventListener('click', () => navLinks.classList.toggle('active'));
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.addEventListener('click', () => navLinks.classList.remove('active'));
    });
  }

  // ─── SCROLL ANIMATIONS ───
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  // ─── QUIZ ───
  let currentStep = 0;
  const quizAnswers = { scent: null, style: null, time: null, skin: null };

  const questions = [
    { q: 'Какие ароматы вы предпочитаете?', desc: 'Выберите группу, которая вам ближе всего', key: 'scent',
      options: [
        { icon: '🍊', label: 'Цитрусовые и свежие', value: 'citrus' },
        { icon: '🌹', label: 'Цветочные и романтичные', value: 'floral' },
        { icon: '🌲', label: 'Древесные и землистые', value: 'woody' },
        { icon: '🍫', label: 'Гурманские и сладкие', value: 'gourmand' },
        { icon: '🌙', label: 'Восточные и пряные', value: 'oriental' }
      ]
    },
    { q: 'Какой у вас образ жизни?', desc: 'В какое время вы чаще всего носите парфюм?', key: 'style',
      options: [
        { icon: '💼', label: 'Офисный / деловой', value: 'office' },
        { icon: '🏃', label: 'Активный / спорт', value: 'active' },
        { icon: '🌆', label: 'Вечерний / светский', value: 'evening' },
        { icon: '❤️', label: 'Романтические встречи', value: 'romantic' }
      ]
    },
    { q: 'Какое время суток вам ближе?', desc: 'Когда вы чаще всего наносите аромат?', key: 'time',
      options: [
        { icon: '☀️', label: 'Утро / день', value: 'day' },
        { icon: '🌅', label: 'Вечер / закат', value: 'evening' },
        { icon: '🌙', label: 'Ночь', value: 'night' },
        { icon: '🔄', label: 'В любое время', value: 'any' }
      ]
    },
    { q: 'Какой у вас тип кожи?', desc: 'Это помогает подобрать стойкость аромата', key: 'skin',
      options: [
        { icon: '✨', label: 'Нормальная', value: 'normal' },
        { icon: '💧', label: 'Сухая', value: 'dry' },
        { icon: '🌟', label: 'Жирная', value: 'oily' },
        { icon: '🔄', label: 'Комбинированная', value: 'combination' }
      ]
    }
  ];

  function renderQuiz() {
    const container = document.getElementById('quiz-content');
    if (!container) return;
    const total = questions.length;
    const q = questions[currentStep];
    const answered = quizAnswers[q.key];

    let stepsHtml = '';
    for (let i = 0; i < total; i++) {
      const cls = i === currentStep ? 'active' : (quizAnswers[questions[i].key] ? 'done' : '');
      stepsHtml += `<div class="quiz-step ${cls}">${i + 1}</div>`;
    }

    let optsHtml = '';
    q.options.forEach((opt, idx) => {
      const sel = quizAnswers[q.key] === opt.value ? 'selected' : '';
      optsHtml += `
        <button class="quiz-option ${sel}" data-value="${opt.value}" data-key="${q.key}">
          <span class="quiz-option-icon">${opt.icon}</span>
          <span>${opt.label}</span>
        </button>
      `;
    });

    container.innerHTML = `
      <div class="quiz-progress">${stepsHtml}</div>
      <div class="quiz-question">
        <h3>${q.q}</h3>
        <p>${q.desc}</p>
      </div>
      <div class="quiz-options" data-key="${q.key}">${optsHtml}</div>
      <div class="quiz-nav">
        <button class="quiz-prev" ${currentStep === 0 ? 'disabled' : ''}>Назад</button>
        <button class="quiz-next" ${!answered ? 'disabled' : ''}>${currentStep === total - 1 ? 'Узнать результат' : 'Далее'}</button>
      </div>
    `;

    container.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        const key = btn.dataset.key;
        quizAnswers[key] = btn.dataset.value;
        const next = container.querySelector('.quiz-next');
        next.disabled = false;
      });
    });

    const nextBtn = container.querySelector('.quiz-next');
    const prevBtn = container.querySelector('.quiz-prev');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentStep < total - 1) {
          currentStep++;
          renderQuiz();
        } else {
          showQuizResults();
        }
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentStep > 0) {
          currentStep--;
          renderQuiz();
        }
      });
    }
  }

  function showQuizResults() {
    const container = document.getElementById('quiz-content');
    let results = [...perfumeData];

    // Simple matching algorithm
    if (quizAnswers.scent === 'citrus') results = results.filter(p => p.notes.some(n => ['Lemon','Grapefruit','Bergamot','Green Tea','Cucumber'].includes(n)));
    else if (quizAnswers.scent === 'floral') results = results.filter(p => p.notes.some(n => ['Rose','Jasmine','Tiare Flower','White Floral'].includes(n)));
    else if (quizAnswers.scent === 'woody') results = results.filter(p => p.notes.some(n => ['Cedar','Pine','Vetiver','Sandalwood','Oud'].includes(n)));
    else if (quizAnswers.scent === 'gourmand') results = results.filter(p => p.notes.some(n => ['Caramel','Cocoa','Vanilla','Matcha','Almond'].includes(n)));
    else if (quizAnswers.scent === 'oriental') results = results.filter(p => p.notes.some(n => ['Amber','Incense','Patchouli','Leather','Tobacco'].includes(n)));

    if (quizAnswers.style === 'office') results = results.filter(p => p.category === 'sport' || p.category === 'romantic');
    else if (quizAnswers.style === 'active') results = results.filter(p => p.category === 'sport');
    else if (quizAnswers.style === 'evening') results = results.filter(p => p.category === 'evening');
    else if (quizAnswers.style === 'romantic') results = results.filter(p => p.category === 'romantic');

    if (quizAnswers.skin === 'dry') results = results.filter(p => p.skinType.includes('dry'));
    else if (quizAnswers.skin === 'oily') results = results.filter(p => p.skinType.includes('oily'));

    if (results.length === 0) results = perfumeData.slice(0, 5);

    results = results.slice(0, 6);

    let cardsHtml = '';
    results.forEach((p, i) => {
      const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
      cardsHtml += `
        <div class="quiz-result-card fade-in" style="animation-delay: ${i * 0.1}s">
          <div class="quiz-result-card-rank">${String(i + 1).padStart(2, '0')}</div>
          <h4>${p.name}</h4>
          <div class="brand">${p.brand}</div>
          <div class="notes">
            ${p.notes.slice(0, 4).map(n => `<span class="note-tag">${n}</span>`).join('')}
          </div>
          <div class="desc">${p.description}</div>
          <div class="rating">
            <span class="rating-stars">${stars}</span>
            <span>${p.rating}</span>
            <span style="margin-left:auto;color:var(--gold)">${p.price.toLocaleString('ru-RU')} ₽</span>
          </div>
        </div>
      `;
    });

    container.innerHTML = `
      <div class="quiz-result active">
        <div class="quiz-question">
          <h3>Ваш персональный подбор</h3>
          <p>Мы подобрали ${results.length} ароматов на основе ваших предпочтений</p>
        </div>
        <div class="quiz-result-grid">${cardsHtml}</div>
        <div class="quiz-nav" style="margin-top:40px">
          <button class="quiz-restart">Пройти заново</button>
        </div>
      </div>
    `;

    container.querySelector('.quiz-restart')?.addEventListener('click', () => {
      currentStep = 0;
      quizAnswers.scent = null;
      quizAnswers.style = null;
      quizAnswers.time = null;
      quizAnswers.skin = null;
      renderQuiz();
    });

    setTimeout(() => {
      container.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    }, 100);
  }

  const quizStartBtn = document.querySelector('#start-quiz');
  if (quizStartBtn) {
    quizStartBtn.addEventListener('click', () => {
      document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' });
      renderQuiz();
    });
  }

  if (document.getElementById('quiz-content')) {
    renderQuiz();
  }

  // ─── MOODBOARD ───
  const availableNotes = ['🍊 Citrus', '🌹 Rose', '🌲 Cedar', '🍫 Cocoa', '🌿 Vetiver', '🧂 Sea Salt',
    '🍑 Peach', '🌺 Jasmine', '🪵 Sandalwood', '🍦 Vanilla', '🖤 Leather', '💨 Smoke',
    '🍋 Lemon', '🌶 Pepper', '🍯 Honey', '🌙 Amber', '🌱 Green Tea', '🌊 Ozone'
  ];

  let moodboardNotes = [];
  const moodboardNotesContainer = document.querySelector('.moodboard-notes');
  const moodboardCanvas = document.querySelector('.moodboard-canvas');

  function renderMoodboardNotes() {
    if (!moodboardNotesContainer) return;
    moodboardNotesContainer.innerHTML = '';
    availableNotes.forEach(note => {
      if (moodboardNotes.includes(note)) return;
      const el = document.createElement('div');
      el.className = 'moodboard-note';
      el.draggable = true;
      el.textContent = note;
      el.dataset.note = note;

      el.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', note);
        el.classList.add('dragging');
      });
      el.addEventListener('dragend', () => el.classList.remove('dragging'));

      moodboardNotesContainer.appendChild(el);
    });
  }

  if (moodboardCanvas) {
    moodboardCanvas.addEventListener('dragover', (e) => e.preventDefault());
    moodboardCanvas.addEventListener('drop', (e) => {
      e.preventDefault();
      const note = e.dataTransfer.getData('text/plain');
      if (!note || moodboardNotes.includes(note)) return;

      moodboardNotes.push(note);
      const rect = moodboardCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left - 60;
      const y = e.clientY - rect.top - 20;

      const el = document.createElement('div');
      el.className = 'dropped-note';
      el.textContent = note;
      el.style.left = Math.max(0, Math.min(x, rect.width - 140)) + 'px';
      el.style.top = Math.max(0, Math.min(y, rect.height - 40)) + 'px';

      // Enable dragging within canvas
      let isDragging = false;
      let offsetX, offsetY;
      el.addEventListener('mousedown', (ev) => {
        isDragging = true;
        offsetX = ev.clientX - el.getBoundingClientRect().left;
        offsetY = ev.clientY - el.getBoundingClientRect().top;
        el.style.zIndex = 10;
      });
      document.addEventListener('mousemove', (ev) => {
        if (!isDragging) return;
        const canvasRect = moodboardCanvas.getBoundingClientRect();
        let nx = ev.clientX - canvasRect.left - offsetX;
        let ny = ev.clientY - canvasRect.top - offsetY;
        nx = Math.max(0, Math.min(nx, canvasRect.width - el.offsetWidth));
        ny = Math.max(0, Math.min(ny, canvasRect.height - el.offsetHeight));
        el.style.left = nx + 'px';
        el.style.top = ny + 'px';
      });
      el.addEventListener('mouseup', () => {
        isDragging = false;
        el.style.zIndex = 1;
      });

      moodboardCanvas.appendChild(el);

      // Remove hint
      const hint = moodboardCanvas.querySelector('h4');
      if (hint) hint.remove();

      renderMoodboardNotes();
      updateMoodboardResults();
    });
  }

  function updateMoodboardResults() {
    const container = document.querySelector('.moodboard-result');
    if (!container) return;

    if (moodboardNotes.length === 0) {
      container.classList.remove('active');
      return;
    }

    // Remove flavor text from notes for matching
    const cleanNotes = moodboardNotes.map(n => n.replace(/^[^\s]+\s/, ''));

    let matches = perfumeData.filter(p =>
      p.notes.some(n => cleanNotes.some(cn => n.toLowerCase().includes(cn.toLowerCase())))
    );

    if (matches.length === 0) matches = perfumeData.slice(0, 3);

    container.classList.add('active');
    container.innerHTML = matches.slice(0, 4).map(p => `
      <div style="border:1px solid var(--dark-gray);padding:24px">
        <h5 style="font-family:var(--font-serif);font-size:1.1rem;margin-bottom:4px">${p.name}</h5>
        <div style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.15em;color:var(--gold);margin-bottom:8px">${p.brand}</div>
        <div style="font-size:0.8rem;color:var(--cream)">${p.description}</div>
      </div>
    `).join('');
  }

  renderMoodboardNotes();

  // ─── SIMILAR FRAGRANCES ───
  const similarInput = document.querySelector('.similar-input input');
  const similarBtn = document.querySelector('.similar-input button');
  const similarGrid = document.querySelector('.similar-grid');

  function renderSimilarFragrances(searchTerm = '') {
    if (!similarGrid) return;
    let filtered = perfumeData;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = perfumeData.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.notes.some(n => n.toLowerCase().includes(term))
      );
    }

    // For each, find similar ones based on shared notes
    let html = '';
    const display = filtered.slice(0, 4);
    display.forEach(p => {
      const similar = perfumeData
        .filter(sp => sp.id !== p.id)
        .map(sp => ({
          ...sp,
          matchScore: sp.notes.filter(n => p.notes.includes(n)).length / Math.max(sp.notes.length, p.notes.length)
        }))
        .sort((a, b) => b.matchScore - a.matchScore)
        .slice(0, 3);

      html += `
        <div class="similar-card fade-in">
          <div class="match">${(p.rating * 20).toFixed(0)}%</div>
          <h4>${p.name}</h4>
          <div class="subtitle">${p.brand}</div>
          <div class="similar-notes">
            ${p.notes.slice(0, 3).map(n => `<span>${n}</span>`).join('')}
          </div>
          <div class="price-range">От ${p.price.toLocaleString('ru-RU')} ₽</div>

          ${similar.length > 0 ? `
            <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--dark-gray)">
              <div style="font-size:0.65rem;text-transform:uppercase;letter-spacing:0.15em;color:var(--gold);margin-bottom:12px">Похожие ароматы</div>
              ${similar.map(s => `
                <div style="display:flex;justify-content:space-between;padding:6px 0;font-size:0.8rem;border-bottom:1px solid var(--dark-gray)">
                  <span>${s.name} — ${s.brand}</span>
                  <span style="color:var(--gold)">${(s.matchScore * 100).toFixed(0)}%</span>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    });

    similarGrid.innerHTML = html;
    setTimeout(() => {
      similarGrid.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    }, 100);
  }

  if (similarBtn && similarInput) {
    similarBtn.addEventListener('click', () => renderSimilarFragrances(similarInput.value));
    similarInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') renderSimilarFragrances(similarInput.value);
    });
  }

  renderSimilarFragrances();

  // ─── SUBSCRIPTION ───
  document.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.subscription-plan').querySelectorAll('.theme-option').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.querySelectorAll('.subscribe-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const original = btn.textContent;
      btn.textContent = '✓ ОФОРМЛЕНО';
      btn.style.borderColor = 'var(--gold)';
      btn.style.color = 'var(--gold)';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.borderColor = '';
        btn.style.color = '';
      }, 3000);
    });
  });

  // ─── TIMELINE ───
  const timelineContainer = document.querySelector('.timeline');
  if (timelineContainer) {
    timelineContainer.innerHTML = timelineData.map((item, i) => `
      <div class="timeline-item fade-in">
        <div class="timeline-year">${item.year}</div>
        <div class="timeline-content">
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </div>
      </div>
    `).join('');
    setTimeout(() => {
      timelineContainer.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    }, 100);
  }

  // ─── PRICE COMPARISON ───
  const tableBody = document.querySelector('#comparison-table tbody');
  function renderComparisonTable(data) {
    if (!tableBody) return;
    tableBody.innerHTML = data.map(row => `
      <tr>
        <td><strong>${row.name}</strong><br><span style="font-size:0.7rem;color:var(--light-gray)">${row.brand}</span></td>
        <td>${row.size}</td>
        <td class="price-highlight">${row.ru}</td>
        <td><a href="${row.link}" class="shop-link">Магазин →</a></td>
      </tr>
    `).join('');
  }
  renderComparisonTable(priceData);

  const filterSearch = document.querySelector('#filter-search');
  if (filterSearch) {
    filterSearch.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      const filtered = priceData.filter(p =>
        p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term)
      );
      renderComparisonTable(filtered);
    });
  }

  // ─── GAMIFICATION ───
  // Quest progress simulation
  document.querySelectorAll('.quest-progress-fill').forEach(fill => {
    const width = fill.dataset.progress || Math.floor(Math.random() * 80) + 20;
    fill.style.width = width + '%';
  });

  // ─── BLOG ───
  const blogGrid = document.querySelector('.blog-grid');
  if (blogGrid) {
    blogGrid.innerHTML = blogPosts.map(post => `
      <article class="blog-card fade-in">
        <div class="blog-card-image"></div>
        <div class="blog-card-content">
          <span class="tag">${post.tag}</span>
          <h4>${post.title}</h4>
          <p>${post.excerpt}</p>
          <div class="author">${post.author} · ${post.date}</div>
        </div>
      </article>
    `).join('');
    setTimeout(() => {
      blogGrid.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    }, 100);
  }

  // ─── PARALLAX EFFECT ON HERO ───
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrollY = window.pageYOffset;
      const shapes = hero.querySelectorAll('.hero-bg-shape');
      shapes.forEach((shape, i) => {
        const speed = 0.1 + i * 0.05;
        shape.style.transform = `translateY(${scrollY * speed}px)`;
      });
    });
  }

  // ─── COUNTER ANIMATION ───
  function animateCounters() {
    document.querySelectorAll('.gamification-stat .number').forEach(el => {
      const target = parseInt(el.textContent);
      if (isNaN(target)) return;
      let current = 0;
      const increment = Math.ceil(target / 30);
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current + (el.textContent.includes('+') ? '+' : '');
      }, 40);
    });
  }

  const gamificationSection = document.querySelector('.gamification-dashboard');
  if (gamificationSection) {
    const gamObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          gamObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    gamObs.observe(gamificationSection);
  }

  console.log('⟡ SCENT SELECTOR — Fashion Forward Perfume Platform ⟡');
  console.log('Design inspired by Balenciaga — Minimalist Luxury');
});
