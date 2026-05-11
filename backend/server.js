const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';

app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'Deepthy AI' });
});

app.get('/models', async (req, res) => {
    try {
        const response = await fetch(`${OLLAMA_URL}/api/tags`);
        if (!response.ok) {
            return res.status(response.status).json({ error: 'Ollama not available' });
        }
        const data = await response.json();
        const models = (data.models || []).map(m => ({
            name: m.name,
            modified: m.modified_at
        }));
        res.json({ models, count: models.length });
    } catch (error) {
        res.status(503).json({ error: 'Cannot connect to Ollama. Is it running?' });
    }
});

app.post('/chat', async (req, res) => {
    const { model, messages } = req.body;
    
    if (!messages || messages.length === 0) {
        return res.status(400).json({ error: 'No messages provided' });
    }

    const modelName = model || 'llama3.2';

    try {
        const response = await fetch(`${OLLAMA_URL}/api/chat`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: modelName,
                messages: messages,
                stream: false
            })
        });

        if (!response.ok) {
            const error = await response.text();
            return res.status(response.status).json({ error: `Ollama error: ${error}` });
        }

        const data = await response.json();
        const message = data.message?.content || 'No response received';
        res.json({ message, model: modelName });
    } catch (error) {
        res.status(503).json({ error: 'Failed to connect to Ollama' });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════╗
║           DEEPTHY AI SERVER                   ║
╠═══════════════════════════════════════════════╣
║  Status:    Running                           ║
║  Port:      ${PORT}                            ║
║  Ollama:    ${OLLAMA_URL}           ║
║  Web:       http://localhost:${PORT}             ║
╚═══════════════════════════════════════════════╝
    `);
});