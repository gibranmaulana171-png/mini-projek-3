import React from 'react';
import styles from './Sidebar.module.css';

const navItems = [
  { id: 'dashboard', icon: '🏠', label: 'Dashboard', badge: null, active: true },
  { id: 'forecast', icon: '📅', label: 'Forecast', badge: '7d', active: false },
  { id: 'cities', icon: '🌍', label: 'Cities', badge: '4', active: false },
  { id: 'map', icon: '🗺️', label: 'Weather Map', badge: null, active: false },
  { id: 'alerts', icon: '🔔', label: 'Alerts', badge: '2', active: false },
];

const settingsItems = [
  { id: 'settings', icon: '⚙️', label: 'Settings', badge: null, active: false },
  { id: 'help', icon: '❓', label: 'Help & Support', badge: null, active: false },
];

const Sidebar = ({ activeNav, onNavChange, mobileOpen, onOverlayClick }) => {
  return (
    <>
      <div
        className={`${styles.overlay} ${mobileOpen ? styles.visible : ''}`}
        onClick={onOverlayClick}
      />
      <aside className={`${styles.sidebar} ${mobileOpen ? styles.mobileOpen : ''}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <div className={styles.logoIcon}>⛅</div>
          <div>
            <span className={styles.logoText}>WeatherApp</span>
            <span className={styles.logoSubtext}>Dashboard v1.0</span>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className={styles.nav}>
          <span className={styles.navLabel}>Main Menu</span>
          {navItems.map((item) => (
            <div
              key={item.id}
              className={`${styles.navItem} ${activeNav === item.id ? styles.active : ''}`}
              onClick={() => onNavChange(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavChange(item.id)}
              aria-label={item.label}
              aria-current={activeNav === item.id ? 'page' : undefined}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span className={styles.navText}>{item.label}</span>
              {item.badge && (
                <span className={styles.navBadge}>{item.badge}</span>
              )}
            </div>
          ))}

          <span className={styles.navLabel}>Preferences</span>
          {settingsItems.map((item) => (
            <div
              key={item.id}
              className={`${styles.navItem} ${activeNav === item.id ? styles.active : ''}`}
              onClick={() => onNavChange(item.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onNavChange(item.id)}
              aria-label={item.label}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span className={styles.navText}>{item.label}</span>
            </div>
          ))}
        </nav>

        {/* User Card */}
        <div className={styles.sidebarBottom}>
          <div className={styles.userCard}>
            <div className={styles.userAvatar}>A</div>
            <div>
              <div className={styles.userName}>Ahmad Rizki</div>
              <div className={styles.userRole}>Premium User</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
