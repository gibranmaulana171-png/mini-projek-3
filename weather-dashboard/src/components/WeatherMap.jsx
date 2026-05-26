import React, { useState } from 'react';
import styles from './WeatherMap.module.css';

const cities = [
  { id: 1, name: 'Bandung',     temp: 27, condition: 'Cloudy',        icon: '⛅', humidity: 80, wind: 12, x: 38,  y: 62, color: '#60A5FA', active: true  },
  { id: 2, name: 'Jakarta',     temp: 32, condition: 'Sunny',         icon: '☀️', humidity: 65, wind: 8,  x: 34,  y: 44, color: '#FCD34D', active: false },
  { id: 3, name: 'Bali',        temp: 30, condition: 'Partly Cloudy', icon: '🌤️', humidity: 72, wind: 14, x: 68,  y: 70, color: '#34D399', active: false },
  { id: 4, name: 'Yogyakarta',  temp: 29, condition: 'Rainy',         icon: '🌧️', humidity: 90, wind: 10, x: 52,  y: 65, color: '#A78BFA', active: false },
  { id: 5, name: 'Surabaya',    temp: 33, condition: 'Hot',           icon: '🌡️', humidity: 60, wind: 9,  x: 62,  y: 52, color: '#F97316', active: false },
  { id: 6, name: 'Medan',       temp: 28, condition: 'Thunderstorm',  icon: '⛈️', humidity: 88, wind: 20, x: 18,  y: 22, color: '#6366F1', active: false },
];

const mapTabs = ['Temperature', 'Humidity', 'Wind', 'Precipitation'];

const WeatherMap = () => {
  const [activeTab, setActiveTab] = useState('Temperature');
  const [tooltip, setTooltip] = useState(null);

  const getMarkerColor = (city) => {
    if (activeTab === 'Temperature') return city.color;
    if (activeTab === 'Humidity')    return city.humidity > 80 ? '#60A5FA' : '#34D399';
    if (activeTab === 'Wind')        return city.wind > 15 ? '#F97316' : '#A78BFA';
    return '#60A5FA';
  };

  const getDisplayValue = (city) => {
    if (activeTab === 'Temperature')  return `${city.temp}°`;
    if (activeTab === 'Humidity')     return `${city.humidity}%`;
    if (activeTab === 'Wind')         return `${city.wind}`;
    return city.icon;
  };

  return (
    <section className={styles.mapSection}>
      {/* Header */}
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.sectionTitleIcon}>🗺️</span>
          Weather Map — Indonesia
        </h2>
        <div className={styles.mapTabs} role="tablist">
          {mapTabs.map((tab) => (
            <button
              key={tab}
              className={`${styles.mapTab} ${activeTab === tab ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab)}
              role="tab"
              aria-selected={activeTab === tab}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className={styles.mapContainer}>
        {/* Active layer label */}
        <div className={styles.mapOverlayLabel}>{activeTab} Layer</div>

        <svg
          className={styles.mapSvg}
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          aria-label="Weather map of Indonesia"
          role="img"
        >
          {/* Grid lines */}
          {[20, 40, 60, 80].map((v) => (
            <React.Fragment key={v}>
              <line x1={v} y1="0" x2={v} y2="100" className={styles.gridLine} />
              <line x1="0" y1={v} x2="100" y2={v} className={styles.gridLine} />
            </React.Fragment>
          ))}

          {/* Rough Indonesia island shapes */}
          {/* Sumatra */}
          <ellipse cx="18" cy="35" rx="12" ry="22" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" />
          {/* Java */}
          <ellipse cx="48" cy="60" rx="20" ry="7" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" />
          {/* Kalimantan */}
          <ellipse cx="60" cy="32" rx="14" ry="18" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" />
          {/* Sulawesi */}
          <ellipse cx="78" cy="38" rx="7" ry="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" />
          {/* Bali */}
          <ellipse cx="68" cy="66" rx="4" ry="3" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.4" />

          {/* City markers */}
          {cities.map((city) => {
            const color = getMarkerColor(city);
            const val   = getDisplayValue(city);
            return (
              <g
                key={city.id}
                className={styles.cityMarker}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.closest('svg').parentElement.getBoundingClientRect();
                  const svgRect = e.currentTarget.closest('svg').getBoundingClientRect();
                  const px = (city.x / 100) * svgRect.width + svgRect.left - rect.left;
                  const py = (city.y / 100) * svgRect.height + svgRect.top  - rect.top;
                  setTooltip({ city, x: px, y: py });
                }}
                onMouseLeave={() => setTooltip(null)}
                role="button"
                aria-label={`${city.name}: ${city.temp}°C, ${city.condition}`}
              >
                {/* Pulse ring */}
                <circle
                  cx={city.x} cy={city.y} r="10"
                  fill={color}
                  opacity="0.12"
                  className={styles.markerPulse}
                />
                {/* Outer ring */}
                <circle
                  cx={city.x} cy={city.y} r="7"
                  fill="none"
                  stroke={color}
                  strokeWidth="0.8"
                  opacity="0.5"
                  className={styles.markerRing}
                />
                {/* Inner dot */}
                <circle
                  cx={city.x} cy={city.y} r="4"
                  fill={color}
                  opacity="0.9"
                  className={styles.markerDot}
                />
                {/* Value label */}
                <text
                  x={city.x}
                  y={city.y - 9}
                  textAnchor="middle"
                  className={styles.cityTemp}
                  fontSize="4"
                  fill={color}
                >
                  {val}
                </text>
                {/* City name */}
                <text
                  x={city.x}
                  y={city.y + 13}
                  textAnchor="middle"
                  className={styles.cityLabel}
                  fontSize="3.2"
                >
                  {city.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {tooltip && (
          <div
            className={styles.tooltip}
            style={{
              left: Math.min(tooltip.x + 12, 9999),
              top:  Math.max(tooltip.y - 80, 8),
              opacity: 1,
            }}
            role="tooltip"
          >
            <div className={styles.tooltipCity}>
              {tooltip.city.icon} {tooltip.city.name}
            </div>
            <div className={styles.tooltipRow}>
              🌡️ <span className={styles.tooltipValue}>{tooltip.city.temp}°C</span>
              &nbsp;·&nbsp;{tooltip.city.condition}
            </div>
            <div className={styles.tooltipRow}>
              💧 <span className={styles.tooltipValue}>{tooltip.city.humidity}%</span>
              &nbsp;humidity
            </div>
            <div className={styles.tooltipRow}>
              💨 <span className={styles.tooltipValue}>{tooltip.city.wind} km/h</span>
              &nbsp;wind
            </div>
          </div>
        )}

        {/* Legend */}
        <div className={styles.mapLegend}>
          {cities.slice(0, 4).map((c) => (
            <div key={c.id} className={styles.legendItem}>
              <span
                className={styles.legendDot}
                style={{ background: getMarkerColor(c) }}
                aria-hidden="true"
              />
              {c.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeatherMap;
