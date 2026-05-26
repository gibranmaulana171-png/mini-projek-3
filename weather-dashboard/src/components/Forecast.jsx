import React from 'react';
import styles from './Forecast.module.css';
import { weeklyForecast, hourlyForecast } from '../data/forecastData';

const Forecast = () => {
  return (
    <section className={styles.forecastSection}>
      {/* Section Header */}
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionTitleIcon}>📅</span>
          7-Day Forecast
        </h2>
        <button className={styles.viewAllBtn}>View All</button>
      </div>

      {/* Weekly Forecast Grid */}
      <div className={styles.forecastGrid} role="list">
        {weeklyForecast.map((day) => (
          <div
            key={day.id}
            className={`${styles.forecastCard} ${day.isToday ? styles.today : ''}`}
            role="listitem"
            tabIndex={0}
            aria-label={`${day.day}: High ${day.tempHigh}°C, Low ${day.tempLow}°C, ${day.condition}`}
          >
            <span className={styles.dayLabel}>{day.day}</span>
            <span className={styles.dateLabel}>{day.date}</span>
            <span
              className={styles.forecastIcon}
              role="img"
              aria-label={day.condition}
            >
              {day.icon}
            </span>
            <span className={styles.tempHigh}>{day.tempHigh}°</span>
            <span className={styles.tempLow}>{day.tempLow}°</span>
            <span className={styles.conditionLabel}>{day.condition}</span>
          </div>
        ))}
      </div>

      {/* Hourly Forecast */}
      <div className={styles.hourlySection}>
        <div className={styles.hourlyTitle}>
          🕐 Hourly Today
        </div>
        <div className={styles.hourlyScroll} role="list">
          {hourlyForecast.map((hour) => (
            <div
              key={hour.id}
              className={`${styles.hourlyCard} ${hour.isNow ? styles.nowCard : ''}`}
              role="listitem"
              tabIndex={0}
              aria-label={`${hour.time}: ${hour.temp}°C`}
            >
              <span className={styles.hourlyTime}>
                {hour.isNow ? 'Now' : hour.time}
              </span>
              <span
                className={styles.hourlyIcon}
                role="img"
                aria-label="weather icon"
              >
                {hour.icon}
              </span>
              <span className={styles.hourlyTemp}>{hour.temp}°</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Forecast;
