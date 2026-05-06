// Chemin : frontend/src/pages/admin/AdminCommissions.jsx

import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DollarSign, Download, TrendingUp, Store } from 'lucide-react';
import api from '../../api/axios';
import { formatPrice } from '../../utils/formatPrice';

const COLORS = ['#0A3D62','#16a34a','#f39c12','#7c3aed','#ef4444','#06b6d4','#ec4899'];

const AdminCommissions = () => {
  const [stats, setStats]   = useState(null);
  const [orders, setOrders] = useState([]);
  const [monthly, setMonthly] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/admin/stats'),
      api.get('/admin/orders'),
      api.get('/admin/commissions'),
    ]).then(([s, o, m]) => {
      setStats(s.data);
      setOrders(o.data || []);
      setMonthly(m.data || []);
    }).finally(() => setLoading(false));
  }, []);

  // Commissions par vendeur
  const byVendor = () => {
    const map = {};
    orders.forEach(o => {
      const name = o.users?.name || 'Inconnu';
      if (!map[name]) map[name] = { name, total: 0, commission: 0, orders: 0 };
      map[name].total      += Number(o.total_price || 0);
      map[name].commission += Number(o.commission  || 0);
      map[name].orders     += 1;
    });
    return Object.values(map).sort((a, b) => b.commission - a.commission);
  };

  // Export CSV commissions
  const exportCSV = () => {
    const rows = [
      ['Mois', 'Commandes', 'Chiffre d\'affaires', 'Commission'],
      ...monthly.map(m => [
        new Date(m.month).toLocaleDateString('fr-CI', { month: 'long', year: 'numeric' }),
        m.total_orders, m.total_revenue, m.total_commission,
      ]),
    ];
    const csv  = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = 'legacy_commissions.csv'; a.click();
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: '#6b7280' }}>Chargement...</div>;

  const totalComm = orders.reduce((s, o) => s + Number(o.commission || 0), 0);
  const vendorData = byVendor();
  const pieData = vendorData.slice(0, 6).map(v => ({ name: v.name, value: Math.round(v.commission) }));

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
            <DollarSign size={24} color="#0A3D62" />
            <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Commissions</h1>
          </div>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>1% prélevé sur chaque commande</p>
        </div>
        <button onClick={exportCSV} style={{
          display: 'flex', alignItems: 'center', gap: '0.4rem',
          padding: '0.6rem 1.25rem', borderRadius: '0.75rem',
          border: '1.5px solid #e2e8f0', backgroundColor: 'white',
          color: '#374151', fontSize: '0.875rem', fontWeight: 500,
          cursor: 'pointer', fontFamily: 'Inter, sans-serif',
        }}>
          <Download size={15} /> Export CSV
        </button>
      </div>

      {/* Carte total */}
      <div style={{
        background: 'linear-gradient(135deg, #0A3D62, #1a6494)',
        borderRadius: '1.25rem', padding: '2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', color: 'white',
      }}>
        <div>
          <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.4rem' }}>
            Total commissions encaissées
          </p>
          <p style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
            {formatPrice(totalComm)}
          </p>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.4rem' }}>
            Sur {orders.length} commandes · {stats?.verified_vendors || 0} vendeurs actifs
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <TrendingUp size={48} color="rgba(255,255,255,0.2)" />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>

        {/* Graphique camembert */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1rem' }}>
            Répartition par client
          </h2>
          {pieData.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#9ca3af', padding: '3rem 0' }}>Aucune donnée</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={10}>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={v => formatPrice(v)} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Tableau mensuel */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1rem' }}>
            Historique mensuel
          </h2>
          {monthly.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#9ca3af', padding: '3rem 0' }}>
              Aucune commission pour l'instant
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '220px', overflowY: 'auto' }}>
              {monthly.map((m, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid #f9fafb' }}>
                  <span style={{ fontSize: '0.82rem', color: '#4b5563', fontWeight: 500 }}>
                    {new Date(m.month).toLocaleDateString('fr-CI', { month: 'long', year: 'numeric' })}
                  </span>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 700, color: '#16a34a' }}>
                      {formatPrice(m.total_commission)}
                    </p>
                    <p style={{ fontSize: '0.72rem', color: '#9ca3af' }}>{m.total_orders} commandes</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Top clients par commission */}
      <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Store size={18} color="#0A3D62" />
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e' }}>
            Clients par volume de commandes
          </h2>
        </div>
        {vendorData.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem 0' }}>Aucune donnée</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {vendorData.map((v, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                padding: '0.75rem 1rem', borderRadius: '0.75rem',
                backgroundColor: i === 0 ? '#EBF5FB' : 'white',
                border: `1px solid ${i === 0 ? '#bfdbfe' : '#f1f5f9'}`,
              }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%',
                  backgroundColor: COLORS[i % COLORS.length] + '20',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.8rem', fontWeight: 700, color: COLORS[i % COLORS.length], flexShrink: 0,
                }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1a1a2e' }}>{v.name}</p>
                  <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>{v.orders} commande{v.orders > 1 ? 's' : ''}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0A3D62' }}>{formatPrice(v.total)}</p>
                  <p style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 600 }}>
                    Comm: {formatPrice(v.commission)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCommissions;