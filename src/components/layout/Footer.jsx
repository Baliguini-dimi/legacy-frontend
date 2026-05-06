// Chemin : frontend/src/components/layout/Footer.jsx

import { Link } from 'react-router-dom';
import { useState } from 'react';
import { CreditCard, ShieldCheck, Truck, Headphones, Mail, MessageCircle, MapPin } from 'lucide-react';
import { subscribeNewsletter } from '../../utils/newsletter';

const Footer = () => {
  const [email, setEmail]     = useState('');
  const [status, setStatus]   = useState('');
  const [sending, setSending] = useState(false);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSending(true);
    try {
      await subscribeNewsletter(email);
      setStatus('ok');
      setEmail('');
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
      setTimeout(() => setStatus(''), 4000);
    }
  };

  const socials = [
    { name: 'Facebook',  href: 'https://facebook.com/legacy.ci',  color: '#1877f2', icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/> },
    { name: 'Instagram', href: 'https://instagram.com/legacy.ci',  color: '#e1306c', icon: <><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></> },
    { name: 'WhatsApp',  href: 'https://wa.me/2250779917447',      color: '#25D366', icon: <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/> },
    { name: 'TikTok',    href: 'https://tiktok.com/@legacy.ci',    color: '#ff0050', icon: <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-6.33 6.34 6.34 6.34 0 0 0 6.33 6.34 6.34 6.34 0 0 0 6.34-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08z"/> },
    { name: 'Twitter',   href: 'https://twitter.com/legacy_ci',    color: '#1da1f2', icon: <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/> },
  ];

  return (
    <footer style={{ backgroundColor: '#0d1b2e', color: 'rgba(255,255,255,0.75)' }}>

      {/* Newsletter */}
      <div style={{ backgroundColor: '#0A3D62', padding: '2rem 1.5rem' }}>
        <div style={{
          maxWidth: '1100px', margin: '0 auto',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem',
        }}>
          <div>
            <h3 style={{ color: 'white', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem' }}>
              Restez informé des meilleures offres
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)' }}>
              Recevez les promos en avant-première
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flexShrink: 0 }}>
            <form onSubmit={handleNewsletter} style={{ display: 'flex' }}>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="votre@email.com"
                type="email"
                style={{
                  padding: '0.65rem 1rem',
                  borderRadius: '0.6rem 0 0 0.6rem',
                  border: 'none', outline: 'none',
                  fontSize: '0.875rem',
                  fontFamily: 'Inter, sans-serif',
                  minWidth: '220px',
                }}
              />
              <button type="submit" disabled={sending} style={{
                backgroundColor: '#f39c12', color: 'white',
                padding: '0.65rem 1.25rem',
                borderRadius: '0 0.6rem 0.6rem 0',
                border: 'none', fontWeight: 600,
                cursor: sending ? 'not-allowed' : 'pointer',
                fontSize: '0.875rem',
                fontFamily: 'Inter, sans-serif',
                opacity: sending ? 0.7 : 1,
              }}>
                {sending ? '...' : "S'abonner"}
              </button>
            </form>
            {status === 'ok'    && <p style={{ fontSize: '0.78rem', color: '#86efac' }}>✓ Merci ! Vérifiez votre boîte mail.</p>}
            {status === 'error' && <p style={{ fontSize: '0.78rem', color: '#fca5a5' }}>⚠️ Erreur. Réessayez plus tard.</p>}
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div style={{ padding: '3rem 1.5rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '2.5rem',
          marginBottom: '2.5rem',
        }}>

          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{
                width: '36px', height: '36px',
                background: 'linear-gradient(135deg, #f39c12, #e67e22)',
                borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(243,156,18,0.3)',
                flexShrink: 0,
              }}>
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="white" opacity="0.9"/>
                  <polyline points="9 22 9 12 15 12 15 22" fill="#f39c12"/>
                </svg>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 900, color: 'white', letterSpacing: '0.12em' }}>LEGACY</span>
                <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>marketplace</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.75, color: 'rgba(255,255,255,0.55)', marginBottom: '1.25rem' }}>
              La marketplace ivoirienne qui connecte acheteurs et vendeurs locaux à Abidjan et partout en Côte d'Ivoire.
            </p>
            {/* Réseaux sociaux */}
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {socials.map(s => (
                <a key={s.name} href={s.href} title={s.name}
                  target="_blank" rel="noopener noreferrer"
                  style={{
                    width: '36px', height: '36px', borderRadius: '0.5rem',
                    backgroundColor: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s', textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = s.color;
                    e.currentTarget.style.borderColor = s.color;
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.07)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  }}>
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Acheter */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 600, fontSize: '0.875rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Acheter
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <FLink to="/catalogue"                        label="Catalogue" />
              <FLink to="/panier"                           label="Mon panier" />
              <FLink to="/catalogue?category=Électronique" label="Électronique" />
              <FLink to="/catalogue?category=Mode"         label="Mode & Beauté" />
            </div>
          </div>

          {/* Vendre */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 600, fontSize: '0.875rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Vendre
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <FLink to="/inscription"      label="Créer un compte" />
              <FLink to="/vendeur"          label="Espace vendeur" />
              <FLink to="/vendeur/ajouter"  label="Ajouter produit" />
            </div>
          </div>

          {/* Légal + Contact */}
          <div>
            <h4 style={{ color: 'white', fontWeight: 600, fontSize: '0.875rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Infos légales
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
              <FLink to="/a-propos"          label="À propos" />
              <FLink to="/confidentialite"   label="Confidentialité" />
            </div>
            <h4 style={{ color: 'white', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)' }}>
              <a href="mailto:contact@legacy.ci" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Mail size={13} /> contact@legacy.ci
              </a>
              <a href="https://wa.me/2250779917447" target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.55)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MessageCircle size={13} /> +225 07 79 91 74 47
              </a>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <MapPin size={13} /> Abidjan, Côte d'Ivoire
              </span>
            </div>
          </div>
        </div>

        {/* Moyens de paiement */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          flexWrap: 'wrap', padding: '1.25rem 0',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          marginBottom: '1.5rem',
        }}>
          <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginRight: '0.25rem' }}>
            Paiements acceptés :
          </span>
          {[
            {
              label: 'Cash',
              color: '#16a34a',
              icon: <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#16a34a" strokeWidth="2"><rect x="2" y="6" width="20" height="13" rx="2"/><circle cx="12" cy="12" r="3"/></svg>,
            },
            {
              label: 'Orange Money',
              color: '#FF6600',
              icon: <svg viewBox="0 0 16 16" width="14" height="14"><circle cx="8" cy="8" r="7" fill="#FF6600"/><circle cx="8" cy="8" r="4" fill="white"/><circle cx="8" cy="8" r="2" fill="#FF6600"/></svg>,
            },
            {
              label: 'MTN MoMo',
              color: '#FFCC00',
              icon: <svg viewBox="0 0 16 16" width="14" height="14"><rect width="16" height="16" rx="3" fill="#FFCC00"/><rect y="10" width="16" height="6" rx="0" fill="#003087"/><text x="8" y="9" textAnchor="middle" fontSize="5" fontWeight="900" fill="#003087" fontFamily="Arial">MTN</text></svg>,
            },
            {
              label: 'Wave',
              color: '#1DC8EE',
              icon: <svg viewBox="0 0 16 16" width="14" height="14"><rect width="16" height="16" rx="3" fill="#1DC8EE"/><polyline points="2,11 5,5 8,9 11,5 14,11" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>,
            },
            {
              label: 'Moov Money',
              color: '#003087',
              icon: <svg viewBox="0 0 16 16" width="14" height="14"><rect width="16" height="16" rx="3" fill="#003087"/><path d="M3 11 Q8 4 13 11" fill="none" stroke="#00AEEF" strokeWidth="2.5" strokeLinecap="round"/></svg>,
            },
          ].map(p => (
            <span key={p.label} style={{
              backgroundColor: p.color + '20',
              border: `1px solid ${p.color}40`,
              color: p.color,
              padding: '0.25rem 0.65rem',
              borderRadius: '9999px',
              fontSize: '0.72rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}>
              {p.icon}
              {p.label}
            </span>
          ))}
        </div>

        {/* Badges confiance */}
        <div style={{
          display: 'flex', gap: '1rem', flexWrap: 'wrap',
          padding: '1.25rem 0',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          marginBottom: '1.5rem',
        }}>
          {[
            { Icon: CreditCard,   label: 'Paiement à la livraison', color: '#16a34a' },
            { Icon: ShieldCheck,  label: 'Vendeurs vérifiés',        color: '#0A3D62' },
            { Icon: Truck,        label: 'Livraison rapide',          color: '#f39c12' },
            { Icon: Headphones,   label: 'Support WhatsApp',          color: '#25D366' },
          ].map((b, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)',
            }}>
              <b.Icon size={15} color={b.color} />
              <span>{b.label}</span>
            </div>
          ))}
        </div>

        {/* Bas de page */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '0.5rem',
          fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)',
        }}>
          <span>© {new Date().getFullYear()} LEGACY Marketplace · Par Dimitri BALIGUINI</span>
          <span>Fait avec ❤️ en Côte d'Ivoire 🇨🇮</span>
        </div>
      </div>
    </footer>
  );
};

const FLink = ({ to, label }) => (
  <Link to={to} style={{
    color: 'rgba(255,255,255,0.55)',
    textDecoration: 'none',
    fontSize: '0.85rem',
    transition: 'color 0.2s',
  }}
  onMouseEnter={e => e.target.style.color = 'white'}
  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.55)'}>
    {label}
  </Link>
);

export default Footer;