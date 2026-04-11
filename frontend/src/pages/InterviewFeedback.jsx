import React, { useState } from 'react';
import './InterviewFeedback.css';

export default function InterviewFeedback() {
  const [formData, setFormData] = useState({
    role: 'Full Stack Developer',
    question: 'Explain SQL vs NoSQL',
    answer: 'SQL is relational and NoSQL is non-relational. SQL uses tables. Basically, um, you use SQL for transactions.',
    durationSeconds: 45
  });

  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleEvaluate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setReport(null);

    if (!formData.answer.trim()) {
      setError('Please provide an answer to evaluate.');
      setLoading(false);
      return;
    }

    try {
      // Health check first
      try {
        const health = await fetch('http://127.0.0.1:8000/health');
        if (!health.ok) throw new Error();
      } catch (e) {
        throw new Error('Backend not running');
      }

      const response = await fetch('http://127.0.0.1:8000/evaluate-answer', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          role: formData.role,
          question: formData.question,
          answer: formData.answer,
          duration_seconds: parseInt(formData.durationSeconds) || 0
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.detail || 'Evaluation failed.');
      }

      const data = await response.json();
      setReport(data);
    } catch (err) {
      if (err.message === 'Failed to fetch') {
        setError('Backend unavailable / Network error. Please ensure the server is running on port 8000.');
      } else if (err.message.includes('Validation')) {
        setError('Validation failed: ' + err.message);
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#4ade80'; // green
    if (score >= 50) return '#facc15'; // yellow
    return '#f87171'; // red
  };

  return (
    <div className="feedback-container">
      <div className="feedback-wrapper">
        <header className="fb-header">
          <h1>AI Evaluation Engine <span className="chart-icon">📈</span></h1>
          <p>Get actionable insights on your interview performance</p>
        </header>

        <div className="fb-content">
          <div className="fb-input-section">
            <h2 className="section-title">Submit Response</h2>
            <form onSubmit={handleEvaluate} className="eval-form">
              <div className="form-group row">
                <div className="flex-1">
                  <label>Role</label>
                  <input type="text" name="role" value={formData.role} onChange={handleInputChange} required />
                </div>
                <div className="flex-1">
                  <label>Duration (Seconds)</label>
                  <input type="number" name="durationSeconds" value={formData.durationSeconds} onChange={handleInputChange} required min="1" />
                </div>
              </div>

              <div className="form-group">
                <label>Interview Question</label>
                <input type="text" name="question" value={formData.question} onChange={handleInputChange} required />
              </div>

              <div className="form-group">
                <label>Your Recorded Answer</label>
                <textarea 
                  name="answer" 
                  value={formData.answer} 
                  onChange={handleInputChange} 
                  rows="4" 
                  required
                ></textarea>
              </div>

              <button type="submit" className="eval-btn" disabled={loading}>
                {loading ? <span className="btn-spinner"></span> : 'Evaluate Answer'}
              </button>
            </form>

            {error && <div className="error-alert">{error}</div>}
          </div>

          <div className="fb-results-section">
            {!report && !loading && (
              <div className="placeholder-state">
                <div className="placeholder-icon">🤖</div>
                <p>Awaiting response data for intelligent transcription and NLP evaluation.</p>
              </div>
            )}

            {loading && (
              <div className="loading-state">
                <div className="scan-line"></div>
                <p>Analyzing syntax, measuring confidence, and scoring heuristics...</p>
              </div>
            )}

            {report && (
              <div className="report-dashboard">
                <div className="score-hero">
                  <div className="score-circle">
                    <svg viewBox="0 0 36 36" className="circular-chart">
                      <path className="circle-bg"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className="circle"
                        strokeDasharray={`${report.score}, 100`}
                        stroke={getScoreColor(report.score)}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    </svg>
                    <div className="percentage">{report.score}%</div>
                  </div>
                  <div className="hero-text">
                    <h3>Overall Quality</h3>
                    <p>Based on keywords, fluency, and completeness.</p>
                  </div>
                </div>

                <div className="metrics-grid">
                  <div className="metric-card">
                    <span className="m-label">Confidence</span>
                    <span className="m-value" style={{color: getScoreColor(report.confidence)}}>{report.confidence}%</span>
                  </div>
                  <div className="metric-card">
                    <span className="m-label">Keyword Match</span>
                    <span className="m-value" style={{color: getScoreColor(report.keyword_match_score)}}>{report.keyword_match_score}%</span>
                  </div>
                  <div className="metric-card">
                    <span className="m-label">Filler Words</span>
                    <span className="m-value">{report.filler_word_count}</span>
                  </div>
                  <div className="metric-card">
                    <span className="m-label">Pauses Detected</span>
                    <span className="m-value">{report.pause_count}</span>
                  </div>
                </div>

                <div className="analysis-card mt-4">
                  <h3>Sentiment Analysis</h3>
                  <div className={`sentiment-badge ${report.sentiment}`}>{report.sentiment}</div>
                </div>

                <div className="analysis-card feedback-list mt-4">
                  <h3>Intelligent Feedback</h3>
                  <ul>
                    {report.feedback.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
