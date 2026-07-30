import getIcon from '../components/Icons.js';
import api from '../services/api.js';
import toast from '../components/Toast.js';

const WEEKDAYS_UZ = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];

// Fetches per-book reading logs and renders a 7-day pace bar chart inside the detail modal
const loadDailyPace = async (bookId) => {
  const barsEl = document.getElementById('daily-pace-bars');
  const avgEl = document.getElementById('daily-pace-avg');
  if (!barsEl) return;

  try {
    const res = await api.getBookLogs(bookId);
    const { daily, avgPagesPerDay, todayPages } = res.data;
    const last7 = daily.slice(-7);
    const maxPages = Math.max(...last7.map((d) => d.pagesRead), 1);

    if (avgEl) {
      avgEl.textContent = `O'rtacha: ${avgPagesPerDay} sahifa/kun`;
    }

    barsEl.innerHTML = `
      <div class="pace-bars-row">
        ${last7.map((d) => {
          const heightPercent = Math.max(Math.round((d.pagesRead / maxPages) * 100), d.pagesRead > 0 ? 8 : 2);
          const weekday = WEEKDAYS_UZ[new Date(d.date).getDay()];
          return `
            <div class="pace-bar-col" title="${d.date}: ${d.pagesRead} sahifa">
              <span class="pace-bar-value">${d.pagesRead || ''}</span>
              <div class="pace-bar-track">
                <div class="pace-bar-fill" style="height: ${heightPercent}%;"></div>
              </div>
              <span class="pace-bar-label">${weekday}</span>
            </div>
          `;
        }).join('')}
      </div>
      <p class="pace-today-note">Bugun bu kitobdan <strong>${todayPages}</strong> sahifa o'qildi.</p>
    `;
  } catch (error) {
    barsEl.innerHTML = `<p style="font-size: 0.8rem; color: var(--text-tertiary);">Kunlik statistika yuklanmadi.</p>`;
    if (avgEl) avgEl.textContent = '';
  }
};

export const renderBooksPage = async (containerId, initialBookId = null) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  let books = [];
  let filters = { search: '', status: '', genre: '', language: '' };
  
  // Genres list for filters (will extract dynamically from loaded books)
  let genresList = [];
  let languagesList = [];

  const loadData = async () => {
    try {
      const res = await api.getBooks({ ...filters, isWishlist: 'false' });
      books = res.data;

      // Extract unique genres and languages for filter dropdowns if not set
      if (genresList.length === 0) {
        const allGenres = books.map(b => b.genre).filter(Boolean);
        genresList = [...new Set(allGenres)];
      }
      if (languagesList.length === 0) {
        const allLangs = books.map(b => b.language).filter(Boolean);
        languagesList = [...new Set(allLangs)];
      }

      renderUI();
    } catch (error) {
      toast.error('Kitoblarni yuklashda xatolik yuz berdi');
      console.error(error);
    }
  };

  const renderUI = () => {
    container.innerHTML = `
      <div class="main-content">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
          <div>
            <h1 style="font-size: 2rem; font-weight: 800;">Mening kitoblarim</h1>
            <p style="color: var(--text-secondary); font-size: 0.95rem;">Kutubxonangizdagi kitoblar ro'yxati va o'qish jarayoni</p>
          </div>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn-outline" id="scan-qr-btn" title="QR kod orqali kitob topish">
              ${getIcon('qr')}
              <span>QR Kod Qidiruv</span>
            </button>
            <button class="btn btn-primary" id="add-book-btn">
              ${getIcon('plus')}
              <span>Yangi kitob</span>
            </button>
          </div>
        </div>

        <!-- Filters & Search -->
        <div class="controls-card">
          <div class="search-row">
            <div class="search-wrapper">
              ${getIcon('search')}
              <input type="text" id="search-input-el" class="search-input" placeholder="Kitob nomi yoki muallif bo'yicha qidirish..." value="${filters.search}">
            </div>
          </div>
          <div class="filters-row">
            <div class="filter-group">
              <label for="status-filter">O'qish holati</label>
              <select id="status-filter" class="select-input">
                <option value="">Barchasi</option>
                <option value="unread" ${filters.status === 'unread' ? 'selected' : ''}>O'qilmagan</option>
                <option value="reading" ${filters.status === 'reading' ? 'selected' : ''}>O'qilmoqda</option>
                <option value="finished" ${filters.status === 'finished' ? 'selected' : ''}>Tugatilgan</option>
                <option value="later" ${filters.status === 'later' ? 'selected' : ''}>Keyinroq o'qiyman</option>
              </select>
            </div>
            
            <div class="filter-group">
              <label for="genre-filter">Janr</label>
              <select id="genre-filter" class="select-input">
                <option value="">Barchasi</option>
                ${genresList.map(g => `<option value="${g}" ${filters.genre === g ? 'selected' : ''}>${g}</option>`).join('')}
              </select>
            </div>

            <div class="filter-group">
              <label for="language-filter">Til</label>
              <select id="language-filter" class="select-input">
                <option value="">Barchasi</option>
                ${languagesList.map(l => `<option value="${l}" ${filters.language === l ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        <!-- Books Grid -->
        ${books.length === 0 ? `
          <div class="empty-state">
            ${getIcon('book')}
            <h3>Kitoblar topilmadi</h3>
            <p>Qidiruv yoki filtrlarga mos keluvchi kitoblar topilmadi.</p>
          </div>
        ` : `
          <div class="books-grid">
            ${books.map(book => {
              const stars = [];
              const rating = book.rating || 0;
              for (let i = 1; i <= 5; i++) {
                stars.push(getIcon('star', i <= rating ? '' : 'empty', 14));
              }
              const progressPercent = Math.min(Math.round((book.currentPage / book.totalPages) * 100), 100);

              let statusText = 'O\'qilmagan';
              if (book.status === 'reading') statusText = 'O\'qilmoqda';
              if (book.status === 'finished') statusText = 'Tugatilgan';
              if (book.status === 'later') statusText = 'Keyinroq';

              return `
                <div class="book-card" data-id="${book._id}">
                  <div class="book-card-cover-wrapper">
                    <img class="book-card-cover" src="${book.coverUrl || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400'}" alt="${book.title}" onerror="this.src='https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400'">
                    <span class="book-badge ${book.status}">${statusText}</span>
                  </div>
                  <div class="book-card-body">
                    <h3 class="book-card-title">${book.title}</h3>
                    <p class="book-card-author">${book.author}</p>
                    
                    <!-- Progress Bar -->
                    <div style="margin: 8px 0;">
                      <div class="progress-container" style="height: 6px; margin-bottom: 4px;">
                        <div class="progress-bar" style="width: ${progressPercent}%;"></div>
                      </div>
                      <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-secondary);">
                        <span>${book.currentPage}/${book.totalPages} sahifa</span>
                        <span>${progressPercent}%</span>
                      </div>
                    </div>

                    <div class="book-card-footer">
                      <div class="rating-stars">${stars.join('')}</div>
                      <span class="book-pages-badge">${book.publishYear || ''}</span>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>

      <!-- Add/Edit Book Modal -->
      <div class="modal-overlay" id="book-form-modal">
        <div class="modal-content">
          <div class="modal-header">
            <h3 class="modal-title" id="book-modal-title">Yangi kitob qo'shish</h3>
            <button class="modal-close" id="close-book-form-modal-btn">${getIcon('x')}</button>
          </div>
          <form id="book-submit-form">
            <input type="hidden" id="edit-book-id">
            <div class="modal-body">
              <div class="form-grid">
                <div class="form-group form-full">
                  <label for="book-title">Kitob nomi</label>
                  <input type="text" id="book-title" class="input-field" placeholder="Masalan: Atomic Habits" required style="padding-left: 1rem;">
                </div>
                <div class="form-group form-full">
                  <label for="book-author">Muallif</label>
                  <input type="text" id="book-author" class="input-field" placeholder="Masalan: James Clear" required style="padding-left: 1rem;">
                </div>
                <div class="form-group">
                  <label for="book-genre">Janr</label>
                  <input type="text" id="book-genre" class="input-field" placeholder="Masalan: Shaxsiy rivojlanish" style="padding-left: 1rem;">
                </div>
                <div class="form-group">
                  <label for="book-language">Til</label>
                  <input type="text" id="book-language" class="input-field" placeholder="Masalan: O'zbekcha" style="padding-left: 1rem;">
                </div>
                <div class="form-group">
                  <label for="book-publishYear">Nashr yili</label>
                  <input type="number" id="book-publishYear" class="input-field" placeholder="Masalan: 2018" style="padding-left: 1rem;">
                </div>
                <div class="form-group">
                  <label for="book-totalPages">Jami sahifalar soni</label>
                  <input type="number" id="book-totalPages" class="input-field" placeholder="320" min="1" required style="padding-left: 1rem;">
                </div>
                <div class="form-group">
                  <label for="book-currentPage">Hozirgi sahifa</label>
                  <input type="number" id="book-currentPage" class="input-field" value="0" min="0" required style="padding-left: 1rem;">
                </div>
                <div class="form-group">
                  <label for="book-status">O'qish holati</label>
                  <select id="book-status" class="select-input">
                    <option value="unread">O'qilmagan</option>
                    <option value="reading">O'qilmoqda</option>
                    <option value="finished">Tugatilgan</option>
                    <option value="later">Keyinroq o'qiyman</option>
                  </select>
                </div>
                <div class="form-group form-full">
                  <label for="book-coverUrl">Kitob muqovasi rasmi (URL havola)</label>
                  <input type="url" id="book-coverUrl" class="input-field" placeholder="https://havola.com/rasm.jpg" style="padding-left: 1rem;">
                  <div class="image-preview-container">
                    <div class="image-preview-placeholder" id="preview-placeholder">
                      ${getIcon('book')}
                      <span>Rasm havolasini kiriting</span>
                    </div>
                    <img class="image-preview-img" id="preview-img" style="display: none;" src="" alt="Muqova">
                  </div>
                </div>
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" id="cancel-book-form-modal-btn">Bekor qilish</button>
              <button type="submit" class="btn btn-primary" id="save-book-btn">Saqlash</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Book Detail Modal -->
      <div class="modal-overlay" id="book-detail-modal">
        <div class="modal-content" style="max-width: 650px;">
          <div class="modal-header">
            <h3 class="modal-title">Kitob ma'lumotlari</h3>
            <button class="modal-close" id="close-book-detail-modal-btn">${getIcon('x')}</button>
          </div>
          <div class="modal-body" id="book-detail-body">
            <!-- Populated dynamically -->
          </div>
          <div class="modal-footer">
            <button class="btn btn-danger" id="delete-book-detail-btn" style="margin-right: auto;">
              ${getIcon('trash')} O'chirish
            </button>
            <button class="btn btn-outline" id="edit-book-detail-btn">
              ${getIcon('edit')} Tahrirlash
            </button>
            <button class="btn btn-primary" id="close-detail-footer-btn">Yopish</button>
          </div>
        </div>
      </div>

      <!-- QR Search Modal -->
      <div class="modal-overlay" id="qr-search-modal">
        <div class="modal-content" style="max-width: 420px; text-align: center;">
          <div class="modal-header">
            <h3 class="modal-title">QR Kod orqali qidiruv</h3>
            <button class="modal-close" id="close-qr-search-modal-btn">${getIcon('x')}</button>
          </div>
          <div class="modal-body">
            <p style="margin-bottom: 16px; font-size: 0.9rem; color: var(--text-secondary);">
              Qurilma kamerasi yoki tashqi skanerdan olingan QR kod ID sini kiriting:
            </p>
            <div class="form-group" style="margin-bottom: 20px;">
              <input type="text" id="qr-scanned-id" class="input-field" placeholder="Kitob ID raqamini kiriting..." style="padding-left: 1rem; text-align: center;">
            </div>
            <button class="btn btn-primary" id="submit-qr-search" style="width: 100%;">
              Qidirish
            </button>
          </div>
        </div>
      </div>
    `;

    // Event Listeners for Filters
    const searchInput = document.getElementById('search-input-el');
    const statusFilter = document.getElementById('status-filter');
    const genreFilter = document.getElementById('genre-filter');
    const languageFilter = document.getElementById('language-filter');

    // Debounce search input
    let searchTimeout;
    searchInput?.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        filters.search = e.target.value;
        loadData();
      }, 300);
    });

    statusFilter?.addEventListener('change', (e) => {
      filters.status = e.target.value;
      loadData();
    });

    genreFilter?.addEventListener('change', (e) => {
      filters.genre = e.target.value;
      loadData();
    });

    languageFilter?.addEventListener('change', (e) => {
      filters.language = e.target.value;
      loadData();
    });

    // Add Book Modal logic
    const bookFormModal = document.getElementById('book-form-modal');
    const addBookBtn = document.getElementById('add-book-btn');
    const closeFormModalBtn = document.getElementById('close-book-form-modal-btn');
    const cancelFormModalBtn = document.getElementById('cancel-book-form-modal-btn');
    const bookSubmitForm = document.getElementById('book-submit-form');
    const coverUrlInput = document.getElementById('book-coverUrl');
    const previewImg = document.getElementById('preview-img');
    const previewPlaceholder = document.getElementById('preview-placeholder');

    const openAddModal = (isWishlist = false) => {
      bookSubmitForm.reset();
      document.getElementById('edit-book-id').value = '';
      document.getElementById('book-modal-title').textContent = isWishlist ? 'Yangi istak qo\'shish' : 'Yangi kitob qo\'shish';
      previewImg.style.display = 'none';
      previewPlaceholder.style.display = 'flex';
      bookFormModal.classList.add('active');
    };

    addBookBtn?.addEventListener('click', () => openAddModal(false));
    closeFormModalBtn?.addEventListener('click', () => bookFormModal.classList.remove('active'));
    cancelFormModalBtn?.addEventListener('click', () => bookFormModal.classList.remove('active'));

    // Live URL image preview
    coverUrlInput?.addEventListener('input', (e) => {
      const url = e.target.value.trim();
      if (url) {
        previewImg.src = url;
        previewImg.style.display = 'block';
        previewPlaceholder.style.display = 'none';
      } else {
        previewImg.style.display = 'none';
        previewPlaceholder.style.display = 'flex';
      }
    });

    // Handle Form Submit (Add/Edit)
    bookSubmitForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const id = document.getElementById('edit-book-id').value;
      const title = document.getElementById('book-title').value.trim();
      const author = document.getElementById('book-author').value.trim();
      const genre = document.getElementById('book-genre').value.trim();
      const language = document.getElementById('book-language').value.trim();
      const publishYear = parseInt(document.getElementById('book-publishYear').value);
      const totalPages = parseInt(document.getElementById('book-totalPages').value);
      const currentPage = parseInt(document.getElementById('book-currentPage').value);
      const status = document.getElementById('book-status').value;
      const coverUrl = document.getElementById('book-coverUrl').value.trim();

      const bookData = {
        title, author, genre, language, publishYear, totalPages, currentPage, status, coverUrl
      };

      try {
        if (id) {
          await api.updateBook(id, bookData);
          toast.success('Kitob muvaffaqiyatli tahrirlandi!');
        } else {
          await api.createBook(bookData);
          toast.success('Yangi kitob muvaffaqiyatli qo\'shildi!');
        }
        bookFormModal.classList.remove('active');
        loadData();
      } catch (error) {
        toast.error(error.message);
      }
    });

    // Click on Book Card to show details
    document.querySelectorAll('.book-card').forEach(card => {
      card.addEventListener('click', () => {
        const bookId = card.getAttribute('data-id');
        openDetailModal(bookId);
      });
    });

    // QR Search Trigger
    const qrSearchModal = document.getElementById('qr-search-modal');
    document.getElementById('scan-qr-btn')?.addEventListener('click', () => {
      document.getElementById('qr-scanned-id').value = '';
      qrSearchModal.classList.add('active');
    });

    document.getElementById('close-qr-search-modal-btn')?.addEventListener('click', () => {
      qrSearchModal.classList.remove('active');
    });

    document.getElementById('submit-qr-search')?.addEventListener('click', () => {
      const qrId = document.getElementById('qr-scanned-id').value.trim();
      if (qrId) {
        qrSearchModal.classList.remove('active');
        openDetailModal(qrId);
      } else {
        toast.error('Iltimos, kitob ID sini kiriting');
      }
    });
  };

  // Open Detail Modal
  const openDetailModal = async (bookId) => {
    const detailModal = document.getElementById('book-detail-modal');
    const detailBody = document.getElementById('book-detail-body');
    const deleteBtn = document.getElementById('delete-book-detail-btn');
    const editBtn = document.getElementById('edit-book-detail-btn');
    const closeDetailBtn = document.getElementById('close-detail-footer-btn');

    if (!detailModal || !detailBody) return;

    detailBody.innerHTML = `
      <div style="display: flex; justify-content: center; padding: 20px;">
        ${getIcon('loader', 'animate-spin', 32)}
      </div>
    `;
    detailModal.classList.add('active');

    try {
      const res = await api.getBook(bookId);
      const book = res.data;

      const progressPercent = Math.min(Math.round((book.currentPage / book.totalPages) * 100), 100);

      // Generate dynamic QR Code using public free API
      const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(book._id)}`;

      detailBody.innerHTML = `
        <div class="book-detail-layout">
          <div>
            <img class="book-detail-cover" src="${book.coverUrl || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400'}" alt="${book.title}" onerror="this.src='https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400'">
            <div style="margin-top: 16px; text-align: center;">
              <p style="font-size: 0.75rem; color: var(--text-secondary); margin-bottom: 6px; font-weight: 600;">Tezkor topish uchun QR:</p>
              <img src="${qrCodeUrl}" alt="Kitob QR Kodu" style="border: 2px solid var(--border-color); border-radius: var(--radius-sm); max-width: 120px;">
              <p style="font-size: 0.65rem; color: var(--text-tertiary); word-break: break-all; margin-top: 4px;">ID: ${book._id}</p>
            </div>
          </div>
          <div class="book-detail-info">
            <h2 class="detail-title">${book.title}</h2>
            <p class="detail-author">${book.author}</p>
            
            <div class="detail-meta-grid">
              <div class="meta-item">Janr: <strong>${book.genre || 'Noma\'lum'}</strong></div>
              <div class="meta-item">Til: <strong>${book.language || 'Noma\'lum'}</strong></div>
              <div class="meta-item">Nashr yili: <strong>${book.publishYear || 'Noma\'lum'}</strong></div>
              <div class="meta-item">Holati: <span class="book-badge ${book.status}">${book.status}</span></div>
            </div>

            <!-- Reading progress tracker -->
            <div class="detail-progress-section">
              <div class="detail-progress-header">
                <span>O'qish progressi</span>
                <span>${book.currentPage} / ${book.totalPages} sahifa (${progressPercent}%)</span>
              </div>
              <div class="progress-container">
                <div class="progress-bar" style="width: ${progressPercent}%;"></div>
              </div>
              <div class="progress-updater">
                <label for="update-pages-input" style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary);">Yangi sahifaga o'tish:</label>
                <input type="number" id="update-pages-input" value="${book.currentPage}" min="0" max="${book.totalPages}">
                <button class="btn btn-primary" id="update-progress-btn" style="padding: 4px 12px; font-size: 0.85rem;">Yangilash</button>
              </div>
            </div>

            <!-- Per-book daily reading pace -->
            <div class="detail-progress-section">
              <div class="detail-progress-header">
                <span style="display: flex; align-items: center; gap: 6px;">${getIcon('barChart2', '', 16)} Kunlik o'qish tezligi</span>
                <span id="daily-pace-avg">Yuklanmoqda...</span>
              </div>
              <div class="daily-pace-bars" id="daily-pace-bars">
                ${getIcon('loader', 'animate-spin', 20)}
              </div>
            </div>

            <!-- Rating Selector -->
            <div class="rating-editor">
              <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-secondary);">Baholash:</span>
              <div class="rating-stars-interactive" id="detail-interactive-stars">
                ${[1, 2, 3, 4, 5].map(star => `
                  ${getIcon('star', star <= (book.rating || 0) ? 'active' : '', 24)}
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      // Load and render per-book daily reading pace (last 7 of the last 14 tracked days)
      loadDailyPace(book._id);

      // Interactive Rating logic
      const starsContainer = document.getElementById('detail-interactive-stars');
      starsContainer?.querySelectorAll('svg').forEach((starSvg, index) => {
        starSvg.addEventListener('click', async () => {
          const newRating = index + 1;
          try {
            await api.updateBook(book._id, { rating: newRating });
            toast.success('Baho muvaffaqiyatli saqlandi!');
            // Reload modal detail content
            openDetailModal(book._id);
            loadData();
          } catch (error) {
            toast.error(error.message);
          }
        });
      });

      // Update pages progress logic
      document.getElementById('update-progress-btn')?.addEventListener('click', async () => {
        const inputPages = parseInt(document.getElementById('update-pages-input').value);
        if (isNaN(inputPages) || inputPages < 0 || inputPages > book.totalPages) {
          toast.error('Sahifalar soni noto\'g\'ri kiritilgan!');
          return;
        }

        const updateData = { currentPage: inputPages };
        if (inputPages === book.totalPages) {
          updateData.status = 'finished';
        } else if (inputPages > 0 && book.status === 'unread') {
          updateData.status = 'reading';
        }

        try {
          await api.updateBook(book._id, updateData);
          toast.success('O\'qish progressi yangilandi!');
          openDetailModal(book._id);
          loadData();
        } catch (error) {
          toast.error(error.message);
        }
      });

      // Delete logic
      deleteBtn.onclick = async () => {
        if (confirm('Ushbu kitobni o\'chirishni xohlaysizmi? Bu amalni qaytarib bo\'lmaydi.')) {
          try {
            await api.deleteBook(book._id);
            toast.success('Kitob o\'chirildi!');
            detailModal.classList.remove('active');
            loadData();
          } catch (error) {
            toast.error(error.message);
          }
        }
      };

      // Edit click (switches modal)
      editBtn.onclick = () => {
        detailModal.classList.remove('active');
        
        // Open Edit Modal prefilled
        document.getElementById('edit-book-id').value = book._id;
        document.getElementById('book-title').value = book.title;
        document.getElementById('book-author').value = book.author;
        document.getElementById('book-genre').value = book.genre || '';
        document.getElementById('book-language').value = book.language || '';
        document.getElementById('book-publishYear').value = book.publishYear || '';
        document.getElementById('book-totalPages').value = book.totalPages;
        document.getElementById('book-currentPage').value = book.currentPage;
        document.getElementById('book-status').value = book.status;
        document.getElementById('book-coverUrl').value = book.coverUrl || '';

        const previewImg = document.getElementById('preview-img');
        const previewPlaceholder = document.getElementById('preview-placeholder');
        if (book.coverUrl) {
          previewImg.src = book.coverUrl;
          previewImg.style.display = 'block';
          previewPlaceholder.style.display = 'none';
        } else {
          previewImg.style.display = 'none';
          previewPlaceholder.style.display = 'flex';
        }

        document.getElementById('book-modal-title').textContent = 'Kitobni tahrirlash';
        document.getElementById('book-form-modal').classList.add('active');
      };

    } catch (error) {
      toast.error('Kitob ma\'lumotlarini yuklashda xatolik');
      detailModal.classList.remove('active');
    }

    closeDetailBtn.onclick = () => detailModal.classList.remove('active');
    document.getElementById('close-book-detail-modal-btn').onclick = () => detailModal.classList.remove('active');
  };

  // If initialBookId was passed (e.g. from Dashboard click), open detail modal immediately
  if (initialBookId) {
    setTimeout(() => openDetailModal(initialBookId), 100);
  }

  // Load and show data initially
  await loadData();
};
