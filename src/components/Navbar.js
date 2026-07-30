import getIcon from './Icons.js';
import api from '../services/api.js';

export const renderNavbar = (activeTab, onTabChange) => {
  const user = api.getUser();
  const theme = localStorage.getItem('theme') || 'light';
  
  if (!user) return '';

  const navbarHtml = `
    <nav class="navbar">
      <a href="#" class="nav-brand" id="brand-link">
        ${getIcon('book')}
        <span>MyLibrary</span>
      </a>
      
      <div class="nav-links">
        <a href="#" class="nav-link ${activeTab === 'dashboard' ? 'active' : ''}" data-tab="dashboard">
          ${getIcon('chart')}
          <span>Bosh sahifa</span>
        </a>
        <a href="#" class="nav-link ${activeTab === 'books' ? 'active' : ''}" data-tab="books">
          ${getIcon('book')}
          <span>Kitoblarim</span>
        </a>
        <a href="#" class="nav-link ${activeTab === 'wishlist' ? 'active' : ''}" data-tab="wishlist">
          ${getIcon('heart')}
          <span>Istaklar ro'yxati</span>
        </a>
      </div>
      
      <div class="nav-actions">
        <button class="theme-toggle" id="theme-toggle-btn" title="Mavzuni o'zgartirish">
          ${theme === 'dark' ? getIcon('sun') : getIcon('moon')}
        </button>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-weight: 600; font-size: 0.9rem; color: var(--text-secondary); max-width: 120px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${user.name}">
            ${user.name}
          </span>
          <button class="btn btn-outline" id="logout-btn" style="padding: 0.5rem 0.75rem; font-size: 0.85rem;" title="Chiqish">
            ${getIcon('logout', '', 16)}
            <span>Chiqish</span>
          </button>
        </div>
      </div>
    </nav>
  `;

  // Attach event listeners after loading in main
  setTimeout(() => {
    // Tab switching
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = e.currentTarget.getAttribute('data-tab');
        onTabChange(tab);
      });
    });

    document.getElementById('brand-link')?.addEventListener('click', (e) => {
      e.preventDefault();
      onTabChange('dashboard');
    });

    // Theme toggling
    const themeBtn = document.getElementById('theme-toggle-btn');
    themeBtn?.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      
      // Update toggle icon
      themeBtn.innerHTML = newTheme === 'dark' ? getIcon('sun') : getIcon('moon');
    });

    // Logout
    document.getElementById('logout-btn')?.addEventListener('click', () => {
      api.logout();
    });
  }, 0);

  return navbarHtml;
};
