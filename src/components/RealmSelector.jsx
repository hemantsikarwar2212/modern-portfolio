import React from 'react';

const REALM_BUTTONS = [
  {
    key: 'luffy',
    name: 'LUFFY',
    form: 'GEAR 5 NIKA',
    icon: 'wb_sunny',
    hoverBorder: 'hover:border-yellow-400/50'
  },
  {
    key: 'goku',
    name: 'GOKU',
    form: 'ULTRA INSTINCT',
    icon: 'electric_bolt',
    hoverBorder: 'hover:border-sky-400/50'
  },
  {
    key: 'jinwoo',
    name: 'JIN-WOO',
    form: 'LEVEL UP MONARCH',
    icon: 'shield_person',
    hoverBorder: 'hover:border-indigo-500/50'
  },
  {
    key: 'ichigo',
    name: 'ICHIGO',
    form: 'BANKAI TENSA',
    icon: 'swords',
    hoverBorder: 'hover:border-red-500/50'
  },
  {
    key: 'naruto',
    name: 'NARUTO',
    form: 'SIX PATHS SAGE',
    icon: 'cyclone',
    hoverBorder: 'hover:border-orange-500/50'
  }
];

export default function RealmSelector({ currentRealmKey, onSelectRealm }) {
  return (
    <section className="relative z-10 w-full py-16 bg-surface-container-lowest/90 border-y border-surface-container-high">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        <div className="flex items-center gap-2 mb-2 text-center">
          <span className="w-2 h-2 rounded-full bg-secondary animate-ping"></span>
          <span className="typo-tags text-secondary uppercase font-bold tracking-widest font-mono">
            MULTI-DIMENSIONAL HERO PROTOCOL
          </span>
        </div>

        <h3 className="typo-section-title uppercase font-black text-on-surface mb-2 text-center m-0">
          SELECT COMBAT REALM
        </h3>

        <p className="typo-meta text-on-surface-variant text-center max-w-xl mb-8 m-0">
          Engage alternate warrior frequencies. Dynamically re-links theme shaders, neon accents, and sound profile telemetry.
        </p>

        {/* 5 Realm Switcher Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 w-full max-w-5xl">
          {REALM_BUTTONS.map((r) => {
            const isActive = currentRealmKey === r.key;

            return (
              <button
                key={r.key}
                type="button"
                onClick={() => onSelectRealm(r.key)}
                className={`realm-btn p-4 flex flex-col items-center text-center transition-all cursor-pointer ${
                  isActive
                    ? 'bg-surface-container border-2 border-secondary shadow-[0_0_15px_rgba(238,193,42,0.3)]'
                    : `bg-surface-container-low hover:bg-surface-container border border-surface-container-high ${r.hoverBorder} opacity-80 hover:opacity-100`
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${
                  isActive ? 'bg-secondary/20 text-secondary' : 'bg-surface-container-high text-outline group-hover:text-secondary'
                }`}>
                  <span className="material-symbols-outlined text-[24px]">
                    {r.icon}
                  </span>
                </div>

                <span className={`badge-status typo-tags uppercase font-bold font-mono ${
                  isActive ? 'text-secondary' : 'text-outline'
                }`}>
                  {isActive ? '[ACTIVE]' : '[STANDBY]'}
                </span>

                <span className="typo-proj-title text-on-surface uppercase mt-1">
                  {r.name}
                </span>

                <span className="typo-meta text-outline uppercase">
                  {r.form}
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
