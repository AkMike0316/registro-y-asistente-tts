/* Simple Express proxy to OpenAI for chat + TTS
   - Set OPENAI_API_KEY in environment (see .env.example)
   - Run with: node server.js
   - This file is an example; adjust model names/endpoints per your OpenAI package/version.
*/
const express = require('express')
const bodyParser = require('body-parser')
require('dotenv').config()
const fs = require('fs')

const OpenAI = require('openai')
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const app = express()
app.use(bodyParser.json())

app.post('/api/assistant', async (req, res) => {
    const { message } = req.body
    if (!message) return res.status(400).json({ error: 'message required' })
    try {
        const completion = await client.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: message }],
            max_tokens: 600,
        })
        const reply = completion.choices?.[0]?.message?.content ?? completion.choices?.[0]?.text ?? ''
        res.json({ reply })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: err.message })
    }
})

app.post('/api/assistant/tts', async (req, res) => {
    const { text } = req.body
    if (!text) return res.status(400).json({ error: 'text required' })
    try {
        // This uses the OpenAI "audio.speech.create" style API. Adjust if your SDK differs.
        const speech = await client.audio.speech.create({
            model: 'gpt-4o-mini-tts',
            voice: 'alloy',
            input: text,
            format: 'mp3',
        })
        // Convert response to buffer and send as audio/mpeg
        const arrayBuffer = await speech.arrayBuffer()
        const buffer = Buffer.from(arrayBuffer)
        res.setHeader('Content-Type', 'audio/mpeg')
        res.send(buffer)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: err.message })
    }
})

// Simple in-memory user storage (replace with DB in production)
let users = [
    { id: 1, email: 'admin@example.com', password: 'admin', role: 'admin' },
    { id: 2, email: 'user@example.com', password: 'user', role: 'user' },
]
let nextId = 3

app.post('/api/login', (req, res) => {
    const { email, password } = req.body
    const user = users.find(u => u.email === email && u.password === password)
    if (user) {
        const { password, ...userWithoutPassword } = user
        res.json(userWithoutPassword)
    } else {
        res.status(401).json({ error: 'Invalid credentials' })
    }
})

app.post('/api/register', (req, res) => {
    const { email, password } = req.body
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ error: 'User already exists' })
    }
    const newUser = { id: nextId++, email, password, role: 'user' }
    users.push(newUser)
    res.status(201).json({ message: 'User registered' })
})

app.get('/api/users', (req, res) => {
    // In production, check auth and role
    res.json(users.map(u => ({ id: u.id, email: u.email, role: u.role })))
})

app.put('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const { email, role } = req.body
    const user = users.find(u => u.id === id)
    if (user) {
        user.email = email
        user.role = role
        res.json({ message: 'User updated' })
    } else {
        res.status(404).json({ error: 'User not found' })
    }
})

app.delete('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id)
    users = users.filter(u => u.id !== id)
    res.json({ message: 'User deleted' })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log('Proxy server listening on', PORT))
