// API Service with proper POST implementation
// Update src/services/api.js
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://agsos.in/api' 
  : 'http://localhost:3001/api'; // Use proxy in development

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}/${endpoint}`;
    
    // Ensure proper default configuration for POST requests
    const config = {
      method: options.method || 'GET',
      mode: 'cors',
      credentials: 'omit',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
      },
    };

    // Add body for POST requests
    if (options.body && (options.method === 'POST' || options.method === 'PUT')) {
      config.body = options.body;
    }

    // Add session header for admin APIs
    const session = localStorage.getItem('session');
    if (session && !options.skipAuth) {
      config.headers.session = session;
    }

    try {
      console.log('Making request to:', url);
      console.log('Request config:', config);
      
      const response = await fetch(url, config);
      
      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);
      
      let data;
      const contentType = response.headers.get('content-type');
      
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      console.log('Response data:', data);

      if (!response.ok) {
        throw new Error(data.message || data || `HTTP ${response.status}: ${response.statusText}`);
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async adminLogin(username, password) {
    try {
      console.log('adminLogin called with:', { username, password: '***' });
      
      const loginData = { username, password };
      const requestBody = JSON.stringify(loginData);
      
      console.log('Request body:', requestBody);
      
      const response = await this.request('admin_login', {
        method: 'POST',
        body: requestBody,
        skipAuth: true
      });
      
      console.log('Login API response:', response);
      
      if (response?.session) {
        localStorage.setItem('session', response.session);
        localStorage.setItem('user', JSON.stringify({
          name: username,
          ...response
        }));
      }
      
      return response;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  async adminLogout() {
    try {
      await this.request('admin_exit', { method: 'GET' });
    } catch (error) {
      console.error('Logout API failed:', error);
    } finally {
      localStorage.removeItem('session');
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  }

  async getAdminData() {
    return this.request('admin_data', { method: 'GET' });
  }

  async getOrders(filters = {}) {
    const headers = {};
    
    if (filters.startDate && filters.endDate) {
      headers.start = filters.startDate;
      headers.end = filters.endDate;
    }
    
    if (filters.type === 'history') {
      headers.id = 'history';
    }

    return this.request('admin_order', {
      method: 'GET',
      headers
    });
  }
}

export default new ApiService();