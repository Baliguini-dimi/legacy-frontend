// Chemin : frontend/src/pages/admin/AdminReports.jsx

import { useEffect, useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { TrendingUp, ShoppingBag, DollarSign, Package, Download } from 'lucide-react';
import api from '../../api/axios';
import { formatPrice } from '../../utils/formatPrice';

// ── Tooltip personnalisé ────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      backgroundColor: 'white', border: '1px solid #e8eaed',
      borderRadius: '0.75rem', padding: '0.75rem 1rem',
      boxShadow: '0 4px 16px rgba(0,0,0,0.1)', fontSize: '0.82rem',
    }}>
      <p style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: '0.4rem' }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color, fontWeight: 500 }}>
          {p.name} : {p.name.includes('FCFA') || p.name.includes('Revenus') || p.name.includes('Commission')
            ? formatPrice(p.value)
            : p.value}
        </p>
      ))}
    </div>
  );
};

// ── Carte stat ──────────────────────────────────────────────
const StatCard = ({ Icon, label, value, sub, color }) => (
  <div style={{
    backgroundColor: 'white', borderRadius: '1rem',
    border: '1px solid #e8eaed', padding: '1.25rem',
    display: 'flex', alignItems: 'center', gap: '1rem',
  }}>
    <div style={{
      width: '50px', height: '50px', borderRadius: '0.75rem',
      backgroundColor: color + '18', flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <Icon size={22} color={color} />
    </div>
    <div>
      <p style={{ fontSize: '0.78rem', color: '#6b7280', marginBottom: '0.2rem' }}>{label}</p>
      <p style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1a1a2e', lineHeight: 1 }}>{value}</p>
      {sub && <p style={{ fontSize: '0.72rem', color: '#9ca3af', marginTop: '0.2rem' }}>{sub}</p>}
    </div>
  </div>
);

const AdminReports = () => {
  const [stats, setStats]     = useState(null);
  const [orders, setOrders]   = useState([]);
  const [period, setPeriod]   = useState('30'); // jours
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/admin/stats'),
      api.get('/admin/orders'),
    ]).then(([statsRes, ordersRes]) => {
      setStats(statsRes.data);
      setOrders(ordersRes.data || []);
    }).finally(() => setLoading(false));
  }, []);

  // Préparer les données pour les graphiques
  const prepareChartData = () => {
    const days = parseInt(period);
    const now  = new Date();
    const map  = {};

    // Initialiser les jours
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toLocaleDateString('fr-CI', { day: '2-digit', month: '2-digit' });
      map[key] = { date: key, revenus: 0, commissions: 0, commandes: 0 };
    }

    // Remplir avec les vraies commandes
    orders.forEach(order => {
      const d = new Date(order.created_at);
      const key = d.toLocaleDateString('fr-CI', { day: '2-digit', month: '2-digit' });
      if (map[key]) {
        map[key].revenus     += Number(order.total_price || 0);
        map[key].commissions += Number(order.commission || 0);
        map[key].commandes   += 1;
      }
    });

    return Object.values(map);
  };

  // Données par statut pour le BarChart
  const statusData = () => {
    const statuses = { pending: 0, confirmed: 0, delivered: 0, cancelled: 0 };
    orders.forEach(o => { if (statuses[o.status] !== undefined) statuses[o.status]++; });
    return [
      { name: 'En attente',  value: statuses.pending,   fill: '#f59e0b' },
      { name: 'Confirmées',  value: statuses.confirmed,  fill: '#3b82f6' },
      { name: 'Livrées',     value: statuses.delivered,  fill: '#16a34a' },
      { name: 'Annulées',    value: statuses.cancelled,  fill: '#ef4444' },
    ];
  };

  // Export CSV
  const exportCSV = () => {
    const data = prepareChartData();
    const rows = [
      ['Date', 'Revenus (FCFA)', 'Commissions (FCFA)', 'Commandes'],
      ...data.map(d => [d.date, d.revenus, d.commissions, d.commandes]),
    ];
    const csv  = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = `legacy_rapport_${period}j.csv`; a.click();
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: '#6b7280' }}>Chargement...</div>;

  const chartData  = prepareChartData();
  const totalCA    = orders.reduce((s, o) => s + Number(o.total_price || 0), 0);
  const totalComm  = orders.reduce((s, o) => s + Number(o.commission  || 0), 0);
  const delivered  = orders.filter(o => o.status === 'delivered').length;

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
            <TrendingUp size={24} color="#0A3D62" />
            <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Rapport financier</h1>
          </div>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Vue d'ensemble des performances de la plateforme</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {/* Sélecteur période */}
          {['7', '30', '90'].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{
              padding: '0.45rem 0.85rem', borderRadius: '0.6rem',
              border: `1.5px solid ${period === p ? '#0A3D62' : '#e2e8f0'}`,
              backgroundColor: period === p ? '#0A3D62' : 'white',
              color: period === p ? 'white' : '#374151',
              fontSize: '0.82rem', fontWeight: 500,
              cursor: 'pointer', fontFamily: 'Inter, sans-serif',
            }}>{p}j</button>
          ))}
          <button onClick={exportCSV} style={{
            display: 'flex', alignItems: 'center', gap: '0.4rem',
            padding: '0.45rem 1rem', borderRadius: '0.6rem',
            border: '1.5px solid #e2e8f0', backgroundColor: 'white',
            color: '#374151', fontSize: '0.82rem', fontWeight: 500,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          }}>
            <Download size={14} /> Export CSV
          </button>
        </div>
      </div>

      {/* Cartes stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <StatCard Icon={DollarSign} label="Chiffre d'affaires total"  value={formatPrice(totalCA)}   color="#0A3D62" sub={`${orders.length} commandes`} />
        <StatCard Icon={TrendingUp} label="Commissions générées"      value={formatPrice(totalComm)} color="#16a34a" sub="1% par commande" />
        <StatCard Icon={ShoppingBag} label="Commandes livrées"        value={delivered}              color="#7c3aed" sub={`sur ${orders.length} total`} />
        <StatCard Icon={Package}    label="Produits actifs"           value={stats?.active_products || 0} color="#f39c12" sub="sur la plateforme" />
      </div>

      {/* Graphique revenus (Area) */}
      <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.5rem', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1.25rem' }}>
          Évolution des revenus — {period} derniers jours
        </h2>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0A3D62" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#0A3D62" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorComm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#16a34a" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false}
              tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area type="monotone" dataKey="revenus"     name="Revenus (FCFA)"     stroke="#0A3D62" fill="url(#colorRev)"  strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="commissions" name="Commissions (FCFA)" stroke="#16a34a" fill="url(#colorComm)" strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Graphique commandes par statut (Bar) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1.25rem' }}>
            Commandes par statut
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={statusData()} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" name="Commandes" radius={[6, 6, 0, 0]}
                fill="#0A3D62"
                label={{ position: 'top', fontSize: 11, fill: '#6b7280' }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Commandes par jour (Bar) */}
        <div style={{ backgroundColor: 'white', borderRadius: '1rem', border: '1px solid #e8eaed', padding: '1.5rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1.25rem' }}>
            Commandes par jour
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData.slice(-14)} barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="commandes" name="Commandes" fill="#7c3aed" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;