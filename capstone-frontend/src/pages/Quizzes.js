// PAGE FOR QUIZZES
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Quizzes = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockQuizzes = [
            { id: 1, quizTitle: 'JavaScript Basics', quizDescription: 'Test your knowledge of JavaScript fundamentals', quizCategory: 'Programming' },
            { id: 2, quizTitle: 'HTML & CSS', quizDescription: 'Test your knowledge of web development basics', quizCategory: 'Web Development' },
            { id: 3, quizTitle: 'Data Structures', quizDescription: 'Test your knowledge of data structures', quizCategory: 'Computer Science' },
            { id: 4, quizTitle: 'Algorithms', quizDescription: 'Test your knowledge of algorithms', quizCategory: 'Computer Science' },
            { id: 5, quizTitle: 'Database Concepts', quizDescription: 'Test your knowledge of database concepts', quizCategory: 'Database' },
            { id: 6, quizTitle: 'Network Security', quizDescription: 'Test your knowledge of network security', quizCategory: 'Security' },
          ];
          setQuizzes(mockQuizzes);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Failed to fetch quizzes:', error);
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, []);

  if (loading) {
    return (
      <div className="container">
        <h1>Quizzes</h1>
        <div className="row">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="col-4 mb-4">
              <div className="card">
                <div className="card-body">
                  <div className="placeholder-content" style={{height: '20px', backgroundColor: '#e9ecef'}}></div>
                  <div className="placeholder-content mt-3" style={{height: '60px', backgroundColor: '#e9ecef'}}></div>
                  <div className="placeholder-content mt-2" style={{height: '20px', backgroundColor: '#e9ecef'}}></div>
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
      <h1>Quizzes</h1>
      <div className="row">
        {quizzes.map(quiz => (
          <div key={quiz.id} className="col-4 mb-4">
            <div className="card">
              <div className="card-body">
                <h3 className="card-title">{quiz.quizTitle}</h3>
                <p>{quiz.quizDescription}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="badge bg-secondary">{quiz.quizCategory}</span>
                  <Link to={`/quizzes/${quiz.id}`} className="btn">Take Quiz</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Quizzes;