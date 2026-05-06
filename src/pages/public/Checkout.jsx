// Chemin : frontend/src/pages/public/Checkout.jsx

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Phone, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import api from '../../api/axios';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import MobileMoney from '../../components/ui/MobileMoney';

const Checkout = () => {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm]           = useState({ delivery_address: '', delivery_phone: '', note: '' });
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [success, setSuccess]     = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (items.length === 0) return setError('Votre panier est vide');
    setLoading(true);

    try {
      await api.post('/orders', {
        items: items.map(i => ({ product_id: i.id, quantity: i.qty })),
        delivery_address: form.delivery_address,
        delivery_phone:   form.delivery_phone,
        note:             form.note,
        payment_method:   paymentMethod,
      });
      clearCart();
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la commande');
    } finally {
      setLoading(false);
    }
  };

  // Écran de succès
  if (success) return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '5rem 1.5rem', textAlign: 'center' }}>
      <div style={{
        width: '80px', height: '80px', borderRadius: '50%',
        backgroundColor: '#dcfce7', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 1.5rem',
      }}>
        <CheckCircle size={40} color="#16a34a" />
      </div>
      <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#16a34a', marginBottom: '0.75rem' }}>
        Commande confirmée !
      </h2>
      <p style={{ color: '#4b5563', lineHeight: 1.7, marginBottom: '2rem' }}>
        Votre commande a été enregistrée. Le vendeur vous contactera pour la livraison.
        Paiement à la livraison en cash.
      </p>
      <Link to="/" style={{
        backgroundColor: '#0A3D62', color: 'white',
        padding: '0.9rem 2rem', borderRadius: '0.75rem',
        fontWeight: 700, textDecoration: 'none', display: 'inline-block',
      }}>
        Retour à l'accueil
      </Link>
    </div>
  );

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '2rem' }}>
        Finaliser la commande
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>

        {/* ── Formulaire livraison ── */}
        <div className="card" style={{ padding: '1.75rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={18} color="#0A3D62" /> Informations de livraison
          </h2>

          {error && (
            <div style={{
              backgroundColor: '#fef2f2', border: '1px solid #fecaca',
              color: '#dc2626', borderRadius: '0.75rem',
              padding: '0.75rem 1rem', marginBottom: '1.25rem',
              fontSize: '0.875rem', display: 'flex', gap: '0.5rem', alignItems: 'center',
            }}>
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={lbl}>
                <MapPin size={14} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
                Adresse de livraison *
              </label>
              <input className="input" required
                placeholder="Quartier, commune, repère..."
                value={form.delivery_address}
                onChange={e => set('delivery_address', e.target.value)}
              />
            </div>

            <div>
              <label style={lbl}>
                <Phone size={14} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
                Téléphone de livraison *
              </label>
              <input className="input" required
                placeholder="+225 07 00 00 00 00"
                value={form.delivery_phone}
                onChange={e => set('delivery_phone', e.target.value)}
              />
            </div>

            <div>
              <label style={lbl}>
                <MessageSquare size={14} style={{ marginRight: '0.4rem', verticalAlign: 'middle' }} />
                Note pour le vendeur (optionnel)
              </label>
              <textarea className="input" rows={3}
                placeholder="Instructions spéciales, couleur, taille..."
                value={form.note}
                onChange={e => set('note', e.target.value)}
                style={{ resize: 'vertical', fontFamily: 'Inter, sans-serif' }}
              />
            </div>

            {/* Mobile Money */}
            <MobileMoney selected={paymentMethod} onChange={setPaymentMethod} />

            {/* Note cash */}
            {paymentMethod === 'cash' && (
              <div style={{
                backgroundColor: '#fffbeb', border: '1px solid #fcd34d',
                borderRadius: '0.75rem', padding: '1rem',
                fontSize: '0.875rem', color: '#92400e', lineHeight: 1.6,
              }}>
                Paiement à la livraison — Préparez le montant exact en espèces.
              </div>
            )}

            <button type="submit" disabled={loading} style={{
              backgroundColor: '#0A3D62', color: 'white',
              padding: '1rem', borderRadius: '0.75rem',
              border: 'none', fontWeight: 600, fontSize: '1rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'Inter, sans-serif',
              opacity: loading ? 0.7 : 1,
              display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: '0.5rem',
              transition: 'background 0.2s',
            }}>
              <CheckCircle size={18} />
              {loading ? 'Envoi en cours...' : 'Confirmer la commande'}
            </button>
          </form>
        </div>

        {/* ── Résumé commande ── */}
        <div style={{ position: 'sticky', top: '80px' }}>
          <div className="card">
            <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1rem' }}>
              Votre commande
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
              {items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <div style={{
                    width: '48px', height: '48px', borderRadius: '0.5rem',
                    backgroundColor: '#f1f5f9', overflow: 'hidden', flexShrink: 0,
                  }}>
                    {item.image_url
                      ? <img src={item.image_url} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🛍️</div>
                    }
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1a1a2e', lineHeight: 1.3 }}>{item.name}</p>
                    <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>× {item.qty}</p>
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#0A3D62', flexShrink: 0 }}>
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: '#1a1a2e' }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#0A3D62' }}>
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <Link to="/panier" style={{
              display: 'block', textAlign: 'center',
              color: '#6b7280', fontSize: '0.82rem', textDecoration: 'none',
            }}>
              ← Modifier le panier
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const lbl = {
  display: 'block', fontSize: '0.875rem',
  fontWeight: 500, color: '#374151', marginBottom: '0.4rem',
};

export default Checkout;