/**
 * Analysis View Component - Displays paper analysis results
 */

export default function AnalysisView({ analysis, loading, analyzing, onAnalyze, isAnalyzed }) {
  if (loading) {
    return (
      <div className="analysis-loading">
        <div className="spinner" />
        <p>Loading analysis...</p>
      </div>
    );
  }

  if (!isAnalyzed || !analysis) {
    return (
      <div className="analysis-empty">
        <div className="analysis-empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <h3>Paper Not Analyzed</h3>
        <p>Generate an AI-powered analysis to extract key insights from this paper.</p>
        <button 
          onClick={() => onAnalyze(false)} 
          disabled={analyzing}
          className="btn btn-primary"
        >
          {analyzing ? (
            <>
              <div className="btn-spinner" />
              Analyzing...
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Analyze Paper
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="analysis-view">
      <div className="analysis-header">
        <h2>Paper Analysis</h2>
        <button 
          onClick={() => onAnalyze(true)} 
          disabled={analyzing}
          className="btn btn-secondary"
        >
          {analyzing ? 'Re-analyzing...' : 'Regenerate'}
        </button>
      </div>

      <section className="analysis-section">
        <h3>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h7" />
          </svg>
          Summary
        </h3>
        <p className="analysis-content">{analysis.summary}</p>
      </section>

      <section className="analysis-section">
        <h3>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Key Contributions
        </h3>
        <ul className="contributions-list">
          {analysis.key_contributions?.map((contribution, index) => (
            <li key={index}>{contribution}</li>
          ))}
        </ul>
      </section>

      <section className="analysis-section">
        <h3>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
          Methodology
        </h3>
        <p className="analysis-content">{analysis.methodology}</p>
      </section>

      <section className="analysis-section">
        <h3>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          Limitations
        </h3>
        <p className="analysis-content">{analysis.limitations}</p>
      </section>

      {analysis.processing_time && (
        <div className="analysis-meta">
          Analysis completed in {analysis.processing_time.toFixed(2)}s
        </div>
      )}
    </div>
  );
}
