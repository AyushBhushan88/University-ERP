'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function ApplyPage() {
  const [programs, setPrograms] = useState<any[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    programId: '',
    documentUrl: ''
  });

  useEffect(() => {
    api.get('/programs').then(setPrograms).catch(err => setError(err.message));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admissions/apply', {
        ...form,
        documents: form.documentUrl ? [form.documentUrl] : []
      });
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (submitted) {
    return (
      <div style={{ maxWidth: '600px', margin: '50px auto', textAlign: 'center' }} className="card">
        <h2 style={{ color: '#27ae60' }}>Application Submitted!</h2>
        <p style={{ marginTop: '20px' }}>Thank you for applying. Our admissions team will review your application and get back to you shortly.</p>
        <button 
          onClick={() => setSubmitted(false)}
          style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '30px auto' }}>
      <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>University Admission Portal</h2>
      
      <div className="card">
        <h3>Submit Your Application</h3>
        {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
        <form onSubmit={handleSubmit} style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label>First Name</label>
            <input 
              type="text" required style={{ padding: '10px' }}
              value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label>Last Name</label>
            <input 
              type="text" required style={{ padding: '10px' }}
              value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label>Institutional Email</label>
            <input 
              type="email" required style={{ padding: '10px' }}
              value={form.email} onChange={e => setForm({...form, email: e.target.value})}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label>Phone Number</label>
            <input 
              type="text" required style={{ padding: '10px' }}
              value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gridColumn: 'span 2' }}>
            <label>Desired Academic Program</label>
            <select 
              required style={{ padding: '10px' }}
              value={form.programId} onChange={e => setForm({...form, programId: e.target.value})}
            >
              <option value="">-- Select Program --</option>
              {programs.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gridColumn: 'span 2' }}>
            <label>Link to Documents (Transcript/ID)</label>
            <input 
              type="url" placeholder="https://link-to-your-documents.com" style={{ padding: '10px' }}
              value={form.documentUrl} onChange={e => setForm({...form, documentUrl: e.target.value})}
            />
            <small style={{ color: '#666', marginTop: '5px' }}>Upload your documents to a cloud drive and paste the link here for initial review.</small>
          </div>
          <button type="submit" style={{ gridColumn: 'span 2', padding: '15px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}>
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
