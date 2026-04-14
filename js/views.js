/**
 * ============================================================
 *  VIEWS — All page renderers
 *  login | dashboard | register | courses | profile |
 *  exams | payments | transactions
 * ============================================================
 */

const Views = (() => {

  /* ── helper: update navbar with student info ── */
  function _nav() {
    const s = Auth.getCurrentStudent();
    const n = document.getElementById('nav-student-name');
    const a = document.getElementById('nav-avatar-initials');
    if (s && n) n.textContent = s.name;
    if (s && a) a.textContent = s.name.split(' ').map(w => w[0]).join('').slice(0, 2);
  }

  /* ═══════════════════════════════════════
   *  LOGIN / SIGNUP
   * ═══════════════════════════════════════ */
  function loginView(container) {
    document.getElementById('app-shell').classList.add('no-auth');

    let mode = 'signup'; // default: new users sign up

    function render() {
      container.innerHTML = `
        <div class="login-wrapper">
          <div class="login-left">
            <div class="login-brand">
              <div class="brand-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/>
                </svg>
              </div>
              <h1 class="brand-name">Course<span>Reg</span></h1>
            </div>
            <p class="login-tagline">Industry-Grade Course Registration System</p>
            <div class="login-features">
              <div class="login-feature"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg><span>20 Computer Science courses</span></div>
              <div class="login-feature"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg><span>Smart teacher load-balancing</span></div>
              <div class="login-feature"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg><span>Exam scheduling & fee payment</span></div>
              <div class="login-feature"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg><span>DBMS transaction simulation</span></div>
            </div>
          </div>

          <div class="login-right">
            <div class="login-card">
              <h2 class="login-title">${mode === 'signup' ? 'Create <span>Account</span>' : 'Welcome <span>Back</span>'}</h2>
              <p class="login-subtitle">${mode === 'signup' ? 'Sign up to start registering courses' : 'Sign in with your credentials'}</p>

              <form id="auth-form" autocomplete="off">
                ${mode === 'signup' ? `
                <div class="form-group">
                  <label for="auth-name">Full Name</label>
                  <div class="input-wrapper">
                    <svg class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <input type="text" id="auth-name" placeholder="e.g. Aarav Sharma" required />
                  </div>
                </div>` : ''}

                <div class="form-group">
                  <label for="auth-email">Email Address</label>
                  <div class="input-wrapper">
                    <svg class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 7l-10 6L2 7"/></svg>
                    <input type="email" id="auth-email" placeholder="you@college.edu" required />
                  </div>
                </div>

                <div class="form-group">
                  <label for="auth-password">Password</label>
                  <div class="input-wrapper">
                    <svg class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                    <input type="password" id="auth-password" placeholder="${mode === 'signup' ? 'Create a password' : 'Enter password'}" required />
                    <button type="button" class="toggle-password" id="toggle-pwd" aria-label="Toggle password">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                  </div>
                </div>

                ${mode === 'signup' ? `
                <div class="form-group">
                  <label for="auth-cgpa">CGPA</label>
                  <div class="input-wrapper">
                    <svg class="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    <input type="number" id="auth-cgpa" step="0.1" min="0" max="10" placeholder="e.g. 9.1" required />
                  </div>
                </div>` : ''}

                <button type="submit" class="btn btn-primary btn-block" id="auth-btn">
                  <span>${mode === 'signup' ? 'Create Account' : 'Sign In'}</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
              </form>

              <p class="login-switch">
                ${mode === 'signup'
                  ? 'Already have an account? <a href="#" id="switch-mode">Sign In</a>'
                  : 'Don\'t have an account? <a href="#" id="switch-mode">Sign Up</a>'}
              </p>
            </div>
          </div>
        </div>
      `;

      // Toggle password visibility
      document.getElementById('toggle-pwd').addEventListener('click', () => {
        const inp = document.getElementById('auth-password');
        inp.type = inp.type === 'password' ? 'text' : 'password';
      });

      // Switch login/signup
      document.getElementById('switch-mode').addEventListener('click', (e) => {
        e.preventDefault();
        mode = mode === 'signup' ? 'login' : 'signup';
        render();
      });

      // Submit
      document.getElementById('auth-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('auth-email').value.trim();
        const password = document.getElementById('auth-password').value;

        let result;
        if (mode === 'signup') {
          const name = document.getElementById('auth-name').value.trim();
          const cgpa = document.getElementById('auth-cgpa').value;
          result = Auth.signup(name, email, password, cgpa);
        } else {
          result = Auth.login(email, password);
        }

        if (result.success) {
          UI.toast(result.message, 'success');
          setTimeout(() => Router.navigate('dashboard'), 500);
        } else {
          UI.toast(result.message, 'error');
        }
      });
    }

    render();
  }

  /* ═══════════════════════════════════════
   *  DASHBOARD
   * ═══════════════════════════════════════ */
  function dashboardView(container) {
    document.getElementById('app-shell').classList.remove('no-auth');
    _nav();
    const student = Auth.getCurrentStudent();
    if (!student) { Router.navigate('login'); return; }

    const regs    = DB.getStudentRegistrations(student.id);
    const credits = DB.getStudentCredits(student.id);
    const payments = DB.getStudentPayments(student.id);
    const paidCount = payments.filter(p => p.status === 'paid').length;
    const unpaidCount = payments.filter(p => p.status === 'unpaid').length;
    const hour = new Date().getHours();
    const greet = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">${greet}, <span>${student.name.split(' ')[0]}</span></h1>
          <p class="page-subtitle">Welcome to your course registration dashboard</p>
        </div>
        <div class="header-date">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          ${new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      <div class="stats-grid">
        ${UI.statCard(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`, 'CGPA', student.cgpa.toFixed(1), '#FFB020')}
        ${UI.statCard(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>`, 'Courses', regs.length, '#4C8BF5')}
        ${UI.statCard(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`, 'Credits', credits, '#00C48C')}
        ${UI.statCard(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`, 'Unpaid Fees', unpaidCount, unpaidCount > 0 ? '#FF4757' : '#00C48C')}
      </div>

      <div class="dashboard-grid">
        <div class="dash-card">
          <div class="dash-card-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/></svg></div>
          <h3>Register Course</h3>
          <p>Browse 20 CS courses, pick a teacher, select time slot.</p>
          <button class="btn btn-primary" onclick="Router.navigate('register')">Start Registration <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button>
        </div>
        <div class="dash-card">
          <div class="dash-card-icon" style="--icon-bg:rgba(76,139,245,.12);--icon-color:#4C8BF5;"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div>
          <h3>My Courses</h3>
          <p>View registered courses and manage your schedule.</p>
          <button class="btn btn-secondary" onclick="Router.navigate('courses')">View Courses <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button>
        </div>
        <div class="dash-card">
          <div class="dash-card-icon" style="--icon-bg:rgba(124,92,252,.12);--icon-color:#7C5CFC;"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
          <h3>Exam Schedule</h3>
          <p>View CT and final exam dates for all your courses.</p>
          <button class="btn btn-secondary" onclick="Router.navigate('exams')">View Exams <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button>
        </div>
      </div>

      ${regs.length > 0 ? `
        <div class="section-header"><h2 class="section-title">Registered <span>Courses</span></h2></div>
        <div class="recent-table-wrapper">
          <table class="data-table">
            <thead><tr><th>Course</th><th>Code</th><th>Teacher</th><th>Time Slot</th><th>Credits</th></tr></thead>
            <tbody>
              ${regs.map(r => {
                const c = DB.findCourseById(r.courseId);
                const t = DB.findTeacherById(r.teacherId);
                const s = DB.getTimeSlots().find(ts => ts.id === r.timeSlotId);
                return `<tr>
                  <td><strong>${c ? c.name : '—'}</strong></td>
                  <td><span class="badge">${c ? c.code : '—'}</span></td>
                  <td>${t ? t.name : '—'}</td>
                  <td>${s ? s.label : '—'}</td>
                  <td>${c ? c.credits : '—'}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : ''}
    `;
  }

  /* ═══════════════════════════════════════
   *  COURSE REGISTRATION (Multi-Step)
   * ═══════════════════════════════════════ */
  function registerView(container) {
    document.getElementById('app-shell').classList.remove('no-auth');
    _nav();
    const student = Auth.getCurrentStudent();
    if (!student) { Router.navigate('login'); return; }

    let step = 1, selCourse = null, selTeacher = null, selSlot = null;

    function render() {
      container.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">Course <span>Registration</span></h1>
            <p class="page-subtitle">Follow the steps to register for a course</p>
          </div>
          <button class="btn btn-ghost" onclick="Router.navigate('dashboard')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Dashboard
          </button>
        </div>
        <div class="stepper">
          ${[{n:1,l:'Select Course'},{n:2,l:'Choose Teacher'},{n:3,l:'Time Slot'},{n:4,l:'Confirm'}].map(s => `
            <div class="step ${step === s.n ? 'active' : ''} ${step > s.n ? 'done' : ''}">
              <div class="step-circle">${step > s.n ? '✓' : s.n}</div>
              <span class="step-label">${s.l}</span>
            </div>${s.n < 4 ? '<div class="step-line ' + (step > s.n ? 'done' : '') + '"></div>' : ''}
          `).join('')}
        </div>
        <div id="step-content"></div>
      `;
      renderStep();
    }

    function renderStep() {
      const el = document.getElementById('step-content');
      if (step === 1) renderStep1(el);
      else if (step === 2) renderStep2(el);
      else if (step === 3) renderStep3(el);
      else renderStep4(el);
    }

    /* Step 1: Course list */
    function renderStep1(el) {
      const courses = DB.getCourses();
      el.innerHTML = `
        <div class="step-section">
          <h2 class="section-title">Available <span>Courses</span></h2>
          <p class="section-desc">Select a course. Already registered courses are greyed out.</p>
          <div class="course-grid">
            ${courses.map(c => {
              const taken = DB.isAlreadyRegistered(student.id, c.id);
              return `
                <div class="course-card ${taken ? 'disabled' : ''}" data-id="${c.id}">
                  ${taken ? '<span class="registered-badge">Registered</span>' : ''}
                  <div class="course-card-header">
                    <span class="course-code">${c.code}</span>
                    <span class="course-credits">${c.credits} Cr</span>
                  </div>
                  <h3 class="course-name">${c.name}</h3>
                  <p class="course-desc">${c.description}</p>
                  <div class="course-card-footer">
                    <span class="course-dept">${c.department}</span>
                    ${!taken ? '<span class="select-cta">Select →</span>' : ''}
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>`;
      el.querySelectorAll('.course-card:not(.disabled)').forEach(card => {
        card.addEventListener('click', () => { selCourse = card.dataset.id; step = 2; render(); });
      });
    }

    /* Step 2: Teacher selection */
    function renderStep2(el) {
      const course = DB.findCourseById(selCourse);
      const teachers = DB.getAvailableTeachersForCourse(selCourse);

      if (!teachers.length) {
        el.innerHTML = `
          <div class="step-section empty-state">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#FF4757" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            <h3>No Available Teachers</h3>
            <p>All sections for <strong>${course.name}</strong> are at capacity.</p>
            <button class="btn btn-secondary" id="s2back">← Back</button>
          </div>`;
        el.querySelector('#s2back').addEventListener('click', () => { step = 1; selCourse = null; render(); });
        return;
      }

      el.innerHTML = `
        <div class="step-section">
          <div class="step-nav">
            <button class="btn btn-ghost btn-sm" id="s2back"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back</button>
            <span class="step-breadcrumb">${course.name}</span>
          </div>
          <h2 class="section-title">Choose a <span>Teacher</span></h2>
          <p class="section-desc">Teachers with 40+ students are hidden. Sorted by lowest enrollment.</p>
          <div class="teacher-grid">
            ${teachers.map(t => {
              const pct = Math.round((t.enrolledCount / t.maxCapacity) * 100);
              const barColor = pct < 40 ? '#00C48C' : pct < 65 ? '#FFB020' : '#FF4757';
              return `
                <div class="teacher-card" data-id="${t.id}">
                  <div class="teacher-avatar">${t.name.split(' ').map(w => w[0]).join('').slice(0,2)}</div>
                  <div class="teacher-info">
                    <h4 class="teacher-name">${t.name}</h4>
                    <div class="teacher-meta">
                      <span class="teacher-exp"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${t.experience} yrs</span>
                      <span class="teacher-seats">${t.enrolledCount}/${t.maxCapacity}</span>
                    </div>
                    <p class="teacher-bio">${t.bio}</p>
                    <div class="enrollment-bar"><div class="enrollment-fill" style="width:${pct}%;background:${barColor}"></div></div>
                  </div>
                </div>`;
            }).join('')}
          </div>
        </div>`;
      el.querySelector('#s2back').addEventListener('click', () => { step = 1; selCourse = null; render(); });
      el.querySelectorAll('.teacher-card').forEach(card => {
        card.addEventListener('click', () => { selTeacher = card.dataset.id; step = 3; render(); });
      });
    }

    /* Step 3: Time slot */
    function renderStep3(el) {
      const course = DB.findCourseById(selCourse);
      const teacher = DB.findTeacherById(selTeacher);
      const slots = DB.getTimeSlots();
      el.innerHTML = `
        <div class="step-section">
          <div class="step-nav">
            <button class="btn btn-ghost btn-sm" id="s3back"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back</button>
            <span class="step-breadcrumb">${course.name} → ${teacher.name}</span>
          </div>
          <h2 class="section-title">Pick a <span>Time Slot</span></h2>
          <div class="slot-grid">
            ${slots.map(s => `
              <div class="slot-card" data-id="${s.id}">
                <div class="slot-icon"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                <span class="slot-label">${s.label}</span>
                <span class="slot-hint">${s.id === 'TS01' ? 'Morning Session' : 'Afternoon Session'}</span>
              </div>`).join('')}
          </div>
        </div>`;
      el.querySelector('#s3back').addEventListener('click', () => { step = 2; selTeacher = null; render(); });
      el.querySelectorAll('.slot-card').forEach(card => {
        card.addEventListener('click', () => { selSlot = card.dataset.id; step = 4; render(); });
      });
    }

    /* Step 4: Confirm */
    function renderStep4(el) {
      const course = DB.findCourseById(selCourse);
      const teacher = DB.findTeacherById(selTeacher);
      const slot = DB.getTimeSlots().find(s => s.id === selSlot);
      el.innerHTML = `
        <div class="step-section">
          <div class="step-nav">
            <button class="btn btn-ghost btn-sm" id="s4back"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back</button>
          </div>
          <h2 class="section-title">Confirm <span>Registration</span></h2>
          <div class="confirm-summary">
            <div class="confirm-row"><span class="confirm-label">Course</span><span class="confirm-value">${course.name} <span class="badge">${course.code}</span></span></div>
            <div class="confirm-row"><span class="confirm-label">Credits</span><span class="confirm-value">${course.credits}</span></div>
            <div class="confirm-row"><span class="confirm-label">Teacher</span><span class="confirm-value">${teacher.name}</span></div>
            <div class="confirm-row"><span class="confirm-label">Experience</span><span class="confirm-value">${teacher.experience} years</span></div>
            <div class="confirm-row"><span class="confirm-label">Time Slot</span><span class="confirm-value">${slot.label}</span></div>
            <div class="confirm-row"><span class="confirm-label">Student</span><span class="confirm-value">${student.name} (${student.email})</span></div>
          </div>
          <p class="section-desc" style="margin-top:12px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-right:4px;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            Exam schedule (CT-1, CT-2, CT-3 & Final) will be auto-generated.
          </p>
          <div class="confirm-actions">
            <button class="btn btn-ghost" id="confirm-cancel">Cancel</button>
            <button class="btn btn-primary btn-lg" id="confirm-go">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
              Confirm Registration
            </button>
          </div>
        </div>`;
      el.querySelector('#s4back').addEventListener('click', () => { step = 3; selSlot = null; render(); });
      el.querySelector('#confirm-cancel').addEventListener('click', () => { step = 1; selCourse = selTeacher = selSlot = null; render(); });
      el.querySelector('#confirm-go').addEventListener('click', () => {
        const res = DB.registerCourse(student.id, selCourse, selTeacher, selSlot);
        if (res.success) {
          UI.toast(res.message, 'success');
          UI.showTransactionLog(res.log);
          setTimeout(() => Router.navigate('courses'), 1000);
        } else {
          UI.toast(res.message, 'error');
          if (res.log) UI.showTransactionLog(res.log);
        }
      });
    }

    render();
  }

  /* ═══════════════════════════════════════
   *  MY COURSES
   * ═══════════════════════════════════════ */
  function coursesView(container) {
    document.getElementById('app-shell').classList.remove('no-auth');
    _nav();
    const student = Auth.getCurrentStudent();
    if (!student) { Router.navigate('login'); return; }

    function render() {
      const regs = DB.getStudentRegistrations(student.id);
      container.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">My <span>Courses</span></h1>
            <p class="page-subtitle">${regs.length} course${regs.length !== 1 ? 's' : ''} · ${DB.getStudentCredits(student.id)} credits</p>
          </div>
          <button class="btn btn-primary" onclick="Router.navigate('register')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Add Course
          </button>
        </div>

        ${regs.length === 0 ? `
          <div class="empty-state">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#4C8BF5" stroke-width="1"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>
            <h3>No Courses Yet</h3>
            <p>Register your first course to get started.</p>
            <button class="btn btn-primary" onclick="Router.navigate('register')">Browse Courses</button>
          </div>
        ` : `
          <div class="courses-list">
            ${regs.map(r => {
              const c = DB.findCourseById(r.courseId);
              const t = DB.findTeacherById(r.teacherId);
              const s = DB.getTimeSlots().find(ts => ts.id === r.timeSlotId);
              return `
                <div class="registered-course-card">
                  <div class="rc-left">
                    <div class="rc-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg></div>
                    <div class="rc-details">
                      <h4>${c ? c.name : '—'}</h4>
                      <div class="rc-meta">
                        <span class="badge">${c ? c.code : '—'}</span>
                        <span class="rc-meta-item"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> ${t ? t.name : '—'}</span>
                        <span class="rc-meta-item"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${s ? s.label : '—'}</span>
                        <span class="rc-meta-item">${c ? c.credits : 0} Credits</span>
                      </div>
                    </div>
                  </div>
                  <button class="btn btn-danger btn-sm drop-btn" data-rid="${r.id}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/></svg> Drop
                  </button>
                </div>`;
            }).join('')}
          </div>
        `}
      `;
      container.querySelectorAll('.drop-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          UI.confirm('Drop this course? Exam schedule & payments will also be removed.', () => {
            const res = DB.dropRegistration(btn.dataset.rid);
            if (res.success) { UI.toast(res.message, 'success'); UI.showTransactionLog(res.log); render(); }
            else UI.toast(res.message, 'error');
          });
        });
      });
    }
    render();
  }

  /* ═══════════════════════════════════════
   *  EXAM SCHEDULE
   * ═══════════════════════════════════════ */
  function examsView(container) {
    document.getElementById('app-shell').classList.remove('no-auth');
    _nav();
    const student = Auth.getCurrentStudent();
    if (!student) { Router.navigate('login'); return; }

    const regs = DB.getStudentRegistrations(student.id);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Exam <span>Schedule</span></h1>
          <p class="page-subtitle">View upcoming exams for all your registered courses</p>
        </div>
      </div>

      ${regs.length === 0 ? `
        <div class="empty-state">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#7C5CFC" stroke-width="1"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <h3>No Exams Scheduled</h3>
          <p>Register for courses to see exam schedules.</p>
          <button class="btn btn-primary" onclick="Router.navigate('register')">Register Course</button>
        </div>
      ` : `
        <div class="exam-courses">
          ${regs.map(r => {
            const course = DB.findCourseById(r.courseId);
            const teacher = DB.findTeacherById(r.teacherId);
            const exams = DB.getExamsByRegistration(r.id);
            return `
              <div class="exam-course-block">
                <div class="ecb-header">
                  <div class="ecb-left">
                    <h3>${course ? course.name : '—'}</h3>
                    <div class="ecb-meta">
                      <span class="badge">${course ? course.code : ''}</span>
                      <span>${teacher ? teacher.name : ''}</span>
                    </div>
                  </div>
                </div>
                <div class="exam-timeline">
                  ${exams.map(ex => {
                    const payment = DB.getPaymentForExam(ex.id);
                    const isPaid = payment && payment.status === 'paid';
                    const examDate = new Date(ex.date);
                    const dateStr = examDate.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
                    const isFinal = ex.type === 'Final Exam';
                    return `
                      <div class="exam-item ${isFinal ? 'final' : ''} ${isPaid ? 'paid' : ''}">
                        <div class="exam-dot"></div>
                        <div class="exam-content">
                          <div class="exam-type">${ex.type}</div>
                          <div class="exam-date">${dateStr}</div>
                          <div class="exam-fee">Fee: ₹${ex.fee}</div>
                        </div>
                        <div class="exam-status">
                          ${isPaid
                            ? '<span class="status-badge paid"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M9 12l2 2 4-4"/></svg> Paid</span>'
                            : `<span class="status-badge unpaid">Unpaid</span>`}
                        </div>
                      </div>`;
                  }).join('')}
                </div>
              </div>`;
          }).join('')}
        </div>
      `}
    `;
  }

  /* ═══════════════════════════════════════
   *  PAYMENTS
   * ═══════════════════════════════════════ */
  function paymentsView(container) {
    document.getElementById('app-shell').classList.remove('no-auth');
    _nav();
    const student = Auth.getCurrentStudent();
    if (!student) { Router.navigate('login'); return; }

    function render() {
      const payments = DB.getStudentPayments(student.id);
      const totalDue = payments.filter(p => p.status === 'unpaid').reduce((s, p) => s + p.amount, 0);
      const totalPaid = payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0);

      container.innerHTML = `
        <div class="page-header">
          <div>
            <h1 class="page-title">Exam <span>Payments</span></h1>
            <p class="page-subtitle">Manage exam fee payments for all your courses</p>
          </div>
        </div>

        <div class="stats-grid stats-grid-3">
          ${UI.statCard(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`, 'Total Due', '₹' + totalDue, totalDue > 0 ? '#FF4757' : '#00C48C')}
          ${UI.statCard(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>`, 'Total Paid', '₹' + totalPaid, '#00C48C')}
          ${UI.statCard(`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`, 'Total Exams', payments.length, '#4C8BF5')}
        </div>

        ${payments.length === 0 ? `
          <div class="empty-state">
            <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#00C48C" stroke-width="1"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            <h3>No Payments</h3><p>Register for courses to see exam fees.</p>
          </div>
        ` : `
          <div class="recent-table-wrapper">
            <table class="data-table">
              <thead><tr><th>Course</th><th>Exam</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${payments.map(p => {
                  const course = DB.findCourseById(p.courseId);
                  const exam = DB.getExamSchedules().find(e => e.id === p.examId);
                  return `<tr>
                    <td><strong>${course ? course.name : '—'}</strong></td>
                    <td>${exam ? exam.type : '—'}</td>
                    <td>₹${p.amount}</td>
                    <td>${p.status === 'paid'
                      ? '<span class="status-badge paid"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M9 12l2 2 4-4"/></svg> Paid</span>'
                      : '<span class="status-badge unpaid">Unpaid</span>'}</td>
                    <td>${p.status === 'unpaid'
                      ? `<button class="btn btn-primary btn-sm pay-btn" data-pid="${p.id}" data-cname="${course ? course.name : ''}" data-etype="${exam ? exam.type : ''}">Pay Now</button>`
                      : `<span class="text-muted">Paid on ${new Date(p.paidAt).toLocaleDateString('en-IN')}</span>`}</td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        `}
      `;

      container.querySelectorAll('.pay-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const payment = DB.getStudentPayments(student.id).find(p => p.id === btn.dataset.pid);
          if (payment) {
            UI.showPaymentModal(payment, btn.dataset.cname, btn.dataset.etype, render);
          }
        });
      });
    }
    render();
  }

  /* ═══════════════════════════════════════
   *  PROFILE
   * ═══════════════════════════════════════ */
  function profileView(container) {
    document.getElementById('app-shell').classList.remove('no-auth');
    _nav();
    const student = Auth.getCurrentStudent();
    if (!student) { Router.navigate('login'); return; }
    const regs = DB.getStudentRegistrations(student.id);
    const credits = DB.getStudentCredits(student.id);

    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title">Student <span>Profile</span></h1><p class="page-subtitle">Your academic info and courses</p></div>
      </div>
      <div class="profile-grid">
        <div class="profile-card">
          <div class="profile-avatar-large">${student.name.split(' ').map(w => w[0]).join('').slice(0,2)}</div>
          <h2 class="profile-name">${student.name}</h2>
          <span class="badge profile-dept">${student.department}</span>
          <div class="profile-info-grid">
            <div class="profile-info-item"><span class="pii-label">Email</span><span class="pii-value">${student.email}</span></div>
            <div class="profile-info-item"><span class="pii-label">Student ID</span><span class="pii-value">${student.id}</span></div>
            <div class="profile-info-item"><span class="pii-label">CGPA</span><span class="pii-value">${student.cgpa.toFixed(1)}</span></div>
            <div class="profile-info-item"><span class="pii-label">Courses</span><span class="pii-value">${regs.length}</span></div>
            <div class="profile-info-item"><span class="pii-label">Credits</span><span class="pii-value">${credits}</span></div>
          </div>
          <button class="btn btn-danger btn-block" id="profile-logout">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg> Sign Out
          </button>
        </div>
        <div class="profile-courses">
          <h3 class="section-title">Registered <span>Courses</span></h3>
          ${regs.length === 0 ? '<p class="text-muted">No courses registered.</p>' : `
            <div class="courses-list compact">
              ${regs.map(r => {
                const c = DB.findCourseById(r.courseId);
                const t = DB.findTeacherById(r.teacherId);
                const s = DB.getTimeSlots().find(ts => ts.id === r.timeSlotId);
                return `
                  <div class="registered-course-card compact">
                    <div class="rc-left">
                      <div class="rc-icon sm"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg></div>
                      <div class="rc-details">
                        <h4>${c ? c.name : '—'}</h4>
                        <div class="rc-meta"><span class="badge">${c ? c.code : ''}</span><span class="rc-meta-item">${t ? t.name : ''}</span><span class="rc-meta-item">${s ? s.label : ''}</span></div>
                      </div>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          `}
        </div>
      </div>
    `;
    document.getElementById('profile-logout').addEventListener('click', () => {
      UI.confirm('Sign out?', () => { Auth.logout(); UI.toast('Signed out.', 'info'); setTimeout(() => Router.navigate('login'), 400); });
    });
  }

  /* ═══════════════════════════════════════
   *  TRANSACTION LOG
   * ═══════════════════════════════════════ */
  function transactionsView(container) {
    document.getElementById('app-shell').classList.remove('no-auth');
    _nav();
    const logs = DB.getTransactionLog();
    container.innerHTML = `
      <div class="page-header">
        <div><h1 class="page-title">Transaction <span>Logs</span></h1><p class="page-subtitle">${logs.length} operations</p></div>
      </div>
      ${logs.length === 0 ? `
        <div class="empty-state">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#7C5CFC" stroke-width="1"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          <h3>No Transactions</h3><p>Logs appear when you register/drop courses.</p>
        </div>
      ` : `
        <div class="tx-log-page">
          ${logs.map((e, i) => {
            const isErr = e.action.toLowerCase().includes('rollback');
            const isOk  = e.action.toLowerCase().includes('commit');
            const isSt  = e.action.toLowerCase().includes('started');
            const cls = isErr ? 'log-error' : isOk ? 'log-success' : isSt ? 'log-start' : 'log-info';
            return `<div class="tx-log-entry page-entry ${cls}">
              <span class="tx-log-txid">${e.txId}</span>
              <span class="tx-log-action">${e.action}</span>
              <span class="tx-log-time">${new Date(e.ts).toLocaleString()}</span>
            </div>`;
          }).join('')}
        </div>
      `}
    `;
  }

  return { loginView, dashboardView, registerView, coursesView, examsView, paymentsView, profileView, transactionsView };
})();
