// Chemin : frontend/src/pages/admin/AdminProducts.jsx

import { useEffect, useState } from 'react';
import {
  Package, Search, Eye, EyeOff, Trash2,
  AlertCircle, CheckCircle, XCircle, Filter,
} from 'lucide-react';
import api from '../../api/axios';
import { formatPrice } from '../../utils/formatPrice';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('all');
  const [confirm, setConfirm]   = useState(null);
  const [toggling, setToggling] = useState(null);

  useEffect(() => {
    api.get('/admin/products')
      .then(r => setProducts(r.data))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (id) => {
    setToggling(id);
    try {
      const { data } = await api.put(`/admin/products/${id}/toggle`);
      setProducts(prev => prev.map(p => p.id === id ? { ...p, is_active: data.product.is_active } : p));
    } catch { alert('Erreur'); }
    finally { setToggling(null); }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/products/${id}`);
      setProducts(prev => prev.filter(p => p.id !== id));
      setConfirm(null);
    } catch { alert('Erreur lors de la suppression'); }
  };

  const filtered = products.filter(p => {
    const matchFilter =
      filter === 'all'      ? true :
      filter === 'active'   ? p.is_active :
      filter === 'inactive' ? !p.is_active : true;
    const matchSearch = !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.vendors?.shop_name?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const counts = {
    all:      products.length,
    active:   products.filter(p => p.is_active).length,
    inactive: products.filter(p => !p.is_active).length,
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
            <Package size={24} color="#0A3D62" />
            <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Modération produits</h1>
          </div>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
            {counts.active} actif{counts.active > 1 ? 's' : ''} · {counts.inactive} désactivé{counts.inactive > 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Filtres */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        {[
          { key: 'all',      label: `Tous (${counts.all})`             },
          { key: 'active',   label: `Actifs (${counts.active})`        },
          { key: 'inactive', label: `Désactivés (${counts.inactive})`  },
        ].map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)} style={{
            padding: '0.45rem 1.1rem', borderRadius: '9999px',
            border: `1.5px solid ${filter === f.key ? '#0A3D62' : '#e2e8f0'}`,
            backgroundColor: filter === f.key ? '#0A3D62' : 'white',
            color: filter === f.key ? 'white' : '#374151',
            fontSize: '0.85rem', fontWeight: 500,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          }}>{f.label}</button>
        ))}
      </div>

      {/* Recherche */}
      <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
        <Search size={16} color="#9ca3af" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher par nom ou boutique..."
          className="input" style={{ paddingLeft: '2.5rem' }} />
      </div>

      {/* Liste */}
      {loading ? (
        <p style={{ textAlign: 'center', color: '#6b7280', padding: '3rem' }}>Chargement...</p>
      ) : filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px dashed #cbd5e1' }}>
          <Package size={40} color="#cbd5e1" style={{ margin: '0 auto 1rem', display: 'block' }} />
          <p style={{ color: '#6b7280' }}>Aucun produit trouvé.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {filtered.map(p => (
            <div key={p.id} style={{
              backgroundColor: 'white', borderRadius: '1rem',
              border: `1px solid ${p.is_active ? '#e8eaed' : '#fecaca'}`,
              padding: '1rem 1.25rem',
              display: 'flex', alignItems: 'center', gap: '1rem',
              opacity: p.is_active ? 1 : 0.75,
              transition: 'all 0.2s',
            }}>
              {/* Image */}
              <div style={{
                width: '60px', height: '60px', borderRadius: '0.75rem',
                backgroundColor: '#f1f5f9', overflow: 'hidden', flexShrink: 0,
              }}>
                {p.image_url
                  ? <img src={p.image_url} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Package size={24} color="#cbd5e1" />
                    </div>
                }
              </div>

              {/* Infos */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#1a1a2e' }}>{p.name}</p>
                  {p.category && (
                    <span style={{ backgroundColor: '#EBF5FB', color: '#0A3D62', fontSize: '0.68rem', fontWeight: 600, padding: '0.1rem 0.5rem', borderRadius: '9999px' }}>
                      {p.category}
                    </span>
                  )}
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.25rem',
                    backgroundColor: p.is_active ? '#dcfce7' : '#fee2e2',
                    color: p.is_active ? '#166534' : '#991b1b',
                    fontSize: '0.68rem', fontWeight: 600,
                    padding: '0.1rem 0.5rem', borderRadius: '9999px',
                  }}>
                    {p.is_active ? <CheckCircle size={10} /> : <XCircle size={10} />}
                    {p.is_active ? 'Actif' : 'Désactivé'}
                  </span>
                </div>
                <p style={{ fontSize: '0.78rem', color: '#6b7280' }}>
                  {p.vendors?.shop_name} · {p.vendors?.users?.email}
                </p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.2rem', fontSize: '0.78rem' }}>
                  <span style={{ color: '#0A3D62', fontWeight: 700 }}>{formatPrice(p.price)}</span>
                  <span style={{ color: p.stock > 0 ? '#16a34a' : '#dc2626' }}>
                    Stock : {p.stock}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                <button onClick={() => handleToggle(p.id)} disabled={toggling === p.id} style={{
                  padding: '0.45rem 0.85rem', borderRadius: '0.6rem',
                  border: `1.5px solid ${p.is_active ? '#fcd34d' : '#bbf7d0'}`,
                  color: p.is_active ? '#92400e' : '#166534',
                  backgroundColor: 'white', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '0.35rem',
                  fontSize: '0.78rem', fontWeight: 500,
                  fontFamily: 'Inter, sans-serif',
                  opacity: toggling === p.id ? 0.5 : 1,
                }}>
                  {p.is_active ? <EyeOff size={13} /> : <Eye size={13} />}
                  {toggling === p.id ? '...' : p.is_active ? 'Désactiver' : 'Activer'}
                </button>
                <button onClick={() => setConfirm({ id: p.id, name: p.name })} style={{
                  padding: '0.45rem 0.75rem', borderRadius: '0.6rem',
                  border: '1.5px solid #fecaca', color: '#dc2626',
                  backgroundColor: 'white', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '0.35rem',
                  fontSize: '0.78rem', fontWeight: 500,
                  fontFamily: 'Inter, sans-serif',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fef2f2'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'white'}>
                  <Trash2 size={13} /> Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal confirmation */}
      {confirm && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '1.25rem', padding: '2rem', maxWidth: '420px', width: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertCircle size={22} color="#dc2626" />
              </div>
              <div>
                <h3 style={{ fontWeight: 700, color: '#1a1a2e', fontSize: '1rem' }}>Supprimer ce produit ?</h3>
                <p style={{ fontSize: '0.82rem', color: '#6b7280' }}>Cette action est irréversible</p>
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#4b5563', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              Le produit <strong>"{confirm.name}"</strong> sera définitivement supprimé.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setConfirm(null)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: '1.5px solid #e2e8f0', backgroundColor: 'white', color: '#374151', fontWeight: 500, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                Annuler
              </button>
              <button onClick={() => handleDelete(confirm.id)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: 'none', backgroundColor: '#dc2626', color: 'white', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <Trash2 size={15} /> Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;