import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockCourses = [
            { id: 1, title: 'Introduction to Programming', description: 'Learn the basics of programming', image: '' },
            { id: 2, title: 'Web Development Fundamentals', description: 'Build your first website', image: '' },
            { id: 3, title: 'Data Structures and Algorithms', description: 'Master essential computer science concepts', image: '' },
            { id: 4, title: 'Machine Learning Basics', description: 'Introduction to AI and ML', image: '' },
            { id: 5, title: 'Database Management', description: 'Learn SQL and database design', image: '' },
            { id: 6, title: 'Mobile App Development', description: 'Build apps for iOS and Android', image: '' },
          ];
          setCourses(mockCourses);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch courses:', error);
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <h1>Courses</h1>
        <div className="row">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="col-4 mb-4">
              <div className="card">
                <div className="card-body">
                  <div className="placeholder-content" style={{height: '150px', backgroundColor: '#e9ecef'}}></div>
                  <div className="placeholder-content mt-3" style={{height: '20px', backgroundColor: '#e9ecef'}}></div>
                  <div className="placeholder-content mt-2" style={{height: '60px', backgroundColor: '#e9ecef'}}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Courses</h1>
      <div className="row">
        {courses.map(course => (
          <div key={course.id} className="col-4 mb-4">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title">{course.title}</h3>
                <p>{course.description}</p>
                <Link to={`/courses/${course.id}`} className="btn">View Details</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;

