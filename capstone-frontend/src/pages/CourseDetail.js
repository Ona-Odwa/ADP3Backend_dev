import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const CourseDetail = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolled, setEnrolled] = useState(false);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockCourse = {
            id: parseInt(id),
            title: `Course ${id}`,
            description: `This is a detailed description of course ${id}. It covers all the important topics and provides a comprehensive learning experience.`,
            image: ''
          };
          setCourse(mockCourse);
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error('Failed to fetch course:', error);
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleEnroll = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    // Simulate enrollment process
    setEnrolled(true);
    alert('Enrollment request submitted! It will be processed by an admin.');
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <div className="card-body">
            <div className="placeholder-content" style={{height: '300px', backgroundColor: '#e9ecef'}}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-8">
          <div className="card">
            <div className="card-body">
              <h1>{course.title}</h1>
              <p>{course.description}</p>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eu ultricies lacinia, nunc nisl aliquam nisl, eu aliquam nisl nunc eu nisl. Nullam auctor, nisl eu ultricies lacinia, nunc nisl aliquam nisl, eu aliquam nisl nunc eu nisl.</p>
              <p>Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Nullam auctor, nisl eu ultricies lacinia, nunc nisl aliquam nisl, eu aliquam nisl nunc eu nisl.</p>
            </div>
          </div>
        </div>
        <div className="col-4">
          <div className="card">
            <div className="card-body">
              <h3>Enroll in this Course</h3>
              {enrolled ? (
                <div className="alert alert-success">
                  Enrollment requested! Waiting for admin approval.
                </div>
              ) : (
                <button onClick={handleEnroll} className="btn btn-success btn-block">
                  Enroll Now
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;