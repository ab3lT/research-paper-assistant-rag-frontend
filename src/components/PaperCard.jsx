/**
 * Paper Card Component - Displays a paper in the list
 */

import { Link } from 'react-router-dom';

export default function PaperCard({ paper, onDelete }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this paper?')) {
      onDelete(paper.id);
    }
  };

  return (
    <Link to={`/paper/${paper.id}`} className="paper-card">
      <div className="paper-card-header">
        <div className="paper-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <button onClick={handleDelete} className="paper-delete" title="Delete paper">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
      
      <h3 className="paper-title">{paper.title || paper.filename}</h3>
      
      <div className="paper-meta">
        <span className="paper-date">{formatDate(paper.created_at)}</span>
        {paper.num_pages && (
          <span className="paper-pages">{paper.num_pages} pages</span>
        )}
      </div>
      
      <div className="paper-status">
        {paper.is_analyzed ? (
          <span className="status-badge analyzed">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 13l4 4L19 7" />
            </svg>
            Analyzed
          </span>
        ) : (
          <span className="status-badge pending">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
            </svg>
            Pending Analysis
          </span>
        )}
      </div>
    </Link>
  );
}
