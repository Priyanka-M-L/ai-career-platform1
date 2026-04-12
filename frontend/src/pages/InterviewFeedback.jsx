import React, { useState } from 'react';
import './InterviewFeedback.css';
import VideoRecorder from "../components/VideoRecorder";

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
      // Directly store the API evaluation object as 'report' state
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

        {/* ✅ ADDED VIDEO RECORDER HERE */}
        <div style={{ marginBottom: "30px" }}>
          <VideoRecorder />
        </div>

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
            {report === null && !loading && (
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

            {report !== null && (
              <div className="report-dashboard">
                <div className="analysis-card mt-4 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
                  <div>
                    <h3>Score: {report?.score}</h3>
                    <p>Confidence: {report?.confidence}</p>
                    <p>Keyword Match: {report?.keyword_match_score}</p>
                    <p>Filler Words: {report?.filler_word_count}</p>
                    <p>Pauses: {report?.pause_count}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Feedback:</h4>

                    {Array.isArray(report?.feedback) ? (
                      <ul>
                        {report.feedback.map((item, index) => (
                          <li key={index} className="mb-1 text-gray-700 list-disc ml-4">
                            {typeof item === "object"
                              ? Object.values(item).join(" ")
                              : item}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-700">
                        {typeof report?.feedback === "object"
                          ? JSON.stringify(report.feedback, null, 2)
                          : report?.feedback}
                      </p>
                    )}
                  </div>


                  {/* Debug block for raw object analysis */}
                  <pre className="mt-4 p-2 bg-gray-50 text-xs text-gray-500 rounded whitespace-pre-wrap word-break">
                    {JSON.stringify(report, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}