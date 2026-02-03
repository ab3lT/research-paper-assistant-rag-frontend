/**
 * Dashboard Page - Shows all papers and upload
 */

import { usePapers } from '../hooks/usePapers';
import PaperCard from '../components/PaperCard';
import FileUpload from '../components/FileUpload';

export default function Dashboard() {
  const { papers, loading, error, uploadPaper, deletePaper, pagination, fetchPapers } = usePapers();

  const handleUpload = async (file) => {
    await uploadPaper(file, null);
  };

  const totalPages = Math.ceil(pagination.total / pagination.perPage);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Your Papers</h1>
          <p>Upload and analyze research papers with AI</p>
        </div>
        <div className="dashboard-stats">
          <div className="stat">
            <span className="stat-value">{pagination.total}</span>
            <span className="stat-label">Total Papers</span>
          </div>
          <div className="stat">
            <span className="stat-value">{papers.filter(p => p.is_analyzed).length}</span>
            <span className="stat-label">Analyzed</span>
          </div>
        </div>
      </header>

      <section className="upload-section">
        <h2>Upload New Paper</h2>
        <FileUpload onUpload={handleUpload} />
      </section>

      <section className="papers-section">
        <h2>Recent Papers</h2>
        
        {error && (
          <div className="error-message">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4m0 4h.01" />
            </svg>
            {error}
          </div>
        )}

        {loading ? (
          <div className="papers-loading">
            <div className="spinner" />
            <p>Loading papers...</p>
          </div>
        ) : papers.length === 0 ? (
          <div className="papers-empty">
            <div className="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3>No Papers Yet</h3>
            <p>Upload your first research paper to get started</p>
          </div>
        ) : (
          <>
            <div className="papers-grid">
              {papers.map((paper) => (
                <PaperCard key={paper.id} paper={paper} onDelete={deletePaper} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => fetchPapers(pagination.page - 1, pagination.perPage)}
                  disabled={pagination.page <= 1}
                  className="pagination-btn"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>
                <span className="pagination-info">
                  Page {pagination.page} of {totalPages}
                </span>
                <button
                  onClick={() => fetchPapers(pagination.page + 1, pagination.perPage)}
                  disabled={pagination.page >= totalPages}
                  className="pagination-btn"
                >
                  Next
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
