'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function FacultiesPage() {
  const [faculties, setFaculties] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadFaculties();
  }, []);

  const loadFaculties = async () => {
    try {
      const data = await api.get('/faculties');
      setFaculties(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/faculties', { name, description });
      setName('');
      setDescription('');
      loadFaculties();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Management: Faculties</h2>
      
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3>Add New Faculty</h3>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ marginTop: '10px', display: 'flex', gap: '10px', flexDirection: 'column', maxWidth: '400px' }}>
          <input 
            type="text" 
            placeholder="Faculty Name" 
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
            Create Faculty
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Existing Faculties</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '10px' }}>Name</th>
              <th style={{ padding: '10px' }}>Description</th>
              <th style={{ padding: '10px' }}>Departments</th>
            </tr>
          </thead>
          <tbody>
            {faculties.map((f) => (
              <tr key={f.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{f.name}</td>
                <td style={{ padding: '10px' }}>{f.description}</td>
                <td style={{ padding: '10px' }}>{f.departments?.length || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
