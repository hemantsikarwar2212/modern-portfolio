import React from 'react';

export default function SystemBanner({ notification }) {
  if (!notification.visible) return null;

  return (
    <div 
      className="fixed top-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex px-6 py-3 rounded-lg border border-secondary bg-surface-container-highest/95 backdrop-blur-md shadow-[0_0_30px_rgba(238,193,42,0.4)] items-center gap-3 animate-system-alert"
      id="system-banner"
    >
      <span className="material-symbols-outlined text-secondary text-2xl" id="system-banner-icon">
        {notification.icon || 'notifications_active'}
      </span>
      <div>
        <div className="typo-tags text-secondary font-mono font-bold uppercase tracking-widest" id="system-banner-title">
          {notification.title}
        </div>
        <div className="typo-meta text-on-surface font-mono font-bold" id="system-banner-desc">
          {notification.desc}
        </div>
      </div>
    </div>
  );
}
