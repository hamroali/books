import getIcon from '../components/Icons.js';
import toast from '../components/Toast.js';

// Contact form delivers straight to Telegram from the browser — no backend endpoint needed.
const TELEGRAM_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

export const renderLandingPage = (containerId, onStartClick) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Mock featured books to showcase
  const featuredBooks = [
    {
      title: 'Atomic Habits',
      author: 'James Clear',
      genre: 'Shaxsiy rivojlanish',
      coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=300',
      rating: 5,
      pages: 320
    },
    {
      title: 'Clean Architecture',
      author: 'Robert C. Martin',
      genre: 'Dasturlash',
      coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=300',
      rating: 5,
      pages: 430
    },
    {
      title: 'Deep Work',
      author: 'Cal Newport',
      genre: 'Samaradorlik',
      coverUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=300',
      rating: 4,
      pages: 304
    },
    {
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      genre: 'Tizimlar arxitekturasi',
      coverUrl: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=300',
      rating: 5,
      pages: 616
    }
  ];

  container.innerHTML = `
    <div class="landing-container">
      <!-- Sticky Header -->
      <header class="landing-header" id="landing-header">
        <a href="#" class="landing-logo">
          ${getIcon('book')}
          <span>MyLibrary</span>
        </a>
        <div class="landing-header-actions">
          <button class="btn btn-outline" id="landing-login-btn">Kirish</button>
          <button class="btn btn-primary" id="landing-header-start-btn">Ro'yxatdan o'tish</button>
        </div>
      </header>

      <!-- Hero Section -->
      <main class="hero-section">
        <div class="hero-content">
          <div class="hero-tag">
            ${getIcon('sparkles', '', 14)} Mutolaa olamiga xush kelibsiz
          </div>
          <h1 class="hero-title">Shaxsiy kitob mutolaasi va <span class="gradient-text">progress tahlili</span></h1>
          <p class="hero-desc">
            Kitoblaringizni ro'yxatga oling, kunlik va yillik maqsadlar qo'ying, o'qish tezligingiz va oylik faolligingizni chiroyli grafiklar orqali kuzatib boring.
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary btn-glow" id="landing-start-btn" style="padding: 1rem 2rem; font-size: 1.1rem;">
              Bepul boshlash
            </button>
            <span class="hero-mini-note">${getIcon('check', '', 16)} Ro'yxatdan o'tish 30 soniya, kredit karta shart emas</span>
          </div>

          <div class="hero-stats-ribbon">
            <div class="hero-stat-item">
              <span class="hero-stat-value">12,000+</span>
              <span class="hero-stat-label">Kuzatilgan kitoblar</span>
            </div>
            <div class="hero-stat-item">
              <span class="hero-stat-value">3,400+</span>
              <span class="hero-stat-label">Faol o'quvchilar</span>
            </div>
            <div class="hero-stat-item">
              <span class="hero-stat-value">4.9 / 5</span>
              <span class="hero-stat-label">Foydalanuvchi reytingi</span>
            </div>
          </div>
        </div>
        <div class="hero-image-wrapper">
          <!-- Floating badges -->
          <div class="badge-float badge-float-1">
            <div class="badge-float-icon" style="background: var(--success-light); color: var(--success);">
              ${getIcon('trendingUp', '', 18)}
            </div>
            <div class="badge-float-text">
              <strong>+24 sahifa</strong>
              <span>bugungi progress</span>
            </div>
          </div>
          <div class="badge-float badge-float-2">
            <div class="badge-float-icon" style="background: var(--primary-glow); color: var(--primary);">
              ${getIcon('award', '', 18)}
            </div>
            <div class="badge-float-text">
              <strong>35 / 50</strong>
              <span>yillik maqsad</span>
            </div>
          </div>

          <!-- Premium Mockup Display -->
          <div class="hero-mockup">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid var(--border-color); padding-bottom: 12px; margin-bottom: 16px;">
              <span style="font-weight: 700; font-size: 0.9rem; color: var(--text-secondary); display: flex; align-items: center; gap: 8px;">
                ${getIcon('chart', '', 16)} O'qish tahlillari
              </span>
              <span class="book-badge reading" style="font-size: 0.65rem;">Faol</span>
            </div>

            <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 16px;">
              <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=200" alt="Mock" style="width: 50px; height: 75px; object-fit: cover; border-radius: 4px;">
              <div>
                <h4 style="font-size: 0.9rem; font-weight: 700; margin-bottom: 4px;">Atomic Habits</h4>
                <p style="font-size: 0.75rem; color: var(--text-secondary);">James Clear</p>
                <div class="progress-container" style="height: 6px; width: 140px; margin-top: 8px;">
                  <div class="progress-bar" style="width: 60%;"></div>
                </div>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; text-align: center;">
              <div style="background: var(--bg-primary); padding: 8px; border-radius: 6px; border: 1px solid var(--border-color);">
                <div style="font-size: 0.7rem; color: var(--text-secondary);">Bugun o'qildi</div>
                <div style="font-size: 1.1rem; font-weight: 800; color: var(--primary);">24 sahifa</div>
              </div>
              <div style="background: var(--bg-primary); padding: 8px; border-radius: 6px; border: 1px solid var(--border-color);">
                <div style="font-size: 0.7rem; color: var(--text-secondary);">Yillik maqsad</div>
                <div style="font-size: 1.1rem; font-weight: 800; color: var(--success);">35 / 50 ta</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- Dashboard-style Preview: reuses the exact same components as the real Dashboard page -->
      <section class="features-section reveal">
        <div class="features-header">
          <span class="section-eyebrow">${getIcon('chart', '', 14)} Boshqaruv paneli</span>
          <h2 class="features-title">Shaxsiy boshqaruv panelingiz shunday ko'rinadi</h2>
          <p style="color: var(--text-secondary);">Tizimga kirgach, kutubxonangiz haqidagi barcha ma'lumotlar aynan shu uslubdagi panelda jamlanadi</p>
        </div>

        <div class="dashboard-preview-frame">
          <div class="stats-grid" style="pointer-events: none; margin-bottom: var(--spacing-lg);">
            <div class="stat-card">
              <div class="stat-header"><span>Jami kitoblar</span><span class="stat-icon">${getIcon('book')}</span></div>
              <div class="stat-value">42</div>
              <div class="stat-desc">O'qilayotgan & Tugatilgan</div>
            </div>
            <div class="stat-card accent">
              <div class="stat-header"><span>Tugatilgan</span><span class="stat-icon">${getIcon('check')}</span></div>
              <div class="stat-value">28</div>
              <div class="stat-desc">O'qib bo'lingan kitoblar</div>
            </div>
            <div class="stat-card success">
              <div class="stat-header"><span>O'qilmoqda</span><span class="stat-icon">${getIcon('loader')}</span></div>
              <div class="stat-value">3</div>
              <div class="stat-desc">Ayni paytda o'qilayotgan</div>
            </div>
            <div class="stat-card warning">
              <div class="stat-header"><span>Oylik o'qish</span><span class="stat-icon">${getIcon('trendingUp')}</span></div>
              <div class="stat-value">540</div>
              <div class="stat-desc">Shu oyda o'qilgan sahifalar</div>
            </div>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; pointer-events: none;">
            <div class="goal-widget" style="margin-bottom: 0;">
              <div class="goal-header">
                <span class="goal-title">${getIcon('award')} Yillik maqsad</span>
              </div>
              <div class="progress-container"><div class="progress-bar" style="width: 70%;"></div></div>
              <div class="progress-info"><span>Progress: 35 / 50 kitob</span><span>70%</span></div>
            </div>
            <div class="goal-widget" style="margin-bottom: 0;">
              <div class="goal-header">
                <span class="goal-title">${getIcon('calendar')} Kunlik maqsad</span>
              </div>
              <div class="progress-container"><div class="progress-bar" style="width: 100%; background: linear-gradient(90deg, var(--accent), var(--success));"></div></div>
              <div class="progress-info"><span>Bugun o'qildi: 24 / 20 sahifa</span><span>100%</span></div>
            </div>
            <div class="goal-widget" style="margin-bottom: 0;">
              <div class="goal-header">
                <span class="goal-title">${getIcon('shoppingBag')} Yangi kitob sotib olish</span>
              </div>
              <div class="progress-container"><div class="progress-bar" style="width: 42%; background: linear-gradient(90deg, var(--warning), var(--primary));"></div></div>
              <div class="progress-info"><span>Sotib olindi: 5 / 12 ta</span><span>42%</span></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Books Section -->
      <section class="features-section reveal" style="background: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); padding: 4rem var(--spacing-md);">
        <div class="features-header">
          <span class="section-eyebrow">${getIcon('book', '', 14)} Namuna</span>
          <h2 class="features-title">Mashhur kitoblar namunasi</h2>
          <p style="color: var(--text-secondary);">MyLibrary kutubxonasida kitoblaringiz qanday ko'rinishda saqlanishini ko'ring</p>
        </div>
        <div class="showcase-frame">
          <div class="books-grid showcase-books-grid">
            ${featuredBooks.map((book, index) => {
              const stars = [];
              for (let i = 1; i <= 5; i++) {
                stars.push(getIcon('star', i <= book.rating ? '' : 'empty', 14));
              }
              return `
                <div class="book-card showcase-book-card" style="cursor: default;">
                  ${index === 0 ? `<span class="showcase-ribbon">${getIcon('sparkles', '', 12)} TOP TANLOV</span>` : ''}
                  <div class="book-card-cover-wrapper">
                    <img class="book-card-cover" src="${book.coverUrl}" alt="${book.title}">
                    <span class="showcase-genre-chip">${book.genre}</span>
                  </div>
                  <div class="book-card-body">
                    <h3 class="book-card-title">${book.title}</h3>
                    <p class="book-card-author">${book.author}</p>
                    <div class="book-card-footer">
                      <div class="rating-stars">${stars.join('')}</div>
                      <span class="book-pages-badge">${book.pages} bet</span>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- Features Grid -->
      <section class="features-section reveal">
        <div class="features-header">
          <span class="section-eyebrow">${getIcon('sparkles', '', 14)} Imkoniyatlar</span>
          <h2 class="features-title">Loyiha imkoniyatlari</h2>
          <p style="color: var(--text-secondary);">Mutolaangizni samarali tashkil etishingiz uchun yaratilgan zamonaviy vositalar</p>
        </div>

        <div class="features-grid">
          <div class="feature-card">
            <span class="feature-index">01</span>
            <div class="feature-icon">${getIcon('chart')}</div>
            <h3>O'qish statistikasi</h3>
            <p>Har safar kitob o'qiganingizda sahifangizni yangilang, qolganini tahliliy grafiklarimiz o'zi hisoblab beradi.</p>
          </div>

          <div class="feature-card accent">
            <span class="feature-index">02</span>
            <div class="feature-icon">${getIcon('award')}</div>
            <h3>Kunlik va yillik maqsadlar</h3>
            <p>O'zingizga kunlik sahifalar (masalan, 20 sahifa) va yillik kitob maqsadlari qo'yib, rivojlanishingizni kuzatib boring.</p>
          </div>

          <div class="feature-card success">
            <span class="feature-index">03</span>
            <div class="feature-icon">${getIcon('qr')}</div>
            <h3>QR Kod orqali tez topish</h3>
            <p>Har bir kitob uchun maxsus QR kod yaratiladi. QR kod yordamida kitob haqidagi ma'lumotlarni bir zumda qidirib topasiz.</p>
          </div>

          <div class="feature-card warning">
            <span class="feature-index">04</span>
            <div class="feature-icon">${getIcon('barChart2')}</div>
            <h3>Har bir kitob uchun kunlik tezlik</h3>
            <p>Har bir kitobni alohida oching va kuniga necha sahifa o'qib borayotganingizni 7 kunlik grafik orqali kuzating.</p>
          </div>

          <div class="feature-card accent">
            <span class="feature-index">05</span>
            <div class="feature-icon">${getIcon('shoppingBag')}</div>
            <h3>Yangi kitob sotib olish maqsadi</h3>
            <p>Wishlist'dagi kitobni kutubxonangizga o'tkazganingizda avtomatik hisoblanadi — shu yil nechta yangi kitob sotib olishni rejalashtiring va progressni kuzating.</p>
          </div>

          <div class="feature-card success">
            <span class="feature-index">06</span>
            <div class="feature-icon">${getIcon('moon')}</div>
            <h3>Dark / Light rejim</h3>
            <p>Ko'zingizga qulay bo'lgan mavzuni tanlang — barcha sahifalar ikkala rejimda ham bir xil chiroyli ko'rinishda ishlaydi.</p>
          </div>
        </div>
      </section>

      <!-- Interactive Calculator Section -->
      <section class="calc-section reveal" style="background: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); padding: 4rem var(--spacing-md);">
        <div class="features-header" style="margin-bottom: 32px;">
          <span class="section-eyebrow">${getIcon('calendar', '', 14)} Kalkulyator</span>
          <h2 class="features-title">Mutolaa vaqti kalkulyatori</h2>
          <p style="color: var(--text-secondary);">Kitobingiz hajmi va o'qish tezligingizga qarab uni necha kunda tugatishingizni hisoblang</p>
        </div>
        <div class="calc-card">
          <div class="calc-inputs">
            <span class="calc-inputs-eyebrow">${getIcon('edit', '', 14)} Ma'lumotlarni kiriting</span>
            <div class="form-group">
              <label for="calc-total-pages">Kitobning jami sahifalari</label>
              <input type="number" id="calc-total-pages" class="input-field" value="320" min="1" style="padding-left: 1rem;">
            </div>
            <div class="form-group">
              <label for="calc-daily-pages">Kuniga necha sahifa o'qiysiz?</label>
              <input type="number" id="calc-daily-pages" class="input-field" value="20" min="1" style="padding-left: 1rem;">
            </div>
          </div>
          <div class="calc-result-box">
            <div class="calc-result-icon">${getIcon('calendar', '', 26)}</div>
            <h3>Hisoblangan vaqt</h3>
            <div id="calc-result-days">16 kun</div>
            <p id="calc-result-desc">
              Kuniga 20 sahifadan 320 sahifali kitobni tugatish.
            </p>
          </div>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="faq-section reveal">
        <div class="features-header" style="margin-bottom: 32px;">
          <span class="section-eyebrow">${getIcon('user', '', 14)} Savol-javob</span>
          <h2 class="features-title">Ko'p so'raladigan savollar</h2>
        </div>
        <div class="faq-list">
          <div class="faq-item">
            <button class="faq-question">
              <span class="faq-question-text"><span class="faq-number">01</span>MyLibrary qanday ishlaydi?</span>
              <span class="faq-icon-spin">${getIcon('plus', '', 18)}</span>
            </button>
            <div class="faq-answer">
              <p>Siz o'z hisobingizga kirasiz, yangi o'qiyotgan kitobingizni qo'shasiz va kitob sahifalarini o'qib borganingiz sayin uning progressini yangilab borasiz. Tizim esa oylik va yillik tahlillarni chiroyli grafiklarda ko'rsatadi.</p>
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-question">
              <span class="faq-question-text"><span class="faq-number">02</span>QR Kodlar qanday vazifani bajaradi?</span>
              <span class="faq-icon-spin">${getIcon('plus', '', 18)}</span>
            </button>
            <div class="faq-answer">
              <p>Tizimdagi har bir kitob uchun uning betakror ID raqami asosida avtomatik ravishda QR kod hosil qilinadi. Siz ushbu kod orqali istalgan qurilmadan tezkor qidiruv yordamida o'sha kitob sahifasiga o'ta olasiz.</p>
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-question">
              <span class="faq-question-text"><span class="faq-number">03</span>Kunlik o'qish tezligi qanday hisoblanadi?</span>
              <span class="faq-icon-spin">${getIcon('plus', '', 18)}</span>
            </button>
            <div class="faq-answer">
              <p>Har bir kitob sahifasini yangilaganingizda tizim buni kunlik logga yozadi. Kitob tafsilotlari oynasida oxirgi 7 kunlik grafik va o'rtacha kuniga necha sahifa o'qiyotganingizni ko'rasiz.</p>
            </div>
          </div>
          <div class="faq-item">
            <button class="faq-question">
              <span class="faq-question-text"><span class="faq-number">04</span>Bu bepulmi?</span>
              <span class="faq-icon-spin">${getIcon('plus', '', 18)}</span>
            </button>
            <div class="faq-answer">
              <p>Ha! Tizim mutlaqo bepul bo'lib, kitob mutolaasini rejalashtirish va monitoring qilishda barcha kitobxonlar uchun mo'ljallangan.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section class="features-section reveal" style="background: var(--bg-secondary); border-top: 1px solid var(--border-color); padding: 4rem var(--spacing-md);">
        <div class="features-header">
          <span class="section-eyebrow">${getIcon('mail', '', 14)} Aloqa</span>
          <h2 class="features-title">Biz bilan bog'laning</h2>
          <p style="color: var(--text-secondary);">Savollar yoki takliflar bormi? Xabar qoldiring, tez orada javob beramiz!</p>
        </div>
        <div class="contact-panel">
          <!-- Contact Info -->
          <div class="contact-info-card">
            <div class="contact-avatar">${getIcon('user', '', 28)}</div>
            <h3 class="contact-name">Hamroali Safarov</h3>
            <p class="contact-role">Platforma asoschisi va ishlab chiquvchisi bilan bevosita bog'lanish ma'lumotlari:</p>

            <a href="https://t.me/Aliy_datadeveloper" target="_blank" class="contact-row">
              <div class="contact-row-icon" style="color: var(--primary); background: var(--primary-glow);">
                ${getIcon('sparkles', '', 20)}
              </div>
              <div>
                <div class="contact-row-label">Telegram</div>
                <span class="contact-row-value" style="color: var(--primary);">@Aliy_datadeveloper</span>
              </div>
            </a>

            <a href="tel:+998973121222" class="contact-row">
              <div class="contact-row-icon" style="color: var(--accent); background: var(--accent-light);">
                ${getIcon('user', '', 20)}
              </div>
              <div>
                <div class="contact-row-label">Telefon</div>
                <span class="contact-row-value">+998 97 312 12 22</span>
              </div>
            </a>

            <a href="mailto:Safarovhamroali4@gmail.com" class="contact-row">
              <div class="contact-row-icon" style="color: var(--success); background: var(--success-light);">
                ${getIcon('mail', '', 20)}
              </div>
              <div>
                <div class="contact-row-label">E-pochta</div>
                <span class="contact-row-value">Safarovhamroali4@gmail.com</span>
              </div>
            </a>
          </div>

          <!-- Contact Form -->
          <form id="landing-contact-form" class="contact-form-card">
            <div class="form-group">
              <label for="contact-name">Ismingiz</label>
              <div class="icon-input-wrapper">
                ${getIcon('user', 'icon-input-icon', 18)}
                <input type="text" id="contact-name" class="input-field icon-input" placeholder="Ismingizni kiriting..." required>
              </div>
            </div>
            <div class="form-group">
              <label for="contact-email">E-pochtangiz</label>
              <div class="icon-input-wrapper">
                ${getIcon('mail', 'icon-input-icon', 18)}
                <input type="email" id="contact-email" class="input-field icon-input" placeholder="Sizning pochtangiz..." required>
              </div>
            </div>
            <div class="form-group">
              <label for="contact-message">Xabaringiz</label>
              <textarea id="contact-message" class="input-field" placeholder="Xabaringizni bu yerga yozing..." required style="padding-left: 1rem; min-height: 100px; font-family: var(--font-sans); padding-top: 0.75rem;"></textarea>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">
              ${getIcon('mail', '', 18)} Xabar yuborish
            </button>
          </form>
        </div>
      </section>

      <!-- CTA Banner -->
      <div class="cta-banner-wrapper reveal">
        <div class="cta-banner">
          <h2>Mutolaa sayohatingizni bugun boshlang</h2>
          <p>Kitoblaringizni ro'yxatga oling, kunlik maqsadlar qo'ying va o'qish odatingizni chiroyli grafiklar orqali kuzating — mutlaqo bepul.</p>
          <button class="btn" id="landing-cta-btn">Hoziroq ro'yxatdan o'tish</button>
        </div>
      </div>

      <!-- Footer -->
      <footer class="landing-footer">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="#" class="landing-logo">
              ${getIcon('book')}
              <span>MyLibrary</span>
            </a>
            <p>Shaxsiy kitob mutolaangizni rejalashtirish, kuzatish va tahlil qilish uchun yaratilgan zamonaviy platforma.</p>
          </div>
          <div class="footer-col">
            <h4>Bo'limlar</h4>
            <ul>
              <li><a href="#" id="footer-link-dashboard">Boshqaruv paneli</a></li>
              <li><a href="#" id="footer-link-books">Mashhur kitoblar</a></li>
              <li><a href="#" id="footer-link-faq">Savol-javob</a></li>
              <li><a href="#" id="footer-link-contact">Aloqa</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Aloqa</h4>
            <ul>
              <li><a href="https://t.me/Aliy_datadeveloper" target="_blank">Telegram: @Aliy_datadeveloper</a></li>
              <li><a href="tel:+998973121222">+998 97 312 12 22</a></li>
              <li><a href="mailto:Safarovhamroali4@gmail.com">Safarovhamroali4@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          &copy; 2026 MyLibrary. Barcha huquqlar himoyalangan.
        </div>
      </footer>
    </div>
  `;

  // Attach Listeners
  document.getElementById('landing-login-btn')?.addEventListener('click', onStartClick);
  document.getElementById('landing-start-btn')?.addEventListener('click', onStartClick);
  document.getElementById('landing-header-start-btn')?.addEventListener('click', onStartClick);
  document.getElementById('landing-cta-btn')?.addEventListener('click', onStartClick);

  // Sticky header background on scroll
  const header = document.getElementById('landing-header');
  const onScroll = () => {
    if (window.scrollY > 12) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Footer quick links smooth-scroll to their sections
  const sections = document.querySelectorAll('.features-section, .faq-section');
  const scrollToSection = (matchTitleText) => {
    const target = Array.from(sections).find(sec =>
      sec.querySelector('.features-title')?.textContent.includes(matchTitleText)
    );
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  document.getElementById('footer-link-dashboard')?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToSection('boshqaruv panelingiz');
  });
  document.getElementById('footer-link-books')?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToSection('Mashhur kitoblar');
  });
  document.getElementById('footer-link-faq')?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToSection('savoralar');
  });
  document.getElementById('footer-link-contact')?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToSection('bog\'laning');
  });

  // Scroll-reveal animation for sections
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in-view'));
  }

  // Calculator Logic
  const totalInput = document.getElementById('calc-total-pages');
  const dailyInput = document.getElementById('calc-daily-pages');
  const resultDays = document.getElementById('calc-result-days');
  const resultDesc = document.getElementById('calc-result-desc');

  const recalculate = () => {
    const total = parseInt(totalInput.value) || 0;
    const daily = parseInt(dailyInput.value) || 0;

    if (total > 0 && daily > 0) {
      const days = Math.ceil(total / daily);
      resultDays.textContent = `${days} kun`;
      resultDesc.textContent = `Kuniga ${daily} sahifadan ${total} sahifali kitobni tugatish.`;
    } else {
      resultDays.textContent = '0 kun';
      resultDesc.textContent = 'Sahifalar sonini to\'g\'ri kiriting.';
    }

    resultDays.classList.remove('calc-pulse');
    // eslint-disable-next-line no-unused-expressions
    resultDays.offsetWidth; // restart animation
    resultDays.classList.add('calc-pulse');
  };

  totalInput?.addEventListener('input', recalculate);
  dailyInput?.addEventListener('input', recalculate);

  // FAQ Accordion Logic
  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const faqItem = button.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all other items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });

  // Contact Form Submission -> sent directly to Telegram via Bot API
  const contactForm = document.getElementById('landing-contact-form');
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      toast.error('Aloqa formasi sozlanmagan (Telegram env o\'zgaruvchilari topilmadi).');
      console.error('Missing VITE_TELEGRAM_BOT_TOKEN / VITE_TELEGRAM_CHAT_ID env vars');
      return;
    }

    const text =
      `📬 <b>Yangi xabar — MyLibrary</b>\n\n` +
      `👤 <b>Ism:</b> ${name}\n` +
      `✉️ <b>Email:</b> ${email}\n\n` +
      `💬 <b>Xabar:</b>\n${message}`;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Yuborilmoqda...';

    try {
      const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text,
          parse_mode: 'HTML',
        }),
      });
      const data = await res.json();

      if (data.ok) {
        toast.success(`Rahmat ${name}! Xabaringiz muvaffaqiyatli yuborildi.`);
        contactForm.reset();
      } else {
        throw new Error(data.description || 'Xabar yuborilmadi');
      }
    } catch (error) {
      toast.error('Xabar yuborishda xatolik yuz berdi. Birozdan so\'ng qayta urinib ko\'ring.');
      console.error('Telegram send error:', error);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Xabar yuborish';
    }
  });
};
