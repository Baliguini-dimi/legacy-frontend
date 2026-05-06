// Chemin : frontend/src/pages/admin/AdminUsers.jsx

import { useEffect, useState } from 'react';
import { Users, Trash2, Search, ShieldCheck, ShoppingBag, Store, AlertCircle } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const ROLE_CONFIG = {
  admin:  { label: 'Admin',   color: '#92400e', bg: '#fef3c7', Icon: ShieldCheck },
  vendor: { label: 'Vendeur', color: '#5b21b6', bg: '#ede9fe', Icon: Store       },
  client: { label: 'Client',  color: '#1e40af', bg: '#dbeafe', Icon: ShoppingBag },
};

const AdminUsers = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('all');
  const [deleting, setDeleting] = useState(null);
  const [confirm, setConfirm]   = useState(null);

  useEffect(() => {
    api.get('/admin/users')
      .then(r => setUsers(r.data))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers(prev => prev.filter(u => u.id !== id));
      setConfirm(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Erreur lors de la suppression');
    } finally {
      setDeleting(null);
    }
  };

  const filtered = users.filter(u => {
    const matchRole   = filter === 'all' || u.role === filter;
    const matchSearch = !search ||
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());
    return matchRole && matchSearch;
  });

  const counts = {
    all:    users.length,
    client: users.filter(u => u.role === 'client').length,
    vendor: users.filter(u => u.role === 'vendor').length,
    admin:  users.filter(u => u.role === 'admin').length,
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
          <Users size={24} color="#0A3D62" />
          <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Utilisateurs</h1>
        </div>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
          {users.length} utilisateur{users.length > 1 ? 's' : ''} inscrits
        </p>
      </div>

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
        {[
          { key: 'all',    label: `Tous (${counts.all})`        },
          { key: 'client', label: `Clients (${counts.client})`  },
          { key: 'vendor', label: `Vendeurs (${counts.vendor})` },
          { key: 'admin',  label: `Admins (${counts.admin})`    },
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

      {/* Recherche */}
      <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
        <Search size={16} color="#9ca3af" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher par nom ou email..."
          className="input" style={{ paddingLeft: '2.5rem' }} />
      </div>

      {/* Liste */}
      {loading ? (
        <p style={{ textAlign: 'center', color: '#6b7280', padding: '3rem' }}>Chargement...</p>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px dashed #cbd5e1' }}>
          <Users size={40} color="#cbd5e1" style={{ margin: '0 auto 1rem', display: 'block' }} />
          <p style={{ color: '#6b7280' }}>Aucun utilisateur trouvé.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {filtered.map(u => {
            const cfg   = ROLE_CONFIG[u.role] || ROLE_CONFIG.client;
            const isSelf = u.id === currentUser?.id;
            return (
              <div key={u.id} style={{
                backgroundColor: 'white', borderRadius: '1rem',
                border: '1px solid #e8eaed', padding: '1rem 1.25rem',
                display: 'flex', alignItems: 'center', gap: '1rem',
                opacity: isSelf ? 0.85 : 1,
              }}>
                {/* Avatar */}
                <div style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  backgroundColor: cfg.bg, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: '1rem', color: cfg.color,
                }}>
                  {u.name?.[0]?.toUpperCase()}
                </div>

                {/* Infos */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.15rem' }}>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1a1a2e' }}>
                      {u.name}
                      {isSelf && <span style={{ fontSize: '0.72rem', color: '#6b7280', marginLeft: '0.4rem' }}>(vous)</span>}
                    </p>
                    <span style={{
                      backgroundColor: cfg.bg, color: cfg.color,
                      fontSize: '0.7rem', fontWeight: 600,
                      padding: '0.15rem 0.5rem', borderRadius: '9999px',
                      display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
                    }}>
                      <cfg.Icon size={10} />
                      {cfg.label}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.78rem', color: '#6b7280' }}>{u.email}</p>
                  {u.phone && <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.1rem' }}>{u.phone}</p>}
                </div>

                {/* Date */}
                <p style={{ fontSize: '0.75rem', color: '#9ca3af', flexShrink: 0 }}>
                  {new Date(u.created_at).toLocaleDateString('fr-CI')}
                </p>

                {/* Supprimer */}
                {!isSelf && (
                  <button onClick={() => setConfirm({ id: u.id, name: u.name })} style={{
                    padding: '0.45rem 0.75rem', borderRadius: '0.6rem',
                    border: '1.5px solid #fecaca', color: '#dc2626',
                    backgroundColor: 'white', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '0.35rem',
                    fontSize: '0.8rem', fontWeight: 500,
                    fontFamily: 'Inter, sans-serif', flexShrink: 0,
                  }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fef2f2'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'white'}>
                    <Trash2 size={14} /> Supprimer
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal confirmation */}
      {confirm && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '1.25rem', padding: '2rem', maxWidth: '420px', width: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertCircle size={22} color="#dc2626" />
              </div>
              <div>
                <h3 style={{ fontWeight: 700, color: '#1a1a2e', fontSize: '1rem' }}>Confirmer la suppression</h3>
                <p style={{ fontSize: '0.82rem', color: '#6b7280' }}>Cette action est irréversible</p>
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Supprimer le compte de <strong>{confirm.name}</strong> ?
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setConfirm(null)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: '1.5px solid #e2e8f0', backgroundColor: 'white', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                Annuler
              </button>
              <button onClick={() => handleDelete(confirm.id)} disabled={deleting === confirm.id} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: 'none', backgroundColor: '#dc2626', color: 'white', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: deleting === confirm.id ? 0.7 : 1 }}>
                <Trash2 size={15} /> {deleting === confirm.id ? '...' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;