import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend,
  ResponsiveContainer, CartesianGrid, Cell,
} from 'recharts';

// each city gets its own color
const cityColors = {
  Delhi: '#4a90d9', Mumbai: '#e8723a', Pune: '#3aad7a',
  Bengaluru: '#a06cd5', Chennai: '#d4a030', Hyderabad: '#30a8b8',
  Ahmedabad: '#d4527a', Kolkata: '#7ab030', Jaipur: '#b08040',
  Lucknow: '#6080d4',
};

// truncate long city names for the x-axis
function truncate(name) {
  return name.length > 8 ? name.slice(0, 7) + '…' : name;
}

// custom tooltip for the status chart
function StatusTooltip({ active, payload, label, T }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: '10px 14px', color: T.text, fontSize: 13 }}>
      <div style={{ fontWeight: 600, marginBottom: 6 }}>{payload[0]?.payload?.fullName || label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          {p.name}: <strong>{p.value}</strong>
        </div>
      ))}
    </div>
  );
}

// custom tooltip for the collection chart
function CollectionTooltip({ active, payload, label, T }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: 8, padding: '10px 14px', color: T.text, fontSize: 13 }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{payload[0]?.payload?.fullName || label}</div>
      <div>Collection: <strong>₹{payload[0].value.toLocaleString('en-IN')}</strong></div>
    </div>
  );
}

export default function ComparisonChart({ T, cityStats, cities }) {
  // prepare data for the grouped bar chart (status breakdown)
  const statusChartData = cities.map(city => ({
    name: truncate(city),
    fullName: city,
    Approved: cityStats[city]?.approved || 0,
    Rejected: cityStats[city]?.rejected || 0,
    Pending: cityStats[city]?.pending || 0,
  }));

  // prepare data for the collection bar chart
  const collectionChartData = cities.map(city => ({
    name: truncate(city),
    fullName: city,
    collection: cityStats[city]?.collection || 0,
    fill: cityColors[city] || '#888',
  }));

  return (
    <div>
      {/* chart 1: property status by city */}
      <div style={{
        background: T.surface, border: `1px solid ${T.border}`,
        borderRadius: 12, padding: '20px 16px', marginBottom: 20,
      }}>
        <h3 style={{ margin: '0 0 16px 4px', fontSize: 15, fontWeight: 600, color: T.text }}>Property Status by City</h3>
        <div style={{ width: '100%', height: 340 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={statusChartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
              <XAxis dataKey="name" tick={{ fill: T.textMuted, fontSize: 12 }} axisLine={{ stroke: T.border }} tickLine={{ stroke: T.border }} />
              <YAxis tick={{ fill: T.textMuted, fontSize: 12 }} axisLine={{ stroke: T.border }} tickLine={{ stroke: T.border }} />
              <Tooltip content={<StatusTooltip T={T} />} cursor={{ fill: T.surface2 + '80' }} />
              <Legend wrapperStyle={{ fontSize: 13, color: T.textMuted, paddingTop: 8 }} />
              <Bar dataKey="Approved" fill="#3aad7a" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Rejected" fill="#e8723a" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Pending" fill="#d4a030" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* chart 2: tax collection by city */}
      <div style={{
        background: T.surface, border: `1px solid ${T.border}`,
        borderRadius: 12, padding: '20px 16px',
      }}>
        <h3 style={{ margin: '0 0 16px 4px', fontSize: 15, fontWeight: 600, color: T.text }}>Tax Collection by City</h3>
        <div style={{ width: '100%', height: 340 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={collectionChartData} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
              <XAxis dataKey="name" tick={{ fill: T.textMuted, fontSize: 12 }} axisLine={{ stroke: T.border }} tickLine={{ stroke: T.border }} />
              <YAxis
                tick={{ fill: T.textMuted, fontSize: 12 }}
                axisLine={{ stroke: T.border }}
                tickLine={{ stroke: T.border }}
                tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`}
              />
              <Tooltip content={<CollectionTooltip T={T} />} cursor={{ fill: T.surface2 + '80' }} />
              <Bar dataKey="collection" radius={[4, 4, 0, 0]}>
                {collectionChartData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
