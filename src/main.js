import './style.css';
import api from './services/api.js';
import { renderNavbar } from './components/Navbar.js';
import { renderLandingPage } from './pages/LandingPage.js';
import { renderAuthPage } from './pages/AuthPage.js';
import { renderDashboardPage } from './pages/DashboardPage.js';
import { renderBooksPage } from './pages/BooksPage.js';
import { renderWishlistPage } from './pages/WishlistPage.js';

// Real browser URL <-> tab mapping (History API routing)
const TAB_PATHS = {
  landing: '/',
  auth: '/auth',
  dashboard: '/dashboard',
  books: '/books',
  wishlist: '/wishlist',
};

const pathToTab = (pathname) => {
  const match = Object.entries(TAB_PATHS).find(([, path]) => path === pathname);
  return match ? match[0] : null;
};

class App {
  constructor() {
    this.appEl = document.getElementById('app');
    this.activeTab = 'landing'; // Default to landing for guest users
    this.selectedBookId = null;
  }

  init() {
    // Setup initial theme
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);

    this.resolveStateFromLocation();
    // Normalize the address bar to match the resolved state without adding a history entry
    this.syncUrl(true);

    window.addEventListener('popstate', () => {
      this.resolveStateFromLocation();
      this.render();
    });

    this.render();
  }

  // Reads window.location and figures out which tab/book should be active,
  // respecting the current auth state (guests can't land on private tabs and vice versa).
  resolveStateFromLocation() {
    const isLoggedIn = !!api.getToken();
    const tabFromUrl = pathToTab(window.location.pathname);
    const bookParam = new URLSearchParams(window.location.search).get('book');

    if (isLoggedIn) {
      const privateTabs = ['dashboard', 'books', 'wishlist'];
      this.activeTab = privateTabs.includes(tabFromUrl) ? tabFromUrl : 'dashboard';
      this.selectedBookId = this.activeTab === 'books' ? bookParam : null;
    } else {
      this.activeTab = tabFromUrl === 'auth' ? 'auth' : 'landing';
      this.selectedBookId = null;
    }
  }

  urlForState(tab, bookId) {
    let path = TAB_PATHS[tab] || '/';
    if (tab === 'books' && bookId) {
      path += `?book=${encodeURIComponent(bookId)}`;
    }
    return path;
  }

  syncUrl(replace = false) {
    const url = this.urlForState(this.activeTab, this.selectedBookId);
    if (`${window.location.pathname}${window.location.search}` === url) return;

    const state = { tab: this.activeTab, bookId: this.selectedBookId };
    if (replace) {
      window.history.replaceState(state, '', url);
    } else {
      window.history.pushState(state, '', url);
    }
  }

  render() {
    const token = api.getToken();

    if (!token) {
      if (this.activeTab === 'auth') {
        this.appEl.innerHTML = '<div id="auth-root"></div>';
        renderAuthPage('auth-root', () => {
          this.navigate('dashboard');
        });
      } else {
        this.appEl.innerHTML = '<div id="landing-root"></div>';
        renderLandingPage('landing-root', () => {
          this.navigate('auth');
        });
      }
    } else {
      // User is logged in, build layout
      this.appEl.innerHTML = `
        <div class="app-container">
          <div id="navbar-root"></div>
          <div id="page-root"></div>
        </div>
      `;

      // Render navbar
      const navbarRoot = document.getElementById('navbar-root');
      navbarRoot.innerHTML = renderNavbar(this.activeTab, (tab) => {
        this.navigate(tab);
      });

      // Render current tab page
      this.renderPage();
    }
  }

  navigate(tab, data = null) {
    this.activeTab = tab;
    if (data && data.bookId) {
      this.selectedBookId = data.bookId;
    } else {
      this.selectedBookId = null;
    }

    // Push a real history entry so the address bar reflects the current page
    this.syncUrl(false);

    this.render();
  }

  async renderPage() {
    const pageRoot = document.getElementById('page-root');
    if (!pageRoot) return;

    pageRoot.innerHTML = ''; // Clear

    if (this.activeTab === 'dashboard') {
      await renderDashboardPage('page-root', (bookId) => {
        // When clicking a recent book, navigate to books page and show detail modal
        this.navigate('books', { bookId });
      });
    } else if (this.activeTab === 'books') {
      await renderBooksPage('page-root', this.selectedBookId);
      this.selectedBookId = null; // Reset once consumed
    } else if (this.activeTab === 'wishlist') {
      await renderWishlistPage(
        'page-root',
        (bookId) => {
          // When clicking a wishlist card, show details in Books page
          this.navigate('books', { bookId });
        },
        (isWishlist) => {
          // Open Add book directly
          this.navigate('books');
          // Wait briefly for BooksPage to load then click "New Book"
          setTimeout(() => {
            document.getElementById('add-book-btn')?.click();
            // Prefill with wishlist if true
            const statusSelect = document.getElementById('book-status');
            if (statusSelect) {
              statusSelect.value = 'unread'; // Default
            }
          }, 200);
        }
      );
    }
  }
}

// Instantiate and start app
const app = new App();
document.addEventListener('DOMContentLoaded', () => app.init());
export default app;
