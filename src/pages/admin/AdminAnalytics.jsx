// Chemin : frontend/src/pages/admin/AdminAnalytics.jsx

import { useEffect, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { BarChart2, Package, Store, TrendingUp, Award } from 'lucide-react';
import api from '../../api/axios';
import { formatPrice } from '../../utils/formatPrice';

const COLORS = ['#0A3D62','#7c3aed','#f39c12','#16a34a','#ef4444','#06b6d4','#ec4899','#f97316'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ backgroundColor: 'white', border: '1px solid #e8eaed', borderRadius: '0.75rem', padding: '0.75rem 1rem', boxShadow: '0 4px 16px rgba(0,0,0,0.1)', fontSize: '0.82rem' }}>
      <p style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: '0.3rem' }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || '#0A3D62' }}>
          {p.name} : {typeof p.value === 'number' && p.value > 1000 ? formatPrice(p.value) : p.value}
        </p>
      ))}
    </div>
  );
};

const AdminAnalytics = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders]     = useState([]);
  const [vendors, setVendors]   = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/admin/products'),
      api.get('/admin/orders'),
      api.get('/admin/vendors'),
    ]).then(([p, o, v]) => {
      setProducts(p.data || []);
      setOrders(o.data   || []);
      setVendors(v.data  || []);
    }).finally(() => setLoading(false));
  }, []);

  // Top produits par nombre de commandes
  const topProducts = () => {
    const map = {};
    orders.forEach(order => {
      (order.order_items || []).forEach(item => {
        const name = item.products?.name || 'Inconnu';
        if (!map[name]) map[name] = { name, commandes: 0, revenus: 0 };
        map[name].commandes += item.quantity || 1;
        map[name].revenus   += (item.unit_price || 0) * (item.quantity || 1);
      });
    });
    return Object.values(map)
      .sort((a, b) => b.commandes - a.commandes)
      .slice(0, 8);
  };

  // Top vendeurs par CA
  const topVendors = () => {
    return vendors
      .filter(v => v.is_verified)
      .map(v => ({
        name:    v.shop_name,
        email:   v.users?.email,
        revenus: 0,
        produits: products.filter(p => p.vendor_id === v.id).length,
      }))
      .slice(0, 8);
  };

  // Produits par catégorie
  const byCategory = () => {
    const map = {};
    products.forEach(p => {
      const cat = p.category || 'Autre';
      map[cat] = (map[cat] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  };

  // Produits en rupture de stock
  const outOfStock = products.filter(p => p.stock === 0 && p.is_active);

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: '#6b7280' }}>Chargement...</div>;

  const topProductsData = topProducts();
  const topVendorsData  = topVendors();
  const categoryData    = byCategory();

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <BarChart2 size={24} color="#0A3D62" />
        <div>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Analytiques</h1>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Performance de la plateforme</p>
        </div>
      </div>

      {/* KPIs rapides */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {[
          { Icon: Package,    color: '#0A3D62', label: 'Produits actifs',      value: products.filter(p => p.is_active).length },
          { Icon: Store,      color: '#7c3aed', label: 'Vendeurs vérifiés',    value: vendors.filter(v => v.is_verified).length },
          { Icon: TrendingUp, color: '#f39c12', label: 'Taux de livraison',    value: orders.length ? `${Math.round((orders.filter(o => o.status === 'delivered').length / orders.length) * 100)}%` : '0%' },
          { Icon: Award,      color: '#ef4444', label: 'Ruptures de stock',    value: outOfStock.length },
        ].map((k, i) => (
          <div key={i} style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '0.75rem', backgroundColor: k.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <k.Icon size={20} color={k.color} />
            </div>
            <div>
              <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>{k.label}</p>
              <p style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1a1a2e' }}>{k.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Graphiques top produits + catégories */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>

        {/* Top produits commandés */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1.25rem' }}>
            Top produits commandés
          </h2>
          {topProductsData.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem 0' }}>Aucune donnée</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={topProductsData} layout="vertical" barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#4b5563' }} tickLine={false} axisLine={false} width={90} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="commandes" name="Commandes" radius={[0, 4, 4, 0]}>
                  {topProductsData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Produits par catégorie */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1.25rem' }}>
            Produits par catégorie
          </h2>
          {categoryData.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem 0' }}>Aucune donnée</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={categoryData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Produits" radius={[6, 6, 0, 0]}>
                  {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Top vendeurs */}
      <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.5rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <Store size={18} color="#0A3D62" />
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e' }}>Classement vendeurs</h2>
        </div>
        {topVendorsData.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem' }}>Aucun vendeur vérifié</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.75rem' }}>
            {topVendorsData.map((v, i) => (
              <div key={i} style={{
                padding: '1rem', borderRadius: '0.75rem',
                border: `1px solid ${i === 0 ? '#bfdbfe' : '#f1f5f9'}`,
                backgroundColor: i === 0 ? '#EBF5FB' : '#f9fafb',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    backgroundColor: COLORS[i % COLORS.length] + '20',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: '0.85rem', color: COLORS[i % COLORS.length],
                  }}>{i + 1}</div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1a1a2e' }}>{v.name}</p>
                    <p style={{ fontSize: '0.72rem', color: '#9ca3af' }}>{v.produits} produit{v.produits > 1 ? 's' : ''}</p>
                  </div>
                </div>
                {i === 0 && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.3rem' }}>
                    <Award size={12} color="#f59e0b" />
                    <span style={{ fontSize: '0.72rem', color: '#f59e0b', fontWeight: 600 }}>Meilleur vendeur</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Ruptures de stock */}
      {outOfStock.length > 0 && (
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #fecaca', padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Package size={18} color="#dc2626" />
            <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#dc2626' }}>
              Produits en rupture de stock ({outOfStock.length})
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {outOfStock.slice(0, 5).map(p => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', backgroundColor: '#fef2f2', borderRadius: '0.5rem', fontSize: '0.82rem' }}>
                <span style={{ fontWeight: 500, color: '#1a1a2e' }}>{p.name}</span>
                <span style={{ color: '#dc2626', fontWeight: 600 }}>Rupture</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminAnalytics;