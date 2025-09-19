import React, { useState, useEffect } from 'react';

const Enrollment = ({ user }) => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockEnrollments = [
            { id: 1, course: { title: 'Introduction to Programming' }, status: 'APPROVED' },
            { id: 2, course: { title: 'Web Development Fundamentals' }, status: 'PENDING' },
            { id: 3, course: { title: 'Data Structures and Algorithms' }, status: 'REJECTED' },
          ];
          setEnrollments(mockEnrollments);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch enrollments:', error);
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <h1>My Enrollments</h1>
        <div className="card">
          <div className="card-body">
            <div className="placeholder-content" style={{height: '200px', backgroundColor: '#e9ecef'}}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>My Enrollments</h1>
      
      {enrollments.length === 0 ? (
        <div className="alert alert-info">
          You haven't enrolled in any courses yet.
        </div>
      ) : (
        <div className="card">
          <div className="card-body">
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {enrollments.map(enrollment => (
                  <tr key={enrollment.id}>
                    <td>{enrollment.course.title}</td>
                    <td>
                      <span className={`badge ${
                        enrollment.status === 'APPROVED' ? 'bg-success' :
                        enrollment.status === 'PENDING' ? 'bg-warning' : 'bg-danger'
                      }`}>
                        {enrollment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Enrollment;