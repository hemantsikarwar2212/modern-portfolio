import React, { useState, useEffect, useCallback } from 'react';
import { REALM_DATA } from './data/realmData';
import { useAudioSfx } from './hooks/useAudioSfx';
import BackgroundShader from './components/BackgroundShader';
import SystemBanner from './components/SystemBanner';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrajectorySection from './components/TrajectorySection';
import RealmSelector from './components/RealmSelector';
import MasteryMarquee from './components/MasteryMarquee';
import TechStackCloud from './components/TechStackCloud';
import TransmitterTerminal from './components/TransmitterTerminal';
import GithubActivitySection from './components/GithubActivitySection';
import Footer from './components/Footer';
import GatewayPortal from './components/GatewayPortal';
import ProfessionalPortfolio from './components/ProfessionalPortfolio';
import ExperienceSwitcherPill from './components/ExperienceSwitcherPill';

export default function App() {
  const [activeView, setActiveView] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlView = params.get('view');
      if (urlView === 'professional' || urlView === 'cool' || urlView === 'portal') {
        return urlView;
      }
      return sessionStorage.getItem('portfolio_view') || 'portal';
    }
    return 'portal';
  });
  const [realmKey, setRealmKey] = useState('luffy');
  const [isDark, setIsDark] = useState(true);
  const [hunterLevel, setHunterLevel] = useState(149);
  const [strengthStat, setStrengthStat] = useState(320);
  const [agilityStat, setAgilityStat] = useState(312);

  const {
    isAudioActive,
    isPlaying,
    playClickSfx,
    playThemeSfx,
    playDenDenMushi,
    playLevelUpSfx,
    playPrimaryActionSfx
  } = useAudioSfx();

  const [notification, setNotification] = useState({
    visible: false,
    title: '',
    desc: '',
    icon: 'notifications_active'
  });

  const currentRealm = REALM_DATA[realmKey] || REALM_DATA.luffy;

  // Flash System Notification
  const showNotification = useCallback((title, desc, icon = 'notifications_active') => {
    setNotification({
      visible: true,
      title,
      desc,
      icon
    });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, visible: false }));
    }, 2400);
  }, []);

  // Update CSS Variables when realm or theme changes
  useEffect(() => {
    const root = document.documentElement;
    const colors = currentRealm.colors;

    root.style.setProperty('--theme-primary', colors.primary);
    root.style.setProperty('--theme-secondary', colors.secondary);
    root.style.setProperty('--theme-tertiary', colors.tertiary);
    root.style.setProperty('--theme-glow', colors.glow);
    root.style.setProperty('--theme-primary-container', colors.primaryContainer);

    if (isDark) {
      root.classList.add('dark');
      root.style.setProperty('--bg-surface', colors.surface);
      root.style.setProperty('--bg-surface-lowest', colors.surfaceLowest);
      root.style.setProperty('--bg-surface-low', colors.surfaceLow);
      root.style.setProperty('--bg-surface-container', colors.surfaceContainer);
      root.style.setProperty('--bg-surface-high', colors.surfaceHigh);
      root.style.setProperty('--text-on-surface', '#dee2f5');
      root.style.setProperty('--text-on-surface-variant', '#d7c0d4');
    } else {
      root.classList.remove('dark');
      root.style.setProperty('--bg-surface', '#f4f6fa');
      root.style.setProperty('--bg-surface-lowest', '#ffffff');
      root.style.setProperty('--bg-surface-low', '#eaedf4');
      root.style.setProperty('--bg-surface-container', '#dfe4f0');
      root.style.setProperty('--bg-surface-high', '#cfd6e6');
      root.style.setProperty('--text-on-surface', '#0f172a');
      root.style.setProperty('--text-on-surface-variant', '#475569');
    }
  }, [currentRealm, isDark]);

  // Activate Realm with Sound FX
  const handleSelectRealm = (key) => {
    if (key === realmKey) return;
    setRealmKey(key);
    playThemeSfx(key);
    const data = REALM_DATA[key];
    if (data) {
      showNotification(`REALM ENGAGED: ${data.heroTitleHighlight}`, `${data.sfxText} // Protocol Re-calibrated.`);
    }
  };

  // Primary Action Button Trigger with Audio
  const handleActionPrimary = () => {
    playPrimaryActionSfx(realmKey);
    if (realmKey === 'jinwoo') {
      showNotification('S-RANK GATE BREACHED!', 'Entering Demon Castle Floor 100 with Shadow Commanders.', 'door_sliding');
    } else if (realmKey === 'goku') {
      showNotification('INSTANT TRANSMISSION!', 'Teleported to Beerus Sacred World. Ki level overflowing.', 'flare');
    } else if (realmKey === 'ichigo') {
      showNotification('SENKAIMON PASSAGE UNLOCKED!', 'Passing through the Precipice World toward Seireitei.', 'swords');
    } else if (realmKey === 'naruto') {
      showNotification('LEAF VILLAGE TOAD SUMMON!', 'Gamabunta summoned! Flying Thunder God seal engaged.', 'terrain');
    } else {
      showNotification('THOUSAND SUNNY COUPE DE BURST!', 'Sailing 1 km through the sky toward Laugh Tale!', 'sailing');
    }
  };

  // Secondary Action Button Trigger with Audio
  const handleActionSecondary = () => {
    if (realmKey === 'luffy') {
      playDenDenMushi();
      showNotification('DEN DEN MUSHI ACTIVATED', 'Puru-puru-puru... Gacha! Line connected to Heart Pirates.', 'ring_volume');
    } else if (realmKey === 'jinwoo') {
      playThemeSfx('jinwoo');
      showNotification('SHADOW SUMMON: 일어나라 (ARISE)', '130,000 Shadow Soldiers extracted from the darkness!', 'groups');
    } else if (realmKey === 'goku') {
      playThemeSfx('goku');
      showNotification('TELEPATHIC KI SIGNAL', 'Sacred Kai received transmission across galaxies.', 'psychology');
    } else if (realmKey === 'ichigo') {
      playThemeSfx('ichigo');
      showNotification('GETSUGA TENSHO!', 'Jet-black blade aura unleashed. Piercing spiritual armor.', 'cyclone');
    } else if (realmKey === 'naruto') {
      playThemeSfx('naruto');
      showNotification('SAGE MODE SENJUTSU BALANCE', 'Natural energy stabilized. Toad Sage eyelids glowing orange.', 'spa');
    }
  };

  // Special Action Trigger (Level up / Ki Charge)
  const handleActionSpecial = () => {
    playLevelUpSfx();
    const nextLvl = hunterLevel + 1;
    const nextStr = strengthStat + 4;
    const nextAgi = agilityStat + 3;
    setHunterLevel(nextLvl);
    setStrengthStat(nextStr);
    setAgilityStat(nextAgi);

    if (realmKey === 'jinwoo') {
      showNotification(`LEVEL UP COMPLETED! [LVL ${nextLvl}]`, `Strength boosted to ${nextStr}. Agility boosted to ${nextAgi}.`, 'upgrade');
    } else if (realmKey === 'goku') {
      showNotification('GOD KI PULSE CHARGED!', 'Kamehameha energy focused to maximum density 100%.', 'bolt');
    } else if (realmKey === 'ichigo') {
      showNotification('HOLLOW MASK RUPTURED!', 'Reiatsu multiplied by 10x with crimson horn manifestation.', 'whatshot');
    } else if (realmKey === 'naruto') {
      showNotification('RASENSHURIKEN READY!', 'Wind chakra vortex spinning with cellular precision.', 'cyclone');
    }
  };

  // Audio Button Trigger
  const handleTriggerAudio = () => {
    playThemeSfx(realmKey);
    showNotification(`${currentRealm.sfxText}`, currentRealm.sfxSub, 'graphic_eq');
  };

  // Light/Dark Toggle
  const handleToggleTheme = () => {
    playClickSfx();
    setIsDark(prev => !prev);
  };

  // View Switcher (Portal / Professional / Something Cool)
  const handleSelectView = (view) => {
    setActiveView(view);
    sessionStorage.setItem('portfolio_view', view);
    const newUrl = new URL(window.location.href);
    if (view === 'portal') {
      newUrl.searchParams.delete('view');
    } else {
      newUrl.searchParams.set('view', view);
    }
    window.history.replaceState({}, '', newUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 1. Choice Gateway Portal Screen
  if (activeView === 'portal') {
    return <GatewayPortal onSelect={handleSelectView} />;
  }

  // 2. High-End Professional Portfolio Screen
  if (activeView === 'professional') {
    return (
      <>
        <ProfessionalPortfolio onSwitchMode={handleSelectView} />
        <ExperienceSwitcherPill currentView={activeView} onSwitchView={handleSelectView} />
      </>
    );
  }

  // 3. Anime Combat HUD (Something Cool) Screen
  return (
    <div className="bg-surface text-on-surface antialiased selection:bg-secondary selection:text-on-secondary transition-colors duration-500 relative min-h-screen">
      
      {/* Floating Experience Switcher Pill */}
      <ExperienceSwitcherPill currentView={activeView} onSwitchView={handleSelectView} />
      
      {/* Background WebGL Shader */}
      <BackgroundShader />

      {/* Floating System Pop-Up Banner */}
      <SystemBanner notification={notification} />

      {/* Fixed Top Modern Clean Navbar */}
      <Navbar
        currentRealm={currentRealm}
        isDark={isDark}
        isPlaying={isPlaying}
        isAudioActive={isAudioActive}
        onToggleTheme={handleToggleTheme}
        onTriggerAudio={handleTriggerAudio}
      />

      {/* Main Content Area */}
      <main className="w-full pt-16 bg-surface/75 min-h-screen relative overflow-x-hidden">
        
        {/* Atmospheric Ambient Aura */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div 
            className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full blur-[140px] transition-colors duration-700 opacity-20"
            style={{ backgroundColor: currentRealm.colors.primary }}
            id="aura-1"
          />
          <div 
            className="absolute top-1/3 -right-40 w-[650px] h-[650px] rounded-full blur-[160px] transition-colors duration-700 opacity-20"
            style={{ backgroundColor: currentRealm.colors.secondary }}
            id="aura-2"
          />
          <div 
            className="absolute bottom-10 left-1/3 w-[550px] h-[550px] rounded-full blur-[140px] transition-colors duration-700 opacity-20"
            style={{ backgroundColor: currentRealm.colors.tertiary }}
            id="aura-3"
          />
          <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#faabff_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>

        {/* 1. Hero Section */}
        <HeroSection
          currentRealm={currentRealm}
          onActionPrimary={handleActionPrimary}
          onActionSecondary={handleActionSecondary}
          onActionSpecial={handleActionSpecial}
          onTriggerAudio={handleTriggerAudio}
        />

        {/* 2. Trajectory / Grand Line Voyage / Gates (Vertical Alternating Timeline) */}
        <TrajectorySection
          currentRealm={currentRealm}
        />

        {/* 3. Combat Realm Selector (5 Buttons) */}
        <RealmSelector
          currentRealmKey={realmKey}
          onSelectRealm={handleSelectRealm}
        />

        {/* 4. Mastery Marquee (Infinite Revolving Track) */}
        <MasteryMarquee
          currentRealm={currentRealm}
        />

        {/* 5. Tech Stack Cloud */}
        <TechStackCloud />

        {/* 6. Golden Transmitter Terminal [Collaborations] */}
        <TransmitterTerminal
          currentRealm={currentRealm}
          onSubmitSuccess={showNotification}
        />

        {/* 7. GitHub Repository Telemetry // RepoBeats Section */}
        <GithubActivitySection
          currentRealm={currentRealm}
        />

      </main>

      {/* Modern Clean Comprehensive Footer */}
      <Footer
        currentRealm={currentRealm}
      />

    </div>
  );
}
