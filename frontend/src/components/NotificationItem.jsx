/**
 * components/NotificationItem.jsx — Ligne de notification individuelle
 */
import { useNavigate } from 'react-router-dom';

const ICONS = {
  affectation: '📌',
  commentaire: '💬',
  echeance: '⏰',
  message: '✉️',
  paiement: '💳',
  systeme: '🔔',
};

export default function NotificationItem({ notification, onRead }) {
  const navigate = useNavigate();

  function handleClick() {
    if (!notification.lu) onRead(notification.id);
    if (notification.lien) navigate(notification.lien);
  }

  return (
    <div className={`notification-item${notification.lu ? '' : ' unread'}`} onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div className="notification-icon">{ICONS[notification.type] || '🔔'}</div>
      <div style={{ flex: 1 }}>
        <div>{notification.message}</div>
        <div className="text-muted" style={{ fontSize: '0.75rem' }}>
          {new Date(notification.created_at).toLocaleString('fr-FR')}
        </div>
      </div>
    </div>
  );
}
