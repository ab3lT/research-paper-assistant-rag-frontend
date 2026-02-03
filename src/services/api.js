/**
 * API Service - Handles all HTTP requests to the backend
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

class ApiService {
  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  getToken() {
    return localStorage.getItem('access_token');
  }

  setToken(token) {
    localStorage.setItem('access_token', token);
  }

  removeToken() {
    localStorage.removeItem('access_token');
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const token = this.getToken();

    const config = {
      ...options,
      headers: {
        ...options.headers,
      },
    };

    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    if (!(options.body instanceof FormData)) {
      config.headers['Content-Type'] = 'application/json';
    }

    try {
      const response = await fetch(url, config);
      
      if (response.status === 401) {
        this.removeToken();
        window.location.href = '/login';
        throw new Error('Unauthorized');
      }

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Request failed');
      }

      if (response.status === 204) {
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Auth endpoints
  async register(email, username, password) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, username, password }),
    });
  }

  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  // Paper endpoints
  async uploadPaper(file, title = null) {
    const formData = new FormData();
    formData.append('file', file);
    if (title) {
      formData.append('title', title);
    }

    return this.request('/papers/upload', {
      method: 'POST',
      body: formData,
    });
  }

  async getPapers(page = 1, perPage = 10) {
    return this.request(`/papers?page=${page}&per_page=${perPage}`);
  }

  async getPaper(paperId) {
    return this.request(`/papers/${paperId}`);
  }

  async deletePaper(paperId) {
    return this.request(`/papers/${paperId}`, {
      method: 'DELETE',
    });
  }

  // Analysis endpoints
  async analyzePaper(paperId, regenerate = false) {
    return this.request(`/analysis/${paperId}/analyze`, {
      method: 'POST',
      body: JSON.stringify({ regenerate }),
    });
  }

  async getAnalysis(paperId) {
    return this.request(`/analysis/${paperId}`);
  }

  // Chat endpoints
  async sendChatMessage(paperId, message) {
    return this.request(`/chat/${paperId}`, {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  }

  async getChatHistory(paperId) {
    return this.request(`/chat/${paperId}/history`);
  }

  async clearChatHistory(paperId) {
    return this.request(`/chat/${paperId}/history`, {
      method: 'DELETE',
    });
  }
}

export const api = new ApiService();
export default api;
