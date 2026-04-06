'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<any[]>([]);
  const [faculties, setFaculties] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [facultyId, setFacultyId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [depts, facs] = await Promise.all([
        api.get('/departments'),
        api.get('/faculties')
      ]);
      setDepartments(depts);
      setFaculties(facs);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/departments', { name, facultyId });
      setName('');
      setFacultyId('');
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Management: Departments</h2>
      
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3>Add New Department</h3>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ marginTop: '10px', display: 'flex', gap: '10px', flexDirection: 'column', maxWidth: '400px' }}>
          <select 
            value={facultyId} 
            onChange={(e) => setFacultyId(e.target.value)} 
            required 
            style={{ padding: '8px' }}
          >
            <option value="">Select Faculty</option>
            {faculties.map((f) => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>
          <input 
            type="text" 
            placeholder="Department Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
            style={{ padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Create Department
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Existing Departments</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '10px' }}>Name</th>
              <th style={{ padding: '10px' }}>Faculty</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((d) => (
              <tr key={d.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{d.name}</td>
                <td style={{ padding: '10px' }}>{d.faculty?.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
