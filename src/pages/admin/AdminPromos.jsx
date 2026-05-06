// Chemin : frontend/src/pages/admin/AdminPromos.jsx

import { useState } from 'react';
import { Tag, Plus, Trash2, Copy, CheckCircle, AlertCircle, RefreshCw } from 'lucide-react';

const generateCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return 'LEGACY-' + Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

const empty = { code: '', type: 'percent', value: '', min_order: '', max_uses: '', expires_at: '', description: '' };

const AdminPromos = () => {
  const [promos, setPromos]     = useState(() => {
    const s = localStorage.getItem('legacy_promos');
    return s ? JSON.parse(s) : [];
  });
  const [form, setForm]         = useState({ ...empty, code: generateCode() });
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving]     = useState(false);
  const [copied, setCopied]     = useState(null);
  const [confirm, setConfirm]   = useState(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const save = () => {
    if (!form.code || !form.value) return;
    setSaving(true);
    const newPromo = {
      ...form,
      id:         Date.now(),
      uses:       0,
      is_active:  true,
      created_at: new Date().toLocaleDateString('fr-CI'),
    };
    const updated = [newPromo, ...promos];
    setPromos(updated);
    localStorage.setItem('legacy_promos', JSON.stringify(updated));
    setForm({ ...empty, code: generateCode() });
    setShowForm(false);
    setSaving(false);
  };

  const togglePromo = (id) => {
    const updated = promos.map(p => p.id === id ? { ...p, is_active: !p.is_active } : p);
    setPromos(updated);
    localStorage.setItem('legacy_promos', JSON.stringify(updated));
  };

  const deletePromo = (id) => {
    const updated = promos.filter(p => p.id !== id);
    setPromos(updated);
    localStorage.setItem('legacy_promos', JSON.stringify(updated));
    setConfirm(null);
  };

  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Tag size={24} color="#0A3D62" />
          <div>
            <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Codes promo</h1>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              {promos.filter(p => p.is_active).length} actif{promos.filter(p => p.is_active).length > 1 ? 's' : ''} · {promos.length} total
            </p>
          </div>
        </div>
        <button onClick={() => setShowForm(true)} style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          backgroundColor: '#0A3D62', color: 'white',
          padding: '0.6rem 1.25rem', borderRadius: '0.75rem',
          border: 'none', fontWeight: 600, cursor: 'pointer',
          fontFamily: 'Inter, sans-serif', fontSize: '0.875rem',
        }}>
          <Plus size={16} /> Créer un code
        </button>
      </div>

      {/* Formulaire */}
      {showForm && (
        <div className="card" style={{ marginBottom: '2rem', padding: '1.75rem' }}>
          <h3 style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: '1.25rem', fontSize: '1rem' }}>
            Nouveau code promo
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* Code */}
            <div>
              <label style={lbl}>Code *</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input className="input" value={form.code}
                  onChange={e => set('code', e.target.value.toUpperCase())}
                  style={{ flex: 1, fontWeight: 700, letterSpacing: '0.05em' }}
                  placeholder="LEGACY-XXXX"
                />
                <button onClick={() => set('code', generateCode())} style={{
                  padding: '0 0.85rem', borderRadius: '0.75rem',
                  border: '1.5px solid #e2e8f0', backgroundColor: 'white',
                  cursor: 'pointer', display: 'flex', alignItems: 'center',
                }} title="Générer un code aléatoire">
                  <RefreshCw size={16} color="#6b7280" />
                </button>
              </div>
            </div>

            {/* Description */}
            <div>
              <label style={lbl}>Description</label>
              <input className="input" placeholder="Ex: Promo lancement janvier"
                value={form.description} onChange={e => set('description', e.target.value)} />
            </div>

            {/* Type + Valeur */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={lbl}>Type de réduction *</label>
                <select className="input" value={form.type} onChange={e => set('type', e.target.value)}
                  style={{ cursor: 'pointer' }}>
                  <option value="percent">Pourcentage (%)</option>
                  <option value="fixed">Montant fixe (FCFA)</option>
                </select>
              </div>
              <div>
                <label style={lbl}>Valeur *</label>
                <div style={{ position: 'relative' }}>
                  <input className="input" type="number" min="0"
                    placeholder={form.type === 'percent' ? '10' : '1000'}
                    value={form.value} onChange={e => set('value', e.target.value)}
                    style={{ paddingRight: '2.5rem' }} />
                  <span style={{ position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '0.875rem' }}>
                    {form.type === 'percent' ? '%' : 'F'}
                  </span>
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={lbl}>Commande min. (FCFA)</label>
                <input className="input" type="number" min="0" placeholder="0"
                  value={form.min_order} onChange={e => set('min_order', e.target.value)} />
              </div>
              <div>
                <label style={lbl}>Utilisations max.</label>
                <input className="input" type="number" min="1" placeholder="Illimité"
                  value={form.max_uses} onChange={e => set('max_uses', e.target.value)} />
              </div>
              <div>
                <label style={lbl}>Expire le</label>
                <input className="input" type="date"
                  value={form.expires_at} onChange={e => set('expires_at', e.target.value)} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={save} disabled={saving || !form.code || !form.value} style={{
                flex: 2, padding: '0.85rem', borderRadius: '0.75rem',
                backgroundColor: '#0A3D62', color: 'white',
                border: 'none', fontWeight: 600, cursor: 'pointer',
                fontFamily: 'Inter, sans-serif',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
                opacity: (!form.code || !form.value) ? 0.5 : 1,
              }}>
                <CheckCircle size={15} /> {saving ? 'Création...' : 'Créer le code'}
              </button>
              <button onClick={() => setShowForm(false)} style={{
                flex: 1, padding: '0.85rem', borderRadius: '0.75rem',
                border: '1.5px solid #e2e8f0', backgroundColor: 'white',
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
              }}>Annuler</button>
            </div>
          </div>
        </div>
      )}

      {/* Liste codes */}
      {promos.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px dashed #cbd5e1' }}>
          <Tag size={40} color="#cbd5e1" style={{ margin: '0 auto 1rem', display: 'block' }} />
          <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Aucun code promo créé.</p>
          <button onClick={() => setShowForm(true)} style={{
            backgroundColor: '#0A3D62', color: 'white',
            padding: '0.65rem 1.5rem', borderRadius: '0.75rem',
            border: 'none', fontWeight: 600, cursor: 'pointer',
            fontFamily: 'Inter, sans-serif',
          }}>Créer mon premier code</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {promos.map(p => {
            const isExpired = p.expires_at && new Date(p.expires_at) < new Date();
            const isMaxed   = p.max_uses && p.uses >= Number(p.max_uses);
            const effective = p.is_active && !isExpired && !isMaxed;

            return (
              <div key={p.id} style={{
                backgroundColor: 'white', borderRadius: '1rem',
                border: `1px solid ${effective ? '#e8eaed' : '#fecaca'}`,
                padding: '1rem 1.25rem',
                display: 'flex', alignItems: 'center', gap: '1rem',
                opacity: effective ? 1 : 0.7,
              }}>
                {/* Code */}
                <div style={{
                  backgroundColor: effective ? '#EBF5FB' : '#fef2f2',
                  borderRadius: '0.6rem', padding: '0.5rem 0.85rem',
                  flexShrink: 0,
                }}>
                  <p style={{ fontWeight: 900, fontSize: '0.95rem', color: effective ? '#0A3D62' : '#dc2626', letterSpacing: '0.06em' }}>
                    {p.code}
                  </p>
                </div>

                {/* Infos */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#16a34a' }}>
                      -{p.value}{p.type === 'percent' ? '%' : ' FCFA'}
                    </span>
                    {p.description && <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>{p.description}</span>}
                    <span style={{
                      fontSize: '0.68rem', fontWeight: 600,
                      backgroundColor: effective ? '#dcfce7' : '#fee2e2',
                      color: effective ? '#166534' : '#991b1b',
                      padding: '0.1rem 0.5rem', borderRadius: '9999px',
                    }}>
                      {isExpired ? 'Expiré' : isMaxed ? 'Épuisé' : p.is_active ? 'Actif' : 'Désactivé'}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                    {p.uses} utilisation{p.uses > 1 ? 's' : ''}
                    {p.max_uses && ` / ${p.max_uses}`}
                    {p.min_order && ` · Min. ${Number(p.min_order).toLocaleString()} FCFA`}
                    {p.expires_at && ` · Expire le ${new Date(p.expires_at).toLocaleDateString('fr-CI')}`}
                  </p>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                  <button onClick={() => copyCode(p.code)} style={{
                    padding: '0.4rem 0.75rem', borderRadius: '0.6rem',
                    border: '1.5px solid #e2e8f0', color: '#374151',
                    backgroundColor: 'white', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: '0.3rem',
                    fontSize: '0.78rem', fontWeight: 500, fontFamily: 'Inter, sans-serif',
                  }}>
                    {copied === p.code ? <CheckCircle size={13} color="#16a34a" /> : <Copy size={13} />}
                    {copied === p.code ? 'Copié !' : 'Copier'}
                  </button>
                  <button onClick={() => togglePromo(p.id)} style={{
                    padding: '0.4rem 0.75rem', borderRadius: '0.6rem',
                    border: `1.5px solid ${p.is_active ? '#fcd34d' : '#bbf7d0'}`,
                    color: p.is_active ? '#92400e' : '#166534',
                    backgroundColor: 'white', cursor: 'pointer',
                    fontSize: '0.78rem', fontWeight: 500, fontFamily: 'Inter, sans-serif',
                  }}>
                    {p.is_active ? 'Désactiver' : 'Activer'}
                  </button>
                  <button onClick={() => setConfirm(p.id)} style={{
                    padding: '0.4rem 0.6rem', borderRadius: '0.6rem',
                    border: '1.5px solid #fecaca', color: '#dc2626',
                    backgroundColor: 'white', cursor: 'pointer',
                  }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal confirmation */}
      {confirm && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '1.25rem', padding: '2rem', maxWidth: '400px', width: '100%' }}>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <AlertCircle size={22} color="#dc2626" />
              </div>
              <h3 style={{ fontWeight: 700, color: '#1a1a2e' }}>Supprimer ce code ?</h3>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button onClick={() => setConfirm(null)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: '1.5px solid #e2e8f0', backgroundColor: 'white', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Annuler</button>
              <button onClick={() => deletePromo(confirm)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: 'none', backgroundColor: '#dc2626', color: 'white', fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const lbl = { display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.4rem' };

export default AdminPromos;