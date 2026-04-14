/**
 * ============================================================
 *  UI UTILITIES — Toast, Modal, Transaction Log, Helpers
 * ============================================================
 */

const UI = (() => {
  /* ──── Toast ──── */
  function toast(message, type = 'success', duration = 3500) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.className = `toast-notification toast-${type}`;
    el.innerHTML = `
      <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ⓘ'}</span>
      <span class="toast-msg">${message}</span>
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 400); }, duration);
  }

  /* ──── Confirm Modal ──── */
  function confirm(message, onConfirm, onCancel) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-box">
        <div class="modal-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#FFB020" stroke-width="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        </div>
        <p class="modal-message">${message}</p>
        <div class="modal-actions">
          <button class="btn btn-ghost" id="modal-cancel">Cancel</button>
          <button class="btn btn-danger" id="modal-confirm">Confirm</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('show'));
    const close = () => { overlay.classList.remove('show'); setTimeout(() => overlay.remove(), 300); };
    overlay.querySelector('#modal-confirm').addEventListener('click', () => { close(); onConfirm && onConfirm(); });
    overlay.querySelector('#modal-cancel').addEventListener('click', () => { close(); onCancel && onCancel(); });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) { close(); } });
  }

  /* ──── Transaction Log Modal ──── */
  function showTransactionLog(logEntries) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    const rows = logEntries.map((entry, i) => {
      const isErr = entry.action.toLowerCase().includes('rollback');
      const isOk  = entry.action.toLowerCase().includes('commit');
      const cls = isErr ? 'log-error' : isOk ? 'log-success' : 'log-info';
      return `<div class="tx-log-entry ${cls}" style="animation-delay:${i * 100}ms">
        <span class="tx-log-step">${i + 1}</span>
        <span class="tx-log-action">${entry.action}</span>
        <span class="tx-log-time">${new Date(entry.ts).toLocaleTimeString()}</span>
      </div>`;
    }).join('');
    overlay.innerHTML = `
      <div class="modal-box modal-wide">
        <h3 class="modal-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          Transaction Log
        </h3>
        <div class="tx-log-container">${rows}</div>
        <div class="modal-actions" style="justify-content:flex-end">
          <button class="btn btn-primary" id="modal-close-tx">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('show'));
    const close = () => { overlay.classList.remove('show'); setTimeout(() => overlay.remove(), 300); };
    overlay.querySelector('#modal-close-tx').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  }

  /* ──── Payment Modal ──── */
  function showPaymentModal(payment, courseName, examType, onPaid) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-box">
        <div class="modal-icon" style="margin-bottom:12px;">
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#00C48C" stroke-width="1.5">
            <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
          </svg>
        </div>
        <h3 class="modal-title" style="justify-content:center;margin-bottom:4px;">Exam Fee Payment</h3>
        <p class="modal-message" style="margin-bottom:8px;">${courseName} — <strong>${examType}</strong></p>
        <div class="pay-summary">
          <div class="pay-row"><span>Exam Fee</span><span>₹${payment.amount}</span></div>
          <div class="pay-row"><span>Processing</span><span>₹0</span></div>
          <div class="pay-row total"><span>Total</span><span>₹${payment.amount}</span></div>
        </div>
        <div class="modal-actions" style="margin-top:20px;">
          <button class="btn btn-ghost" id="pay-cancel">Cancel</button>
          <button class="btn btn-primary btn-lg" id="pay-now">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
            Pay ₹${payment.amount}
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('show'));
    const close = () => { overlay.classList.remove('show'); setTimeout(() => overlay.remove(), 300); };
    overlay.querySelector('#pay-cancel').addEventListener('click', close);
    overlay.querySelector('#pay-now').addEventListener('click', () => {
      const result = DB.payExamFee(payment.id);
      close();
      if (result.success) {
        toast('Payment successful!', 'success');
        onPaid && onPaid();
      } else {
        toast(result.message, 'error');
      }
    });
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  }

  /* ──── Stat card HTML ──── */
  function statCard(icon, label, value, color) {
    return `
      <div class="stat-card" style="--accent:${color}">
        <div class="stat-icon">${icon}</div>
        <div class="stat-body">
          <span class="stat-value">${value}</span>
          <span class="stat-label">${label}</span>
        </div>
      </div>`;
  }

  return { toast, confirm, showTransactionLog, showPaymentModal, statCard };
})();
