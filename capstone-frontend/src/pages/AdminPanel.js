// FOR CUSTOMERS WHOS ROLES ARE ADMIN
import React, { useState, useEffect } from 'react';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [messages, setMessages] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Simulate API calls
        setTimeout(() => {
          setUsers([
            { id: 1, firstName: 'John', lastName: 'Doe', email: 'john@example.com', role: 'USER' },
            { id: 2, firstName: 'Jane', lastName: 'Smith', email: 'jane@example.com', role: 'USER' },
            { id: 3, firstName: 'Admin', lastName: 'User', email: 'admin@example.com', role: 'ADMIN' },
          ]);
          
          setCourses([
            { id: 1, title: 'Introduction to Programming' },
            { id: 2, title: 'Web Development Fundamentals' },
            { id: 3, title: 'Data Structures and Algorithms' },
          ]);
          
          setQuizzes([
            { id: 1, quizTitle: 'JavaScript Basics' },
            { id: 2, quizTitle: 'HTML & CSS' },
            { id: 3, quizTitle: 'Data Structures' },
          ]);
          
          setMessages([
            { id: 1, firstName: 'Bob', email: 'bob@example.com', message: 'I need help with...' },
            { id: 2, firstName: 'Alice', email: 'alice@example.com', message: 'How do I reset my password?' },
          ]);
          
          setEnrollments([
            { id: 1, customer: { firstName: 'John', lastName: 'Doe' }, course: { title: 'Introduction to Programming' }, status: 'PENDING' },
            { id: 2, customer: { firstName: 'Jane', lastName: 'Smith' }, course: { title: 'Web Development Fundamentals' }, status: 'PENDING' },
          ]);
          
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleStatusChange = (enrollmentId, newStatus) => {
    setEnrollments(enrollments.map(enrollment => 
      enrollment.id === enrollmentId 
        ? { ...enrollment, status: newStatus }
        : enrollment
    ));
  };

  if (loading) {
    return (
      <div className="container">
        <h1>Admin Panel</h1>
        <div className="card">
          <div className="card-body">
            <div className="placeholder-content" style={{height: '400px', backgroundColor: '#e9ecef'}}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Admin Panel</h1>
      
      <div className="card">
        <div className="card-body">
          <ul className="nav nav-tabs">
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => setActiveTab('users')}
              >
                Users
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'courses' ? 'active' : ''}`}
                onClick={() => setActiveTab('courses')}
              >
                Courses
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'quizzes' ? 'active' : ''}`}
                onClick={() => setActiveTab('quizzes')}
              >
                Quizzes
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'messages' ? 'active' : ''}`}
                onClick={() => setActiveTab('messages')}
              >
                Messages
              </button>
            </li>
            <li className="nav-item">
              <button 
                className={`nav-link ${activeTab === 'enrollments' ? 'active' : ''}`}
                onClick={() => setActiveTab('enrollments')}
              >
                Enrollments
              </button>
            </li>
          </ul>
          
          <div className="tab-content mt-3">
            {activeTab === 'users' && (
              <div>
                <h3>Users</h3>
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => (
                      <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.firstName} {user.lastName}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {activeTab === 'courses' && (
              <div>
                <h3>Courses</h3>
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                    </tr>
                  </thead>
                  <tbody>
                    {courses.map(course => (
                      <tr key={course.id}>
                        <td>{course.id}</td>
                        <td>{course.title}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {activeTab === 'quizzes' && (
              <div>
                <h3>Quizzes</h3>
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Title</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quizzes.map(quiz => (
                      <tr key={quiz.id}>
                        <td>{quiz.id}</td>
                        <td>{quiz.quizTitle}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {activeTab === 'messages' && (
              <div>
                <h3>Messages</h3>
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Message</th>
                    </tr>
                  </thead>
                  <tbody>
                    {messages.map(message => (
                      <tr key={message.id}>
                        <td>{message.id}</td>
                        <td>{message.firstName}</td>
                        <td>{message.email}</td>
                        <td>{message.message}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            
            {activeTab === 'enrollments' && (
              <div>
                <h3>Enrollment Requests</h3>
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Student</th>
                      <th>Course</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enrollments.map(enrollment => (
                      <tr key={enrollment.id}>
                        <td>{enrollment.id}</td>
                        <td>{enrollment.customer.firstName} {enrollment.customer.lastName}</td>
                        <td>{enrollment.course.title}</td>
                        <td>
                          <span className={`badge ${
                            enrollment.status === 'APPROVED' ? 'bg-success' :
                            enrollment.status === 'PENDING' ? 'bg-warning' : 'bg-danger'
                          }`}>
                            {enrollment.status}
                          </span>
                        </td>
                        <td>
                          {enrollment.status === 'PENDING' && (
                            <div>
                              <button 
                                className="btn btn-success btn-sm me-1"
                                onClick={() => handleStatusChange(enrollment.id, 'APPROVED')}
                              >
                                Approve
                              </button>
                              <button 
                                className="btn btn-danger btn-sm"
                                onClick={() => handleStatusChange(enrollment.id, 'REJECTED')}
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;