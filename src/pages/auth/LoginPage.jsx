import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LoginPage = () => {
  const { user, login, loading } = useAuth();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault(); // This is crucial to prevent default form submission
    e.stopPropagation(); // Prevent event bubbling
    
    setError('');
    
    console.log('Form submitted - preventing default');
    console.log('Submitting credentials:', { 
      username: credentials.username, 
      password: '***' 
    });
    
    try {
      const result = await login(credentials);
      console.log('Login result:', result);
      
      if (!result.success) {
        setError(result.error);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setError('Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-100">
      <div className="w-full max-w-md p-8 bg-gray-700 text-white rounded-lg shadow-lg">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
              <span className="text-gray-700 text-xl">👨</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
          <p className="text-gray-300">Service Delivery Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-300 mb-2">Username</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">👤</span>
              <input
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                className="w-full pl-10 pr-3 py-2 bg-gray-200 text-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter username"
                required
                autoComplete="username"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Password</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-gray-400">🔒</span>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                className="w-full pl-10 pr-3 py-2 bg-gray-200 text-gray-800 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter password"
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-500 bg-opacity-20 border border-red-500 text-red-200 px-4 py-2 rounded">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
          // Add this button to your LoginPage for testing
<button
  type="button"
  onClick={async () => {
    try {
      const response = await fetch('https://agsos.in/api/admin_login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          username: credentials.username,
          password: credentials.password
        })
      });
      
      console.log('Direct API test response:', response);
      const data = await response.text();
      console.log('Direct API test data:', data);
    } catch (error) {
      console.error('Direct API test error:', error);
    }
  }}
  className="w-full bg-green-600 text-white py-2 rounded mt-2"
>
  Test Direct API Call
</button>
        </form>

        {/* Debug info - remove this after testing */}
        <div className="mt-4 p-2 bg-gray-600 rounded text-xs">
          <p>Debug: Username: {credentials.username}</p>
          <p>Debug: Password length: {credentials.password.length}</p>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm mb-4">FACING ANY ISSUES CONTACT SUPPORT</p>
          <div className="space-y-2">
            <div className="bg-gray-600 rounded-lg px-4 py-2 flex items-center justify-center">
              <span className="mr-2">📞</span>
              <span>+91 9666976229</span>
            </div>
            <div className="bg-gray-600 rounded-lg px-4 py-2 flex items-center justify-center">
              <span className="mr-2">📧</span>
              <span>support@agsos.in</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;