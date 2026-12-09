import React, { useEffect } from 'react';
import { X, LogIn, Recycle } from 'lucide-react';
import { signInViaAlthrow } from '../lib/althrowAuth.js';

/**
 * مُدام is part of ذروة العلم: there is one account for afaqalilm.com and all its platforms.
 * Signing in (or creating an account) happens on afaqalilm.com, which sends the visitor straight
 * back here signed in. On *.afaqalilm.com the session is shared, so most people never see this.
 */
export default function AuthModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="auth-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="auth-modal-close" onClick={onClose} aria-label="إغلاق النافذة">
          <X size={19} />
        </button>

        <div className="auth-modal-header">
          <div className="auth-brand-badge">
            <div className="auth-brand-icon-pulse">
              <Recycle size={28} className="auth-recycle-svg" />
            </div>
            <span className="auth-system-tag">جزء من ذروة العلم</span>
          </div>
          <h3 className="auth-modal-title">ادخل بحسابك في ذروة العلم</h3>
          <p className="auth-modal-subtitle">
            حساب واحد لذروة العلم وكل منصاتها: بتسجّل مرة وحدة، وبترجع لهون مسجّل، ومشاريعك وشهاداتك
            بتنحفظ بحسابك.
          </p>
        </div>

        <button type="button" className="auth-submit-btn" onClick={() => signInViaAlthrow()}>
          <LogIn size={18} />
          <span>تسجيل الدخول أو إنشاء حساب</span>
        </button>
      </div>
    </div>
  );
}
