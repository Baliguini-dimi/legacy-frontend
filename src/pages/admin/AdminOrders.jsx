// Chemin : frontend/src/pages/admin/AdminOrders.jsx

import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { formatPrice } from '../../utils/formatPrice';

const STATUS = {
  pending:   { label: 'En attente',  cls: 'badge-yellow' },
  confirmed: { label: 'Confirmée',   cls: 'badge-blue'   },
  delivered: { label: 'Livrée',      cls: 'badge-green'  },
  cancelled: { label: 'Annulée',     cls: 'badge-red'    },
};

const AdminOrders = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter]   = useState('all');

  useEffect(() => {
    api.get('/admin/orders')
      .then(r => setOrders(r.data))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all'
    ? orders
    : orders.filter(o => o.status === filter);

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>
          Toutes les commandes
        </h1>
        <p style={{ color: '#6b7280', fontSize: '0.875rem', marginTop: '0.25rem' }}>
          {orders.length} commande{orders.length > 1 ? 's' : ''} sur la plateforme
        </p>
      </div>

      {/* Filtres statut */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {[
          { key: 'all',       label: 'Toutes' },
          { key: 'pending',   label: 'En attente' },
          { key: 'confirmed', label: 'Confirmées' },
          { key: 'delivered', label: 'Livrées' },
          { key: 'cancelled', label: 'Annulées' },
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
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
          <p style={{ color: '#6b7280' }}>Aucune commande.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filtered.map(order => {
            const s = STATUS[order.status] || STATUS.pending;
            return (
              <div key={order.id} style={{
                backgroundColor: 'white', borderRadius: '1rem',
                border: '1px solid #e8eaed', padding: '1.25rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1a1a2e' }}>
                      #{order.id?.slice(0, 8)}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: '0.1rem' }}>
                      Client : {order.users?.name} · {order.users?.email}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: '#6b7280' }}>
                      {new Date(order.created_at).toLocaleDateString('fr-CI', {
                        day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={s.cls} style={{ marginBottom: '0.4rem', display: 'inline-block' }}>{s.label}</span>
                    <p style={{ fontSize: '1rem', fontWeight: 700, color: '#0A3D62' }}>
                      {formatPrice(order.total_price)}
                    </p>
                    <p style={{ fontSize: '0.75rem', color: '#16a34a', fontWeight: 500 }}>
                      Commission : {formatPrice(order.commission)}
                    </p>
                  </div>
                </div>

                {/* Articles */}
                {order.order_items?.length > 0 && (
                  <div style={{
                    backgroundColor: '#f8f9fa', borderRadius: '0.6rem',
                    padding: '0.6rem 0.85rem', fontSize: '0.8rem', color: '#4b5563',
                  }}>
                    {order.order_items.map((item, i) => (
                      <span key={i}>
                        {item.products?.name} ×{item.quantity}
                        {i < order.order_items.length - 1 && ' · '}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;