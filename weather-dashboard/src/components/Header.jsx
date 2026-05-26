import React, { useState } from 'react';
import styles from './Header.module.css';

const searchSuggestions = [
  { city: 'Bandung', country: 'Indonesia', icon: '⛅' },
  { city: 'Jakarta', country: 'Indonesia', icon: '☀️' },
  { city: 'Bali', country: 'Indonesia', icon: '🌤️' },
  { city: 'Surabaya', country: 'Indonesia', icon: '🌥️' },
  { city: 'Yogyakarta', country: 'Indonesia', icon: '🌧️' },
];

const Header = ({ darkMode, onToggleDarkMode, onMenuToggle }) => {
  const [searchValue, setSearchValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = searchSuggestions.filter((s) =>
    s.city.toLowerCase().includes(searchValue.toLowerCase()) && searchValue.length > 0
  );

  const handleSearchFocus = () => {
    if (searchValue.length > 0) setShowSuggestions(true);
  };

  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  const handleSuggestionClick = (city) => {
    setSearchValue(city);
    setShowSuggestions(false);
  };

  return (
    <header className={styles.header}>
      {/* Left */}
      <div className={styles.headerLeft}>
        <button
          className={styles.menuButton}
          onClick={onMenuToggle}
          aria-label="Toggle sidebar menu"
        >
          ☰
        </button>
        <div>
          <div className={styles.pageTitle}>Weather Dashboard</div>
          <div className={styles.pageSubtitle}>Real-time weather insights</div>
        </div>
      </div>

      {/* Search */}
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>🔍</span>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search city..."
          value={searchValue}
          onChange={handleSearchChange}
          onFocus={handleSearchFocus}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          aria-label="Search for a city"
        />
        {showSuggestions && filtered.length > 0 && (
          <div className={styles.searchSuggestions} role="listbox">
            {filtered.map((s) => (
              <div
                key={s.city}
                className={styles.suggestionItem}
                onClick={() => handleSuggestionClick(s.city)}
                role="option"
                aria-selected="false"
              >
                <span className={styles.suggestionIcon}>{s.icon}</span>
                <span className={styles.suggestionCity}>{s.city}</span>
                <span className={styles.suggestionCountry}>{s.country}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right */}
      <div className={styles.headerRight}>
        {/* Dark mode toggle */}
        <button
          className={styles.themeToggle}
          onClick={onToggleDarkMode}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className={styles.themeIcon}>{darkMode ? '☀️' : '🌙'}</span>
          <span>{darkMode ? 'Light' : 'Dark'}</span>
        </button>

        {/* Notifications */}
        <button className={styles.notifButton} aria-label="Notifications">
          🔔
          <span className={styles.notifDot} aria-hidden="true" />
        </button>

        {/* Profile */}
        <div className={styles.profileButton} role="button" tabIndex={0} aria-label="User profile">
          <div className={styles.profileAvatar}>A</div>
          <span className={styles.profileName}>Ahmad</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
