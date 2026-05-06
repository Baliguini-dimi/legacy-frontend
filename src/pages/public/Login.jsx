// Chemin : frontend/src/pages/public/Login.jsx

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail, Lock, Eye, EyeOff, AlertCircle,
  Package, Users, MapPin, CreditCard,
  MessageCircle,
} from 'lucide-react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
  const navigate  = useNavigate();
  const { login } = useAuth();
  const [form, setForm]       = useState({ email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.user, data.token);
      if (data.user.role === 'admin')  return navigate('/admin');
      if (data.user.role === 'vendor') return navigate('/vendeur');
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Email ou mot de passe incorrect');
    } finally { setLoading(false); }
  };

  // Stats panneau gauche
  const stats = [
    { Icon: Package,    color: '#7ecef4', label: 'Produits disponibles', value: '500+'      },
    { Icon: Users,      color: '#7ecef4', label: 'Vendeurs actifs',       value: '50+'       },
    { Icon: MapPin,     color: '#7ecef4', label: 'Villes desservies',     value: 'Abidjan'   },
    { Icon: CreditCard, color: '#7ecef4', label: 'Paiement sécurisé',     value: 'A la livraison' },
  ];

  // Réseaux sociaux
  const socials = [
    {
      href: 'https://facebook.com/legacy.ci', color: '#1877f2',
      icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="#1877f2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    },
    {
      href: 'https://instagram.com/legacy.ci', color: '#e1306c',
      icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#e1306c" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>,
    },
    {
      href: 'https://wa.me/2250779917447', color: '#25D366',
      icon: <MessageCircle size={16} color="#25D366" />,
    },
    {
      href: 'https://tiktok.com/@legacy.ci', color: '#ff0050',
      icon: <svg viewBox="0 0 24 24" width="16" height="16" fill="#ff0050"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-6.33 6.34 6.34 6.34 0 0 0 6.33 6.34 6.34 6.34 0 0 0 6.34-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08z"/></svg>,
    },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>

      {/* ── Panneau gauche ── */}
      <div style={{
        background: 'linear-gradient(145deg, #0A3D62 0%, #1a6494 60%, #0e5a8a 100%)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '3rem', color: 'white',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Cercles déco */}
        {[
          { size: 300, style: { top: -80, left: -80 } },
          { size: 200, style: { bottom: 100, right: -60 } },
          { size: 150, style: { top: '40%', left: '60%' } },
        ].map((c, i) => (
          <div key={i} style={{
            position: 'absolute', width: c.size, height: c.size,
            borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)',
            backgroundColor: 'rgba(255,255,255,0.03)', ...c.style,
          }} />
        ))}

        {/* Logo */}
        <div style={{ marginBottom: '3rem', textAlign: 'center', position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
            <div style={{
              width: '44px', height: '44px',
              background: 'linear-gradient(135deg, #f39c12, #e67e22)',
              borderRadius: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(243,156,18,0.4)',
            }}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="white" opacity="0.95"/>
                <polyline points="9 22 9 12 15 12 15 22" fill="#f39c12"/>
              </svg>
            </div>
            <span style={{ fontSize: '2rem', fontWeight: 900, color: 'white', letterSpacing: '0.1em' }}>
              LEGACY
            </span>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem' }}>
            La marketplace ivoirienne
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', width: '100%', maxWidth: '280px', position: 'relative' }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '1rem',
              backgroundColor: 'rgba(255,255,255,0.08)',
              borderRadius: '0.75rem', padding: '0.85rem 1rem',
              border: '1px solid rgba(255,255,255,0.12)',
            }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '10px',
                backgroundColor: 'rgba(255,255,255,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <s.Icon size={20} color="white" />
              </div>
              <div>
                <p style={{ fontSize: '0.73rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.1rem' }}>
                  {s.label}
                </p>
                <p style={{ fontWeight: 700, fontSize: '0.95rem', color: 'white' }}>
                  {s.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Panneau droit (formulaire) ── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '3rem 2rem', backgroundColor: '#F8F9FA',
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>

          <h1 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '0.4rem' }}>
            Bon retour !
          </h1>
          <p style={{ color: '#6b7280', marginBottom: '2rem', fontSize: '0.95rem' }}>
            Connectez-vous pour continuer vos achats
          </p>

          {error && (
            <div style={{
              backgroundColor: '#fef2f2', border: '1px solid #fecaca',
              color: '#dc2626', borderRadius: '0.75rem',
              padding: '0.75rem 1rem', marginBottom: '1.25rem',
              fontSize: '0.875rem', display: 'flex', gap: '0.5rem', alignItems: 'center',
            }}>
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {/* Email */}
            <div>
              <label style={lbl}>Adresse email</label>
              <div style={{ position: 'relative' }}>
                <span style={iconLeft}><Mail size={15} color="#9ca3af" /></span>
                <input className="input" type="email" required
                  placeholder="vous@email.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  style={{ paddingLeft: '2.5rem' }}
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label style={lbl}>Mot de passe</label>
              <div style={{ position: 'relative' }}>
                <span style={iconLeft}><Lock size={15} color="#9ca3af" /></span>
                <input className="input"
                  type={showPwd ? 'text' : 'password'} required
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                />
                <button type="button" onClick={() => setShowPwd(p => !p)} style={{
                  position: 'absolute', right: '0.75rem', top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center',
                }}>
                  {showPwd ? <EyeOff size={16} color="#9ca3af" /> : <Eye size={16} color="#9ca3af" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} style={{
              backgroundColor: '#0A3D62', color: 'white',
              padding: '0.9rem', borderRadius: '0.75rem',
              border: 'none', fontWeight: 600, fontSize: '1rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'Inter, sans-serif',
              transition: 'background 0.2s',
              opacity: loading ? 0.7 : 1,
              marginTop: '0.5rem',
            }}>
              {loading ? 'Connexion...' : 'Se connecter →'}
            </button>
          </form>

          {/* Séparateur */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '1.5rem 0' }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }} />
            <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>ou</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }} />
          </div>

          <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#4b5563' }}>
            Pas encore de compte ?{' '}
            <Link to="/inscription" style={{ color: '#0A3D62', fontWeight: 700, textDecoration: 'none' }}>
              Créer un compte gratuit
            </Link>
          </p>

          {/* Réseaux sociaux */}
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.75rem' }}>
              Suivez-nous
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
            {socials.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                  width: '38px', height: '38px', borderRadius: '50%',
                  backgroundColor: s.color + '15',
                  border: `1.5px solid ${s.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  textDecoration: 'none', transition: 'transform 0.2s, background 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = s.color + '30'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = s.color + '15'; e.currentTarget.style.transform = 'scale(1)'; }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <p style={{ textAlign: 'center', fontSize: '0.72rem', color: '#9ca3af', marginTop: '1.5rem' }}>
            Paiement à la livraison · Marketplace ivoirienne
          </p>
        </div>
      </div>
    </div>
  );
};

const lbl = {
  display: 'block', fontSize: '0.875rem',
  fontWeight: 500, color: '#374151', marginBottom: '0.4rem',
};
const iconLeft = {
  position: 'absolute', left: '0.75rem', top: '50%',
  transform: 'translateY(-50%)', pointerEvents: 'none',
  display: 'flex', alignItems: 'center',
};

export default Login;