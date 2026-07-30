import getIcon from '../components/Icons.js';
import api from '../services/api.js';
import toast from '../components/Toast.js';

export const renderWishlistPage = async (containerId, onBookSelect, onAddBookClick) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <div style="display: flex; justify-content: center; align-items: center; min-height: 300px;">
      ${getIcon('loader', 'animate-spin', 40)}
    </div>
  `;

  try {
    const res = await api.getBooks({ isWishlist: 'true' });
    const books = res.data;

    container.innerHTML = `
      <div class="main-content">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
          <div>
            <h1 style="font-size: 2rem; font-weight: 800;">Istaklar ro'yxati</h1>
            <p style="color: var(--text-secondary); font-size: 0.95rem;">Keyinroq sotib olishni yoki o'qishni rejalashtirgan kitoblaringiz</p>
          </div>
          <button class="btn btn-primary" id="add-wish-btn">
            ${getIcon('plus')}
            <span>Istak qo'shish</span>
          </button>
        </div>

        ${books.length === 0 ? `
          <div class="empty-state">
            ${getIcon('heart')}
            <h3>Istaklar ro'yxati bo'sh</h3>
            <p>Hozircha birorta ham rejalashtirilgan kitob qo'shmagansiz.</p>
            <button class="btn btn-outline" id="empty-add-wish-btn">Boshlash</button>
          </div>
        ` : `
          <div class="books-grid">
            ${books.map(book => `
              <div class="book-card" data-id="${book._id}">
                <div class="book-card-cover-wrapper">
                  <img class="book-card-cover" src="${book.coverUrl || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400'}" alt="${book.title}" onerror="this.src='https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400'">
                  <div class="book-badge unread" style="background: var(--primary-light); color: var(--primary); text-transform: none; font-weight: 600;">Wishlist</div>
                </div>
                <div class="book-card-body">
                  <h3 class="book-card-title">${book.title}</h3>
                  <p class="book-card-author">${book.author}</p>
                  
                  <div class="book-card-footer" style="border: none; padding: 0;">
                    <span style="font-size: 0.8rem; color: var(--text-tertiary);">Janr: ${book.genre || 'Noma\'lum'}</span>
                    <button class="btn btn-outline convert-wish-btn" data-id="${book._id}" style="padding: 4px 8px; font-size: 0.75rem; border-color: var(--primary); color: var(--primary);">
                      Kutubxonaga o'tkazish
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;

    // Add listeners
    document.getElementById('add-wish-btn')?.addEventListener('click', () => {
      onAddBookClick(true); // pass true for wishlist
    });

    document.getElementById('empty-add-wish-btn')?.addEventListener('click', () => {
      onAddBookClick(true);
    });

    document.querySelectorAll('.book-card').forEach(card => {
      card.addEventListener('click', (e) => {
        // Prevent click if convert button is clicked
        if (e.target.classList.contains('convert-wish-btn')) return;
        const bookId = card.getAttribute('data-id');
        onBookSelect(bookId);
      });
    });

    document.querySelectorAll('.convert-wish-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const bookId = btn.getAttribute('data-id');
        try {
          // Convert to active book
          await api.updateBook(bookId, { isWishlist: false, status: 'unread' });
          toast.success('Kitob shaxsiy kutubxonangizga o\'tkazildi!');
          renderWishlistPage(containerId, onBookSelect, onAddBookClick);
        } catch (error) {
          toast.error(error.message);
        }
      });
    });

  } catch (error) {
    toast.error('Ma\'lumotlarni yuklashda xatolik yuz berdi');
    console.error(error);
  }
};
