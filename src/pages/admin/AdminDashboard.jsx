// Chemin : frontend/src/pages/admin/AdminDashboard.jsx

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { formatPrice } from '../../utils/formatPrice';

const StatCard = ({ icon, label, value, color, to }) => {
  const content = (
    <div style={{
      backgroundColor: 'white', borderRadius: '1rem',
      border: '1px solid #e8eaed', padding: '1.5rem',
      display: 'flex', alignItems: 'center', gap: '1rem',
      transition: 'all 0.2s', textDecoration: 'none',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = color;
      e.currentTarget.style.boxShadow = `0 4px 16px ${color}20`;
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = '#e8eaed';
      e.currentTarget.style.boxShadow = 'none';
    }}>
      <div style={{
        width: '52px', height: '52px', borderRadius: '0.75rem',
        backgroundColor: color + '18',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.5rem', flexShrink: 0,
      }}>{icon}</div>
      <div>
        <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.2rem' }}>{label}</p>
        <p style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1a1a2e' }}>{value}</p>
      </div>
    </div>
  );
  return to ? <Link to={to} style={{ textDecoration: 'none' }}>{content}</Link> : content;
};

const AdminDashboard = () => {
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats')
      .then(r => setStats(r.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>
          Dashboard Admin 🧑‍💼
        </h1>
        <p style={{ color: '#6b7280', marginTop: '0.25rem' }}>
          Vue globale de la plateforme LEGACY
        </p>
      </div>

      {/* Stats */}
      {loading ? (
        <p style={{ color: '#6b7280' }}>Chargement des statistiques...</p>
      ) : stats && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem', marginBottom: '2.5rem',
        }}>
          <StatCard icon="👥" label="Utilisateurs"       value={stats.total_users}      color="#0A3D62" to="/admin/vendeurs" />
          <StatCard icon="🏪" label="Vendeurs validés"   value={stats.verified_vendors}  color="#7c3aed" to="/admin/vendeurs" />
          <StatCard icon="📦" label="Produits actifs"    value={stats.active_products}   color="#ea580c" />
          <StatCard icon="📋" label="Total commandes"    value={stats.total_orders}      color="#0891b2" to="/admin/commandes" />
          <StatCard icon="✅" label="Commandes livrées"  value={stats.delivered_orders}  color="#16a34a" />
          <StatCard icon="💰" label="Commissions (1%)"   value={formatPrice(stats.total_commission)} color="#ca8a04" to="/admin/commissions" />
        </div>
      )}

      {/* Actions rapides */}
      <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1rem' }}>
        Actions rapides
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
      }}>
        {[
          { to: '/admin/vendeurs',    icon: '🏪', label: 'Valider vendeurs',    desc: 'Approuver les demandes',      color: '#7c3aed' },
          { to: '/admin/commandes',   icon: '📋', label: 'Voir commandes',      desc: 'Toutes les commandes',        color: '#0891b2' },
          { to: '/admin/commissions', icon: '💰', label: 'Commissions',         desc: 'Revenus de la plateforme',    color: '#ca8a04' },
          { to: '/catalogue',         icon: '🛒', label: 'Voir marketplace',    desc: 'Parcourir les produits',      color: '#16a34a' },
        ].map(item => (
          <Link key={item.to} to={item.to} style={{
            backgroundColor: 'white', borderRadius: '1rem',
            border: '1px solid #e8eaed', padding: '1.25rem',
            textDecoration: 'none', transition: 'all 0.2s', display: 'block',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = item.color;
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = `0 8px 24px ${item.color}18`;
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = '#e8eaed';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '0.6rem',
              backgroundColor: item.color + '15',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '0.6rem',
            }}>
              <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: item.color }} />
            </div>
            <p style={{ fontWeight: 600, color: '#1a1a2e', fontSize: '0.95rem', marginBottom: '0.2rem' }}>
              {item.label}
            </p>
            <p style={{ fontSize: '0.78rem', color: '#6b7280' }}>{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;