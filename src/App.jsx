import React, { useState } from 'react';
import { LIGHT, DARK } from './constants/theme';
import useProperties from './hooks/useProperties';
import KPICard from './components/KPICard';
import ComparisonChart from './components/ComparisonChart';
import ChatAssistant from './components/ChatAssistant';
import ThemeToggle from './components/ThemeToggle';

const tabs = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'chart', label: 'City Comparison' },
  { key: 'chat', label: 'AI Assistant' },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [activeTab, setActiveTab] = useState('dashboard');

  const theme = darkMode ? DARK : LIGHT;
  const { loading, error, cityStats, allStats, cities, rawData } = useProperties();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: theme.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: theme.textMuted, fontSize: 16 }}>Loading properties data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', background: theme.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: '#e8723a', fontSize: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>⚠️</div>
          <div>Error: {error}</div>
          <div style={{ fontSize: 13, color: theme.textMuted, marginTop: 8 }}>Make sure properties.json is placed in the public/ folder.</div>
        </div>
      </div>
    );
  }

  const toggleDark = () => setDarkMode(prev => !prev);

  return (
    <div style={{ minHeight: '100vh', background: theme.bg, transition: 'background 0.3s' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '24px 20px' }}>

        {/* header section */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          flexWrap: 'wrap', gap: 16, marginBottom: 24,
        }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: theme.text, letterSpacing: -0.3 }}>
              UPYOG Property Tax Analytics
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: theme.textMuted }}>
              Multi-tenant dashboard · 10 cities · 1,000 properties
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <select
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value)}
              style={{
                padding: '8px 14px', borderRadius: 8,
                border: `1px solid ${theme.border}`,
                background: theme.inputBg, color: theme.text,
                fontSize: 13, cursor: 'pointer', outline: 'none',
              }}
            >
              <option value="All Cities">All Cities</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <ThemeToggle dark={darkMode} onToggle={toggleDark} T={theme} />
          </div>
        </div>

        {/* tab navigation */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: '9px 20px', borderRadius: 8,
                border: `1px solid ${activeTab === tab.key ? theme.tabActive : theme.border}`,
                background: activeTab === tab.key ? theme.tabActive : theme.surface,
                color: activeTab === tab.key ? '#fff' : theme.textMuted,
                fontWeight: activeTab === tab.key ? 600 : 400,
                fontSize: 13, cursor: 'pointer', transition: 'all 0.2s',
              }}
            >{tab.label}</button>
          ))}
        </div>

        {/* render the active tab content */}
        {activeTab === 'dashboard' && (
          <KPICard T={theme} stats={allStats} cityStats={cityStats} selectedCity={selectedCity} rawData={rawData} />
        )}
        {activeTab === 'chart' && (
          <ComparisonChart T={theme} cityStats={cityStats} cities={cities} />
        )}
        {activeTab === 'chat' && (
          <ChatAssistant T={theme} />
        )}
      </div>
    </div>
  );
}
