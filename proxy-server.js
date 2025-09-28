const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();

// Enable CORS for all routes
app.use(cors());

// Proxy middleware
app.use('/api', createProxyMiddleware({
  target: 'https://agsos.in',
  changeOrigin: true,
  secure: true,
  logLevel: 'debug'
}));

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`);
});