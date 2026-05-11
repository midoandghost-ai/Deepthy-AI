# Deepthy AI Website

An AI chatbot powered by Ollama.

## Features
- D logo with cut line branding
- Real-time chat interface
- Multiple AI models via Ollama
- Dark gradient theme

## Quick Start

1. **Install Ollama** from https://ollama.com

2. **Download a model:**
   ```bash
   ollama pull llama3.2
   ```

3. **Start the server:**
   ```bash
   cd backend
   npm install
   npm start
   ```

4. **Open in browser:** http://localhost:3001

## For Hosting (Render)

1. Fork this repo
2. Create Render account
3. New Web Service → select repo
4. Build command: `npm install`
5. Start command: `npm start`
6. Set environment variable: `OLLAMA_URL=https://your-ollama-server.com`

Note: For hosted version, you need an Ollama server running somewhere accessible.