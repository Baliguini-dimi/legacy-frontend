// Chemin : frontend/src/pages/public/Cart.jsx

import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/formatPrice';

const Cart = () => {
  const { items, removeFromCart, updateQty, clearCart, total, count } = useCart();
  const { user }    = useAuth();
  const navigate    = useNavigate();

  const handleCheckout = () => {
    if (!user) return navigate('/connexion');
    navigate('/commander');
  };

  if (items.length === 0) return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '5rem 1.5rem', textAlign: 'center' }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
      <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '0.5rem' }}>
        Votre panier est vide
      </h2>
      <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
        Explorez le catalogue et ajoutez des produits.
      </p>
      <Link to="/catalogue" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
        Voir le catalogue
      </Link>
    </div>
  );

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>
          Mon panier <span style={{ color: '#6b7280', fontWeight: 400, fontSize: '1rem' }}>({count} article{count > 1 ? 's' : ''})</span>
        </h1>
        <button onClick={clearCart} style={{
          background: 'none', border: 'none', color: '#dc2626',
          fontSize: '0.875rem', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          fontWeight: 500,
        }}>
          Vider le panier
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem', alignItems: 'start' }}>

        {/* ── Liste articles ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {items.map(item => (
            <div key={item.id} style={{
              backgroundColor: 'white', borderRadius: '1rem',
              border: '1px solid #e8eaed', padding: '1rem',
              display: 'flex', gap: '1rem', alignItems: 'center',
            }}>
              {/* Image */}
              <div style={{
                width: '90px', height: '90px', flexShrink: 0,
                borderRadius: '0.75rem', overflow: 'hidden',
                backgroundColor: '#f1f5f9',
              }}>
                {item.image_url ? (
                  <img src={item.image_url} alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', color: '#cbd5e1' }}>🛍️</div>
                )}
              </div>

              {/* Infos */}
              <div style={{ flex: 1 }}>
                <Link to={`/produit/${item.id}`} style={{ textDecoration: 'none' }}>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1a1a2e', marginBottom: '0.2rem' }}>
                    {item.name}
                  </h3>
                </Link>
                <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.75rem' }}>
                  {item.vendors?.shop_name}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {/* Contrôle quantité */}
                  <div style={{
                    display: 'flex', alignItems: 'center',
                    border: '1.5px solid #e2e8f0', borderRadius: '0.6rem',
                    overflow: 'hidden',
                  }}>
                    <button onClick={() => updateQty(item.id, item.qty - 1)} style={smallQtyBtn}>−</button>
                    <span style={{ padding: '0.3rem 0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} style={smallQtyBtn}>+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{
                    background: 'none', border: 'none', color: '#9ca3af',
                    cursor: 'pointer', fontSize: '0.8rem',
                    fontFamily: 'Inter, sans-serif',
                  }}>
                    Supprimer
                  </button>
                </div>
              </div>

              {/* Prix */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <p style={{ fontWeight: 700, fontSize: '1rem', color: '#0A3D62' }}>
                  {formatPrice(item.price * item.qty)}
                </p>
                <p style={{ fontSize: '0.78rem', color: '#9ca3af' }}>
                  {formatPrice(item.price)} / unité
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Récapitulatif ── */}
        <div style={{ position: 'sticky', top: '80px' }}>
          <div className="card">
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1.25rem' }}>
              Récapitulatif
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
              {items.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#4b5563' }}>
                  <span>{item.name} × {item.qty}</span>
                  <span>{formatPrice(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: '1rem', color: '#1a1a2e' }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: '1.2rem', color: '#0A3D62' }}>{formatPrice(total)}</span>
              </div>
            </div>

            {/* Paiement à la livraison */}
            <div style={{
              backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0',
              borderRadius: '0.6rem', padding: '0.6rem 0.85rem',
              fontSize: '0.8rem', color: '#166534', marginBottom: '1rem',
              display: 'flex', gap: '0.4rem',
            }}>
              <span>💵</span> Paiement à la livraison
            </div>

            <button onClick={handleCheckout} className="btn-primary" style={{ width: '100%', padding: '0.9rem' }}>
              {user ? 'Passer la commande' : 'Se connecter pour commander'}
            </button>

            <Link to="/catalogue" style={{
              display: 'block', textAlign: 'center',
              marginTop: '0.75rem', color: '#6b7280',
              fontSize: '0.85rem', textDecoration: 'none',
            }}>
              ← Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const smallQtyBtn = {
  padding: '0.3rem 0.65rem', background: 'none', border: 'none',
  fontSize: '1rem', cursor: 'pointer', color: '#374151',
  fontFamily: 'Inter, sans-serif',
};

export default Cart;