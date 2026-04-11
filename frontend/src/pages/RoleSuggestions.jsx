import React, { useState } from 'react';
import './RoleSuggestions.css';

export default function RoleSuggestions() {
  const [profile, setProfile] = useState({
    skills: '',
    projects: '',
    experience: '',
    education: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const handleMatch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    // Convert string inputs to arrays
    const skillsArray = profile.skills.split(',').map(s => s.trim()).filter(s => s !== '');
    const projectsArray = profile.projects.split(',').map(s => s.trim()).filter(s => s !== '');

    if (skillsArray.length === 0) {
      setError('Please enter at least one skill to match a role.');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:8000/match-role', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          skills: skillsArray,
          projects: projectsArray,
          experience: profile.experience,
          education: profile.education
        })
      });

      if (!response.ok) {
        throw new Error('Failed to match roles. Please check the backend.');
      }

      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="role-suggestions-container">
      <div className="role-suggestions-wrapper">
        <header className="rs-header">
          <h1>AI Role Matcher <span className="magic-sparkle">✨</span></h1>
          <p>Discover your ideal career path based on your resume data</p>
        </header>

        <div className="rs-content">
          <div className="rs-form-section">
            <form onSubmit={handleMatch}>
              <div className="form-group">
                <label>Skills (comma separated)</label>
                <textarea 
                  name="skills" 
                  value={profile.skills} 
                  onChange={handleInputChange} 
                  placeholder="e.g. React, Java, SQL, AI, Python"
                  rows="3"
                ></textarea>
              </div>

              <div className="form-group">
                <label>Projects (comma separated)</label>
                <input 
                  type="text" 
                  name="projects" 
                  value={profile.projects} 
                  onChange={handleInputChange} 
                  placeholder="e.g. Mock Interview System" 
                />
              </div>

              <div className="form-group-row">
                <div className="form-group">
                  <label>Experience</label>
                  <input 
                    type="text" 
                    name="experience" 
                    value={profile.experience} 
                    onChange={handleInputChange} 
                    placeholder="e.g. Fresher, 2 years" 
                  />
                </div>
                
                <div className="form-group">
                  <label>Education</label>
                  <input 
                    type="text" 
                    name="education" 
                    value={profile.education} 
                    onChange={handleInputChange} 
                    placeholder="e.g. B.E, M.Sc" 
                  />
                </div>
              </div>

              <button type="submit" className="match-btn" disabled={loading}>
                {loading ? <span className="spinner"></span> : 'Analyze Profile'}
              </button>
            </form>

            {error && <div className="error-message">{error}</div>}
          </div>

          <div className="rs-results-section">
            {loading ? (
              <div className="loading-state">
                <div className="pulse-circle"></div>
                <p>Analyzing skills and mapping career paths...</p>
              </div>
            ) : results && results.roles ? (
              results.roles.length > 0 ? (
                <div className="roles-list">
                  <h2>Recommended Roles for You</h2>
                  {results.roles.map((role, index) => (
                    <div key={index} className={`role-card ${index === 0 ? 'top-match' : ''}`}>
                      {index === 0 && <div className="top-badge">Best Match</div>}
                      <div className="role-info">
                        <h3>{role.name}</h3>
                        <div className="role-domain-badge">{role.domain}</div>
                        <div className="confidence-meter">
                          <div className="meter-label">Confidence Score</div>
                          <div className="meter-bar-container">
                            <div 
                              className="meter-bar" 
                              style={{ width: `${Math.min(100, role.score * 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="role-score-value">
                        {Math.round(role.score * 100)}%
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">🤷</div>
                  <h3>No specific roles found</h3>
                  <p>Try adding more technical skills to get better career matches.</p>
                </div>
              )
            ) : (
              <div className="initial-state">
                <div className="initial-graphic">
                  <div className="nodes">
                    <span className="node html"></span>
                    <span className="node css"></span>
                    <span className="node js"></span>
                  </div>
                  <div className="target-node"></div>
                </div>
                <p>Enter your profile details to see AI-driven career recommendations.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
