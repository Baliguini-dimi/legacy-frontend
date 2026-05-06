// Chemin : frontend/src/context/NotificationContext.jsx

import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const NotifContext = createContext({
  notifs: [], unread: 0,
  markAllRead: () => {}, markRead: () => {},
  clearAll: () => {}, addNotif: () => {},
});

export const NotifProvider = ({ children }) => {
  const { user } = useAuth();
  const [notifs, setNotifs] = useState([]);
  const [unread, setUnread] = useState(0);

  // Charger depuis localStorage au démarrage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('legacy_notifs');
      if (stored) {
        const parsed = JSON.parse(stored);
        setNotifs(parsed);
        setUnread(parsed.filter(n => !n.read).length);
      }
    } catch { /* ignore */ }
  }, []);

  // Activer Supabase Realtime seulement si admin
  useEffect(() => {
    if (!user || user.role !== 'admin') return;

    let orderSub, vendorSub, userSub;

    const initRealtime = async () => {
      try {
        const mod = await import('../config/supabase');
        const supabase = mod?.supabase;
        if (!supabase) return;

        orderSub = supabase
          .channel('orders_realtime')
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'orders' }, () => {
            addNotif({
              id: Date.now(), type: 'order',
              text: 'Nouvelle commande reçue',
              time: new Date().toLocaleTimeString('fr-CI', { hour: '2-digit', minute: '2-digit' }),
              read: false, link: '/admin/commandes',
            });
          }).subscribe();

        vendorSub = supabase
          .channel('vendors_realtime')
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'vendors' }, () => {
            addNotif({
              id: Date.now() + 1, type: 'vendor',
              text: 'Nouveau vendeur en attente de validation',
              time: new Date().toLocaleTimeString('fr-CI', { hour: '2-digit', minute: '2-digit' }),
              read: false, link: '/admin/vendeurs',
            });
          }).subscribe();

        userSub = supabase
          .channel('users_realtime')
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'users' }, payload => {
            addNotif({
              id: Date.now() + 2, type: 'user',
              text: `Nouvel utilisateur : ${payload.new?.name || 'Inconnu'}`,
              time: new Date().toLocaleTimeString('fr-CI', { hour: '2-digit', minute: '2-digit' }),
              read: false, link: '/admin/utilisateurs',
            });
          }).subscribe();

      } catch (err) {
        console.warn('Realtime non disponible :', err.message);
      }
    };

    initRealtime();

    return () => {
      import('../config/supabase').then(mod => {
        const supabase = mod?.supabase;
        if (!supabase) return;
        if (orderSub)  supabase.removeChannel(orderSub);
        if (vendorSub) supabase.removeChannel(vendorSub);
        if (userSub)   supabase.removeChannel(userSub);
      }).catch(() => {});
    };
  }, [user]);

  const addNotif = (notif) => {
    setNotifs(prev => {
      const updated = [notif, ...prev].slice(0, 50);
      try { localStorage.setItem('legacy_notifs', JSON.stringify(updated)); } catch { /* ignore */ }
      return updated;
    });
    setUnread(u => u + 1);
  };

  const markAllRead = () => {
    setNotifs(prev => {
      const updated = prev.map(n => ({ ...n, read: true }));
      try { localStorage.setItem('legacy_notifs', JSON.stringify(updated)); } catch { /* ignore */ }
      return updated;
    });
    setUnread(0);
  };

  const markRead = (id) => {
    setNotifs(prev => {
      const updated = prev.map(n => n.id === id ? { ...n, read: true } : n);
      try { localStorage.setItem('legacy_notifs', JSON.stringify(updated)); } catch { /* ignore */ }
      setUnread(updated.filter(n => !n.read).length);
      return updated;
    });
  };

  const clearAll = () => {
    setNotifs([]);
    setUnread(0);
    try { localStorage.removeItem('legacy_notifs'); } catch { /* ignore */ }
  };

  return (
    <NotifContext.Provider value={{ notifs, unread, markAllRead, markRead, clearAll, addNotif }}>
      {children}
    </NotifContext.Provider>
  );
};

export const useNotifs = () => useContext(NotifContext);