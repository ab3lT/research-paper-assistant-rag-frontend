/**
 * Paper Detail Page - View analysis and chat about a paper
 */

import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { usePaper, useAnalysis, useChat } from '../hooks/usePapers';
import AnalysisView from '../components/AnalysisView';
import ChatInterface from '../components/ChatInterface';
import api from '../services/api';

export default function PaperDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('analysis');
  
  const { paper, loading: paperLoading, error: paperError } = usePaper(id);
  const { analysis, loading: analysisLoading, analyzing, analyze } = useAnalysis(id);
  const { messages, sending, sendMessage, clearHistory } = useChat(id);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this paper?')) {
      try {
        await api.deletePaper(id);
        navigate('/dashboard');
      } catch (err) {
        console.error('Delete failed:', err);
      }
    }
  };

  if (paperLoading) {
    return (
      <div className="paper-detail-loading">
        <div className="spinner" />
        <p>Loading paper...</p>
      </div>
    );
  }

  if (paperError || !paper) {
    return (
      <div className="paper-detail-error">
        <div className="error-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4m0 4h.01" />
          </svg>
        </div>
        <h2>Paper Not Found</h2>
        <p>{paperError || 'The paper you are looking for does not exist.'}</p>
        <Link to="/dashboard" className="btn btn-primary">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="paper-detail">
      <header className="paper-detail-header">
        <div className="paper-detail-nav">
          <Link to="/dashboard" className="back-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </Link>
        </div>
        
        <div className="paper-detail-title">
          <h1>{paper.title || paper.filename}</h1>
          <div className="paper-detail-meta">
            <span>{paper.num_pages || '?'} pages</span>
            <span>•</span>
            <span>Uploaded {new Date(paper.created_at).toLocaleDateString()}</span>
            {paper.is_analyzed && (
              <>
                <span>•</span>
                <span className="status-analyzed">Analyzed</span>
              </>
            )}
          </div>
        </div>

        <div className="paper-detail-actions">
          <button onClick={handleDelete} className="btn btn-danger">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete
          </button>
        </div>
      </header>

      <div className="paper-detail-tabs">
        <button
          className={`tab ${activeTab === 'analysis' ? 'active' : ''}`}
          onClick={() => setActiveTab('analysis')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
          </svg>
          Analysis
        </button>
        <button
          className={`tab ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Q&A Chat
          {messages.length > 0 && (
            <span className="tab-badge">{messages.length}</span>
          )}
        </button>
      </div>

      <div className="paper-detail-content">
        {activeTab === 'analysis' ? (
          <AnalysisView
            analysis={analysis}
            loading={analysisLoading}
            analyzing={analyzing}
            onAnalyze={analyze}
            isAnalyzed={paper.is_analyzed}
          />
        ) : (
          <ChatInterface
            messages={messages}
            sending={sending}
            onSendMessage={sendMessage}
            onClearHistory={clearHistory}
          />
        )}
      </div>
    </div>
  );
}
