// Chemin : frontend/src/pages/vendor/VendorProducts.jsx

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Plus, Eye, Trash2, AlertCircle } from 'lucide-react';
import api from '../../api/axios';
import { formatPrice } from '../../utils/formatPrice';

const VendorProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [confirm, setConfirm]   = useState(null);

  const load = () => {
    setLoading(true);
    api.get('/products/mine')
      .then(r => setProducts(r.data || []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (id, name) => {
    setDeleting(id);
    try {
      await api.delete(`/products/${id}`);
      setProducts(prev => prev.filter(p => p.id !== id));
      setConfirm(null);
    } catch {
      alert('Erreur lors de la suppression');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
            <Package size={24} color="#0A3D62" />
            <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Mes produits</h1>
          </div>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
            {products.length} produit{products.length > 1 ? 's' : ''} dans votre catalogue
          </p>
        </div>
        <Link to="/vendeur/ajouter" style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          backgroundColor: '#0A3D62', color: 'white',
          padding: '0.6rem 1.25rem', borderRadius: '0.75rem',
          textDecoration: 'none', fontWeight: 600, fontSize: '0.875rem',
        }}>
          <Plus size={16} /> Ajouter un produit
        </Link>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', color: '#6b7280', padding: '3rem' }}>Chargement...</p>
      ) : products.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '4rem',
          backgroundColor: 'white', borderRadius: '1rem',
          border: '1px dashed #cbd5e1',
        }}>
          <Package size={48} color="#cbd5e1" style={{ margin: '0 auto 1rem', display: 'block' }} />
          <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Vous n'avez pas encore de produits.</p>
          <Link to="/vendeur/ajouter" style={{
            backgroundColor: '#0A3D62', color: 'white',
            padding: '0.75rem 1.5rem', borderRadius: '0.75rem',
            textDecoration: 'none', fontWeight: 600,
          }}>
            Ajouter mon premier produit
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {products.map(p => (
            <div key={p.id} style={{
              backgroundColor: 'white', borderRadius: '1rem',
              border: '1px solid #e8eaed', padding: '1rem',
              display: 'flex', alignItems: 'center', gap: '1rem',
              transition: 'box-shadow 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.06)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>

              {/* Image */}
              <div style={{
                width: '72px', height: '72px', flexShrink: 0,
                borderRadius: '0.75rem', backgroundColor: '#f1f5f9',
                overflow: 'hidden',
              }}>
                {p.image_url
                  ? <img src={p.image_url} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Package size={28} color="#cbd5e1" />
                    </div>
                }
              </div>

              {/* Infos */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1a1a2e' }}>{p.name}</h3>
                  {p.category && (
                    <span style={{
                      backgroundColor: '#EBF5FB', color: '#0A3D62',
                      fontSize: '0.7rem', fontWeight: 600,
                      padding: '0.15rem 0.5rem', borderRadius: '9999px',
                    }}>{p.category}</span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.82rem' }}>
                  <span style={{ fontWeight: 700, color: '#0A3D62' }}>{formatPrice(p.price)}</span>
                  <span style={{ color: p.stock > 0 ? '#16a34a' : '#dc2626', fontWeight: 500 }}>
                    Stock : {p.stock}
                  </span>
                  <span style={{
                    color: p.is_active ? '#16a34a' : '#dc2626', fontWeight: 500,
                  }}>
                    {p.is_active ? 'Actif' : 'Désactivé'}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                <Link to={`/produit/${p.id}`} style={{
                  padding: '0.45rem 0.9rem', borderRadius: '0.6rem',
                  border: '1.5px solid #e2e8f0', color: '#374151',
                  fontSize: '0.8rem', textDecoration: 'none', fontWeight: 500,
                  display: 'flex', alignItems: 'center', gap: '0.3rem',
                }}>
                  <Eye size={13} /> Voir
                </Link>
                <button onClick={() => setConfirm({ id: p.id, name: p.name })}
                  disabled={deleting === p.id} style={{
                    padding: '0.45rem 0.9rem', borderRadius: '0.6rem',
                    border: '1.5px solid #fecaca', color: '#dc2626',
                    backgroundColor: 'white', fontSize: '0.8rem',
                    cursor: 'pointer', fontWeight: 500,
                    fontFamily: 'Inter, sans-serif',
                    display: 'flex', alignItems: 'center', gap: '0.3rem',
                    opacity: deleting === p.id ? 0.5 : 1,
                  }}>
                  <Trash2 size={13} /> {deleting === p.id ? '...' : 'Supprimer'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal confirmation */}
      {confirm && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '1.25rem', padding: '2rem', maxWidth: '420px', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertCircle size={22} color="#dc2626" />
              </div>
              <div>
                <h3 style={{ fontWeight: 700, color: '#1a1a2e', fontSize: '1rem' }}>Supprimer ce produit ?</h3>
                <p style={{ fontSize: '0.82rem', color: '#6b7280' }}>Cette action est irréversible</p>
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '1.5rem' }}>
              Le produit <strong>"{confirm.name}"</strong> sera désactivé.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setConfirm(null)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: '1.5px solid #e2e8f0', backgroundColor: 'white', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                Annuler
              </button>
              <button onClick={() => handleDelete(confirm.id, confirm.name)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: 'none', backgroundColor: '#dc2626', color: 'white', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                <Trash2 size={15} /> Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorProducts;