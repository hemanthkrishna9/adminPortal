import React, { useState } from 'react';
import ApiService from '../services/api';

const ApiTest = () => {
  const [testResult, setTestResult] = useState('');
  const [testing, setTesting] = useState(false);

  const testConnection = async () => {
    setTesting(true);
    setTestResult('Testing connection...');
    
    try {
      await ApiService.testConnection();
      setTestResult('✅ API connection successful!');
    } catch (error) {
      setTestResult(`❌ API connection failed: ${error.message}`);
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border max-w-sm">
      <h3 className="font-medium mb-2">API Connection Test</h3>
      <button 
        onClick={testConnection}
        disabled={testing}
        className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
      >
        {testing ? 'Testing...' : 'Test API'}
      </button>
      {testResult && (
        <p className="mt-2 text-sm">{testResult}</p>
      )}
    </div>
  );
};

export default ApiTest;