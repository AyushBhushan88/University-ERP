'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function Dashboard() {
  const [counts, setCounts] = useState({ students: 0, faculties: 0, departments: 0 });

  useEffect(() => {
    const loadCounts = async () => {
      try {
        const [std, fac, dept] = await Promise.all([
          api.get('/students'),
          api.get('/faculties'),
          api.get('/departments')
        ]);
        setCounts({
          students: std.length,
          faculties: fac.length,
          departments: dept.length
        });
      } catch (err) {}
    };
    loadCounts();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Dashboard Overview</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <div className="card">
          <h3>Total Students</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{counts.students}</p>
        </div>
        <div className="card">
          <h3>Faculties</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{counts.faculties}</p>
        </div>
        <div className="card">
          <h3>Departments</h3>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{counts.departments}</p>
        </div>
      </div>
    </div>
  );
}
