import getIcon from '../components/Icons.js';
import api from '../services/api.js';
import toast from '../components/Toast.js';

export const renderAuthPage = (containerId, onAuthSuccess) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  let isLogin = true;

  const render = () => {
    container.innerHTML = `
      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-header">
            <div class="auth-logo">
              ${getIcon('book')}
            </div>
            <h1 class="auth-title">${isLogin ? 'Tizimga kirish' : 'Ro\'yxatdan o\'tish'}</h1>
            <p class="auth-subtitle">
              ${isLogin ? 'Shaxsiy kutubxonangizga xush kelibsiz!' : 'Yangi hisob yarating va kitoblarni o\'qishni boshlang!'}
            </p>
          </div>

          <form class="auth-form" id="auth-form-el">
            ${!isLogin ? `
              <div class="form-group">
                <label for="name">To'liq ism</label>
                <div class="input-wrapper">
                  ${getIcon('user')}
                  <input type="text" id="name" class="input-field" placeholder="Ismingizni kiriting" required>
                </div>
              </div>
            ` : ''}

            <div class="form-group">
              <label for="email">E-pochta manzili</label>
              <div class="input-wrapper">
                ${getIcon('mail')}
                <input type="email" id="email" class="input-field" placeholder="email@example.com" required>
              </div>
            </div>

            <div class="form-group">
              <label for="password">Parol</label>
              <div class="input-wrapper">
                ${getIcon('lock')}
                <input type="password" id="password" class="input-field" placeholder="••••••••" minlength="6" required>
              </div>
            </div>

            <button type="submit" class="btn btn-primary" id="submit-btn" style="margin-top: 8px;">
              <span id="btn-text">${isLogin ? 'Kirish' : 'Ro\'yxatdan o\'tish'}</span>
            </button>
          </form>

          <div class="auth-footer">
            <span>${isLogin ? 'Hisobingiz yo\'qmi?' : 'Hisobingiz bormi?'}</span>
            <a href="#" class="auth-link" id="toggle-auth-btn">
              ${isLogin ? 'Ro\'yxatdan o\'tish' : 'Kirish'}
            </a>
          </div>
        </div>
      </div>
    `;

    // Attach listeners
    document.getElementById('toggle-auth-btn').addEventListener('click', (e) => {
      e.preventDefault();
      isLogin = !isLogin;
      render();
    });

    const form = document.getElementById('auth-form-el');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submit-btn');
      const btnText = document.getElementById('btn-text');

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const name = !isLogin ? document.getElementById('name').value.trim() : '';

      submitBtn.disabled = true;
      btnText.innerHTML = `${getIcon('loader', 'spin', 16)} Yuklanmoqda...`;

      try {
        let res;
        if (isLogin) {
          res = await api.login(email, password);
          toast.success('Tizimga muvaffaqiyatli kirdingiz!');
        } else {
          res = await api.register(name, email, password);
          toast.success('Hisobingiz muvaffaqiyatli yaratildi!');
        }

        if (res.success) {
          onAuthSuccess();
        }
      } catch (error) {
        toast.error(error.message || 'Xatolik yuz berdi');
        submitBtn.disabled = false;
        btnText.innerHTML = isLogin ? 'Kirish' : 'Ro\'yxatdan o\'tish';
      }
    });
  };

  render();
};
