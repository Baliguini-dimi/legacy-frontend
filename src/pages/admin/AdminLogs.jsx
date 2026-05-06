// Chemin : frontend/src/pages/admin/AdminLogs.jsx

import { useState, useEffect } from 'react';
import { Activity, Trash2, User, Package, ShoppingBag, Store, Shield } from 'lucide-react';
import { useNotifs } from '../../context/NotificationContext';

const TYPE_CONFIG = {
  order:  { Icon: ShoppingBag, color: '#7c3aed', label: 'Commande'    },
  vendor: { Icon: Store,       color: '#f39c12', label: 'Vendeur'     },
  user:   { Icon: User,        color: '#0A3D62', label: 'Utilisateur' },
  system: { Icon: Shield,      color: '#6b7280', label: 'Système'    },
};

const AdminLogs = () => {
  const { notifs, clearAll } = useNotifs();
  const [filter, setFilter]  = useState('all');

  // Logs = notifications + logs système simulés
  const systemLogs = [
    { id: 'sys1', type: 'system', text: 'Serveur démarré avec succès',         time: '08:00', read: true },
    { id: 'sys2', type: 'system', text: 'Sauvegarde base de données effectuée', time: '06:00', read: true },
  ];

  const allLogs = [...notifs, ...systemLogs];
  const filtered = filter === 'all' ? allLogs : allLogs.filter(l => l.type === filter);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Activity size={24} color="#0A3D62" />
          <div>
            <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Journal d'activité</h1>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>{allLogs.length} événements enregistrés</p>
          </div>
        </div>
        <button onClick={clearAll} style={{
          display: 'flex', alignItems: 'center', gap: '0.4rem',
          padding: '0.55rem 1.1rem', borderRadius: '0.75rem',
          border: '1.5px solid #fecaca', color: '#dc2626',
          backgroundColor: 'white', cursor: 'pointer',
          fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', fontWeight: 500,
        }}>
          <Trash2 size={14} /> Vider le journal
        </button>
      </div>

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {[
          { key: 'all',    label: 'Tous' },
          { key: 'order',  label: 'Commandes' },
          { key: 'vendor', label: 'Vendeurs' },
          { key: 'user',   label: 'Utilisateurs' },
          { key: 'system', label: 'Système' },
        ].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{
            padding: '0.4rem 1rem', borderRadius: '9999px',
            border: `1.5px solid ${filter === f.key ? '#0A3D62' : '#e2e8f0'}`,
            backgroundColor: filter === f.key ? '#0A3D62' : 'white',
            color: filter === f.key ? 'white' : '#374151',
            fontSize: '0.82rem', fontWeight: 500,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          }}>{f.label}</button>
        ))}
      </div>

      {/* Timeline */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px dashed #cbd5e1' }}>
          <Activity size={40} color="#cbd5e1" style={{ margin: '0 auto 1rem', display: 'block' }} />
          <p style={{ color: '#6b7280' }}>Aucun événement enregistré.</p>
        </div>
      ) : (
        <div style={{ position: 'relative' }}>
          {/* Ligne verticale */}
          <div style={{ position: 'absolute', left: '19px', top: 0, bottom: 0, width: '2px', backgroundColor: '#f1f5f9' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {filtered.map((log, i) => {
              const cfg = TYPE_CONFIG[log.type] || TYPE_CONFIG.system;
              return (
                <div key={log.id || i} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', position: 'relative' }}>
                  {/* Icône */}
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    backgroundColor: cfg.color + '15',
                    border: `2px solid ${log.read ? '#f1f5f9' : cfg.color}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0, zIndex: 1, backgroundColor: 'white',
                  }}>
                    <cfg.Icon size={16} color={cfg.color} />
                  </div>

                  {/* Contenu */}
                  <div style={{
                    flex: 1, backgroundColor: 'white', borderRadius: '0.75rem',
                    border: `1px solid ${!log.read ? cfg.color + '40' : '#e8eaed'}`,
                    padding: '0.75rem 1rem',
                    backgroundColor: !log.read ? cfg.color + '08' : 'white',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <span style={{
                          fontSize: '0.68rem', fontWeight: 600,
                          backgroundColor: cfg.color + '15', color: cfg.color,
                          padding: '0.1rem 0.5rem', borderRadius: '9999px',
                          marginBottom: '0.3rem', display: 'inline-block',
                        }}>{cfg.label}</span>
                        <p style={{ fontSize: '0.875rem', color: '#1a1a2e', fontWeight: log.read ? 400 : 500, marginTop: '0.2rem' }}>
                          {log.text}
                        </p>
                      </div>
                      <span style={{ fontSize: '0.72rem', color: '#9ca3af', flexShrink: 0, marginLeft: '0.5rem' }}>
                        {log.time}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminLogs;