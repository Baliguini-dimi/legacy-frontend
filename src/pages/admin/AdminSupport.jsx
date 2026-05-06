// Chemin : frontend/src/pages/admin/AdminSupport.jsx

import { useState, useEffect } from 'react';
import { Headphones, CheckCircle, Clock, XCircle, MessageCircle, User, Mail } from 'lucide-react';

// Tickets simulés (à connecter à une vraie table Supabase plus tard)
const MOCK_TICKETS = [
  { id: 1, name: 'Konan Yves',    email: 'konan@test.ci',   subject: 'Problème avec ma commande', message: 'Ma commande #abc123 n\'est pas arrivée.', status: 'open',     created: '2024-01-15', type: 'commande' },
  { id: 2, name: 'Fatou Diallo',  email: 'fatou@test.ci',   subject: 'Mon compte vendeur bloqué',  message: 'Je n\'arrive plus à publier des produits.', status: 'pending',  created: '2024-01-14', type: 'compte' },
  { id: 3, name: 'Ahmed Konaté',  email: 'ahmed@test.ci',   subject: 'Remboursement demandé',      message: 'Je souhaite un remboursement pour l\'article reçu endommagé.', status: 'resolved', created: '2024-01-13', type: 'paiement' },
];

const STATUS_CONFIG = {
  open:     { label: 'Ouvert',   color: '#dc2626', bg: '#fee2e2', Icon: XCircle     },
  pending:  { label: 'En cours', color: '#f59e0b', bg: '#fef9c3', Icon: Clock       },
  resolved: { label: 'Résolu',   color: '#16a34a', bg: '#dcfce7', Icon: CheckCircle },
};

const AdminSupport = () => {
  const [tickets, setTickets]   = useState(MOCK_TICKETS);
  const [selected, setSelected] = useState(null);
  const [reply, setReply]       = useState('');
  const [filter, setFilter]     = useState('all');

  const filtered = filter === 'all' ? tickets : tickets.filter(t => t.status === filter);

  const counts = {
    all:      tickets.length,
    open:     tickets.filter(t => t.status === 'open').length,
    pending:  tickets.filter(t => t.status === 'pending').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
  };

  const updateStatus = (id, status) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status } : t));
    if (selected?.id === id) setSelected(prev => ({ ...prev, status }));
  };

  const handleReply = () => {
    if (!reply.trim()) return;
    alert(`Réponse envoyée à ${selected.email} :\n\n${reply}`);
    setReply('');
    updateStatus(selected.id, 'resolved');
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <Headphones size={24} color="#0A3D62" />
        <div>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Support client</h1>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
            {counts.open} ouvert{counts.open > 1 ? 's' : ''} · {counts.pending} en cours · {counts.resolved} résolu{counts.resolved > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {[
          { key: 'all',      label: `Tous (${counts.all})`          },
          { key: 'open',     label: `Ouverts (${counts.open})`      },
          { key: 'pending',  label: `En cours (${counts.pending})`  },
          { key: 'resolved', label: `Résolus (${counts.resolved})`  },
        ].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{
            padding: '0.45rem 1.1rem', borderRadius: '9999px',
            border: `1.5px solid ${filter === f.key ? '#0A3D62' : '#e2e8f0'}`,
            backgroundColor: filter === f.key ? '#0A3D62' : 'white',
            color: filter === f.key ? 'white' : '#374151',
            fontSize: '0.85rem', fontWeight: 500,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          }}>{f.label}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selected ? '1fr 1.2fr' : '1fr', gap: '1.5rem' }}>

        {/* Liste tickets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {filtered.map(ticket => {
            const cfg = STATUS_CONFIG[ticket.status];
            const isSelected = selected?.id === ticket.id;
            return (
              <div key={ticket.id}
                onClick={() => setSelected(isSelected ? null : ticket)}
                style={{
                  backgroundColor: 'white', borderRadius: '1rem',
                  border: `1.5px solid ${isSelected ? '#0A3D62' : '#e8eaed'}`,
                  padding: '1rem 1.25rem', cursor: 'pointer',
                  transition: 'all 0.15s',
                  boxShadow: isSelected ? '0 4px 12px rgba(10,61,98,0.1)' : 'none',
                }}
                onMouseEnter={e => { if (!isSelected) e.currentTarget.style.borderColor = '#bfdbfe'; }}
                onMouseLeave={e => { if (!isSelected) e.currentTarget.style.borderColor = '#e8eaed'; }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1a1a2e', flex: 1 }}>{ticket.subject}</p>
                  <span style={{
                    backgroundColor: cfg.bg, color: cfg.color,
                    fontSize: '0.68rem', fontWeight: 600,
                    padding: '0.15rem 0.5rem', borderRadius: '9999px',
                    display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
                    flexShrink: 0, marginLeft: '0.5rem',
                  }}>
                    <cfg.Icon size={10} /> {cfg.label}
                  </span>
                </div>
                <p style={{ fontSize: '0.78rem', color: '#6b7280', marginBottom: '0.4rem' }}>
                  {ticket.name} · {ticket.email}
                </p>
                <p style={{ fontSize: '0.78rem', color: '#9ca3af', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {ticket.message}
                </p>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px dashed #cbd5e1' }}>
              <Headphones size={40} color="#cbd5e1" style={{ margin: '0 auto 1rem', display: 'block' }} />
              <p style={{ color: '#6b7280' }}>Aucun ticket.</p>
            </div>
          )}
        </div>

        {/* Détail ticket */}
        {selected && (
          <div className="card" style={{ padding: '1.5rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e' }}>{selected.subject}</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', fontSize: '1.2rem' }}>×</button>
            </div>

            {/* Infos client */}
            <div style={{ backgroundColor: '#f8f9fa', borderRadius: '0.75rem', padding: '0.85rem 1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                <User size={13} color="#6b7280" />
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1a1a2e' }}>{selected.name}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={13} color="#6b7280" />
                <a href={`mailto:${selected.email}`} style={{ fontSize: '0.82rem', color: '#0A3D62', textDecoration: 'none' }}>{selected.email}</a>
              </div>
            </div>

            {/* Message */}
            <div style={{ backgroundColor: '#EBF5FB', borderRadius: '0.75rem', padding: '1rem', marginBottom: '1rem' }}>
              <p style={{ fontSize: '0.875rem', color: '#1a1a2e', lineHeight: 1.7 }}>{selected.message}</p>
            </div>

            {/* Changer statut */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                selected.status !== key && (
                  <button key={key} onClick={() => updateStatus(selected.id, key)} style={{
                    padding: '0.35rem 0.85rem', borderRadius: '0.5rem',
                    border: `1.5px solid ${cfg.color}`,
                    color: cfg.color, backgroundColor: 'white',
                    fontSize: '0.78rem', fontWeight: 500,
                    cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                    display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                  }}>
                    <cfg.Icon size={12} /> Marquer {cfg.label.toLowerCase()}
                  </button>
                )
              ))}
            </div>

            {/* Réponse */}
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.4rem' }}>
                Répondre
              </label>
              <textarea className="input" rows={4}
                placeholder={`Répondre à ${selected.name}...`}
                value={reply} onChange={e => setReply(e.target.value)}
                style={{ resize: 'none', fontFamily: 'Inter, sans-serif', marginBottom: '0.75rem' }}
              />
              <button onClick={handleReply} disabled={!reply.trim()} style={{
                width: '100%', padding: '0.75rem', borderRadius: '0.75rem',
                border: 'none', backgroundColor: '#0A3D62', color: 'white',
                fontWeight: 600, cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                opacity: !reply.trim() ? 0.5 : 1,
              }}>
                <MessageCircle size={15} /> Envoyer la réponse
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminSupport;