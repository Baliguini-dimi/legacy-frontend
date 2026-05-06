// Chemin : frontend/src/pages/admin/AdminBanners.jsx

import { useEffect, useState } from 'react';
import { Megaphone, Plus, Pencil, Trash2, Eye, EyeOff, AlertCircle, Check, X } from 'lucide-react';
import api from '../../api/axios';

const GRADIENTS = [
  { from: '#e74c3c', to: '#c0392b', label: 'Rouge' },
  { from: '#0A3D62', to: '#1a6494', label: 'Bleu' },
  { from: '#f39c12', to: '#e67e22', label: 'Orange' },
  { from: '#16a34a', to: '#15803d', label: 'Vert' },
  { from: '#7c3aed', to: '#6d28d9', label: 'Violet' },
];

const empty = { title: '', subtitle: '', cta_label: 'En profiter', cta_link: '/catalogue', color_from: '#e74c3c', color_to: '#c0392b' };

const AdminBanners = () => {
  const [banners, setBanners]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [form, setForm]         = useState(empty);
  const [editId, setEditId]     = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving]     = useState(false);
  const [confirm, setConfirm]   = useState(null);

  const load = () => {
    api.get('/admin/banners').then(r => setBanners(r.data)).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const setF = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = async () => {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      if (editId) {
        const { data } = await api.put(`/admin/banners/${editId}`, form);
        setBanners(prev => prev.map(b => b.id === editId ? data : b));
      } else {
        const { data } = await api.post('/admin/banners', form);
        setBanners(prev => [...prev, data]);
      }
      setForm(empty); setEditId(null); setShowForm(false);
    } catch { alert('Erreur'); }
    finally { setSaving(false); }
  };

  const handleToggle = async (b) => {
    const { data } = await api.put(`/admin/banners/${b.id}`, { is_active: !b.is_active });
    setBanners(prev => prev.map(x => x.id === b.id ? data : x));
  };

  const handleDelete = async (id) => {
    await api.delete(`/admin/banners/${id}`);
    setBanners(prev => prev.filter(b => b.id !== id));
    setConfirm(null);
  };

  const startEdit = (b) => {
    setForm({ title: b.title, subtitle: b.subtitle || '', cta_label: b.cta_label || '', cta_link: b.cta_link || '', color_from: b.color_from, color_to: b.color_to });
    setEditId(b.id); setShowForm(true);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
            <Megaphone size={24} color="#0A3D62" />
            <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Bannières promo</h1>
          </div>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>{banners.length} bannière{banners.length > 1 ? 's' : ''}</p>
        </div>
        <button onClick={() => { setForm(empty); setEditId(null); setShowForm(true); }} style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          backgroundColor: '#0A3D62', color: 'white',
          padding: '0.6rem 1.25rem', borderRadius: '0.75rem',
          border: 'none', fontWeight: 600, cursor: 'pointer',
          fontFamily: 'Inter, sans-serif', fontSize: '0.875rem',
        }}>
          <Plus size={16} /> Nouvelle bannière
        </button>
      </div>

      {/* Formulaire */}
      {showForm && (
        <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: '1.25rem' }}>
            {editId ? 'Modifier la bannière' : 'Nouvelle bannière'}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={lbl}>Titre *</label>
              <input className="input" placeholder="Ex: Livraison offerte dès 10 000 FCFA"
                value={form.title} onChange={e => setF('title', e.target.value)} />
            </div>
            <div>
              <label style={lbl}>Sous-titre</label>
              <input className="input" placeholder="Description courte de l'offre"
                value={form.subtitle} onChange={e => setF('subtitle', e.target.value)} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={lbl}>Texte du bouton</label>
                <input className="input" placeholder="En profiter"
                  value={form.cta_label} onChange={e => setF('cta_label', e.target.value)} />
              </div>
              <div>
                <label style={lbl}>Lien du bouton</label>
                <input className="input" placeholder="/catalogue"
                  value={form.cta_link} onChange={e => setF('cta_link', e.target.value)} />
              </div>
            </div>
            <div>
              <label style={lbl}>Couleur du dégradé</label>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {GRADIENTS.map(g => (
                  <button key={g.from} onClick={() => { setF('color_from', g.from); setF('color_to', g.to); }} style={{
                    padding: '0.4rem 0.85rem', borderRadius: '0.5rem',
                    background: `linear-gradient(135deg, ${g.from}, ${g.to})`,
                    color: 'white', border: `3px solid ${form.color_from === g.from ? '#1a1a2e' : 'transparent'}`,
                    cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600,
                    fontFamily: 'Inter, sans-serif',
                  }}>{g.label}</button>
                ))}
              </div>
            </div>

            {/* Aperçu */}
            <div>
              <label style={lbl}>Aperçu</label>
              <div style={{
                background: `linear-gradient(135deg, ${form.color_from}, ${form.color_to})`,
                borderRadius: '0.75rem', padding: '1.25rem 1.5rem', color: 'white',
              }}>
                <p style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.25rem' }}>
                  {form.title || 'Titre de la bannière'}
                </p>
                {form.subtitle && <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>{form.subtitle}</p>}
                {form.cta_label && (
                  <div style={{
                    display: 'inline-block', marginTop: '0.75rem',
                    backgroundColor: 'white', color: form.color_from,
                    padding: '0.4rem 1rem', borderRadius: '0.5rem',
                    fontSize: '0.82rem', fontWeight: 700,
                  }}>{form.cta_label}</div>
                )}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={handleSave} disabled={saving} style={{
                flex: 2, padding: '0.75rem', borderRadius: '0.75rem',
                backgroundColor: '#0A3D62', color: 'white',
                border: 'none', fontWeight: 600, cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
              }}>
                <Check size={15} /> {saving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
              <button onClick={() => { setShowForm(false); setEditId(null); }} style={{
                flex: 1, padding: '0.75rem', borderRadius: '0.75rem',
                border: '1.5px solid #e2e8f0', backgroundColor: 'white',
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
              }}>Annuler</button>
            </div>
          </div>
        </div>
      )}

      {/* Liste bannières */}
      {loading ? (
        <p style={{ textAlign: 'center', color: '#6b7280', padding: '3rem' }}>Chargement...</p>
      ) : banners.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px dashed #cbd5e1' }}>
          <Megaphone size={40} color="#cbd5e1" style={{ margin: '0 auto 1rem', display: 'block' }} />
          <p style={{ color: '#6b7280' }}>Aucune bannière pour l'instant.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {banners.map(b => (
            <div key={b.id} style={{ opacity: b.is_active ? 1 : 0.6 }}>
              {/* Aperçu bannière */}
              <div style={{
                background: `linear-gradient(135deg, ${b.color_from}, ${b.color_to})`,
                borderRadius: '0.75rem 0.75rem 0 0', padding: '1.25rem 1.5rem', color: 'white',
              }}>
                <p style={{ fontWeight: 800, fontSize: '1rem', marginBottom: '0.2rem' }}>{b.title}</p>
                {b.subtitle && <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.82rem' }}>{b.subtitle}</p>}
              </div>
              {/* Actions */}
              <div style={{
                backgroundColor: 'white', borderRadius: '0 0 0.75rem 0.75rem',
                border: '1px solid #e8eaed', borderTop: 'none',
                padding: '0.75rem 1.25rem',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span style={{
                  fontSize: '0.75rem', fontWeight: 600,
                  color: b.is_active ? '#166534' : '#991b1b',
                  backgroundColor: b.is_active ? '#dcfce7' : '#fee2e2',
                  padding: '0.2rem 0.6rem', borderRadius: '9999px',
                }}>
                  {b.is_active ? 'Active' : 'Désactivée'}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => handleToggle(b)} style={actionBtn}>
                    {b.is_active ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                  <button onClick={() => startEdit(b)} style={actionBtn}>
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => setConfirm({ id: b.id, title: b.title })} style={{ ...actionBtn, borderColor: '#fecaca', color: '#dc2626' }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {confirm && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '1.25rem', padding: '2rem', maxWidth: '400px', width: '100%' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertCircle size={22} color="#dc2626" />
              </div>
              <h3 style={{ fontWeight: 700, color: '#1a1a2e' }}>Supprimer cette bannière ?</h3>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setConfirm(null)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: '1.5px solid #e2e8f0', backgroundColor: 'white', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Annuler</button>
              <button onClick={() => handleDelete(confirm.id)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: 'none', backgroundColor: '#dc2626', color: 'white', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const lbl = { display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.4rem' };
const actionBtn = { padding: '0.4rem 0.6rem', borderRadius: '0.5rem', border: '1.5px solid #e2e8f0', color: '#374151', backgroundColor: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center' };

export default AdminBanners;