import React, { useState, useEffect } from 'react';
import './InterviewScreen.css';

export default function InterviewScreen() {
  const [setup, setSetup] = useState({
    role: 'Full Stack Developer',
    difficulty: 'medium',
    questionCount: 5
  });

  const [phase, setPhase] = useState('setup'); // setup, loading, interview, finished
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState('');

  // Timer state
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (timerActive && phase === 'interview') {
      interval = setInterval(() => {
        setTimeLeft(t => t + 1);
      }, 1000);
    } else if (!timerActive && timeLeft !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerActive, phase]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const startInterview = async (e) => {
    e.preventDefault();
    setPhase('loading');
    setError('');

    try {
      const response = await fetch('http://localhost:8000/generate-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: setup.role,
          difficulty: setup.difficulty,
          question_count: parseInt(setup.questionCount)
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to generate interview.');
      }

      const data = await response.json();
      setQuestions(data.questions);
      setCurrentIndex(0);
      setTimeLeft(0);
      setPhase('interview');
      setTimerActive(true);
    } catch (err) {
      setError(err.message);
      setPhase('setup');
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setPhase('finished');
      setTimerActive(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const restart = () => {
    setPhase('setup');
    setQuestions([]);
    setCurrentIndex(0);
    setTimeLeft(0);
    setTimerActive(false);
  };

  return (
    <div className="interview-container">
      <div className="interview-wrapper">
        <header className="int-header">
          <h1>AI Interview Simulator <span className="mic-icon">🎙️</span></h1>
          <p>Practice role-specific questions curated just for your profile</p>
        </header>

        {phase === 'setup' && (
          <div className="int-setup-card">
            <h2>Configure Your Interview</h2>
            <form onSubmit={startInterview}>
              <div className="form-group">
                <label>Target Role</label>
                <input 
                  type="text" 
                  value={setup.role} 
                  onChange={(e) => setSetup({...setup, role: e.target.value})} 
                  placeholder="e.g. Data Scientist" 
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label>Difficulty</label>
                  <select 
                    value={setup.difficulty} 
                    onChange={(e) => setSetup({...setup, difficulty: e.target.value})}
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                
                <div className="form-group flex-1">
                  <label>Question Count</label>
                  <input 
                    type="number" 
                    value={setup.questionCount} 
                    onChange={(e) => setSetup({...setup, questionCount: e.target.value})} 
                    min="1" 
                    max="20"
                    required
                  />
                </div>
              </div>

              <button type="submit" className="primary-btn">Generate Interview</button>
              {error && <div className="error-box">{error}</div>}
            </form>
          </div>
        )}

        {phase === 'loading' && (
          <div className="int-loading">
            <div className="loader-ring"></div>
            <h3>Generating your curated question set...</h3>
          </div>
        )}

        {phase === 'interview' && questions.length > 0 && (
          <div className="int-session">
            <div className="session-header">
              <div className="progress-info">
                Question {currentIndex + 1} of {questions.length}
              </div>
              <div className="timer-display">
                ⏱️ {formatTime(timeLeft)}
              </div>
            </div>

            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${((currentIndex) / questions.length) * 100}%` }}
              ></div>
            </div>

            <div className="question-card">
              <div className="card-badges">
                <span className={`badge diff-badge ${questions[currentIndex].difficulty}`}>
                  {questions[currentIndex].difficulty}
                </span>
                <span className={`badge type-badge ${questions[currentIndex].type}`}>
                  {questions[currentIndex].type}
                </span>
              </div>
              
              <h2 className="question-text">
                {questions[currentIndex].question}
              </h2>
            </div>

            <div className="session-controls">
              <button 
                className="secondary-btn" 
                onClick={handlePrev} 
                disabled={currentIndex === 0}
              >
                Previous
              </button>
              <button 
                className="primary-btn" 
                onClick={handleNext}
              >
                {currentIndex === questions.length - 1 ? 'Finish Interview' : 'Next Question'}
              </button>
            </div>
          </div>
        )}

        {phase === 'finished' && (
          <div className="int-finished">
            <div className="success-icon">🎉</div>
            <h2>Interview Complete!</h2>
            <p>You completed {questions.length} questions in {formatTime(timeLeft)}.</p>
            <button className="primary-btn mt-4" onClick={restart}>Start New Session</button>
          </div>
        )}
      </div>
    </div>
  );
}
