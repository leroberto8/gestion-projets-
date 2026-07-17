/**
 * components/Chat.jsx
 * ---------------------------------------------------------------
 * Fenêtre de discussion en temps réel (Socket.IO) pour une
 * conversation donnée. Se replie proprement en mobile (100% largeur).
 * ---------------------------------------------------------------
 */
import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from '../context/AuthContext.jsx';
import { chatService } from '../services/chat.service';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export default function Chat({ conversationId }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const socketRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!conversationId) return;

    chatService.getMessages(conversationId).then((res) => setMessages(res.data));

    const socket = io(SOCKET_URL);
    socketRef.current = socket;
    socket.emit('rejoindre_conversation', conversationId);
    socket.on('nouveau_message', (msg) => {
      if (msg.conversation_id === Number(conversationId)) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    return () => socket.disconnect();
  }, [conversationId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function handleSend(e) {
    e.preventDefault();
    if (!text.trim()) return;
    await chatService.sendMessage(conversationId, text.trim());
    setText('');
  }

  return (
    <div className="chat-window">
      <div className="chat-messages">
        {messages.map((m) => (
          <div key={m.id} className={`chat-bubble ${m.expediteur_id === user.id ? 'mine' : 'theirs'}`}>
            <div>{m.contenu}</div>
            <div className="chat-bubble-meta">{new Date(m.created_at).toLocaleTimeString('fr-FR')}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form className="chat-input-bar" onSubmit={handleSend}>
        <input
          className="form-input"
          placeholder="Écrire un message..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">Envoyer</button>
      </form>
    </div>
  );
}
