import React, { useState, useEffect } from 'react';
import styles from './App.module.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import Highlights from './components/Highlights';
import WeatherMap from './components/WeatherMap';
import { currentWeather } from './data/weatherData';

// Dynamic greeting based on hour
const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return { text: 'Good Morning', icon: '🌤️' };
  if (hour < 17) return { text: 'Good Afternoon', icon: '☀️' };
  if (hour < 20) return { text: 'Good Evening', icon: '🌆' };
  return { text: 'Good Night', icon: '🌙' };
};

const App = () => {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const greeting = getGreeting();

  // Apply theme to <html> element so CSS vars cascade everywhere
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    document.body.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Trigger fade-in on mount
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const handleNavChange = (navId) => {
    setActiveNav(navId);
    setMobileMenuOpen(false);
  };

  return (
    <div
      className={`${styles.appLayout} ${loaded ? styles.loaded : ''}`}
      data-theme={darkMode ? 'dark' : 'light'}
    >
      {/* Sidebar */}
      <Sidebar
        activeNav={activeNav}
        onNavChange={handleNavChange}
        mobileOpen={mobileMenuOpen}
        onOverlayClick={() => setMobileMenuOpen(false)}
      />

      {/* Main Content */}
      <div className={styles.mainContent}>
        {/* Header */}
        <Header
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((p) => !p)}
          onMenuToggle={() => setMobileMenuOpen((p) => !p)}
        />

        {/* Page Content */}
        <main className={styles.pageContent}>

          {/* Welcome Banner */}
          <div className={`${styles.welcomeBanner} ${styles.animItem}`} style={{ animationDelay: '0.05s' }}>
            <div className={styles.welcomeText}>
              <div className={styles.welcomeGreeting}>
                {greeting.icon} {greeting.text}, <span>Ahmad</span>
              </div>
              <div className={styles.welcomeSubtext}>
                Weather overview for {currentWeather.city} — {currentWeather.date}
              </div>
            </div>
            <div className={styles.welcomeStats}>
              <div className={styles.welcomeStat}>
                <span className={styles.welcomeStatValue}>{currentWeather.temperature}°C</span>
                <span className={styles.welcomeStatLabel}>Current</span>
              </div>
              <div className={styles.welcomeStatDivider} aria-hidden="true" />
              <div className={styles.welcomeStat}>
                <span className={styles.welcomeStatValue}>{currentWeather.humidity}%</span>
                <span className={styles.welcomeStatLabel}>Humidity</span>
              </div>
              <div className={styles.welcomeStatDivider} aria-hidden="true" />
              <div className={styles.welcomeStat}>
                <span className={styles.welcomeStatValue}>{currentWeather.windSpeed}</span>
                <span className={styles.welcomeStatLabel}>km/h Wind</span>
              </div>
              <div className={styles.welcomeStatDivider} aria-hidden="true" />
              <div className={styles.welcomeStat}>
                <span className={styles.welcomeStatValue}>4</span>
                <span className={styles.welcomeStatLabel}>Cities</span>
              </div>
            </div>
          </div>

          {/* Hero Weather Card + Cities */}
          <div className={styles.animItem} style={{ animationDelay: '0.1s' }}>
            <WeatherCard weather={currentWeather} />
          </div>

          {/* 7-Day Forecast */}
          <div className={styles.animItem} style={{ animationDelay: '0.18s' }}>
            <Forecast />
          </div>

          {/* Today's Highlights */}
          <div className={styles.animItem} style={{ animationDelay: '0.26s' }}>
            <Highlights />
          </div>

          {/* Weather Map */}
          <div className={styles.animItem} style={{ animationDelay: '0.34s' }}>
            <WeatherMap />
          </div>

        </main>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.footerLeft}>
            <span>⛅ Weather Dashboard</span>
            <span className={styles.footerDot} aria-hidden="true" />
            <span>v1.0.0</span>
            <span className={styles.footerDot} aria-hidden="true" />
            <span>Last updated: {currentWeather.time} WIB</span>
          </div>
          <span>Built with React + CSS Modules</span>
        </footer>
      </div>
    </div>
  );
};

export default App;
