# Eventbrite Proxy Server

A lightweight proxy that lets your browser-based event tool talk to the Eventbrite API securely.

## Setup

### 1. GitHub
- Create a new repository called `eventbrite-proxy`
- Upload `server.js` and `package.json` to it

### 2. Render.com
- New → Web Service → Connect your GitHub repo
- Settings:
  - **Build command:** `npm install`
  - **Start command:** `npm start`
  - **Environment variable:** `EVENTBRITE_TOKEN` = your private token

### 3. Done
Your proxy URL will be something like `https://eventbrite-proxy.onrender.com`
Paste that into the API Keys tab of your event tool.
