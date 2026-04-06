'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function SchedulePage() {
  const [schedule, setSchedule] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadSchedule();
  }, []);

  const loadSchedule = async () => {
    try {
      const data = await api.get('/enrollment/my-schedule');
      setSchedule(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = async (enrollmentId: string) => {
    if (!confirm('Are you sure you want to drop this course?')) return;
    setMessage('');
    setError('');
    try {
      await api.delete(`/enrollment/${enrollmentId}/drop`);
      setMessage('Course dropped successfully.');
      loadSchedule();
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading your schedule...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>My Class Schedule</h2>
      
      {error && <p style={{ color: 'red', marginBottom: '15px' }}>{error}</p>}
      {message && <p style={{ color: 'green', marginBottom: '15px' }}>{message}</p>}

      <div className="card">
        <h3>Enrolled Courses</h3>
        {schedule.length === 0 ? (
          <p style={{ marginTop: '20px' }}>You are not currently enrolled in any courses.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
                <th style={{ padding: '10px' }}>Code</th>
                <th style={{ padding: '10px' }}>Course Name</th>
                <th style={{ padding: '10px' }}>Credits</th>
                <th style={{ padding: '10px' }}>Instructor</th>
                <th style={{ padding: '10px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px' }}>{item.course?.code}</td>
                  <td style={{ padding: '10px' }}>{item.course?.name}</td>
                  <td style={{ padding: '10px' }}>{item.course?.credits}</td>
                  <td style={{ padding: '10px' }}>{item.course?.lecturer?.profile?.firstName} {item.course?.lecturer?.profile?.lastName}</td>
                  <td style={{ padding: '10px' }}>
                    <button 
                      onClick={() => handleDrop(item.id)}
                      style={{ padding: '5px 10px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                    >
                      Drop
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr style={{ fontWeight: 'bold' }}>
                <td colSpan={2} style={{ padding: '10px', textAlign: 'right' }}>Total Credits:</td>
                <td style={{ padding: '10px' }}>{schedule.reduce((acc, curr) => acc + (curr.course?.credits || 0), 0)}</td>
                <td colSpan={2}></td>
              </tr>
            </tfoot>
          </table>
        )}
      </div>
    </div>
  );
}
