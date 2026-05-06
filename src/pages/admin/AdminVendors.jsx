// Chemin : frontend/src/pages/admin/AdminVendors.jsx

import { useEffect, useState } from 'react';
import api from '../../api/axios';

const AdminVendors = () => {
  const [vendors, setVendors]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [updating, setUpdating] = useState(null);
  const [filter, setFilter]     = useState('all'); // all | pending | verified

  useEffect(() => {
    api.get('/admin/vendors')
      .then(r => setVendors(r.data))
      .finally(() => setLoading(false));
  }, []);

  const handleVerify = async (id, shopName) => {
    setUpdating(id);
    try {
      await api.put(`/admin/vendors/${id}/verify`);
      setVendors(prev => prev.map(v => v.id === id ? { ...v, is_verified: true } : v));
    } catch {
      alert(`Erreur lors de la validation de "${shopName}"`);
    } finally {
      setUpdating(null);
    }
  };

  const handleReject = async (id, shopName) => {
    if (!window.confirm(`Rejeter la boutique "${shopName}" ?`)) return;
    setUpdating(id);
    try {
      await api.put(`/admin/vendors/${id}/reject`);
      setVendors(prev => prev.map(v => v.id === id ? { ...v, is_verified: false } : v));
    } catch {
      alert('Erreur lors du rejet');
    } finally {
      setUpdating(null);
    }
  };

  const filtered = vendors.filter(v => {
    if (filter === 'pending')  return !v.is_verified;
    if (filter === 'verified') return v.is_verified;
    return true;
  });

  const pendingCount = vendors.filter(v => !v.is_verified).length;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>
          Gestion des vendeurs
        </h1>
        <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '0.25rem' }}>
          {vendors.length} vendeur{vendors.length > 1 ? 's' : ''} inscrit{vendors.length > 1 ? 's' : ''}
          {pendingCount > 0 && (
            <span style={{
              marginLeft: '0.75rem',
              backgroundColor: '#fef9c3', color: '#854d0e',
              fontSize: '0.75rem', fontWeight: 600,
              padding: '0.2rem 0.6rem', borderRadius: '9999px',
            }}>
              {pendingCount} en attente
            </span>
          )}
        </p>
      </div>

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {[
          { key: 'all',      label: 'Tous' },
          { key: 'pending',  label: 'En attente' },
          { key: 'verified', label: 'Validés' },
        ].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{
            padding: '0.45rem 1.1rem', borderRadius: '9999px',
            border: `1.5px solid ${filter === f.key ? '#0A3D62' : '#e2e8f0'}`,
            backgroundColor: filter === f.key ? '#0A3D62' : 'white',
            color: filter === f.key ? 'white' : '#374151',
            fontSize: '0.85rem', fontWeight: 500,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          }}>
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: '#6b7280', textAlign: 'center', padding: '3rem' }}>Chargement...</p>
      ) : filtered.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '4rem',
          backgroundColor: 'white', borderRadius: '1rem',
          border: '1px dashed #cbd5e1',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏪</div>
          <p style={{ color: '#6b7280' }}>Aucun vendeur dans cette catégorie.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filtered.map(vendor => (
            <div key={vendor.id} style={{
              backgroundColor: 'white', borderRadius: '1rem',
              border: `1px solid ${vendor.is_verified ? '#bbf7d0' : '#fcd34d'}`,
              padding: '1.25rem',
              display: 'flex', alignItems: 'center', gap: '1rem',
            }}>
              {/* Avatar boutique */}
              <div style={{
                width: '48px', height: '48px', borderRadius: '0.75rem',
                backgroundColor: vendor.is_verified ? '#dcfce7' : '#fef9c3',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.4rem', flexShrink: 0,
              }}>
                🏪
              </div>

              {/* Infos */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.2rem' }}>
                  <h3 style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a2e' }}>
                    {vendor.shop_name}
                  </h3>
                  <span className={vendor.is_verified ? 'badge-green' : 'badge-yellow'}>
                    {vendor.is_verified ? '✓ Validé' : '⏳ En attente'}
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: '#6b7280' }}>
                  {vendor.users?.name} · {vendor.users?.email}
                  {vendor.users?.phone && ` · ${vendor.users.phone}`}
                </p>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                {!vendor.is_verified && (
                  <button
                    onClick={() => handleVerify(vendor.id, vendor.shop_name)}
                    disabled={updating === vendor.id}
                    style={{
                      padding: '0.45rem 1rem', borderRadius: '0.6rem',
                      backgroundColor: '#0A3D62', color: 'white',
                      border: 'none', fontSize: '0.82rem', fontWeight: 600,
                      cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                      opacity: updating === vendor.id ? 0.5 : 1,
                    }}>
                    {updating === vendor.id ? '...' : '✓ Valider'}
                  </button>
                )}
                {vendor.is_verified && (
                  <button
                    onClick={() => handleReject(vendor.id, vendor.shop_name)}
                    disabled={updating === vendor.id}
                    style={{
                      padding: '0.45rem 1rem', borderRadius: '0.6rem',
                      border: '1.5px solid #fecaca', color: '#dc2626',
                      backgroundColor: 'white', fontSize: '0.82rem', fontWeight: 600,
                      cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                      opacity: updating === vendor.id ? 0.5 : 1,
                    }}>
                    {updating === vendor.id ? '...' : 'Révoquer'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminVendors;