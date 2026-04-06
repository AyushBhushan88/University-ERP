'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function AdmissionsAdminPage() {
  const [applications, setApplications] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [selectedApp, setSelectedApp] = useState<any>(null);
  
  // Review State
  const [reviewForm, setReviewForm] = useState({
    status: '',
    reviewNotes: ''
  });

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = async () => {
    try {
      const data = await api.get('/admissions');
      setApplications(data);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;
    try {
      await api.patch(`/admissions/${selectedApp.id}/status`, reviewForm);
      setSelectedApp(null);
      setReviewForm({ status: '', reviewNotes: '' });
      loadApplications();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const openReviewModal = (app: any) => {
    setSelectedApp(app);
    setReviewForm({
      status: app.status,
      reviewNotes: app.reviewNotes || ''
    });
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Admissions Review Board</h2>
      
      {error && <p style={{ color: 'red', marginBottom: '15px' }}>{error}</p>}

      <div className="card">
        <h3>Pending and Recent Applications</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '10px' }}>Applicant</th>
              <th style={{ padding: '10px' }}>Email</th>
              <th style={{ padding: '10px' }}>Program</th>
              <th style={{ padding: '10px' }}>Submitted</th>
              <th style={{ padding: '10px' }}>Status</th>
              <th style={{ padding: '10px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{app.firstName} {app.lastName}</td>
                <td style={{ padding: '10px' }}>{app.email}</td>
                <td style={{ padding: '10px' }}>{app.program?.name}</td>
                <td style={{ padding: '10px' }}>{new Date(app.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: '10px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '12px', fontSize: '0.8rem',
                    backgroundColor: app.status === 'ACCEPTED' ? '#e8f5e9' : (app.status === 'REJECTED' ? '#ffebee' : '#e3f2fd'),
                    color: app.status === 'ACCEPTED' ? '#2e7d32' : (app.status === 'REJECTED' ? '#c62828' : '#1565c0')
                  }}>
                    {app.status}
                  </span>
                </td>
                <td style={{ padding: '10px' }}>
                  <button 
                    onClick={() => openReviewModal(app)}
                    style={{ padding: '5px 10px', backgroundColor: '#34495e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                  >
                    Review
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedApp && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="card" style={{ width: '500px', backgroundColor: 'white' }}>
            <h3>Review Application: {selectedApp.firstName} {selectedApp.lastName}</h3>
            <div style={{ marginTop: '15px', fontSize: '0.9rem' }}>
              <div><strong>Program:</strong> {selectedApp.program?.name}</div>
              <div><strong>Phone:</strong> {selectedApp.phone}</div>
              <div><strong>Email:</strong> {selectedApp.email}</div>
              <div style={{ marginTop: '10px' }}>
                <strong>Documents:</strong>
                <div style={{ marginTop: '5px' }}>
                  {selectedApp.documents?.length > 0 ? selectedApp.documents.map((doc: string, i: number) => (
                    <a key={i} href={doc} target="_blank" rel="noopener noreferrer" style={{ color: '#3498db', textDecoration: 'underline' }}>View Link {i+1}</a>
                  )) : 'No documents provided'}
                </div>
              </div>
            </div>

            <form onSubmit={handleReview} style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label>Update Status</label>
                <select 
                  required style={{ padding: '10px' }}
                  value={reviewForm.status} onChange={e => setReviewForm({...reviewForm, status: e.target.value})}
                >
                  <option value="SUBMITTED">Submitted</option>
                  <option value="UNDER_REVIEW">Under Review</option>
                  <option value="ACCEPTED">Accepted</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label>Review Notes (Internal)</label>
                <textarea 
                  style={{ padding: '10px', minHeight: '80px' }}
                  placeholder="Enter evaluation notes..."
                  value={reviewForm.reviewNotes} onChange={e => setReviewForm({...reviewForm, reviewNotes: e.target.value})}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" style={{ flex: 1, padding: '10px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Save Decision
                </button>
                <button type="button" onClick={() => setSelectedApp(null)} style={{ flex: 1, padding: '10px', backgroundColor: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
