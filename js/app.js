/**
 * ============================================================
 *  APP BOOTSTRAP
 * ============================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  Router.register('login',        Views.loginView);
  Router.register('dashboard',    Views.dashboardView);
  Router.register('register',     Views.registerView);
  Router.register('courses',      Views.coursesView);
  Router.register('exams',        Views.examsView);
  Router.register('payments',     Views.paymentsView);
  Router.register('profile',      Views.profileView);
  Router.register('transactions', Views.transactionsView);

  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.addEventListener('click', (e) => { e.preventDefault(); Router.navigate(link.dataset.route); });
  });

  const profileBtn = document.getElementById('nav-profile-btn');
  if (profileBtn) profileBtn.addEventListener('click', () => Router.navigate('profile'));

  const resetBtn = document.getElementById('sidebar-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      UI.confirm('Reset all data? This clears everything.', () => {
        DB.resetDatabase();
        Auth.logout();
        UI.toast('Database reset.', 'info');
        setTimeout(() => Router.navigate('login'), 600);
      });
    });
  }

  Router.init();
});
