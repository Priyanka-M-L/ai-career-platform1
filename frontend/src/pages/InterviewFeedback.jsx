import React, { useState } from 'react';
import './InterviewFeedback.css';
import VideoRecorder from "../components/VideoRecorder";
import SpeechAnalyticsCard from "../components/SpeechAnalyticsCard";
import EmotionAnalyticsCard from "../components/EmotionAnalyticsCard";

export default function InterviewFeedback() {
  const [formData, setFormData] = useState({
    role: 'Full Stack Developer',
    question: 'Explain SQL vs NoSQL',
    answer:
      'SQL is relational and NoSQL is non-relational. SQL uses tables. Basically, um, you use SQL for transactions.',
    durationSeconds: 45
  });

  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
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
      const health = await fetch('http://127.0.0.1:8000/health');

      if (!health.ok) {
        throw new Error('Backend not running');
      }

      const response = await fetch(
        'http://127.0.0.1:8000/evaluate-answer',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            role: formData.role,
            question: formData.question,
            user_answer: formData.answer,
            ideal_answer:
              'SQL is relational and NoSQL is non-relational. SQL uses structured tables while NoSQL supports flexible schemas.',
            duration_seconds: parseInt(formData.durationSeconds) || 0,
            base64_image: "mock_happy_camera_base64"
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : JSON.stringify(data.detail)
        );
      }

      console.log('Evaluation Response:', data);
      setReport(data);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-container">
      <div className="feedback-wrapper">
        <div style={{ marginBottom: '30px' }}>
          <VideoRecorder />
        </div>

        <header className="fb-header">
          <h1>AI Evaluation Engine 📈</h1>
          <p>Get actionable insights on your interview performance</p>
        </header>

        <div className="fb-content">
          <div className="fb-input-section">
            <h2 className="section-title">Submit Response</h2>

            <form onSubmit={handleEvaluate} className="eval-form">
              <div className="form-group row">
                <div className="flex-1">
                  <label>Role</label>
                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="flex-1">
                  <label>Duration (Seconds)</label>
                  <input
                    type="number"
                    name="durationSeconds"
                    value={formData.durationSeconds}
                    onChange={handleInputChange}
                    required
                    min="1"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Interview Question</label>
                <input
                  type="text"
                  name="question"
                  value={formData.question}
                  onChange={handleInputChange}
                  required
                />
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

              <button
                type="submit"
                className="eval-btn"
                disabled={loading}
              >
                {loading ? 'Evaluating...' : 'Evaluate Answer'}
              </button>
            </form>

            {error && <div className="error-alert">{error}</div>}
          </div>

          <div className="fb-results-section">
            {!report && !loading && (
              <div className="placeholder-state">
                <div className="placeholder-icon">🤖</div>
                <p>
                  Awaiting response data for intelligent transcription and NLP
                  evaluation.
                </p>
              </div>
            )}

            {loading && (
              <div className="loading-state">
                <p>
                  Analyzing syntax, confidence, and answer quality...
                </p>
              </div>
            )}

            {report && (
              <div className="report-dashboard">
                <div className="analysis-card">
                  <h3 style={{ marginBottom: '25px', color: '#1e293b' }}>Evaluation Report</h3>

                  <div style={{ display: 'flex', gap: '20px', marginBottom: '25px' }}>
                    <div style={{ flex: 1, backgroundColor: '#f0f9ff', padding: '20px', borderRadius: '12px', textAlign: 'center', border: '1px solid #bae6fd' }}>
                      <p style={{ margin: 0, fontSize: '14px', color: '#0369a1', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Score</p>
                      <p style={{ margin: '10px 0 0', fontSize: '42px', fontWeight: '900', color: '#0ea5e9' }}>{report.score}</p>
                    </div>

                    <div style={{ flex: 1, backgroundColor: '#fdf4ff', padding: '20px', borderRadius: '12px', textAlign: 'center', border: '1px solid #fbcfe8', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                      <p style={{ margin: 0, fontSize: '14px', color: '#86198f', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>Quality</p>
                      <span style={{ backgroundColor: '#d946ef', color: 'white', padding: '8px 16px', borderRadius: '20px', fontSize: '18px', fontWeight: 'bold', boxShadow: '0 4px 6px -1px rgba(217, 70, 239, 0.2)' }}>
                        {report.quality || 'N/A'}
                      </span>
                    </div>
                  </div>

                  <div style={{ backgroundColor: '#f8fafc', padding: '25px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                    <h4 style={{ margin: '0 0 15px', color: '#334155', fontSize: '18px' }}>Feedback</h4>
                    {Array.isArray(report.feedback) ? (
                      <ul style={{ margin: 0, paddingLeft: '20px', color: '#475569', lineHeight: '1.6' }}>
                        {report.feedback.map((item, index) => (
                          <li key={index} style={{ marginBottom: '8px' }}>
                            {typeof item === 'object' ? JSON.stringify(item) : item}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p style={{ margin: 0, color: '#475569', lineHeight: '1.7', fontSize: '15px' }}>
                        {typeof report.feedback === 'string' ? report.feedback : JSON.stringify(report.feedback)}
                      </p>
                    )}
                  </div>
                </div>
                {report.speech_analysis && (
                  <SpeechAnalyticsCard data={report.speech_analysis} />
                )}
                {report.emotion_analysis && (
                  <EmotionAnalyticsCard data={report.emotion_analysis} />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}