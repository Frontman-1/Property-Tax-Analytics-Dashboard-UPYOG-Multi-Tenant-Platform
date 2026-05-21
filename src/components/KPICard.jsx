import React from 'react';

const accentColors = ['#4a90d9', '#3aad7a', '#e8723a', '#a06cd5'];

export default function KPICard({ T, stats, cityStats, selectedCity, rawData }) {
  const s = selectedCity === 'All Cities' ? stats : (cityStats[selectedCity] || stats);
  const filteredData = selectedCity === 'All Cities' ? rawData : rawData.filter(r => r.tenant === selectedCity);

  const kpis = [
    { label: 'Total Registered', value: s.total, sub: 'Properties', color: accentColors[0] },
    { label: 'Approved', value: s.approved, sub: `${((s.approved / s.total) * 100).toFixed(1)}% of total`, color: accentColors[1] },
    { label: 'Rejected', value: s.rejected, sub: `${((s.rejected / s.total) * 100).toFixed(1)}% of total`, color: accentColors[2] },
    { label: 'Total Collection', value: `₹${s.collection.toLocaleString('en-IN')}`, sub: 'INR collected', color: accentColors[3] },
  ];

  const collectionEfficiency = s.tax > 0 ? ((s.collection / s.tax) * 100).toFixed(1) : '0.0';

  // find which city collected the most (only relevant for "All Cities" view)
  let topCity = '';
  if (selectedCity === 'All Cities' && cityStats) {
    let maxVal = 0;
    for (const [city, data] of Object.entries(cityStats)) {
      if (data.collection > maxVal) {
        maxVal = data.collection;
        topCity = city;
      }
    }
  }

  // breakdown by property type when a single city is selected
  const propertyTypes = ['Residential', 'Commercial', 'Industrial', 'Mixed Use', 'Agricultural'];
  const typeBreakdown = {};
  const wardBreakdown = {};

  if (selectedCity !== 'All Cities') {
    propertyTypes.forEach(t => { typeBreakdown[t] = 0; });
    filteredData.forEach(row => {
      if (typeBreakdown[row.property_type] !== undefined) {
        typeBreakdown[row.property_type]++;
      } else {
        typeBreakdown[row.property_type] = (typeBreakdown[row.property_type] || 0) + 1;
      }
      wardBreakdown[row.ward] = (wardBreakdown[row.ward] || 0) + 1;
    });
  }

  return (
    <div>
      {/* main KPI cards grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 16, marginBottom: 16,
      }}>
        {kpis.map((card, i) => (
          <div key={i} style={{
            background: T.surface, borderRadius: 12,
            padding: '20px 18px 16px',
            border: `1px solid ${T.border}`,
            borderTop: `3px solid ${card.color}`,
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 6px 20px ${card.color}22`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <div style={{ fontSize: 12, color: T.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>{card.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: T.text, marginBottom: 4 }}>{card.value}</div>
            <div style={{ fontSize: 12, color: T.textFaint }}>{card.sub}</div>
          </div>
        ))}
      </div>

      {/* secondary stats row */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 20 }}>
        <div style={{
          background: T.surface, border: `1px solid ${T.border}`,
          borderRadius: 10, padding: '12px 18px', flex: '1 1 150px',
        }}>
          <div style={{ fontSize: 11, color: T.textFaint, textTransform: 'uppercase', fontWeight: 600, marginBottom: 4 }}>Pending</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#d4a030' }}>
            {s.pending} <span style={{ fontSize: 13, fontWeight: 400, color: T.textMuted }}>({((s.pending / s.total) * 100).toFixed(1)}%)</span>
          </div>
        </div>
        <div style={{
          background: T.surface, border: `1px solid ${T.border}`,
          borderRadius: 10, padding: '12px 18px', flex: '1 1 150px',
        }}>
          <div style={{ fontSize: 11, color: T.textFaint, textTransform: 'uppercase', fontWeight: 600, marginBottom: 4 }}>Collection Efficiency</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#3aad7a' }}>{collectionEfficiency}%</div>
        </div>
        {selectedCity === 'All Cities' && topCity && (
          <div style={{
            background: T.surface, border: `1px solid ${T.border}`,
            borderRadius: 10, padding: '12px 18px', flex: '1 1 150px',
          }}>
            <div style={{ fontSize: 11, color: T.textFaint, textTransform: 'uppercase', fontWeight: 600, marginBottom: 4 }}>Top Collector</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#4a90d9' }}>{topCity}</div>
          </div>
        )}
      </div>

      {/* per-city detail breakdown (only when a specific city is picked) */}
      {selectedCity !== 'All Cities' && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          <div style={{
            background: T.surface, border: `1px solid ${T.border}`,
            borderRadius: 10, padding: '14px 18px', flex: '1 1 250px',
          }}>
            <div style={{ fontSize: 12, color: T.textMuted, fontWeight: 600, marginBottom: 10, textTransform: 'uppercase' }}>Property Type Distribution</div>
            {propertyTypes.map(type => (
              <div key={type} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 13, color: T.text, borderBottom: `1px solid ${T.border}` }}>
                <span>{type}</span>
                <span style={{ fontWeight: 600 }}>{typeBreakdown[type] || 0}</span>
              </div>
            ))}
          </div>
          <div style={{
            background: T.surface, border: `1px solid ${T.border}`,
            borderRadius: 10, padding: '14px 18px', flex: '1 1 250px',
          }}>
            <div style={{ fontSize: 12, color: T.textMuted, fontWeight: 600, marginBottom: 10, textTransform: 'uppercase' }}>Ward Distribution</div>
            {Object.entries(wardBreakdown).sort((a, b) => b[1] - a[1]).map(([ward, count]) => (
              <div key={ward} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 13, color: T.text, borderBottom: `1px solid ${T.border}` }}>
                <span>{ward}</span>
                <span style={{ fontWeight: 600 }}>{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
