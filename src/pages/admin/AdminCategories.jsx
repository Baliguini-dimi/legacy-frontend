// Chemin : frontend/src/pages/admin/AdminCategories.jsx

import { useEffect, useState } from 'react';
import { Tag, Plus, Pencil, Trash2, Check, X, AlertCircle } from 'lucide-react';
import api from '../../api/axios';

const COLORS = [
  '#3b82f6','#ec4899','#f59e0b','#22c55e',
  '#a855f7','#ef4444','#6b7280','#0A3D62',
  '#06b6d4','#f97316','#84cc16','#e11d48',
];

const AdminCategories = () => {
  const [cats, setCats]         = useState([]);
  const [loading, setLoading]   = useState(true);
  const [editing, setEditing]   = useState(null); // { id, name, color }
  const [adding, setAdding]     = useState(false);
  const [newCat, setNewCat]     = useState({ name: '', color: '#3b82f6' });
  const [confirm, setConfirm]   = useState(null);
  const [saving, setSaving]     = useState(false);

  const load = () => {
    api.get('/admin/categories')
      .then(r => setCats(r.data))
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const handleAdd = async () => {
    if (!newCat.name.trim()) return;
    setSaving(true);
    try {
      const { data } = await api.post('/admin/categories', { ...newCat, sort_order: cats.length + 1 });
      setCats(prev => [...prev, data]);
      setNewCat({ name: '', color: '#3b82f6' });
      setAdding(false);
    } catch (err) { alert(err.response?.data?.message || 'Erreur'); }
    finally { setSaving(false); }
  };

  const handleUpdate = async () => {
    setSaving(true);
    try {
      const { data } = await api.put(`/admin/categories/${editing.id}`, { name: editing.name, color: editing.color });
      setCats(prev => prev.map(c => c.id === editing.id ? data : c));
      setEditing(null);
    } catch (err) { alert('Erreur'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/admin/categories/${id}`);
      setCats(prev => prev.filter(c => c.id !== id));
      setConfirm(null);
    } catch { alert('Erreur'); }
  };

  const handleToggle = async (cat) => {
    const { data } = await api.put(`/admin/categories/${cat.id}`, { is_active: !cat.is_active });
    setCats(prev => prev.map(c => c.id === cat.id ? data : c));
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
            <Tag size={24} color="#0A3D62" />
            <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Catégories</h1>
          </div>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>{cats.length} catégorie{cats.length > 1 ? 's' : ''}</p>
        </div>
        <button onClick={() => setAdding(true)} style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          backgroundColor: '#0A3D62', color: 'white',
          padding: '0.6rem 1.25rem', borderRadius: '0.75rem',
          border: 'none', fontWeight: 600, cursor: 'pointer',
          fontFamily: 'Inter, sans-serif', fontSize: '0.875rem',
        }}>
          <Plus size={16} /> Ajouter
        </button>
      </div>

      {/* Formulaire ajout */}
      {adding && (
        <div className="card" style={{ marginBottom: '1.5rem', padding: '1.25rem' }}>
          <h3 style={{ fontWeight: 600, color: '#1a1a2e', marginBottom: '1rem', fontSize: '0.95rem' }}>
            Nouvelle catégorie
          </h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#374151', marginBottom: '0.35rem' }}>
                Nom *
              </label>
              <input className="input" placeholder="Ex: Informatique"
                value={newCat.name} onChange={e => setNewCat(n => ({ ...n, name: e.target.value }))} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 500, color: '#374151', marginBottom: '0.35rem' }}>
                Couleur
              </label>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {COLORS.map(c => (
                  <button key={c} onClick={() => setNewCat(n => ({ ...n, color: c }))} style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    backgroundColor: c, border: `3px solid ${newCat.color === c ? '#1a1a2e' : 'transparent'}`,
                    cursor: 'pointer',
                  }} />
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={handleAdd} disabled={saving} style={{
                padding: '0.6rem 1.25rem', borderRadius: '0.6rem',
                backgroundColor: '#0A3D62', color: 'white',
                border: 'none', fontWeight: 600, cursor: 'pointer',
                fontFamily: 'Inter, sans-serif', fontSize: '0.875rem',
                display: 'flex', alignItems: 'center', gap: '0.35rem',
              }}>
                <Check size={15} /> {saving ? '...' : 'Créer'}
              </button>
              <button onClick={() => setAdding(false)} style={{
                padding: '0.6rem 1rem', borderRadius: '0.6rem',
                border: '1.5px solid #e2e8f0', backgroundColor: 'white',
                color: '#374151', cursor: 'pointer', fontFamily: 'Inter, sans-serif',
              }}>
                <X size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Liste */}
      {loading ? (
        <p style={{ textAlign: 'center', color: '#6b7280', padding: '3rem' }}>Chargement...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {cats.map(cat => (
            <div key={cat.id} style={{
              backgroundColor: 'white', borderRadius: '1rem',
              border: '1px solid #e8eaed', padding: '1rem 1.25rem',
              display: 'flex', alignItems: 'center', gap: '1rem',
              opacity: cat.is_active ? 1 : 0.6,
            }}>
              {/* Couleur */}
              <div style={{
                width: '40px', height: '40px', borderRadius: '0.6rem',
                backgroundColor: (cat.color || '#6b7280') + '20',
                border: `2px solid ${cat.color || '#6b7280'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Tag size={18} color={cat.color || '#6b7280'} />
              </div>

              {/* Nom (éditable) */}
              <div style={{ flex: 1 }}>
                {editing?.id === cat.id ? (
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <input className="input" value={editing.name}
                      onChange={e => setEditing(ed => ({ ...ed, name: e.target.value }))}
                      style={{ maxWidth: '200px', padding: '0.4rem 0.75rem' }}
                    />
                    <div style={{ display: 'flex', gap: '0.3rem' }}>
                      {COLORS.map(c => (
                        <button key={c} onClick={() => setEditing(ed => ({ ...ed, color: c }))} style={{
                          width: '22px', height: '22px', borderRadius: '50%',
                          backgroundColor: c, border: `2.5px solid ${editing.color === c ? '#1a1a2e' : 'transparent'}`,
                          cursor: 'pointer',
                        }} />
                      ))}
                    </div>
                    <button onClick={handleUpdate} disabled={saving} style={{
                      padding: '0.35rem 0.75rem', borderRadius: '0.5rem',
                      backgroundColor: '#0A3D62', color: 'white',
                      border: 'none', cursor: 'pointer', fontSize: '0.8rem',
                      fontFamily: 'Inter, sans-serif',
                    }}>{saving ? '...' : 'Enregistrer'}</button>
                    <button onClick={() => setEditing(null)} style={{
                      padding: '0.35rem 0.6rem', borderRadius: '0.5rem',
                      border: '1.5px solid #e2e8f0', backgroundColor: 'white',
                      cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                    }}><X size={13} /></button>
                  </div>
                ) : (
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a2e' }}>{cat.name}</p>
                    <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.1rem' }}>
                      Ordre : {cat.sort_order} · {cat.is_active ? 'Active' : 'Désactivée'}
                    </p>
                  </div>
                )}
              </div>

              {/* Actions */}
              {editing?.id !== cat.id && (
                <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                  <button onClick={() => handleToggle(cat)} style={{
                    padding: '0.4rem 0.75rem', borderRadius: '0.6rem',
                    border: `1.5px solid ${cat.is_active ? '#fcd34d' : '#bbf7d0'}`,
                    color: cat.is_active ? '#92400e' : '#166534',
                    backgroundColor: 'white', cursor: 'pointer',
                    fontSize: '0.75rem', fontWeight: 500, fontFamily: 'Inter, sans-serif',
                  }}>
                    {cat.is_active ? 'Désactiver' : 'Activer'}
                  </button>
                  <button onClick={() => setEditing({ id: cat.id, name: cat.name, color: cat.color || '#6b7280' })} style={{
                    padding: '0.4rem 0.6rem', borderRadius: '0.6rem',
                    border: '1.5px solid #e2e8f0', color: '#374151',
                    backgroundColor: 'white', cursor: 'pointer',
                  }}>
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => setConfirm({ id: cat.id, name: cat.name })} style={{
                    padding: '0.4rem 0.6rem', borderRadius: '0.6rem',
                    border: '1.5px solid #fecaca', color: '#dc2626',
                    backgroundColor: 'white', cursor: 'pointer',
                  }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {confirm && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '1.25rem', padding: '2rem', maxWidth: '400px', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertCircle size={22} color="#dc2626" />
              </div>
              <h3 style={{ fontWeight: 700, color: '#1a1a2e' }}>Supprimer "{confirm.name}" ?</h3>
            </div>
            <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '1.5rem' }}>
              Les produits de cette catégorie ne seront pas supprimés.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setConfirm(null)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: '1.5px solid #e2e8f0', backgroundColor: 'white', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                Annuler
              </button>
              <button onClick={() => handleDelete(confirm.id)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: 'none', backgroundColor: '#dc2626', color: 'white', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;