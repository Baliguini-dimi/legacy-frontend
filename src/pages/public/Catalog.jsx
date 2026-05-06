// Chemin : frontend/src/pages/public/Catalog.jsx

import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../../api/axios';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

const CATEGORIES = ['Tous', 'Électronique', 'Mode', 'Maison', 'Alimentaire', 'Beauté', 'Sport', 'Autre'];

// ── Carte produit ───────────────────────────────────────
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div style={{
      backgroundColor: 'white', borderRadius: '1rem',
      border: '1px solid #e8eaed', overflow: 'hidden',
      transition: 'transform 0.2s, box-shadow 0.2s',
      display: 'flex', flexDirection: 'column',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 12px 32px rgba(10,61,98,0.12)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
    }}>
      <Link to={`/produit/${product.id}`}>
        <div style={{ height: '190px', backgroundColor: '#f1f5f9', overflow: 'hidden', position: 'relative' }}>
          {product.image_url ? (
            <img src={product.image_url} alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
              onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
              onMouseLeave={e => e.target.style.transform = 'scale(1)'}
            />
          ) : (
            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', color: '#cbd5e1' }}>🛍️</div>
          )}
          {product.category && (
            <span style={{
              position: 'absolute', top: '0.6rem', left: '0.6rem',
              backgroundColor: 'rgba(10,61,98,0.85)', color: 'white',
              fontSize: '0.7rem', fontWeight: 600,
              padding: '0.2rem 0.6rem', borderRadius: '9999px',
            }}>{product.category}</span>
          )}
          {product.stock === 0 && (
            <div style={{
              position: 'absolute', inset: 0,
              backgroundColor: 'rgba(0,0,0,0.45)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ color: 'white', fontWeight: 700, fontSize: '0.9rem' }}>Rupture de stock</span>
            </div>
          )}
        </div>
      </Link>

      <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <Link to={`/produit/${product.id}`} style={{ textDecoration: 'none' }}>
            <h3 style={{
              fontSize: '0.92rem', fontWeight: 600, color: '#1a1a2e',
              marginBottom: '0.25rem', lineHeight: 1.4,
              display: '-webkit-box', WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical', overflow: 'hidden',
            }}>{product.name}</h3>
          </Link>
          <p style={{ fontSize: '0.78rem', color: '#6b7280', marginBottom: '0.75rem' }}>
            {product.vendors?.shop_name}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '1.05rem', fontWeight: 700, color: '#0A3D62' }}>
            {formatPrice(product.price)}
          </span>
          <button onClick={handleAdd} disabled={product.stock === 0} style={{
            backgroundColor: added ? '#16a34a' : product.stock === 0 ? '#e2e8f0' : '#0A3D62',
            color: product.stock === 0 ? '#9ca3af' : 'white',
            border: 'none', padding: '0.45rem 0.85rem',
            borderRadius: '0.6rem', fontSize: '0.78rem', fontWeight: 600,
            cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
            transition: 'background-color 0.2s',
            fontFamily: 'Inter, sans-serif',
          }}>
            {added ? '✓ Ajouté' : '+ Panier'}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Page Catalogue ──────────────────────────────────────
const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);

  const category = searchParams.get('category') || 'Tous';
  const search   = searchParams.get('search')   || '';

  // Charger les produits à chaque changement de filtre
  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category !== 'Tous') params.category = category;
    if (search)               params.search   = search;

    api.get('/products', { params })
      .then(r => setProducts(r.data))
      .finally(() => setLoading(false));
  }, [category, search]);

  const handleSearch = (e) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (e.target.value) next.set('search', e.target.value);
      else next.delete('search');
      return next;
    });
  };

  const handleCategory = (cat) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (cat === 'Tous') next.delete('category');
      else next.set('category', cat);
      next.delete('search');
      return next;
    });
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '0.25rem' }}>
          Catalogue
        </h1>
        <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>
          {loading ? '...' : `${products.length} produit${products.length > 1 ? 's' : ''} disponible${products.length > 1 ? 's' : ''}`}
        </p>
      </div>

      {/* Barre de recherche */}
      <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
        <span style={{
          position: 'absolute', left: '1rem', top: '50%',
          transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '1.1rem',
        }}>🔍</span>
        <input
          className="input"
          placeholder="Rechercher un produit..."
          defaultValue={search}
          onChange={handleSearch}
          style={{ paddingLeft: '2.75rem' }}
        />
      </div>

      {/* Filtres catégories */}
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {CATEGORIES.map(cat => (
          <button key={cat} onClick={() => handleCategory(cat)} style={{
            padding: '0.45rem 1.1rem',
            borderRadius: '9999px',
            border: `1.5px solid ${category === cat ? '#0A3D62' : '#e2e8f0'}`,
            backgroundColor: category === cat ? '#0A3D62' : 'white',
            color: category === cat ? 'white' : '#374151',
            fontSize: '0.85rem', fontWeight: 500,
            cursor: 'pointer', transition: 'all 0.2s',
            fontFamily: 'Inter, sans-serif',
          }}>
            {cat}
          </button>
        ))}
      </div>

      {/* Grille produits */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#6b7280' }}>
          Chargement...
        </div>
      ) : products.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '5rem 1rem',
          backgroundColor: 'white', borderRadius: '1rem',
          border: '1px dashed #cbd5e1',
        }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>😕</div>
          <p style={{ color: '#6b7280', fontSize: '1rem', marginBottom: '1rem' }}>
            Aucun produit trouvé.
          </p>
          <button onClick={() => setSearchParams({})} style={{
            color: '#0A3D62', fontWeight: 600, background: 'none',
            border: 'none', cursor: 'pointer', fontSize: '0.9rem',
            fontFamily: 'Inter, sans-serif',
          }}>
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1.25rem',
        }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default Catalog;