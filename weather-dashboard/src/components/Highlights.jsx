import React from 'react';
import styles from './Highlights.module.css';
import { highlightData, currentWeather } from '../data/weatherData';

const ProgressCard = ({ item }) => (
  <div className={styles.highlightCard}>
    <div className={styles.cardTop}>
      <span className={styles.cardLabel}>{item.label}</span>
      <div className={styles.cardIconWrapper}>
        <span role="img" aria-label={item.label}>{item.icon}</span>
      </div>
    </div>
    <div className={styles.cardValue}>{item.value}</div>
    <div className={styles.cardDescription}>{item.description}</div>
    {item.progress !== null && (
      <div className={styles.progressWrapper}>
        <div className={styles.progressLabel}>
          <span>0</span>
          <span>100</span>
        </div>
        <div className={styles.progressBar} role="progressbar" aria-valuenow={item.progress} aria-valuemin={0} aria-valuemax={100}>
          <div
            className={styles.progressFill}
            style={{
              width: `${item.progress}%`,
              background: `linear-gradient(90deg, ${item.color}88, ${item.color})`,
            }}
          />
        </div>
      </div>
    )}
  </div>
);

const SunCard = ({ weather }) => (
  <div className={styles.highlightCard}>
    <div className={styles.cardTop}>
      <span className={styles.cardLabel}>Sun Schedule</span>
      <div className={styles.cardIconWrapper}>
        <span role="img" aria-label="Sun">🌞</span>
      </div>
    </div>
    <div className={styles.sunTimes}>
      <div className={styles.sunTime}>
        <span className={styles.sunTimeIcon} role="img" aria-label="Sunrise">🌅</span>
        <span className={styles.sunTimeValue}>{weather.sunrise}</span>
        <span className={styles.sunTimeLabel}>Sunrise</span>
      </div>
      <div className={styles.sunArc}>
        <svg className={styles.sunArcSvg} viewBox="0 0 80 40" fill="none" aria-hidden="true">
          <path
            d="M 5 38 Q 40 2 75 38"
            stroke="rgba(252, 211, 77, 0.3)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="4 3"
          />
          <circle cx="40" cy="10" r="5" fill="#FCD34D" opacity="0.9" />
          <circle cx="40" cy="10" r="8" fill="#FCD34D" opacity="0.2" />
        </svg>
      </div>
      <div className={styles.sunTime}>
        <span className={styles.sunTimeIcon} role="img" aria-label="Sunset">🌇</span>
        <span className={styles.sunTimeValue}>{weather.sunset}</span>
        <span className={styles.sunTimeLabel}>Sunset</span>
      </div>
    </div>
  </div>
);

const AqiCard = ({ weather }) => (
  <div className={styles.highlightCard}>
    <div className={styles.cardTop}>
      <span className={styles.cardLabel}>Air Quality</span>
      <div className={styles.cardIconWrapper}>
        <span role="img" aria-label="Air Quality">🌬️</span>
      </div>
    </div>
    <div className={styles.cardValue}>{weather.aqi}</div>
    <div className={styles.cardDescription}>AQI Index</div>
    <div className={styles.aqiBadge}>
      <span className={styles.aqiDot} aria-hidden="true" />
      {weather.aqiLabel}
    </div>
    <div className={styles.progressWrapper}>
      <div className={styles.progressBar} role="progressbar" aria-valuenow={weather.aqi} aria-valuemin={0} aria-valuemax={300}>
        <div
          className={styles.progressFill}
          style={{
            width: `${(weather.aqi / 300) * 100}%`,
            background: 'linear-gradient(90deg, #34D39988, #34D399)',
          }}
        />
      </div>
    </div>
  </div>
);

const Highlights = () => {
  // Split highlight data: first 4 use progress cards, then sun + aqi
  const progressCards = highlightData.filter(
    (item) => item.id <= 4
  );

  return (
    <section className={styles.highlightsSection}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionTitleIcon}>📊</span>
          Today's Highlights
        </h2>
      </div>

      <div className={styles.highlightsGrid}>
        {progressCards.map((item) => (
          <ProgressCard key={item.id} item={item} />
        ))}
        <SunCard weather={currentWeather} />
        <AqiCard weather={currentWeather} />
      </div>
    </section>
  );
};

export default Highlights;
