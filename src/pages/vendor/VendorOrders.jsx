// Chemin : frontend/src/pages/vendor/VendorOrders.jsx

import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { formatPrice } from '../../utils/formatPrice';

const STATUS_LABELS = {
  pending:   { label: 'En attente',  style: 'badge-yellow' },
  confirmed: { label: 'Confirmée',   style: 'badge-blue'   },
  delivered: { label: 'Livrée',      style: 'badge-green'  },
  cancelled: { label: 'Annulée',     style: 'badge-red'    },
};

const VendorOrders = () => {
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null);

  useEffect(() => {
    api.get('/orders/vendor')
      .then(r => setOrders(r.data))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  const handleStatus = async (orderId, newStatus) => {
    setUpdating(orderId);
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus });
      setOrders(prev => prev.map(o =>
        o.orders?.id === orderId
          ? { ...o, orders: { ...o.orders, status: newStatus } }
          : o
      ));
    } catch {
      alert('Erreur lors de la mise à jour');
    } finally {
      setUpdating(null);
    }
  };

  // Grouper les order_items par commande
  const grouped = orders.reduce((acc, item) => {
    const id = item.orders?.id;
    if (!id) return acc;
    if (!acc[id]) acc[id] = { order: item.orders, items: [] };
    acc[id].items.push(item);
    return acc;
  }, {});

  const groupedList = Object.values(grouped);

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '0.25rem' }}>
        Commandes reçues
      </h1>
      <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '2rem' }}>
        {groupedList.length} commande{groupedList.length > 1 ? 's' : ''}
      </p>

      {loading ? (
        <p style={{ textAlign: 'center', color: '#6b7280', padding: '3rem' }}>Chargement...</p>
      ) : groupedList.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '4rem',
          backgroundColor: 'white', borderRadius: '1rem',
          border: '1px dashed #cbd5e1',
        }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
          <p style={{ color: '#6b7280' }}>Aucune commande reçue pour l'instant.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {groupedList.map(({ order, items }) => {
            const status = STATUS_LABELS[order.status] || STATUS_LABELS.pending;
            return (
              <div key={order.id} style={{
                backgroundColor: 'white', borderRadius: '1rem',
                border: '1px solid #e8eaed', padding: '1.25rem',
              }}>
                {/* En-tête commande */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1a1a2e' }}>
                      Commande #{order.id?.slice(0, 8)}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: '0.15rem' }}>
                      {new Date(order.created_at).toLocaleDateString('fr-CI', {
                        day: 'numeric', month: 'long', year: 'numeric',
                      })}
                    </p>
                  </div>
                  <span className={status.style}>{status.label}</span>
                </div>

                {/* Articles */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                  {items.map((item, i) => (
                    <div key={i} style={{
                      display: 'flex', justifyContent: 'space-between',
                      fontSize: '0.85rem', color: '#4b5563',
                      padding: '0.4rem 0',
                      borderBottom: i < items.length - 1 ? '1px solid #f9fafb' : 'none',
                    }}>
                      <span>{item.products?.name} × {item.quantity}</span>
                      <span style={{ fontWeight: 600 }}>{formatPrice(item.unit_price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Infos livraison + total */}
                <div style={{
                  backgroundColor: '#f8f9fa', borderRadius: '0.75rem',
                  padding: '0.85rem 1rem', marginBottom: '1rem',
                  fontSize: '0.82rem', color: '#4b5563',
                  display: 'flex', flexDirection: 'column', gap: '0.3rem',
                }}>
                  <p>📍 {order.delivery_address}</p>
                  <p>📞 {order.delivery_phone}</p>
                  <p style={{ fontWeight: 700, color: '#0A3D62', marginTop: '0.3rem' }}>
                    Total : {formatPrice(order.total_price)}
                  </p>
                </div>

                {/* Changer statut */}
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {[
                    { s: 'confirmed', label: 'Confirmer',  color: '#2563eb' },
                    { s: 'delivered', label: 'Marquer livrée', color: '#16a34a' },
                    { s: 'cancelled', label: 'Annuler',    color: '#dc2626' },
                  ].map(({ s, label, color }) => (
                    order.status !== s && (
                      <button key={s}
                        onClick={() => handleStatus(order.id, s)}
                        disabled={updating === order.id}
                        style={{
                          padding: '0.4rem 0.9rem', borderRadius: '0.6rem',
                          border: `1.5px solid ${color}`,
                          color, backgroundColor: 'white',
                          fontSize: '0.78rem', fontWeight: 600,
                          cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                          opacity: updating === order.id ? 0.5 : 1,
                        }}>
                        {updating === order.id ? '...' : label}
                      </button>
                    )
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default VendorOrders;