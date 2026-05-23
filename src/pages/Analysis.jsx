import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { cvAPI } from '../services/api';

const Analysis = () => {
  const { cvId } = useParams();
  const navigate = useNavigate();
  const [cvData, setCvData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnalysis();
  }, [cvId]);

  const fetchAnalysis = async () => {
    try {
      setLoading(true);
      const response = await cvAPI.getCVDetails(cvId);
      setCvData(response.data);
      setAnalysis(response.data.analysis);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to load analysis');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="analysis-page">
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading analysis...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="analysis-page">
        <div className="error-container">
          <span className="error-icon">⚠️</span>
          <h2>Error Loading Analysis</h2>
          <p>{error}</p>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="analysis-page">
        <div className="error-container">
          <span className="error-icon">📭</span>
          <h2>No Analysis Available</h2>
          <p>This CV hasn't been analyzed yet or the analysis is still processing.</p>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="analysis-page">
      <header className="analysis-header">
        <button onClick={() => navigate('/dashboard')} className="btn btn-secondary">
          ← Back to Dashboard
        </button>
        <h1>CV Analysis</h1>
      </header>

      <div className="analysis-container">
        <div className="cv-info-card">
          <div className="cv-info-header">
            <span className="cv-icon-large">📄</span>
            <div>
              <h2>{cvData.original_filename}</h2>
              <p className="cv-meta">
                Uploaded: {new Date(cvData.uploaded_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>

        <div className="analysis-grid">
          {/* Summary Section */}
          <div className="analysis-card full-width">
            <div className="card-header">
              <span className="card-icon">📝</span>
              <h3>Summary</h3>
            </div>
            <div className="card-content">
              <p className="summary-text">{analysis.summary}</p>
            </div>
          </div>

          {/* Experience Section */}
          <div className="analysis-card">
            <div className="card-header">
              <span className="card-icon">💼</span>
              <h3>Experience</h3>
            </div>
            <div className="card-content">
              <div className="experience-badge">
                <span className="experience-number">{analysis.experience_years}</span>
                <span className="experience-label">Years</span>
              </div>
            </div>
          </div>

          {/* Key Skills Section */}
          <div className="analysis-card">
            <div className="card-header">
              <span className="card-icon">🎯</span>
              <h3>Key Skills</h3>
            </div>
            <div className="card-content">
              <div className="skills-container">
                {analysis.key_skills && analysis.key_skills.length > 0 ? (
                  analysis.key_skills.map((skill, index) => (
                    <span key={index} className="skill-tag">
                      {skill}
                    </span>
                  ))
                ) : (
                  <p className="no-data">No skills identified</p>
                )}
              </div>
            </div>
          </div>

          {/* Education Section */}
          <div className="analysis-card">
            <div className="card-header">
              <span className="card-icon">🎓</span>
              <h3>Education</h3>
            </div>
            <div className="card-content">
              {analysis.education && analysis.education.length > 0 ? (
                <ul className="education-list">
                  {analysis.education.map((edu, index) => (
                    <li key={index} className="education-item">
                      {edu.degree}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="no-data">No education information found</p>
              )}
            </div>
          </div>

          {/* Strengths Section */}
          <div className="analysis-card">
            <div className="card-header">
              <span className="card-icon">💪</span>
              <h3>Strengths</h3>
            </div>
            <div className="card-content">
              {analysis.strengths && analysis.strengths.length > 0 ? (
                <ul className="strengths-list">
                  {analysis.strengths.map((strength, index) => (
                    <li key={index} className="strength-item">
                      <span className="checkmark">✓</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="no-data">No strengths identified</p>
              )}
            </div>
          </div>

          {/* Recommendations Section */}
          <div className="analysis-card full-width">
            <div className="card-header">
              <span className="card-icon">💡</span>
              <h3>Recommendations</h3>
            </div>
            <div className="card-content">
              {analysis.recommendations && analysis.recommendations.length > 0 ? (
                <ul className="recommendations-list">
                  {analysis.recommendations.map((rec, index) => (
                    <li key={index} className="recommendation-item">
                      <span className="bullet">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="no-data">No recommendations available</p>
              )}
            </div>
          </div>
        </div>

        <div className="analysis-footer">
          <p className="analyzed-date">
            Analyzed on {new Date(analysis.analyzed_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analysis;

// Made with Bob
