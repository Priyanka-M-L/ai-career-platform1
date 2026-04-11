import React, { useState, useRef } from 'react';
import './ResumeUpload.css';

const ResumeUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isUploading, setIsUploading] = useState(false);
  const [extractedData, setExtractedData] = useState(null); // Storage for ATS results
  const fileInputRef = useRef(null);

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    validateAndSetFile(selectedFile);
  };

  const validateAndSetFile = (selectedFile) => {
    setMessage({ type: '', text: '' });
    setExtractedData(null); // Reset layout when new file picked

    if (!selectedFile) {
        setFile(null);
        return;
    }

    const fileExt = selectedFile.name.split('.').pop().toLowerCase();
    if (fileExt !== 'pdf' && fileExt !== 'docx') {
      setMessage({ type: 'error', text: 'Invalid file format. Only .pdf and .docx are allowed.' });
      setFile(null);
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setMessage({ type: 'error', text: 'File exceeds 10MB limit.' });
      setFile(null);
      return;
    }

    if (selectedFile.size === 0) {
      setMessage({ type: 'error', text: 'Cannot upload an empty file.' });
      setFile(null);
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsUploading(true);
    setMessage({ type: '', text: '' });
    setExtractedData(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      // Connect to the local FastAPI Backend Process handling ATS 
      const response = await fetch('http://localhost:8000/upload-resume', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setMessage({ type: 'success', text: `Upload and analysis successful!` });
        if (data.data) {
           setExtractedData(data.data);
        }
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      } else {
        setMessage({ type: 'error', text: data.detail || 'Upload or analysis failed.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Upload interrupted or network error occurred. Is FastAPI active on port 8000?' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="resume-upload-container">
      <div className={`layout-grid ${extractedData ? 'two-columns' : 'centered'}`}>
      
        <div className="upload-card">
          <div className="upload-header">
             <h2 className="upload-title">AI Career Intelligence</h2>
             <p className="upload-subtitle">Upload your resume for ATS Skill Extraction</p>
          </div>
          
          <div 
            className={`drop-zone ${file ? 'has-file' : ''}`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.docx"
              className="file-input-hidden"
            />
            
            <div className="drop-content">
              <div className="upload-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 16V8M12 8L8 12M12 8L16 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M3 16V18C3 19.1046 3.89543 20 5 20H19C20.1046 20 21 19.1046 21 18V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              {file ? (
                <p className="file-name">{file.name}</p>
              ) : (
                  <p className="drop-text">
                    <span className="upload-link">Click to upload</span> or drag and drop<br/>
                    <span className="file-hint">PDF or DOCX (max. 10MB)</span>
                  </p>
              )}
            </div>
          </div>

          {message.text && (
            <div className={`notification ${message.type}`}>
              <span className="notification-icon">{message.type === 'error' ? '⚠️' : '✅'}</span>
              <span className="notification-text">{message.text}</span>
            </div>
          )}

          <button 
            className="upload-btn" 
            onClick={handleUpload}
            disabled={!file || isUploading}
          >
            {isUploading ? (
              <span className="loading-state">
                <svg className="spinner" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeDasharray="32" strokeLinecap="round"/>
                </svg>
                Analyzing ATS Content...
              </span>
            ) : 'Upload & Extract Details'}
          </button>
        </div>

        {/* ATS Data Preview Panel */}
        {extractedData && (
          <div className="preview-card">
            <h3 className="preview-title">Extracted Profile</h3>
            
            <div className="data-group">
                <h4 className="data-label">Experience Level</h4>
                <p className="data-value highlight">{extractedData.experience}</p>
            </div>
            
            <div className="data-group">
                <h4 className="data-label">Education</h4>
                <p className="data-value">{extractedData.education}</p>
            </div>

            <div className="data-group">
                <h4 className="data-label">Technical Skills</h4>
                <div className="badge-container">
                    {extractedData.skills?.length > 0 ? (
                        extractedData.skills.map((skill, index) => (
                            <span key={index} className="badge primary">{skill}</span>
                        ))
                    ) : (
                        <span className="empty-text">No technical skills detected</span>
                    )}
                </div>
            </div>

            <div className="data-group">
                <h4 className="data-label">Projects Detected</h4>
                <ul className="project-list">
                    {extractedData.projects?.length > 0 ? (
                        extractedData.projects.map((proj, idx) => (
                            <li key={idx}>🔸 {proj}</li>
                        ))
                    ) : (
                        <span className="empty-text">No distinct project titles detected</span>
                    )}
                </ul>
            </div>

            <div className="data-group borderless">
                <h4 className="data-label">Extracted Keywords</h4>
                <div className="badge-container">
                    {extractedData.keywords?.length > 0 ? (
                        extractedData.keywords.map((kw, i) => (
                            <span key={i} className="badge secondary">{kw}</span>
                        ))
                    ) : (
                        <span className="empty-text">None</span>
                    )}
                </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default ResumeUpload;
