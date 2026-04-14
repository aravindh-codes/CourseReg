/**
 * ============================================================
 *  AUTH MODULE — Self-registration & session management
 * ============================================================
 */

const Auth = (() => {
  const SESSION_KEY = 'crs_session';

  /** Register a new student account */
  function signup(name, email, password, cgpa) {
    if (!email.endsWith('@college.edu')) {
      return { success: false, message: 'Email must end with @college.edu' };
    }
    if (!name.trim() || name.trim().length < 2) {
      return { success: false, message: 'Please enter your full name.' };
    }
    if (password.length < 4) {
      return { success: false, message: 'Password must be at least 4 characters.' };
    }
    const cgpaNum = parseFloat(cgpa);
    if (isNaN(cgpaNum) || cgpaNum < 0 || cgpaNum > 10) {
      return { success: false, message: 'CGPA must be between 0 and 10.' };
    }
    const result = DB.registerStudent(name.trim(), email.trim().toLowerCase(), password, cgpaNum);
    if (result.success) {
      _setSession(result.student.id);
    }
    return result;
  }

  /** Login with existing credentials */
  function login(email, password) {
    if (!email.endsWith('@college.edu')) {
      return { success: false, message: 'Email must end with @college.edu' };
    }
    const student = DB.authenticate(email.trim().toLowerCase(), password);
    if (!student) {
      return { success: false, message: 'Invalid email or password.' };
    }
    _setSession(student.id);
    return { success: true, message: 'Login successful!', student };
  }

  function _setSession(studentId) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ studentId, loginAt: new Date().toISOString() }));
  }

  function getCurrentStudent() {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      const session = JSON.parse(raw);
      return DB.findStudentById(session.studentId);
    } catch { return null; }
  }

  function logout() { localStorage.removeItem(SESSION_KEY); }
  function isLoggedIn() { return getCurrentStudent() !== null; }

  return { signup, login, getCurrentStudent, logout, isLoggedIn };
})();
