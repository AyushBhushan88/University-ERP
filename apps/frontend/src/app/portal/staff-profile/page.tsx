'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function StaffProfilePage() {
  const [staff, setStaff] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Editable fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    bio: ''
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await api.get('/staff-profile/me');
      setStaff(data);
      setFormData({
        firstName: data.profile?.firstName || '',
        lastName: data.profile?.lastName || '',
        phone: data.profile?.phone || '',
        address: data.profile?.address || '',
        bio: data.profile?.bio || ''
      });
    } catch (err: any) {
      setError('Failed to load profile. Are you logged in as a faculty member?');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.patch('/staff-profile/me', formData);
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
      <h2 style={{ marginBottom: '20px' }}>My Faculty Profile</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
        {/* Read-only Academic Info */}
        <div className="card">
          <h3>Academic Information</h3>
          <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div><strong>Staff ID:</strong> {staff.staffId}</div>
            <div><strong>Department:</strong> {staff.department?.name}</div>
            <div><strong>Designation:</strong> {staff.designation}</div>
            <div><strong>Status:</strong> {staff.status}</div>
            <div>
              <strong>Assigned Courses:</strong>
              <div style={{ marginTop: '5px', display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {staff.courses?.length > 0 ? staff.courses.map((c: any) => (
                  <span key={c.id} style={{ fontSize: '0.8rem', padding: '4px 8px', backgroundColor: '#e8f4fd', color: '#1a73e8', borderRadius: '12px' }}>
                    {c.code}: {c.name}
                  </span>
                )) : <span style={{ color: '#666', fontSize: '0.9rem' }}>No courses assigned.</span>}
              </div>
            </div>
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
            <div style={{ display: 'flex', flexDirection: 'column', gridColumn: 'span 2' }}>
              <label>Bio / Research Interests</label>
              <textarea 
                style={{ padding: '8px', minHeight: '80px' }}
                value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gridColumn: 'span 2' }}>
              <label>Residential Address</label>
              <textarea 
                style={{ padding: '8px', minHeight: '60px' }}
                value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>
            <button type="submit" style={{ gridColumn: 'span 2', padding: '10px', backgroundColor: '#3498db', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
