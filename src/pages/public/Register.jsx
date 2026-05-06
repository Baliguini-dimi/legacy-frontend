// Chemin : frontend/src/pages/public/Register.jsx

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User, Mail, Phone, Store, Lock, Eye, EyeOff,
  ShoppingBag, AlertCircle, Info,
} from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const Register = () => {
  const navigate  = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: '', email: '', password: '', confirm: '',
    role: 'client', phone: '', shop_name: '',
  });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm)
      return setError('Les mots de passe ne correspondent pas');
    if (form.password.length < 6)
      return setError('Le mot de passe doit contenir au moins 6 caractères');
    if (form.role === 'vendor' && !form.shop_name)
      return setError('Le nom de la boutique est obligatoire');

    setLoading(true);
    try {
      const payload = {
        name: form.name, email: form.email,
        password: form.password, role: form.role,
        phone: form.phone,
        ...(form.role === 'vendor' && { shop_name: form.shop_name }),
      };
      const { data } = await api.post('/auth/register', payload);
      login(data.user, data.token);
      if (data.user.role === 'vendor') return navigate('/vendeur');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', backgroundColor: '#F8F9FA',
      display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '2rem 1rem',
    }}>
      <div style={{ width: '100%', maxWidth: '500px' }}>

        {/* En-tête */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: '40px', height: '40px',
                background: 'linear-gradient(135deg, #f39c12, #e67e22)',
                borderRadius: '10px', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="white" opacity="0.9"/>
                  <polyline points="9 22 9 12 15 12 15 22" fill="#f39c12"/>
                </svg>
              </div>
              <span style={{ fontSize: '1.5rem', fontWeight: 900, color: '#0A3D62', letterSpacing: '0.08em' }}>
                LEGACY
              </span>
            </div>
          </Link>
          <p style={{ color: '#6b7280', marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Créez votre compte gratuitement
          </p>
        </div>

        <div className="card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1.5rem' }}>
            Inscription
          </h2>

          {/* Sélecteur de rôle */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
            {[
              { role: 'client', Icon: ShoppingBag, label: 'Acheteur' },
              { role: 'vendor', Icon: Store,       label: 'Vendeur'  },
            ].map(({ role, Icon, label }) => (
              <button key={role} type="button" onClick={() => set('role', role)} style={{
                padding: '0.85rem',
                borderRadius: '0.75rem',
                border: `2px solid ${form.role === role ? '#0A3D62' : '#e2e8f0'}`,
                backgroundColor: form.role === role ? '#EBF5FB' : 'white',
                color: form.role === role ? '#0A3D62' : '#6b7280',
                fontWeight: 600, cursor: 'pointer',
                transition: 'all 0.2s',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.9rem',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '0.5rem',
              }}>
                <Icon size={18} />
                {label}
              </button>
            ))}
          </div>

          {/* Erreur */}
          {error && (
            <div style={{
              backgroundColor: '#fef2f2', border: '1px solid #fecaca',
              color: '#dc2626', borderRadius: '0.75rem',
              padding: '0.75rem 1rem', marginBottom: '1rem',
              fontSize: '0.875rem', display: 'flex', gap: '0.5rem', alignItems: 'center',
            }}>
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            <Field label="Nom complet *" Icon={User}>
              <input className="input" required placeholder="Konan Yves"
                value={form.name} onChange={e => set('name', e.target.value)}
                style={{ paddingLeft: '2.5rem' }} />
            </Field>

            <Field label="Adresse email *" Icon={Mail}>
              <input className="input" type="email" required placeholder="vous@email.com"
                value={form.email} onChange={e => set('email', e.target.value)}
                style={{ paddingLeft: '2.5rem' }} />
            </Field>

            <Field label="Téléphone (WhatsApp)" Icon={Phone}>
              <input className="input" placeholder="+225 07 00 00 00 00"
                value={form.phone} onChange={e => set('phone', e.target.value)}
                style={{ paddingLeft: '2.5rem' }} />
            </Field>

            {form.role === 'vendor' && (
              <Field label="Nom de la boutique *" Icon={Store}>
                <input className="input" required placeholder="Ma Super Boutique"
                  value={form.shop_name} onChange={e => set('shop_name', e.target.value)}
                  style={{ paddingLeft: '2.5rem' }} />
              </Field>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <Field label="Mot de passe *" Icon={Lock}>
                <input className="input" type={showPwd ? 'text' : 'password'}
                  required placeholder="••••••••"
                  value={form.password} onChange={e => set('password', e.target.value)}
                  style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }} />
                <button type="button" onClick={() => setShowPwd(p => !p)} style={eyeBtn}>
                  {showPwd ? <EyeOff size={15} color="#9ca3af" /> : <Eye size={15} color="#9ca3af" />}
                </button>
              </Field>

              <Field label="Confirmer *" Icon={Lock}>
                <input className="input" type={showConfirm ? 'text' : 'password'}
                  required placeholder="••••••••"
                  value={form.confirm} onChange={e => set('confirm', e.target.value)}
                  style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }} />
                <button type="button" onClick={() => setShowConfirm(p => !p)} style={eyeBtn}>
                  {showConfirm ? <EyeOff size={15} color="#9ca3af" /> : <Eye size={15} color="#9ca3af" />}
                </button>
              </Field>
            </div>

            {form.role === 'vendor' && (
              <div style={{
                backgroundColor: '#fffbeb', border: '1px solid #fcd34d',
                borderRadius: '0.75rem', padding: '0.75rem 1rem',
                fontSize: '0.8rem', color: '#92400e',
                display: 'flex', gap: '0.5rem', alignItems: 'flex-start',
              }}>
                <Info size={15} style={{ flexShrink: 0, marginTop: '1px' }} />
                Votre compte vendeur sera activé après validation par l'administrateur.
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary"
              style={{ marginTop: '0.5rem', width: '100%', padding: '0.9rem' }}>
              {loading ? 'Création...' : 'Créer mon compte'}
            </button>
          </form>

          <p style={{ textAlign: 'center', fontSize: '0.875rem', color: '#6b7280', marginTop: '1.5rem' }}>
            Déjà un compte ?{' '}
            <Link to="/connexion" style={{ color: '#0A3D62', fontWeight: 700, textDecoration: 'none' }}>
              Se connecter
            </Link>
          </p>
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#9ca3af', marginTop: '1.5rem' }}>
          Paiement à la livraison · Marketplace ivoirienne
        </p>
      </div>
    </div>
  );
};

const Field = ({ label, Icon, children }) => (
  <div style={{ position: 'relative' }}>
    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.35rem' }}>
      {label}
    </label>
    <div style={{ position: 'relative' }}>
      <span style={{
        position: 'absolute', left: '0.75rem', top: '50%',
        transform: 'translateY(-50%)', pointerEvents: 'none',
        display: 'flex', alignItems: 'center',
      }}>
        <Icon size={15} color="#9ca3af" />
      </span>
      {children}
    </div>
  </div>
);

const eyeBtn = {
  position: 'absolute', right: '0.75rem', top: '50%',
  transform: 'translateY(-50%)',
  background: 'none', border: 'none', cursor: 'pointer',
  display: 'flex', alignItems: 'center', padding: 0,
};

export default Register;