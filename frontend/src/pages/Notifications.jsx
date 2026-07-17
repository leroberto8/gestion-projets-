/**
 * pages/Notifications.jsx — Liste complète des notifications de l'utilisateur
 */
import { useEffect, useState } from 'react';
import MainLayout from '../components/MainLayout.jsx';
import NotificationItem from '../components/NotificationItem.jsx';
import { notificationService } from '../services/notification.service';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  function load() {
    notificationService.getAll().then((res) => setNotifications(res.data)).finally(() => setLoading(false));
  }
  useEffect(load, []);

  async function handleRead(id) {
    await notificationService.markAsRead(id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, lu: true } : n)));
  }

  async function handleReadAll() {
    await notificationService.markAllAsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, lu: true })));
  }

  return (
    <MainLayout>
      <div className="page-header">
        <h2>Notifications</h2>
        <button className="btn btn-secondary" onClick={handleReadAll}>Tout marquer comme lu</button>
      </div>

      {loading ? (
        <div className="flex-center" style={{ padding: 'var(--space-xxl)' }}><div className="spinner" /></div>
      ) : (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
          {notifications.map((n) => <NotificationItem key={n.id} notification={n} onRead={handleRead} />)}
          {notifications.length === 0 && <div className="empty-state">Aucune notification.</div>}
        </div>
      )}
    </MainLayout>
  );
}
