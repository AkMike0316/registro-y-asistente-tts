import React, { useEffect, useRef, useState } from 'react'
import './assistant.css'

export default function Assistant() {
    const [input, setInput] = useState('')
    const [messages, setMessages] = useState([])
    const [listening, setListening] = useState(false)
    const [loading, setLoading] = useState(false)
    const recognitionRef = useRef(null)
    const audioUrlRef = useRef(null)

    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
        if (!SpeechRecognition) return
        const r = new SpeechRecognition()
        r.lang = 'es-ES'
        r.interimResults = false
        r.maxAlternatives = 1
        r.onresult = (e) => {
            const text = e.results[0][0].transcript
            setInput((prev) => (prev ? prev + ' ' + text : text))
        }
        r.onend = () => setListening(false)
        recognitionRef.current = r
    }, [])

    function startListening() {
        const r = recognitionRef.current
        if (!r) return alert('Reconocimiento de voz no disponible en este navegador.')
        setListening(true)
        r.start()
    }

    function stopListening() {
        const r = recognitionRef.current
        if (!r) return
        r.stop()
        setListening(false)
    }

    async function sendMessage() {
        if (!input.trim()) return
        const userMessage = input.trim()
        setMessages((m) => [...m, { from: 'user', text: userMessage }])
        setInput('')
        setLoading(true)
        try {
            const res = await fetch('/api/assistant', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMessage }),
            })
            const data = await res.json()
            const reply = data.reply || 'No hubo respuesta.'
            setMessages((m) => [...m, { from: 'assistant', text: reply }])
        } catch (err) {
            setMessages((m) => [...m, { from: 'assistant', text: 'Error: ' + err.message }])
        } finally {
            setLoading(false)
        }
    }

    async function playAudioOfLastReply() {
        const last = [...messages].reverse().find((x) => x.from === 'assistant')
        if (!last) return alert('No hay respuesta para convertir a audio.')
        const text = last.text

        // Try backend TTS endpoint first (returns audio blob)
        try {
            const res = await fetch('/api/assistant/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text }),
            })
            if (!res.ok) throw new Error('No TTS disponible')
            const blob = await res.blob()
            if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current)
            audioUrlRef.current = URL.createObjectURL(blob)
            const audio = new Audio(audioUrlRef.current)
            audio.play()
            // create temporary download link
            const a = document.createElement('a')
            a.href = audioUrlRef.current
            a.download = 'assistant-response.mp3'
            a.textContent = 'Descargar audio'
            const holder = document.getElementById('download-holder')
            if (holder) {
                holder.innerHTML = ''
                holder.appendChild(a)
            }
            return
        } catch (_) {
            // fallback to browser TTS
            if ('speechSynthesis' in window) {
                const utter = new SpeechSynthesisUtterance(text)
                utter.lang = 'es-ES'
                window.speechSynthesis.speak(utter)
            } else {
                alert('TTS no disponible (ni backend ni browser).')
            }
        }
    }

    return (
        <div className="assistant">
            <h2>Asistente (OpenAI)</h2>
            <div className="controls">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Escribe o usa el micrófono..."
                />
                <div className="buttons">
                    <button onClick={sendMessage} disabled={loading}>
                        {loading ? 'Enviando...' : 'Enviar'}
                    </button>
                    {!listening ? (
                        <button onClick={startListening}>🎤 Grabar</button>
                    ) : (
                        <button onClick={stopListening}>⏹️ Detener</button>
                    )}
                    <button onClick={playAudioOfLastReply}>🔊 Reproducir/Descargar audio</button>
                    <button onClick={() => setMessages([])}>🗑️ Limpiar chat</button>
                </div>
            </div>

            <div id="download-holder" className="download-holder" />

            <div className="chat">
                {messages.map((m, i) => (
                    <div key={i} className={`msg ${m.from}`}>
                        <strong>{m.from === 'user' ? 'Tú' : 'Asistente'}:</strong>
                        <p>{m.text}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}
