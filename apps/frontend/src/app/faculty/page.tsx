'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

export default function FacultyPage() {
  const [faculty, setFaculty] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [error, setError] = useState('');
  
  // Form State
  const [form, setForm] = useState({
    keycloakId: '',
    staffId: '',
    departmentId: '',
    designation: '',
    firstName: '',
    lastName: '',
    email: ''
  });

  // Assignment State
  const [assignForm, setAssignForm] = useState({
    staffId: '',
    courseId: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [facData, depData, crsData] = await Promise.all([
        api.get('/staff'),
        api.get('/departments'),
        api.get('/courses')
      ]);
      setFaculty(facData);
      setDepartments(depData);
      setCourses(crsData);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/staff', form);
      setForm({ keycloakId: '', staffId: '', departmentId: '', designation: '', firstName: '', lastName: '', email: '' });
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleAssignCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post(`/staff/${assignForm.staffId}/assign-course`, { courseId: assignForm.courseId });
      setAssignForm({ staffId: '', courseId: '' });
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleRemoveCourse = async (courseId: string) => {
    try {
      await api.delete(`/staff/courses/${courseId}`);
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleStatusUpdate = async (id: string, status: string) => {
    try {
      await api.patch(`/staff/${id}/status`, { status });
      loadData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>Management: Faculty & Staff</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
        <div className="card">
          <h3>Add New Faculty Member</h3>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <form onSubmit={handleSubmit} style={{ marginTop: '10px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <input 
              type="text" placeholder="Keycloak UUID" required style={{ padding: '8px' }}
              value={form.keycloakId} onChange={e => setForm({...form, keycloakId: e.target.value})}
            />
            <input 
              type="text" placeholder="Staff ID (e.g. FAC-101)" required style={{ padding: '8px' }}
              value={form.staffId} onChange={e => setForm({...form, staffId: e.target.value})}
            />
            <input 
              type="text" placeholder="First Name" required style={{ padding: '8px' }}
              value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})}
            />
            <input 
              type="text" placeholder="Last Name" required style={{ padding: '8px' }}
              value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})}
            />
            <input 
              type="email" placeholder="Institutional Email" required style={{ padding: '8px' }}
              value={form.email} onChange={e => setForm({...form, email: e.target.value})}
            />
            <select 
              required style={{ padding: '8px' }}
              value={form.designation} onChange={e => setForm({...form, designation: e.target.value})}
            >
              <option value="">Select Designation</option>
              <option value="PROFESSOR">Professor</option>
              <option value="ASSOCIATE_PROFESSOR">Associate Professor</option>
              <option value="ASSISTANT_PROFESSOR">Assistant Professor</option>
              <option value="LECTURER">Lecturer</option>
              <option value="INSTRUCTOR">Instructor</option>
            </select>
            <select 
              required style={{ padding: '8px', gridColumn: 'span 2' }}
              value={form.departmentId} onChange={e => setForm({...form, departmentId: e.target.value})}
            >
              <option value="">Select Primary Department</option>
              {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
            <button type="submit" style={{ gridColumn: 'span 2', padding: '10px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Register Faculty Member
            </button>
          </form>
        </div>

        <div className="card">
          <h3>Assign Course to Lecturer</h3>
          <form onSubmit={handleAssignCourse} style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <select 
              required style={{ padding: '8px' }}
              value={assignForm.staffId} onChange={e => setAssignForm({...assignForm, staffId: e.target.value})}
            >
              <option value="">Select Lecturer</option>
              {faculty.map(f => <option key={f.id} value={f.id}>{f.profile?.firstName} {f.profile?.lastName} ({f.staffId})</option>)}
            </select>
            <select 
              required style={{ padding: '8px' }}
              value={assignForm.courseId} onChange={e => setAssignForm({...assignForm, courseId: e.target.value})}
            >
              <option value="">Select Course</option>
              {courses.filter(c => !c.lecturerId || c.lecturerId === '').map(c => (
                <option key={c.id} value={c.id}>{c.code}: {c.name}</option>
              ))}
            </select>
            <button type="submit" style={{ padding: '10px', backgroundColor: '#8e44ad', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Assign Course
            </button>
          </form>
        </div>
      </div>

      <div className="card">
        <h3>Faculty Directory</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>
              <th style={{ padding: '10px' }}>ID</th>
              <th style={{ padding: '10px' }}>Name</th>
              <th style={{ padding: '10px' }}>Dept</th>
              <th style={{ padding: '10px' }}>Designation</th>
              <th style={{ padding: '10px' }}>Assigned Courses</th>
              <th style={{ padding: '10px' }}>Status</th>
              <th style={{ padding: '10px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map((f) => (
              <tr key={f.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{f.staffId}</td>
                <td style={{ padding: '10px' }}>{f.profile?.firstName} {f.profile?.lastName}</td>
                <td style={{ padding: '10px' }}>{f.department?.name}</td>
                <td style={{ padding: '10px' }}>{f.designation}</td>
                <td style={{ padding: '10px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {f.courses?.map((c: any) => (
                      <span key={c.id} style={{ fontSize: '0.75rem', padding: '2px 6px', backgroundColor: '#f0f0f0', borderRadius: '4px', display: 'flex', alignItems: 'center' }}>
                        {c.code}
                        <button 
                          onClick={() => handleRemoveCourse(c.id)}
                          style={{ marginLeft: '4px', border: 'none', background: 'none', color: 'red', cursor: 'pointer', fontSize: '0.9rem' }}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </td>
                <td style={{ padding: '10px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '12px', fontSize: '0.8rem',
                    backgroundColor: f.status === 'ACTIVE' ? '#e8f5e9' : '#fff3e0',
                    color: f.status === 'ACTIVE' ? '#2e7d32' : '#ef6c00'
                  }}>
                    {f.status}
                  </span>
                </td>
                <td style={{ padding: '10px' }}>
                  <select 
                    style={{ padding: '4px', fontSize: '0.8rem' }}
                    value={f.status}
                    onChange={(e) => handleStatusUpdate(f.id, e.target.value)}
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="ON_LEAVE">On Leave</option>
                    <option value="TERMINATED">Terminated</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
