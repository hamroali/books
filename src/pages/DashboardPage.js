import Chart from 'chart.js/auto';
import getIcon from '../components/Icons.js';
import api from '../services/api.js';
import toast from '../components/Toast.js';

export const renderDashboardPage = async (containerId, onBookSelect) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = `
    <div style="display: flex; justify-content: center; align-items: center; min-height: 300px;">
      ${getIcon('loader', 'animate-spin', 40)}
    </div>
  `;

  try {
    const [statsRes, chartsRes] = await Promise.all([
      api.getDashboardStats(),
      api.getChartStats(),
    ]);

    const stats = statsRes.data;
    const chartData = chartsRes.data;

    // Calculate percentage goals
    const yearlyGoalPercent = Math.min(Math.round((stats.goalProgress / stats.yearlyGoal) * 100), 100);
    const dailyGoalTarget = 20; // 20 pages
    const dailyGoalPercent = Math.min(Math.round((stats.pagesReadToday / dailyGoalTarget) * 100), 100);
    const buyGoalPercent = stats.bookBuyGoal > 0
      ? Math.min(Math.round((stats.booksBoughtThisYear / stats.bookBuyGoal) * 100), 100)
      : 0;

    container.innerHTML = `
      <div class="main-content">
        <!-- Welcoming & Summary Stats -->
        <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 24px;">Salom, ${api.getUser().name}!</h1>
        
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-header">
              <span>Jami kitoblar</span>
              <span class="stat-icon">${getIcon('book')}</span>
            </div>
            <div class="stat-value">${stats.totalBooks}</div>
            <div class="stat-desc">O'qilayotgan & Tugatilgan</div>
          </div>
          
          <div class="stat-card accent">
            <div class="stat-header">
              <span>Tugatilgan</span>
              <span class="stat-icon">${getIcon('check')}</span>
            </div>
            <div class="stat-value">${stats.finishedBooks}</div>
            <div class="stat-desc">O'qib bo'lingan kitoblar</div>
          </div>

          <div class="stat-card success">
            <div class="stat-header">
              <span>O'qilmoqda</span>
              <span class="stat-icon">${getIcon('loader')}</span>
            </div>
            <div class="stat-value">${stats.readingBooks}</div>
            <div class="stat-desc">Ayni paytda o'qilayotgan</div>
          </div>

          <div class="stat-card warning">
            <div class="stat-header">
              <span>Oylik o'qish</span>
              <span class="stat-icon">${getIcon('trendingUp')}</span>
            </div>
            <div class="stat-value">${stats.pagesReadMonth}</div>
            <div class="stat-desc">Shu oyda o'qilgan sahifalar</div>
          </div>
        </div>

        <!-- Goals Row (Yearly and Daily Goals side-by-side or block) -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 24px;">
          <!-- Yearly Reading Goal -->
          <div class="goal-widget">
            <div class="goal-header">
              <span class="goal-title">${getIcon('award')} Yillik maqsad</span>
              <button class="goal-edit-btn" id="edit-yearly-goal-btn">Maqsadni o'zgartirish</button>
            </div>
            <div class="progress-container">
              <div class="progress-bar" style="width: ${yearlyGoalPercent}%;"></div>
            </div>
            <div class="progress-info">
              <span>Progress: ${stats.goalProgress} / ${stats.yearlyGoal} kitob</span>
              <span>${yearlyGoalPercent}%</span>
            </div>
          </div>

          <!-- Daily Page Goal -->
          <div class="goal-widget">
            <div class="goal-header">
              <span class="goal-title">${getIcon('calendar')} Kunlik maqsad</span>
              <span style="font-size: 0.85rem; color: var(--text-secondary); font-weight: 500;">Maqsad: ${dailyGoalTarget} sahifa</span>
            </div>
            <div class="progress-container">
              <div class="progress-bar" style="width: ${dailyGoalPercent}%; background: linear-gradient(90deg, var(--accent), var(--success));"></div>
            </div>
            <div class="progress-info">
              <span>Bugun o'qildi: ${stats.pagesReadToday} / ${dailyGoalTarget} sahifa</span>
              <span>${dailyGoalPercent}%</span>
            </div>
          </div>

          <!-- Yearly New Book Purchase Goal (marketing / growth) -->
          <div class="goal-widget">
            <div class="goal-header">
              <span class="goal-title">${getIcon('shoppingBag')} Yangi kitob sotib olish</span>
              <button class="goal-edit-btn" id="edit-buy-goal-btn">Maqsadni o'zgartirish</button>
            </div>
            <div class="progress-container">
              <div class="progress-bar" style="width: ${buyGoalPercent}%; background: linear-gradient(90deg, var(--warning), var(--primary));"></div>
            </div>
            <div class="progress-info">
              <span>Sotib olindi: ${stats.booksBoughtThisYear} / ${stats.bookBuyGoal} ta (shu yil)</span>
              <span>${buyGoalPercent}%</span>
            </div>
          </div>
        </div>

        <!-- Recently Added Books -->
        ${stats.recentBooks && stats.recentBooks.length > 0 ? `
          <div class="recent-section">
            <h2 class="section-title">${getIcon('sparkles')} Yaqinda qo'shilganlar</h2>
            <div class="recent-row">
              ${stats.recentBooks.map(book => `
                <div class="recent-card" data-id="${book._id}">
                  <img class="recent-cover" src="${book.coverUrl || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400'}" alt="${book.title}" onerror="this.src='https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400'">
                  <div class="recent-title" title="${book.title}">${book.title}</div>
                  <div class="recent-author" title="${book.author}">${book.author}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Charts Section -->
        <div class="charts-grid">
          <div class="chart-card">
            <h3 style="font-weight: 700; display: flex; align-items: center; gap: 8px;">
              ${getIcon('trendingUp')} Oylik faollik (sahifalar)
            </h3>
            <div class="chart-wrapper">
              <canvas id="monthly-progress-chart"></canvas>
            </div>
          </div>

          <div class="chart-card">
            <h3 style="font-weight: 700; display: flex; align-items: center; gap: 8px;">
              ${getIcon('book')} Eng ko'p o'qilgan janrlar
            </h3>
            <div class="chart-wrapper">
              <canvas id="genres-pie-chart"></canvas>
            </div>
          </div>
        </div>
      </div>

      <!-- Edit Goal Modal -->
      <div class="modal-overlay" id="goal-modal">
        <div class="modal-content" style="max-width: 400px;">
          <div class="modal-header">
            <h3 class="modal-title">Yillik maqsadni tahrirlash</h3>
            <button class="modal-close" id="close-goal-modal-btn">${getIcon('x')}</button>
          </div>
          <form id="goal-form">
            <div class="modal-body">
              <div class="form-group">
                <label for="new-goal-input">Yillik kitob o'qish maqsadingiz soni</label>
                <input type="number" id="new-goal-input" class="input-field" value="${stats.yearlyGoal}" min="1" required style="padding-left: 1rem;">
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" id="cancel-goal-modal-btn">Bekor qilish</button>
              <button type="submit" class="btn btn-primary">Saqlash</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Edit Buy Goal Modal -->
      <div class="modal-overlay" id="buy-goal-modal">
        <div class="modal-content" style="max-width: 400px;">
          <div class="modal-header">
            <h3 class="modal-title">Kitob sotib olish maqsadini tahrirlash</h3>
            <button class="modal-close" id="close-buy-goal-modal-btn">${getIcon('x')}</button>
          </div>
          <form id="buy-goal-form">
            <div class="modal-body">
              <div class="form-group">
                <label for="new-buy-goal-input">Shu yil nechta yangi kitob sotib olmoqchisiz?</label>
                <input type="number" id="new-buy-goal-input" class="input-field" value="${stats.bookBuyGoal}" min="0" required style="padding-left: 1rem;">
              </div>
            </div>
            <div class="modal-footer">
              <button type="button" class="btn btn-outline" id="cancel-buy-goal-modal-btn">Bekor qilish</button>
              <button type="submit" class="btn btn-primary">Saqlash</button>
            </div>
          </form>
        </div>
      </div>
    `;

    // Attach Event Listeners
    // Click on recently added books
    document.querySelectorAll('.recent-card').forEach(card => {
      card.addEventListener('click', () => {
        const bookId = card.getAttribute('data-id');
        onBookSelect(bookId);
      });
    });

    // Modal triggers
    const goalModal = document.getElementById('goal-modal');
    const editGoalBtn = document.getElementById('edit-yearly-goal-btn');
    const closeGoalModalBtn = document.getElementById('close-goal-modal-btn');
    const cancelGoalModalBtn = document.getElementById('cancel-goal-modal-btn');
    const goalForm = document.getElementById('goal-form');

    editGoalBtn?.addEventListener('click', () => {
      goalModal.classList.add('active');
    });

    const closeModal = () => {
      goalModal.classList.remove('active');
    };

    closeGoalModalBtn?.addEventListener('click', closeModal);
    cancelGoalModalBtn?.addEventListener('click', closeModal);

    goalForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newGoal = parseInt(document.getElementById('new-goal-input').value);
      try {
        await api.updateGoal(newGoal);
        toast.success('Yillik o\'qish maqsadi yangilandi!');
        closeModal();
        // Refresh page
        renderDashboardPage(containerId, onBookSelect);
      } catch (error) {
        toast.error(error.message);
      }
    });

    // Buy goal modal triggers
    const buyGoalModal = document.getElementById('buy-goal-modal');
    const editBuyGoalBtn = document.getElementById('edit-buy-goal-btn');
    const closeBuyGoalModalBtn = document.getElementById('close-buy-goal-modal-btn');
    const cancelBuyGoalModalBtn = document.getElementById('cancel-buy-goal-modal-btn');
    const buyGoalForm = document.getElementById('buy-goal-form');

    editBuyGoalBtn?.addEventListener('click', () => {
      buyGoalModal.classList.add('active');
    });

    const closeBuyGoalModal = () => {
      buyGoalModal.classList.remove('active');
    };

    closeBuyGoalModalBtn?.addEventListener('click', closeBuyGoalModal);
    cancelBuyGoalModalBtn?.addEventListener('click', closeBuyGoalModal);

    buyGoalForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const newGoal = parseInt(document.getElementById('new-buy-goal-input').value);
      try {
        await api.updateBuyGoal(newGoal);
        toast.success('Kitob sotib olish maqsadi yangilandi!');
        closeBuyGoalModal();
        renderDashboardPage(containerId, onBookSelect);
      } catch (error) {
        toast.error(error.message);
      }
    });

    // Render Charts
    renderCharts(chartData);

  } catch (error) {
    toast.error('Ma\'lumotlarni yuklashda xatolik yuz berdi');
    console.error(error);
  }
};

const renderCharts = (chartData) => {
  // Monthly progress chart (Bar Chart)
  const ctxBar = document.getElementById('monthly-progress-chart');
  if (ctxBar) {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#d1d5db' : '#475569';
    const gridColor = isDark ? '#374151' : '#e2e8f0';

    new Chart(ctxBar, {
      type: 'bar',
      data: {
        labels: chartData.monthlyReading.map(d => d.month),
        datasets: [{
          label: 'O\'qilgan sahifalar',
          data: chartData.monthlyReading.map(d => d.pages),
          backgroundColor: '#8b5cf6',
          borderRadius: 6,
          hoverBackgroundColor: '#7c3aed'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: textColor }
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor }
          }
        }
      }
    });
  }

  // Genres distribution (Pie Chart)
  const ctxPie = document.getElementById('genres-pie-chart');
  if (ctxPie) {
    const genres = chartData.genres;
    const colors = [
      '#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444',
      '#ec4899', '#3b82f6', '#14b8a6', '#84cc16', '#a855f7'
    ];

    if (genres.length === 0) {
      // Draw empty placeholder text
      const ctx = ctxPie.getContext('2d');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#6b7280';
      ctx.font = '14px Outfit';
      ctx.fillText('Hozircha ma\'lumotlar mavjud emas', ctxPie.width / 2 || 100, ctxPie.height / 2 || 100);
      return;
    }

    new Chart(ctxPie, {
      type: 'doughnut',
      data: {
        labels: genres.map(g => g.genre),
        datasets: [{
          data: genres.map(g => g.count),
          backgroundColor: colors.slice(0, genres.length),
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              font: { family: 'Outfit' },
              color: document.documentElement.getAttribute('data-theme') === 'dark' ? '#d1d5db' : '#475569'
            }
          }
        }
      }
    });
  }
};
