'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function EnrollmentPage() {
  const [courses, setCourses] = useState<any[]>([]);
  const [schedule, setSchedule] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [crsData, schData] = await Promise.all([
        api.get('/courses'),
        api.get('/enrollment/my-schedule')
      ]);
      setCourses(crsData);
      setSchedule(schData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId: string) => {
    setMessage('');
    setError('');
    try {
      await api.post(`/enrollment/${courseId}/enroll`, {});
      setMessage('Successfully enrolled!');
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const isEnrolled = (courseId: string) => {
    return schedule.some(s => s.courseId === courseId);
  };

  if (loading) return <div>Loading course catalog...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Course Enrollment</h2>
      
      {error && <p style={{ color: 'red', marginBottom: '15px' }}>{error}</p>}
      {message && <p style={{ color: 'green', marginBottom: '15px' }}>{message}</p>}

      <div className="card">
        <h3>Available Courses</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginTop: '20px' }}>
          {courses.map((course) => {
            const enrolledCount = course._count?.enrollments || 0;
            const capacity = course.capacity;
            const isFull = enrolledCount >= capacity;
            const alreadyEnrolled = isEnrolled(course.id);

            return (
              <div key={course.id} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h4 style={{ margin: 0 }}>{course.code}: {course.name}</h4>
                  <span style={{ fontSize: '0.8rem', padding: '2px 6px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>{course.credits} Cr</span>
                </div>
                <div style={{ fontSize: '0.9rem', color: '#666' }}>{course.program?.name}</div>
                <div style={{ fontSize: '0.9rem' }}>
                  <strong>Instructor:</strong> {course.lecturer?.profile?.firstName} {course.lecturer?.profile?.lastName}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <span style={{ fontSize: '0.85rem' }}>
                    <strong>Seats:</strong> {enrolledCount} / {capacity}
                  </span>
                  <button 
                    disabled={alreadyEnrolled || isFull}
                    onClick={() => handleEnroll(course.id)}
                    style={{ 
                      padding: '8px 16px', 
                      backgroundColor: alreadyEnrolled ? '#95a5a6' : (isFull ? '#e74c3c' : '#2ecc71'), 
                      color: 'white', border: 'none', borderRadius: '4px', cursor: alreadyEnrolled || isFull ? 'default' : 'pointer' 
                    }}
                  >
                    {alreadyEnrolled ? 'Enrolled' : (isFull ? 'Course Full' : 'Register')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
