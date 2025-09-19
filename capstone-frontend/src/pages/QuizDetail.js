//PAGE THAT DISPLAYS QUIZ RESULTS AND ANALYTICS
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const QuizDetail = ({ user }) => {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        // Simulate API call
        setTimeout(() => {
          const mockQuiz = {
            id: parseInt(id),
            quizTitle: `Quiz ${id}`,
            quizDescription: `This is quiz ${id} description.`,
            quizContent: JSON.stringify([
              {
                question: "What is JavaScript?",
                options: ["A programming language", "A coffee brand", "A car model", "A movie title"],
                correctAnswer: 0
              },
              {
                question: "What does HTML stand for?",
                options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "Home Tool Markup Language"],
                correctAnswer: 0
              },
              {
                question: "Which of these is a JavaScript framework?",
                options: ["React", "Laravel", "Django", "Flask"],
                correctAnswer: 0
              }
            ])
          };
          setQuiz(mockQuiz);
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error('Failed to fetch quiz:', error);
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [id]);

  const handleAnswerChange = (questionIndex, optionIndex) => {
    setAnswers({
      ...answers,
      [questionIndex]: optionIndex
    });
  };

  const handleSubmit = () => {
    if (!user) {
      alert('Please log in to submit the quiz');
      return;
    }

    const questions = JSON.parse(quiz.quizContent);
    let calculatedScore = 0;
    
    questions.forEach((question, index) => {
      if (answers[index] === question.correctAnswer) {
        calculatedScore++;
      }
    });

    setScore(calculatedScore);
    setSubmitted(true);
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

  const questions = JSON.parse(quiz.quizContent);

  return (
    <div className="container">
      <div className="card">
        <div className="card-body">
          <h1>{quiz.quizTitle}</h1>
          <p>{quiz.quizDescription}</p>
          
          {submitted ? (
            <div className="alert alert-success">
              <h3>Quiz Completed!</h3>
              <p>Your score: {score} out of {questions.length}</p>
            </div>
          ) : (
            <>
              {questions.map((question, qIndex) => (
                <div key={qIndex} className="mb-4">
                  <h4>{qIndex + 1}. {question.question}</h4>
                  {question.options.map((option, oIndex) => (
                    <div key={oIndex} className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name={`question-${qIndex}`}
                        id={`question-${qIndex}-option-${oIndex}`}
                        checked={answers[qIndex] === oIndex}
                        onChange={() => handleAnswerChange(qIndex, oIndex)}
                      />
                      <label className="form-check-label" htmlFor={`question-${qIndex}-option-${oIndex}`}>
                        {option}
                      </label>
                    </div>
                  ))}
                </div>
              ))}
              
              <button onClick={handleSubmit} className="btn btn-success">
                Submit Answers
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizDetail;