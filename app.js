const express = require('express');
const os = require('os');
const app = express();
const PORT = process.env.PORT || 3000;

let visitorCount = 0;

app.get('/', (req, res) => {
  visitorCount++;
  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Node.js K8s App</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #f0f4f8;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }
          .card {
            background: white;
            border-radius: 12px;
            padding: 40px 60px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            text-align: center;
          }
          h1 { color: #2d3748; }
          .info { margin: 10px 0; color: #4a5568; font-size: 16px; }
          .badge {
            display: inline-block;
            background: #ebf8ff;
            color: #2b6cb0;
            padding: 4px 12px;
            border-radius: 20px;
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>🚀 Node.js on Kubernetes</h1>
          <p class="info">⏱️ <strong>Timestamp:</strong> <span class="badge">${new Date().toISOString()}</span></p>
          <p class="info">🐳 <strong>Container ID:</strong> <span class="badge">${os.hostname()}</span></p>
          <p class="info">👥 <strong>Visitor Count:</strong> <span class="badge">${visitorCount}</span></p>
          <p class="info">☁️ <strong>Platform:</strong> AWS Free Tier + Minikube</p>
        </div>
      </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    hostname: os.hostname()
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`App running on port ${PORT}`);
  });
}

module.exports = app;
