// Chemin : frontend/src/pages/vendor/VendorAddProduct.jsx

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../api/axios';

const CATEGORIES = ['Électronique', 'Mode', 'Maison', 'Alimentaire', 'Beauté', 'Sport', 'Autre'];

const VendorAddProduct = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', description: '', price: '',
    stock: '', category: '', image_url: '',
  });
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // Génération description par IA (via backend)
  const handleAI = async () => {
    if (!form.name) return setError('Entrez d\'abord le nom du produit');
    setError('');
    setAiLoading(true);
    try {
      const { data } = await api.post('/ai/description', {
        productName: form.name,
        category: form.category,
      });
      set('description', data.description);
    } catch {
      setError('Génération IA indisponible pour l\'instant');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.price) return setError('Nom et prix sont obligatoires');
    setLoading(true);
    try {
      await api.post('/products', {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock) || 0,
      });
      navigate('/vendeur/produits');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* En-tête */}
      <div style={{ marginBottom: '2rem' }}>
        <Link to="/vendeur/produits" style={{ color: '#6b7280', fontSize: '0.875rem', textDecoration: 'none' }}>
          ← Mes produits
        </Link>
        <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e', marginTop: '0.5rem' }}>
          Ajouter un produit
        </h1>
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        {error && (
          <div style={{
            backgroundColor: '#fef2f2', border: '1px solid #fecaca',
            color: '#dc2626', borderRadius: '0.75rem',
            padding: '0.75rem 1rem', marginBottom: '1.25rem', fontSize: '0.875rem',
          }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Nom */}
          <div>
            <label style={labelStyle}>Nom du produit *</label>
            <input className="input" required placeholder="Ex: Chaise en rotin design"
              value={form.name} onChange={e => set('name', e.target.value)} />
          </div>

          {/* Description + IA */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
              <label style={labelStyle}>Description</label>
              <button type="button" onClick={handleAI} disabled={aiLoading} style={{
                backgroundColor: '#f3f0ff', color: '#7c3aed',
                border: 'none', borderRadius: '9999px',
                padding: '0.3rem 0.85rem', fontSize: '0.78rem',
                fontWeight: 600, cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                opacity: aiLoading ? 0.6 : 1,
              }}>
                {aiLoading ? '⏳ Génération...' : '✨ Générer avec IA'}
              </button>
            </div>
            <textarea className="input" rows={4}
              placeholder="Décrivez votre produit en détail..."
              value={form.description}
              onChange={e => set('description', e.target.value)}
              style={{ resize: 'vertical', fontFamily: 'Inter, sans-serif' }}
            />
          </div>

          {/* Prix + Stock */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={labelStyle}>Prix (FCFA) *</label>
              <input className="input" type="number" required min="0"
                placeholder="15000"
                value={form.price} onChange={e => set('price', e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Stock *</label>
              <input className="input" type="number" required min="0"
                placeholder="10"
                value={form.stock} onChange={e => set('stock', e.target.value)} />
            </div>
          </div>

          {/* Catégorie */}
          <div>
            <label style={labelStyle}>Catégorie</label>
            <select className="input" value={form.category} onChange={e => set('category', e.target.value)}
              style={{ fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}>
              <option value="">Sélectionner une catégorie...</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Image URL */}
          <div>
            <label style={labelStyle}>URL de l'image</label>
            <input className="input" placeholder="https://exemple.com/image.jpg"
              value={form.image_url} onChange={e => set('image_url', e.target.value)} />
            {form.image_url && (
              <div style={{ marginTop: '0.75rem', borderRadius: '0.75rem', overflow: 'hidden', height: '160px', backgroundColor: '#f1f5f9' }}>
                <img src={form.image_url} alt="Aperçu"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={e => e.target.style.display = 'none'}
                />
              </div>
            )}
          </div>

          {/* Boutons */}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Link to="/vendeur/produits" style={{
              flex: 1, textAlign: 'center', padding: '0.9rem',
              borderRadius: '0.75rem', border: '1.5px solid #e2e8f0',
              color: '#374151', textDecoration: 'none', fontWeight: 500,
              fontSize: '0.95rem',
            }}>
              Annuler
            </Link>
            <button type="submit" disabled={loading} className="btn-primary"
              style={{ flex: 2, padding: '0.9rem', fontSize: '0.95rem' }}>
              {loading ? 'Publication...' : '✓ Publier le produit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const labelStyle = {
  display: 'block', fontSize: '0.875rem',
  fontWeight: 500, color: '#374151', marginBottom: '0.4rem',
};

export default VendorAddProduct;