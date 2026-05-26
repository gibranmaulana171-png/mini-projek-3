import React from 'react';
import styles from './WeatherCard.module.css';
import { citiesData } from '../data/weatherData';

const WeatherCard = ({ weather }) => {
  return (
    <section className={styles.heroSection}>
      {/* Main Hero Card */}
      <div className={styles.heroCard}>
        {/* Card Header */}
        <div className={styles.cardHeader}>
          <div className={styles.locationInfo}>
            <span className={styles.cityName}>{weather.city}</span>
            <span className={styles.countryBadge}>
              📍 {weather.country} · {weather.date}
            </span>
          </div>
          <div className={styles.liveIndicator}>
            <span className={styles.liveDot} aria-hidden="true" />
            LIVE
          </div>
        </div>

        {/* Temperature Display */}
        <div className={styles.tempDisplay}>
          <span
            className={styles.weatherIconLarge}
            role="img"
            aria-label={weather.condition}
          >
            {weather.icon}
          </span>
          <div className={styles.tempInfo}>
            <div className={styles.temperature}>
              {weather.temperature}
              <span className={styles.tempUnit}>°C</span>
            </div>
            <div className={styles.feelsLike}>Feels like {weather.feelsLike}°C</div>
            <div className={styles.conditionText}>{weather.condition}</div>
            <div className={styles.descriptionText}>{weather.description}</div>
          </div>
        </div>

        {/* Date & Time */}
        <div className={styles.dateTime}>
          <span className={styles.dateText}>{weather.date}</span>
          <span className={styles.timeText}>{weather.time} WIB</span>
        </div>

        {/* Quick Stats */}
        <div className={styles.quickStats}>
          <div className={styles.statItem}>
            <span className={styles.statIcon}>💧</span>
            <span className={styles.statValue}>{weather.humidity}%</span>
            <span className={styles.statLabel}>Humidity</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statIcon}>💨</span>
            <span className={styles.statValue}>{weather.windSpeed} km/h</span>
            <span className={styles.statLabel}>Wind</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statIcon}>👁️</span>
            <span className={styles.statValue}>{weather.visibility} km</span>
            <span className={styles.statLabel}>Visibility</span>
          </div>
        </div>
      </div>

      {/* Cities Panel */}
      <div className={styles.citiesPanel}>
        <div className={styles.citiesPanelTitle}>Other Cities</div>
        {citiesData.map((city) => (
          <div
            key={city.id}
            className={`${styles.cityCard} ${city.active ? styles.activeCity : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${city.city}: ${city.temperature}°C, ${city.condition}`}
          >
            <span className={styles.cityCardIcon} role="img" aria-label={city.condition}>
              {city.icon}
            </span>
            <div className={styles.cityCardInfo}>
              <div className={styles.cityCardName}>{city.city}</div>
              <div className={styles.cityCardCondition}>{city.condition}</div>
            </div>
            <div className={styles.cityCardTemp}>{city.temperature}°</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WeatherCard;
