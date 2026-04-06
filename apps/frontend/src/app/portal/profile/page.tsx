'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function StudentProfilePage() {
  const [student, setStudent] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Editable fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    dateOfBirth: ''
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await api.get('/student-profile/me');
      setStudent(data);
      setFormData({
        firstName: data.profile?.firstName || '',
        lastName: data.profile?.lastName || '',
        phone: data.profile?.phone || '',
        address: data.profile?.address || '',
        dateOfBirth: data.profile?.dateOfBirth ? new Date(data.profile.dateOfBirth).toISOString().split('T')[0] : ''
      });
    } catch (err: any) {
      setError('Failed to load profile. Are you logged in as a student?');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.patch('/student-profile/me', formData);
      setMessage('Profile updated successfully!');
      loadProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading profile...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>My Student Profile</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        {/* Read-only Academic Info */}
        <div className="card">
          <h3>Academic Information</h3>
          <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div><strong>Student ID:</strong> {student.studentId}</div>
            <div><strong>Program:</strong> {student.program?.name}</div>
            <div><strong>Status:</strong> {student.status}</div>
            <div><strong>Enrollment Date:</strong> {new Date(student.createdAt).toLocaleDateString()}</div>
          </div>
        </div>

        {/* Editable Personal Info */}
        <div className="card">
          <h3>Personal Information (PII)</h3>
          {message && <p style={{ color: 'green', marginTop: '10px' }}>{message}</p>}
          <form onSubmit={handleSubmit} style={{ marginTop: '15px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label>First Name</label>
              <input 
                type="text" style={{ padding: '8px' }}
                value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label>Last Name</label>
              <input 
                type="text" style={{ padding: '8px' }}
                value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label>Phone Number</label>
              <input 
                type="text" style={{ padding: '8px' }}
                value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label>Date of Birth</label>
              <input 
                type="date" style={{ padding: '8px' }}
                value={formData.dateOfBirth} onChange={e => setFormData({...formData, dateOfBirth: e.target.value})}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gridColumn: 'span 2' }}>
              <label>Residential Address</label>
              <textarea 
                style={{ padding: '8px', minHeight: '80px' }}
                value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>
            <button type="submit" style={{ gridColumn: 'span 2', padding: '10px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
