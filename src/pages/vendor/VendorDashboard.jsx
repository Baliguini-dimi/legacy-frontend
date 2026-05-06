// Chemin : frontend/src/pages/vendor/VendorDashboard.jsx

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Package, ClipboardList, ShoppingCart, Plus, TrendingUp } from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/formatPrice';

const StatCard = ({ Icon, label, value, color }) => (
  <div style={{
    backgroundColor: 'white', borderRadius: '1rem',
    border: '1px solid #e8eaed', padding: '1.5rem',
    display: 'flex', alignItems: 'center', gap: '1rem',
  }}>
    <div style={{
      width: '52px', height: '52px', borderRadius: '0.75rem',
      backgroundColor: color + '18',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <Icon size={24} color={color} />
    </div>
    <div>
      <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.2rem' }}>{label}</p>
      <p style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1a1a2e' }}>{value}</p>
    </div>
  </div>
);

const VendorDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats]     = useState({ products: 0, orders: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/products/mine'),
      api.get('/orders/vendor'),
    ]).then(([prodRes, ordersRes]) => {
      const products = prodRes.data?.length || 0;
      const orders   = ordersRes.data?.length || 0;
      const revenue  = ordersRes.data?.reduce((s, o) =>
        s + Number(o.orders?.total_price || 0), 0) || 0;
      setStats({ products, orders, revenue });
    }).catch(err => {
      if (err.response?.status === 403) setVerified(false);
    }).finally(() => setLoading(false));
  }, []);

  const actions = [
    { to: '/vendeur/ajouter',   Icon: Plus,          label: 'Ajouter un produit',  desc: 'Publier un nouveau produit',  color: '#0A3D62' },
    { to: '/vendeur/produits',  Icon: Package,       label: 'Mes produits',         desc: 'Gérer votre catalogue',       color: '#7c3aed' },
    { to: '/vendeur/commandes', Icon: ClipboardList, label: 'Mes commandes',        desc: 'Suivre les commandes reçues', color: '#16a34a' },
    { to: '/catalogue',         Icon: ShoppingCart,  label: 'Voir la marketplace',  desc: 'Parcourir tous les produits', color: '#ea580c' },
  ];

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
          <LayoutDashboard size={24} color="#0A3D62" />
          <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>
            Bonjour, {user?.name?.split(' ')[0]} !
          </h1>
        </div>
        <p style={{ color: '#6b7280', marginTop: '0.25rem' }}>
          Bienvenue dans votre espace vendeur LEGACY
        </p>
      </div>

      {/* Alerte si non vérifié */}
      {!verified && (
        <div style={{
          backgroundColor: '#fffbeb', border: '1px solid #fcd34d',
          borderRadius: '1rem', padding: '1.25rem 1.5rem',
          marginBottom: '2rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
        }}>
          <div style={{ fontSize: '1.5rem', flexShrink: 0 }}>⏳</div>
          <div>
            <p style={{ fontWeight: 600, color: '#92400e', marginBottom: '0.25rem' }}>
              Compte en attente de validation
            </p>
            <p style={{ fontSize: '0.875rem', color: '#78350f' }}>
              Votre compte vendeur est en cours de vérification par l'administrateur.
              Vous pourrez publier des produits une fois validé.
            </p>
          </div>
        </div>
      )}

      {/* Stats */}
      {loading ? (
        <p style={{ color: '#6b7280', marginBottom: '2rem' }}>Chargement des statistiques...</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem', marginBottom: '2.5rem',
        }}>
          <StatCard Icon={Package}    label="Produits actifs"    value={stats.products}          color="#0A3D62" />
          <StatCard Icon={ClipboardList} label="Commandes reçues" value={stats.orders}            color="#7c3aed" />
          <StatCard Icon={TrendingUp} label="Chiffre d'affaires" value={formatPrice(stats.revenue)} color="#16a34a" />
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
        {actions.map(item => (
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
              width: '44px', height: '44px', borderRadius: '0.75rem',
              backgroundColor: item.color + '15',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '0.75rem',
            }}>
              <item.Icon size={22} color={item.color} />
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

export default VendorDashboard;