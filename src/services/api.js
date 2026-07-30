import toast from '../components/Toast.js';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5050/api';

class ApiService {
  getToken() {
    return localStorage.getItem('token');
  }

  setToken(token) {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  setUser(user) {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }

  logout() {
    this.setToken(null);
    this.setUser(null);
    window.location.reload();
  }

  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    
    // Set headers
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      ...options,
      headers,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        // If unauthorized, logout
        if (response.status === 401 && token) {
          toast.error('Sessiya muddati tugadi. Tizimga qayta kiring.');
          this.setToken(null);
          this.setUser(null);
          setTimeout(() => {
            window.location.reload();
          }, 1500);
        }
        throw new Error(data.message || 'Xatolik yuz berdi');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth requests
  async register(name, email, password) {
    const data = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    if (data.success) {
      this.setToken(data.data.token);
      this.setUser(data.data);
    }
    return data;
  }

  async login(email, password) {
    const data = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (data.success) {
      this.setToken(data.data.token);
      this.setUser(data.data);
    }
    return data;
  }

  async getMe() {
    return this.request('/auth/me');
  }

  async updateGoal(yearlyGoal) {
    const data = await this.request('/auth/goal', {
      method: 'PUT',
      body: JSON.stringify({ yearlyGoal }),
    });
    if (data.success) {
      const currentUser = this.getUser();
      if (currentUser) {
        currentUser.yearlyGoal = yearlyGoal;
        this.setUser(currentUser);
      }
    }
    return data;
  }

  async updateBuyGoal(bookBuyGoal) {
    const data = await this.request('/auth/buy-goal', {
      method: 'PUT',
      body: JSON.stringify({ bookBuyGoal }),
    });
    if (data.success) {
      const currentUser = this.getUser();
      if (currentUser) {
        currentUser.bookBuyGoal = bookBuyGoal;
        this.setUser(currentUser);
      }
    }
    return data;
  }

  // Books CRUD
  async getBooks(filters = {}) {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== '') {
        params.append(key, val);
      }
    });

    const queryString = params.toString() ? `?${params.toString()}` : '';
    return this.request(`/books${queryString}`);
  }

  async getBook(id) {
    return this.request(`/books/${id}`);
  }

  async createBook(bookData) {
    return this.request('/books', {
      method: 'POST',
      body: JSON.stringify(bookData),
    });
  }

  async updateBook(id, bookData) {
    return this.request(`/books/${id}`, {
      method: 'PUT',
      body: JSON.stringify(bookData),
    });
  }

  async deleteBook(id) {
    return this.request(`/books/${id}`, {
      method: 'DELETE',
    });
  }

  async getBookLogs(id) {
    return this.request(`/books/${id}/logs`);
  }

  // Stats requests
  async getDashboardStats() {
    return this.request('/stats/dashboard');
  }

  async getChartStats() {
    return this.request('/stats/charts');
  }
}

const api = new ApiService();
export default api;
