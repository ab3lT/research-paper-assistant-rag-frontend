/**
 * usePapers Hook - Manages papers data fetching and state
 */

import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export function usePapers() {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    perPage: 10,
    total: 0,
  });

  const fetchPapers = useCallback(async (page = 1, perPage = 10) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.getPapers(page, perPage);
      setPapers(response.papers);
      setPagination({
        page: response.page,
        perPage: response.per_page,
        total: response.total,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPapers();
  }, [fetchPapers]);

  const uploadPaper = async (file, title) => {
    try {
      const newPaper = await api.uploadPaper(file, title);
      setPapers(prev => [newPaper, ...prev]);
      return newPaper;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deletePaper = async (paperId) => {
    try {
      await api.deletePaper(paperId);
      setPapers(prev => prev.filter(p => p.id !== paperId));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const refreshPapers = () => fetchPapers(pagination.page, pagination.perPage);

  return {
    papers,
    loading,
    error,
    pagination,
    fetchPapers,
    uploadPaper,
    deletePaper,
    refreshPapers,
  };
}

export function usePaper(paperId) {
  const [paper, setPaper] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPaper = useCallback(async () => {
    if (!paperId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await api.getPaper(paperId);
      setPaper(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [paperId]);

  useEffect(() => {
    fetchPaper();
  }, [fetchPaper]);

  return { paper, loading, error, refresh: fetchPaper };
}

export function useAnalysis(paperId) {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  const fetchAnalysis = useCallback(async () => {
    if (!paperId) return;
    setLoading(true);
    setError(null);
    try {
      const data = await api.getAnalysis(paperId);
      setAnalysis(data);
    } catch (err) {
      if (!err.message.includes('not analyzed')) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, [paperId]);

  useEffect(() => {
    fetchAnalysis();
  }, [fetchAnalysis]);

  const analyze = async (regenerate = false) => {
    setAnalyzing(true);
    setError(null);
    try {
      const data = await api.analyzePaper(paperId, regenerate);
      setAnalysis(data);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setAnalyzing(false);
    }
  };

  return { analysis, loading, analyzing, error, analyze, refresh: fetchAnalysis };
}

export function useChat(paperId) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  const fetchHistory = useCallback(async () => {
    if (!paperId) return;
    setLoading(true);
    try {
      const data = await api.getChatHistory(paperId);
      setMessages(data.messages || []);
    } catch (err) {
      console.error('Failed to load chat history:', err);
    } finally {
      setLoading(false);
    }
  }, [paperId]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const sendMessage = async (content) => {
    setSending(true);
    setError(null);
    
    // Add user message optimistically
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content,
      created_at: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMessage]);

    try {
      const response = await api.sendChatMessage(paperId, content);
      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: response.message,
        sources: response.sources,
        created_at: new Date().toISOString(),
      };
      setMessages(prev => [...prev, assistantMessage]);
      return response;
    } catch (err) {
      setError(err.message);
      // Remove optimistic message on error
      setMessages(prev => prev.filter(m => m.id !== userMessage.id));
      throw err;
    } finally {
      setSending(false);
    }
  };

  const clearHistory = async () => {
    try {
      await api.clearChatHistory(paperId);
      setMessages([]);
    } catch (err) {
      setError(err.message);
    }
  };

  return { messages, loading, sending, error, sendMessage, clearHistory };
}
