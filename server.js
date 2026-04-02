const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

const EB_TOKEN = process.env.EVENTBRITE_TOKEN;
const EB_BASE = 'https://www.eventbriteapi.com/v3';

if (!EB_TOKEN) {
  console.error('ERROR: EVENTBRITE_TOKEN environment variable is not set.');
}

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Eventbrite proxy is running.' });
});

// Generic proxy — forwards any path to Eventbrite
app.all('/eb/*', async (req, res) => {
  const path = req.params[0];
  const query = new URLSearchParams(req.query).toString();
  const url = `${EB_BASE}/${path}${query ? '?' + query : ''}`;

  try {
    const response = await fetch(url, {
      method: req.method,
      headers: {
        'Authorization': `Bearer ${EB_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: ['POST', 'PUT', 'PATCH'].includes(req.method)
        ? JSON.stringify(req.body)
        : undefined,
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: 'Proxy error', detail: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
