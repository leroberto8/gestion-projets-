/**
 * pages/Messages.jsx
 * ---------------------------------------------------------------
 * Page de messagerie : liste des conversations à gauche, fenêtre
 * de discussion en temps réel à droite (composant Chat.jsx).
 * Permet aussi de démarrer une nouvelle conversation.
 * ---------------------------------------------------------------
 */
import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout.jsx';
import Chat from '../components/Chat.jsx';
import { chatService } from '../services/chat.service';
import { userService } from '../services/user.service';
import { useAuth } from '../context/AuthContext.jsx';

export default function Messages() {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [showNewModal, setShowNewModal] = useState(false);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ nom: '', type: 'privee', participant_ids: [] });

  function loadConversations() {
    chatService.getConversations().then((res) => {
      setConversations(res.data);
      if (!selectedId && res.data.length) setSelectedId(res.data[0].id);
    });
  }

  useEffect(() => {
    loadConversations();
    userService.getAll().then((res) => setUsers(res.data.filter((u) => u.id !== user.id)));
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    const res = await chatService.createConversation(form);
    setShowNewModal(false);
    setForm({ nom: '', type: 'privee', participant_ids: [] });
    loadConversations();
    setSelectedId(res.data.id);
  }

  function toggleParticipant(id) {
    setForm((f) => ({
      ...f,
      participant_ids: f.participant_ids.includes(id)
        ? f.participant_ids.filter((p) => p !== id)
        : [...f.participant_ids, id],
    }));
  }

  function conversationLabel(conv) {
    if (conv.nom) return conv.nom;
    const others = (conv.participants || []).filter((p) => p.id !== user.id);
    return others.map((p) => `${p.prenom} ${p.nom}`).join(', ') || 'Conversation';
  }

  return (
    <MainLayout>
      <div className="page-header">
        <h2>Messages</h2>
        <button className="btn btn-primary" onClick={() => setShowNewModal(true)}>+ Nouvelle conversation</button>
      </div>

      <div className="messages-layout">
        <div className="conversations-list card">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`conversation-item${selectedId === conv.id ? ' active' : ''}`}
              onClick={() => setSelectedId(conv.id)}
            >
              <div className="avatar-mini" style={{ width: 36, height: 36 }}>
                {conversationLabel(conv)[0]?.toUpperCase()}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {conversationLabel(conv)}
                </div>
                <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                  {conv.type === 'groupe' ? 'Groupe' : 'Conversation privée'}
                </div>
              </div>
            </div>
          ))}
          {conversations.length === 0 && (
            <div className="empty-state" style={{ padding: 'var(--space-lg)' }}>
              Aucune conversation. Créez-en une !
            </div>
          )}
        </div>

        <div className="conversation-window">
          {selectedId ? (
            <Chat conversationId={selectedId} />
          ) : (
            <div className="card flex-center" style={{ height: '70vh' }}>
              <p className="text-muted">Sélectionnez une conversation pour commencer à discuter.</p>
            </div>
          )}
        </div>
      </div>

      {showNewModal && (
        <div className="modal-backdrop" onClick={() => setShowNewModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: 'var(--space-lg)' }}>Nouvelle conversation</h3>
            <form onSubmit={handleCreate}>
              <div className="form-group">
                <label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                  <option value="privee">Privée</option>
                  <option value="groupe">Groupe</option>
                </select>
              </div>
              {form.type === 'groupe' && (
                <div className="form-group">
                  <label className="form-label">Nom du groupe</label>
                  <input className="form-input" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Participants</label>
                <div style={{ maxHeight: '180px', overflowY: 'auto', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-sm)' }}>
                  {users.map((u) => (
                    <label key={u.id} className="flex gap-sm" style={{ alignItems: 'center', padding: '6px 0', fontSize: '0.85rem' }}>
                      <input
                        type="checkbox"
                        checked={form.participant_ids.includes(u.id)}
                        onChange={() => toggleParticipant(u.id)}
                      />
                      {u.prenom} {u.nom}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex gap-sm" style={{ marginTop: 'var(--space-lg)' }}>
                <button type="button" className="btn btn-secondary btn-block" onClick={() => setShowNewModal(false)}>Annuler</button>
                <button type="submit" className="btn btn-primary btn-block" disabled={form.participant_ids.length === 0}>Créer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
