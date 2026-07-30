import getIcon from './Icons.js';

class ToastManager {
  constructor() {
    this.container = null;
  }

  _initContainer() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      document.body.appendChild(this.container);
    }
  }

  show(message, type = 'info', duration = 3000) {
    this._initContainer();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    let iconName = 'sparkles';
    if (type === 'success') iconName = 'check';
    if (type === 'error') iconName = 'x';
    if (type === 'warning') iconName = 'sparkles';

    toast.innerHTML = `
      ${getIcon(iconName)}
      <span>${message}</span>
      <button class="toast-close">${getIcon('x', '', 14)}</button>
    `;

    // Add event listener to close button
    toast.querySelector('.toast-close').addEventListener('click', () => {
      this.close(toast);
    });

    this.container.appendChild(toast);

    // Auto-remove after duration
    setTimeout(() => {
      this.close(toast);
    }, duration);
  }

  close(toast) {
    toast.classList.add('fade-out');
    toast.addEventListener('transitionend', () => {
      toast.remove();
      if (this.container && this.container.childElementCount === 0) {
        this.container.remove();
        this.container = null;
      }
    });
  }

  success(message, duration) {
    this.show(message, 'success', duration);
  }

  error(message, duration) {
    this.show(message, 'error', duration);
  }

  warning(message, duration) {
    this.show(message, 'warning', duration);
  }

  info(message, duration) {
    this.show(message, 'info', duration);
  }
}

const toast = new ToastManager();
export default toast;
