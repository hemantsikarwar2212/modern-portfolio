import React, { useState, useEffect } from 'react';
import { ANIME_THEMES } from './data/animeThemes';
import { useAudioSfx } from './hooks/useAudioSfx';
import BackgroundShader from './components/BackgroundShader';
import CustomCursor from './components/CustomCursor';
import Header from './components/Header';
import TelemetryBar from './components/TelemetryBar';
import HeroSection from './components/HeroSection';
import BentoMetrics from './components/BentoMetrics';
import TrajectorySection from './components/TrajectorySection';
import ProjectVaultSection from './components/ProjectVaultSection';
import CombatMatrixSection from './components/CombatMatrixSection';
import RealmSelectorDock from './components/RealmSelectorDock';
import DispatchTerminalSection from './components/DispatchTerminalSection';
import Footer from './components/Footer';

export default function App() {
  const [themeKey, setThemeKey] = useState('luffy');
  const currentTheme = ANIME_THEMES[themeKey] || ANIME_THEMES.luffy;

  const { isAudioActive, toggleAudio, playClickSfx, playThemeSfx } = useAudioSfx();

  // Sync data-theme attribute on <html> element for seamless CSS variable morphing
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeKey);
  }, [themeKey]);

  const handleSelectTheme = (newKey) => {
    if (newKey !== themeKey) {
      setThemeKey(newKey);
      playThemeSfx(newKey);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--on-surface)] relative overflow-x-hidden selection:bg-[var(--primary)] selection:text-[var(--on-primary)]">
      
      {/* Custom Tactical Cursor (Desktop) */}
      <CustomCursor theme={themeKey} />

      {/* WebGL Ambient Background Shader */}
      <BackgroundShader theme={themeKey} />

      {/* Speedline Texture Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20 speedline-grid" aria-hidden="true" />

      {/* Fixed HUD Navigation Header */}
      <Header
        currentTheme={currentTheme}
        onSelectTheme={handleSelectTheme}
        isAudioActive={isAudioActive}
        onToggleAudio={toggleAudio}
        playClick={playClickSfx}
      />

      {/* Top Status & Telemetry Bar */}
      <TelemetryBar
        currentTheme={currentTheme}
        onSelectTheme={handleSelectTheme}
        playClick={playClickSfx}
      />

      {/* Main Portfolio Sections */}
      <main className="w-full relative z-10">
        
        {/* 1. Hero Section */}
        <HeroSection
          currentTheme={currentTheme}
          playClick={playClickSfx}
          playThemeSfx={playThemeSfx}
        />

        {/* 2. Bento Metrics Bar */}
        <BentoMetrics
          currentTheme={currentTheme}
        />

        {/* 3. Trajectory / Timeline Journey */}
        <TrajectorySection
          currentTheme={currentTheme}
          playClick={playClickSfx}
        />

        {/* 4. Flagship Projects Vault */}
        <ProjectVaultSection
          currentTheme={currentTheme}
          playClick={playClickSfx}
        />

        {/* 5. Combat Tech Stack Matrix */}
        <CombatMatrixSection
          currentTheme={currentTheme}
        />

        {/* 6. Combat Realm Protocol Dock (5-Warrior Switcher) */}
        <RealmSelectorDock
          currentTheme={currentTheme}
          onSelectTheme={handleSelectTheme}
          playClick={playClickSfx}
          playThemeSfx={playThemeSfx}
        />

        {/* 7. Dispatch Terminal (Interactive Contact Form) */}
        <DispatchTerminalSection
          currentTheme={currentTheme}
          playClick={playClickSfx}
        />

      </main>

      {/* Tactical HUD Footer */}
      <Footer
        currentTheme={currentTheme}
        playClick={playClickSfx}
      />

    </div>
  );
}
