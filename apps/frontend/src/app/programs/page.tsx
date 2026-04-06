'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function ProgramsPage() {
  const [programs, setPrograms] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [progs, depts] = await Promise.all([
        api.get('/programs'),
        api.get('/departments')
      ]);
      setPrograms(progs);
      setDepartments(depts);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/programs', { name, description, departmentId });
      setName('');
      setDescription('');
      setDepartmentId('');
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Management: Academic Programs</h2>
      
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3>Add New Program</h3>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ marginTop: '10px', display: 'flex', gap: '10px', flexDirection: 'column', maxWidth: '400px' }}>
          <select 
            value={departmentId} 
            onChange={(e) => setDepartmentId(e.target.value)} 
            required 
            style={{ padding: '8px' }}
          >
            <option value="">Select Department</option>
            {departments.map((d) => (
              <option key={d.id} value={d.id}>{d.name} ({d.faculty?.name})</option>
            ))}
          </select>
          <input 
            type="text" 
            placeholder="Program Name (e.g. BSc Computer Science)" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
            style={{ padding: '8px' }}
          />
          <textarea 
            placeholder="Description" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            style={{ padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Create Program
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Existing Programs</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '10px' }}>Name</th>
              <th style={{ padding: '10px' }}>Department</th>
              <th style={{ padding: '10px' }}>Courses</th>
            </tr>
          </thead>
          <tbody>
            {programs.map((p) => (
              <tr key={p.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{p.name}</td>
                <td style={{ padding: '10px' }}>{p.department?.name}</td>
                <td style={{ padding: '10px' }}>{p.courses?.length || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
