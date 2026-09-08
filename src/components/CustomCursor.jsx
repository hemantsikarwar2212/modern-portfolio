import React, { useEffect, useState } from 'react';

export default function CustomCursor({ theme = 'luffy' }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      setIsPointer(
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.classList.contains('cursor-pointer')
      );
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-50 transition-transform duration-75 ease-out hidden lg:block"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -50%)'
      }}
      aria-hidden="true"
    >
      <div className={`relative flex items-center justify-center transition-all ${isPointer ? 'scale-125' : 'scale-100'}`}>
        {/* Outer aura pulse */}
        <div className="absolute w-8 h-8 rounded-full bg-[var(--primary)]/20 animate-ping"></div>
        {/* Inner crosshair dot */}
        <div className="w-2.5 h-2.5 bg-[var(--primary)] shadow-[0_0_12px_var(--hud-glow)]"></div>
        {/* Corner ticks */}
        <div className="absolute -top-2 -right-2 text-[var(--secondary)] text-[12px] font-mono font-bold">
          ⚡
        </div>
      </div>
    </div>
  );
}
