// Chemin : frontend/src/pages/public/ProductDetail.jsx

import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../utils/formatPrice';
import { whatsappLink } from '../../utils/whatsapp';

const ProductDetail = () => {
  const { id }         = useParams();
  const { addToCart }  = useCart();
  const { user }       = useAuth();
  const navigate       = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty]         = useState(1);
  const [added, setAdded]     = useState(false);
  const [error, setError]     = useState('');

  useEffect(() => {
    setLoading(true);
    api.get(`/products/${id}`)
      .then(r => setProduct(r.data))
      .catch(() => setError('Produit introuvable'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/panier');
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '6rem', color: '#6b7280' }}>
      Chargement...
    </div>
  );

  if (error || !product) return (
    <div style={{ textAlign: 'center', padding: '6rem' }}>
      <p style={{ color: '#6b7280', marginBottom: '1rem' }}>😕 {error || 'Produit introuvable'}</p>
      <Link to="/catalogue" style={{ color: '#0A3D62', fontWeight: 600 }}>← Retour au catalogue</Link>
    </div>
  );

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* Fil d'Ariane */}
      <div style={{ fontSize: '0.82rem', color: '#6b7280', marginBottom: '1.5rem', display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: '#6b7280', textDecoration: 'none' }}>Accueil</Link>
        <span>›</span>
        <Link to="/catalogue" style={{ color: '#6b7280', textDecoration: 'none' }}>Catalogue</Link>
        <span>›</span>
        <span style={{ color: '#1a1a2e', fontWeight: 500 }}>{product.name}</span>
      </div>

      {/* Grille principale */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>

        {/* ── Image ── */}
        <div style={{
          borderRadius: '1.25rem', overflow: 'hidden',
          backgroundColor: '#f1f5f9',
          aspectRatio: '1', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
        }}>
          {product.image_url ? (
            <img src={product.image_url} alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span style={{ fontSize: '6rem', color: '#cbd5e1' }}>🛍️</span>
          )}
        </div>

        {/* ── Infos ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Catégorie + nom */}
          {product.category && (
            <span style={{
              display: 'inline-block',
              backgroundColor: '#EBF5FB', color: '#0A3D62',
              fontSize: '0.78rem', fontWeight: 600,
              padding: '0.25rem 0.75rem', borderRadius: '9999px',
              width: 'fit-content',
            }}>{product.category}</span>
          )}

          <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e', lineHeight: 1.3 }}>
            {product.name}
          </h1>

          {/* Boutique */}
          <p style={{ fontSize: '0.88rem', color: '#6b7280' }}>
            Vendu par <strong style={{ color: '#0A3D62' }}>{product.vendors?.shop_name}</strong>
          </p>

          {/* Prix */}
          <p style={{ fontSize: '2rem', fontWeight: 800, color: '#0A3D62' }}>
            {formatPrice(product.price)}
          </p>

          {/* Description */}
          {product.description && (
            <p style={{ fontSize: '0.92rem', color: '#4b5563', lineHeight: 1.75 }}>
              {product.description}
            </p>
          )}

          {/* Stock */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.5rem',
            fontSize: '0.875rem', fontWeight: 500,
            color: product.stock > 0 ? '#16a34a' : '#dc2626',
          }}>
            <span>{product.stock > 0 ? '✓' : '✗'}</span>
            <span>{product.stock > 0 ? `${product.stock} en stock` : 'Rupture de stock'}</span>
          </div>

          {/* Quantité */}
          {product.stock > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#374151' }}>Quantité</span>
              <div style={{
                display: 'flex', alignItems: 'center',
                border: '1.5px solid #e2e8f0', borderRadius: '0.75rem',
                overflow: 'hidden',
              }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={qtyBtn}>−</button>
                <span style={{ padding: '0.5rem 1.25rem', fontWeight: 600, fontSize: '1rem', color: '#1a1a2e' }}>
                  {qty}
                </span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} style={qtyBtn}>+</button>
              </div>
            </div>
          )}

          {/* Boutons d'action */}
          {product.stock > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <button onClick={handleAddToCart} style={{
                ...actionBtn,
                backgroundColor: added ? '#16a34a' : '#0A3D62',
              }}>
                {added ? '✓ Ajouté au panier !' : '🛒 Ajouter au panier'}
              </button>
              <button onClick={handleBuyNow} style={{
                ...actionBtn,
                backgroundColor: 'transparent',
                border: '2px solid #0A3D62',
                color: '#0A3D62',
              }}>
                Commander maintenant
              </button>
            </div>
          )}

          {/* Paiement à la livraison */}
          <div style={{
            backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0',
            borderRadius: '0.75rem', padding: '0.85rem 1rem',
            display: 'flex', alignItems: 'center', gap: '0.6rem',
            fontSize: '0.85rem', color: '#166534',
          }}>
            <span>💵</span>
            <span>Paiement à la livraison — payez en cash à la réception</span>
          </div>

          {/* Bouton WhatsApp */}
          {product.vendors?.whatsapp && (
            <a
              href={whatsappLink(product.vendors.whatsapp, product.name)}
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                gap: '0.6rem', backgroundColor: '#25D366',
                color: 'white', padding: '0.85rem',
                borderRadius: '0.75rem', textDecoration: 'none',
                fontWeight: 600, fontSize: '0.95rem',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1ebe5d'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#25D366'}
            >
              <svg viewBox="0 0 24 24" style={{ width: '20px', height: '20px', fill: 'white' }}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Contacter le vendeur sur WhatsApp
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const qtyBtn = {
  padding: '0.5rem 1rem', background: 'none', border: 'none',
  fontSize: '1.2rem', cursor: 'pointer', color: '#374151',
  fontFamily: 'Inter, sans-serif', transition: 'background 0.15s',
};

const actionBtn = {
  width: '100%', padding: '0.9rem',
  borderRadius: '0.75rem', border: 'none',
  color: 'white', fontWeight: 600, fontSize: '1rem',
  cursor: 'pointer', transition: 'all 0.2s',
  fontFamily: 'Inter, sans-serif',
};

export default ProductDetail;