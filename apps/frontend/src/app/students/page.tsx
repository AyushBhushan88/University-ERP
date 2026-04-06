'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [programs, setPrograms] = useState<any[]>([]);
  const [error, setError] = useState('');
  
  // Form State
  const [form, setForm] = useState({
    keycloakId: '',
    studentId: '',
    programId: '',
    firstName: '',
    lastName: '',
    email: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [stdData, prgData] = await Promise.all([
        api.get('/students'),
        api.get('/programs')
      ]);
      setStudents(stdData);
      setPrograms(prgData);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/students', form);
      setForm({ keycloakId: '', studentId: '', programId: '', firstName: '', lastName: '', email: '' });
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await api.patch(`/students/${id}/status`, { status });
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Management: Students</h2>
      
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3>Add New Student</h3>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <input 
            type="text" placeholder="Keycloak UUID" required style={{ padding: '8px' }}
            value={form.keycloakId} onChange={e => setForm({...form, keycloakId: e.target.value})}
          />
          <input 
            type="text" placeholder="Official Student ID (e.g. 2024001)" required style={{ padding: '8px' }}
            value={form.studentId} onChange={e => setForm({...form, studentId: e.target.value})}
          />
          <input 
            type="text" placeholder="First Name" required style={{ padding: '8px' }}
            value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})}
          />
          <input 
            type="text" placeholder="Last Name" required style={{ padding: '8px' }}
            value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})}
          />
          <input 
            type="email" placeholder="Institutional Email" required style={{ padding: '8px' }}
            value={form.email} onChange={e => setForm({...form, email: e.target.value})}
          />
          <select 
            required style={{ padding: '8px' }}
            value={form.programId} onChange={e => setForm({...form, programId: e.target.value})}
          >
            <option value="">Select Academic Program</option>
            {programs.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <button type="submit" style={{ gridColumn: 'span 2', padding: '10px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Register Student
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Student Body</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '10px' }}>ID</th>
              <th style={{ padding: '10px' }}>Name</th>
              <th style={{ padding: '10px' }}>Program</th>
              <th style={{ padding: '10px' }}>Status</th>
              <th style={{ padding: '10px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{s.studentId}</td>
                <td style={{ padding: '10px' }}>{s.profile?.firstName} {s.profile?.lastName}</td>
                <td style={{ padding: '10px' }}>{s.program?.name}</td>
                <td style={{ padding: '10px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '12px', fontSize: '0.8rem',
                    backgroundColor: s.status === 'ACTIVE' ? '#e1f5fe' : '#ffebee',
                    color: s.status === 'ACTIVE' ? '#01579b' : '#c62828'
                  }}>
                    {s.status}
                  </span>
                </td>
                <td style={{ padding: '10px' }}>
                  <select 
                    style={{ padding: '4px', fontSize: '0.8rem' }}
                    value={s.status}
                    onChange={(e) => handleStatusUpdate(s.id, e.target.value)}
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="SUSPENDED">Suspended</option>
                    <option value="GRADUATED">Graduated</option>
                    <option value="DROPPED">Dropped</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
