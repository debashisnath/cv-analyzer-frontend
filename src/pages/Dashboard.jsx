import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { cvAPI } from '../services/api';

const Dashboard = () => {
  const [cvs, setCvs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCVs();
  }, [page]);

  const fetchCVs = async () => {
    try {
      setLoading(true);
      const response = await cvAPI.getCVHistory(page, 10);
      setCvs(response.data.cvs);
      setTotalPages(Math.ceil(response.data.total / response.data.page_size));
    } catch (err) {
      setError('Failed to load CV history');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      setError('Please upload a PDF or DOCX file');
      return;
    }

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    setError('');
    setSuccess('');
    setUploading(true);

    try {
      const response = await cvAPI.uploadCV(file);
      setSuccess('CV uploaded successfully!');
      fetchCVs(); // Refresh the list
      e.target.value = ''; // Reset file input
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to upload CV');
    } finally {
      setUploading(false);
    }
  };

  const handleViewAnalysis = (cvId) => {
    navigate(`/analysis/${cvId}`);
  };

  const handleDeleteCV = async (cvId) => {
    if (!window.confirm('Are you sure you want to delete this CV?')) return;

    try {
      await cvAPI.deleteCV(cvId);
      setSuccess('CV deleted successfully');
      fetchCVs();
    } catch (err) {
      setError('Failed to delete CV');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { class: 'status-completed', text: 'Completed' },
      processing: { class: 'status-processing', text: 'Processing' },
      uploaded: { class: 'status-uploaded', text: 'Uploaded' },
      failed: { class: 'status-failed', text: 'Failed' },
    };
    const config = statusConfig[status] || statusConfig.uploaded;
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">📄</span>
            <h1>CV Analyzer</h1>
          </div>
          <button onClick={handleLogout} className="btn btn-secondary">
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-container">
          <section className="upload-section">
            <div className="upload-card">
              <h2>Upload Your CV</h2>
              <p>Upload a PDF or DOCX file to get instant analysis</p>

              {error && (
                <div className="error-message">
                  <span>⚠️</span>
                  {error}
                </div>
              )}

              {success && (
                <div className="success-message">
                  <span>✓</span>
                  {success}
                </div>
              )}

              <div className="upload-area">
                <input
                  type="file"
                  id="cv-upload"
                  accept=".pdf,.docx"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  style={{ display: 'none' }}
                />
                <label htmlFor="cv-upload" className="upload-label">
                  {uploading ? (
                    <>
                      <span className="spinner"></span>
                      <span>Uploading...</span>
                    </>
                  ) : (
                    <>
                      <span className="upload-icon">📤</span>
                      <span>Click to upload or drag and drop</span>
                      <span className="upload-hint">PDF or DOCX (max 10MB)</span>
                    </>
                  )}
                </label>
              </div>
            </div>
          </section>

          <section className="history-section">
            <div className="section-header">
              <h2>Your CVs</h2>
              <span className="cv-count">{cvs.length} CV(s)</span>
            </div>

            {loading ? (
              <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading your CVs...</p>
              </div>
            ) : cvs.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">📭</span>
                <h3>No CVs uploaded yet</h3>
                <p>Upload your first CV to get started with analysis</p>
              </div>
            ) : (
              <>
                <div className="cv-grid">
                  {cvs.map((cv) => (
                    <div key={cv.id} className="cv-card">
                      <div className="cv-card-header">
                        <div className="cv-icon">📄</div>
                        <div className="cv-info">
                          <h3 className="cv-filename">{cv.original_filename}</h3>
                          <p className="cv-meta">
                            {formatFileSize(cv.file_size)} • {formatDate(cv.uploaded_at)}
                          </p>
                        </div>
                      </div>

                      <div className="cv-card-body">
                        {getStatusBadge(cv.status)}
                      </div>

                      <div className="cv-card-footer">
                        {cv.has_analysis && cv.status === 'completed' ? (
                          <button
                            onClick={() => handleViewAnalysis(cv.id)}
                            className="btn btn-primary btn-sm"
                          >
                            View Analysis
                          </button>
                        ) : cv.status === 'processing' ? (
                          <button className="btn btn-secondary btn-sm" disabled>
                            Processing...
                          </button>
                        ) : (
                          <button className="btn btn-secondary btn-sm" disabled>
                            No Analysis
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteCV(cv.id)}
                          className="btn btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className="pagination">
                    <button
                      onClick={() => setPage(page - 1)}
                      disabled={page === 1}
                      className="btn btn-secondary btn-sm"
                    >
                      Previous
                    </button>
                    <span className="page-info">
                      Page {page} of {totalPages}
                    </span>
                    <button
                      onClick={() => setPage(page + 1)}
                      disabled={page === totalPages}
                      className="btn btn-secondary btn-sm"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

// Made with Bob
