'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function CoursesPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [programs, setPrograms] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [credits, setCredits] = useState(3);
  const [capacity, setCapacity] = useState(30);
  const [programId, setProgramId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [crss, progs] = await Promise.all([
        api.get('/courses'),
        api.get('/programs')
      ]);
      setCourses(crss);
      setPrograms(progs);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/courses', { name, code, credits: Number(credits), capacity: Number(capacity), programId });
      setName('');
      setCode('');
      setCredits(3);
      setCapacity(30);
      setProgramId('');
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Management: Course Catalog</h2>
      
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3>Add New Course</h3>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ marginTop: '10px', display: 'flex', gap: '10px', flexDirection: 'column', maxWidth: '400px' }}>
          <select 
            value={programId} 
            onChange={(e) => setProgramId(e.target.value)} 
            required 
            style={{ padding: '8px' }}
          >
            <option value="">Select Program</option>
            {programs.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <input 
            type="text" 
            placeholder="Course Name (e.g. Intro to Programming)" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
            style={{ padding: '8px' }}
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <input 
              type="text" 
              placeholder="Code (e.g. CS101)" 
              value={code} 
              onChange={(e) => setCode(e.target.value)} 
              required 
              style={{ padding: '8px', flex: 1 }}
            />
            <input 
              type="number" 
              placeholder="Credits" 
              value={credits} 
              onChange={(e) => setCredits(Number(e.target.value))} 
              required 
              min="1"
              style={{ padding: '8px', width: '80px' }}
            />
            <input 
              type="number" 
              placeholder="Capacity" 
              value={capacity} 
              onChange={(e) => setCapacity(Number(e.target.value))} 
              required 
              min="1"
              style={{ padding: '8px', width: '80px' }}
            />
          </div>
          <button type="submit" style={{ padding: '10px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Create Course
          </button>
        </form>
      </div>

      <div className="card">
        <h3>Existing Courses</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '10px' }}>Code</th>
              <th style={{ padding: '10px' }}>Name</th>
              <th style={{ padding: '10px' }}>Credits</th>
              <th style={{ padding: '10px' }}>Capacity</th>
              <th style={{ padding: '10px' }}>Program</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px', fontWeight: 'bold' }}>{c.code}</td>
                <td style={{ padding: '10px' }}>{c.name}</td>
                <td style={{ padding: '10px' }}>{c.credits}</td>
                <td style={{ padding: '10px' }}>{c.capacity}</td>
                <td style={{ padding: '10px' }}>{c.program?.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
