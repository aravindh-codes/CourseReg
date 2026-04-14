/**
 * ============================================================
 *  ROUTER — Hash-based SPA router with auth guards
 * ============================================================
 */

const Router = (() => {
  const _routes = {};
  let _currentView = null;

  function register(path, handler) { _routes[path] = handler; }

  function navigate(path) { window.location.hash = '#/' + path; }

  function _resolve() {
    const hash = window.location.hash.replace('#/', '') || 'login';
    const container = document.getElementById('app-view');
    if (!container) return;

    if (hash !== 'login' && !Auth.isLoggedIn()) { navigate('login'); return; }
    if (hash === 'login' && Auth.isLoggedIn()) { navigate('dashboard'); return; }

    _currentView = hash;
    const handler = _routes[hash];
    if (handler) {
      container.innerHTML = '';
      handler(container);
    } else {
      container.innerHTML = '<p style="padding:2rem;color:#333;">404 — Page not found.</p>';
    }

    document.querySelectorAll('.sidebar-link').forEach(link => {
      link.classList.toggle('active', link.dataset.route === hash);
    });
  }

  function init() {
    window.addEventListener('hashchange', _resolve);
    _resolve();
  }

  function getCurrentView() { return _currentView; }

  return { register, navigate, init, getCurrentView };
})();
