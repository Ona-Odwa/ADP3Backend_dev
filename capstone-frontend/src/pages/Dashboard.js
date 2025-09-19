// DASHBOARD DISPLAYING ANALYTICS ETC
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = ({ isAdmin }) => {
  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalQuizzes: 0,
    totalAdmins: 0,
    totalContactSupportMessages: 0,
    totalCourses: 0
  });

  useEffect(() => {
    // Simulate API call to fetch analytics
    const fetchAnalytics = async () => {
      try {
        // In a real app, this would be an API call
        const mockAnalytics = {
          totalUsers: 1250,
          totalQuizzes: 85,
          totalAdmins: 5,
          totalContactSupportMessages: 342,
          totalCourses: 28
        };
        setAnalytics(mockAnalytics);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <div className="dashboard">
      <div className="container">
        <h1>Dashboard</h1>
        
        {isAdmin && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{analytics.totalUsers}</div>
              <div className="stat-label">Total Users</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{analytics.totalCourses}</div>
              <div className="stat-label">Total Courses</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{analytics.totalQuizzes}</div>
              <div className="stat-label">Total Quizzes</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{analytics.totalContactSupportMessages}</div>
              <div className="stat-label">Support Messages</div>
            </div>
          </div>
        )}

        <div className="row">
          <div className="col-6">
            <div className="card">
              <div className="card-body">
                <h2 className="card-title">Featured Courses</h2>
                <p>Explore our most popular courses and start learning today.</p>
                <Link to="/courses" className="btn">Browse Courses</Link>
              </div>
            </div>
          </div>
          <div className="col-6">
            <div className="card">
              <div className="card-body">
                <h2 className="card-title">Test Your Knowledge</h2>
                <p>Take quizzes to assess your understanding and track your progress.</p>
                <Link to="/quizzes" className="btn">Take a Quiz</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;