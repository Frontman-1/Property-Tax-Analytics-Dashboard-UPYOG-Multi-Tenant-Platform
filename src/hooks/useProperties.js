import { useState, useEffect } from 'react';

// list of all cities in the dataset
const CITIES = [
  'Delhi', 'Mumbai', 'Pune', 'Bengaluru', 'Chennai',
  'Hyderabad', 'Ahmedabad', 'Kolkata', 'Jaipur', 'Lucknow'
];

export default function useProperties() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/properties.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load properties.json');
        return res.json();
      })
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (!data) {
    return { loading, error, cityStats: {}, allStats: {}, cities: [], rawData: [] };
  }

  // compute per-city stats
  const cityStats = {};
  CITIES.forEach(city => {
    const records = data.filter(r => r.tenant === city);
    cityStats[city] = {
      total: records.length,
      approved: records.filter(r => r.status === 'Approved').length,
      rejected: records.filter(r => r.status === 'Rejected').length,
      pending: records.filter(r => r.status === 'Pending').length,
      collection: records.reduce((sum, r) => sum + (r.collection_inr || 0), 0),
      tax: records.reduce((sum, r) => sum + (r.annual_tax_inr || 0), 0),
    };
  });

  // aggregate stats across all cities
  const allStats = {
    total: data.length,
    approved: data.filter(r => r.status === 'Approved').length,
    rejected: data.filter(r => r.status === 'Rejected').length,
    pending: data.filter(r => r.status === 'Pending').length,
    collection: data.reduce((sum, r) => sum + (r.collection_inr || 0), 0),
    tax: data.reduce((sum, r) => sum + (r.annual_tax_inr || 0), 0),
  };

  return { loading, error, cityStats, allStats, cities: CITIES, rawData: data };
}
