// Chemin : frontend/src/components/layout/Navbar.jsx

import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useNotifs } from '../../context/NotificationContext';
import {
  ShoppingCart, Bell, ChevronDown, LogOut,
  LayoutDashboard, Package, Plus, ClipboardList,
  Users, DollarSign, Store, Home, Smartphone,
  Shirt, UtensilsCrossed, Sparkles, Dumbbell, Sofa,
  CheckCheck, Trash2,
} from 'lucide-react';

const Navbar = () => {
  const { user, logout }        = useAuth();
  const { count }               = useCart();
  const { notifs, unread, markAllRead, markRead, clearAll } = useNotifs();
  const navigate                = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch]     = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef  = useRef(null);
  const notifRef = useRef(null);

  // Fermer les dropdowns au clic extérieur
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current  && !menuRef.current.contains(e.target))  setMenuOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/catalogue?search=${encodeURIComponent(search.trim())}`);
      setSearch('');
    }
  };

  const handleLogout = () => { logout(); navigate('/'); };

  // Notifications fictives (à brancher sur une vraie API plus tard)
  const notifList = user?.role === 'admin' ? notifs : [
    { id: 1, text: 'Bienvenue sur LEGACY !', time: 'À l\'instant', read: false },
  ];

  return (
    <>
      {/* ── Barre supérieure (réseaux sociaux + infos) ── */}
      <div style={{
        backgroundColor: '#072d48', color: 'rgba(255,255,255,0.75)',
        fontSize: '0.78rem', padding: '0.4rem 1.5rem',
      }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span>🇨🇮 Livraison à Abidjan · Paiement à la livraison</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Réseaux sociaux */}
            {[
              { name: 'Facebook',  href: 'https://facebook.com/legacy.ci',   svg: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/> },
              { name: 'Instagram', href: 'https://instagram.com/legacy.ci',   svg: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></> },
              { name: 'Twitter',   href: 'https://twitter.com/legacy_ci',     svg: <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/> },
              { name: 'WhatsApp',  href: 'https://wa.me/2250779917447',       svg: <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/> },
              { name: 'TikTok',    href: 'https://tiktok.com/@legacy.ci',     svg: <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.77a4.85 4.85 0 0 1-1.01-.08z"/> },
            ].map(s => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                title={s.name}
                style={{ color: 'rgba(255,255,255,0.6)', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {s.svg}
                </svg>
              </a>
            ))}
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
            {!user && <>
              <Link to="/connexion"   style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none' }}>Connexion</Link>
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>·</span>
              <Link to="/inscription" style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none' }}>Inscription</Link>
            </>}
            {user && <span style={{ color: 'rgba(255,255,255,0.75)' }}>👋 {user.name?.split(' ')[0]}</span>}
          </div>
        </div>
      </div>

      {/* ── Navbar principale ── */}
      <nav style={{
        backgroundColor: '#0A3D62',
        boxShadow: '0 2px 16px rgba(10,61,98,0.2)',
        position: 'sticky', top: 0, zIndex: 100,
      }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          padding: '0 1.5rem',
          display: 'flex', alignItems: 'center',
          gap: '1.25rem', height: '64px',
        }}>

          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', flexShrink: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              width: '36px', height: '36px',
              background: 'linear-gradient(135deg, #f39c12, #e67e22)',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(243,156,18,0.4)',
            }}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="white" opacity="0.9"/>
                <polyline points="9 22 9 12 15 12 15 22" fill="#f39c12"/>
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span style={{
                fontSize: '1.25rem', fontWeight: 900,
                color: 'white', letterSpacing: '0.12em',
                textShadow: '0 1px 4px rgba(0,0,0,0.2)',
              }}>LEGACY</span>
              <span style={{ fontSize: '0.55rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                marketplace
              </span>
            </div>
          </Link>

          {/* Barre de recherche */}
          <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: '520px' }}>
            <div style={{ position: 'relative', display: 'flex' }}>
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Rechercher un produit, une boutique..."
                style={{
                  width: '100%', padding: '0.6rem 1rem 0.6rem 1rem',
                  borderRadius: '0.75rem 0 0 0.75rem',
                  border: 'none', outline: 'none',
                  fontSize: '0.875rem',
                  fontFamily: 'Inter, sans-serif',
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  color: 'white',
                }}
                onFocus={e => e.target.style.backgroundColor = 'rgba(255,255,255,0.18)'}
                onBlur={e => e.target.style.backgroundColor = 'rgba(255,255,255,0.12)'}
              />
              <button type="submit" style={{
                backgroundColor: '#f39c12', color: 'white',
                border: 'none', padding: '0 1rem',
                borderRadius: '0 0.75rem 0.75rem 0',
                cursor: 'pointer', fontSize: '1rem',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => e.target.style.backgroundColor = '#e67e22'}
              onMouseLeave={e => e.target.style.backgroundColor = '#f39c12'}>
                🔍
              </button>
            </div>
          </form>

          {/* Liens */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: 'auto' }}>

            <Link to="/catalogue" style={navLink}>Catalogue</Link>

            {/* Notifications */}
            {user && (
              <div ref={notifRef} style={{ position: 'relative' }}>
                <button onClick={() => setNotifOpen(o => !o)} style={{
                  background: 'none', border: 'none',
                  color: 'rgba(255,255,255,0.85)', cursor: 'pointer',
                  position: 'relative', padding: '0.4rem',
                  display: 'flex', alignItems: 'center',
                }}>
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                  </svg>
                  {unread > 0 && (
                    <span style={{
                      position: 'absolute', top: '0', right: '0',
                      backgroundColor: '#e74c3c', color: 'white',
                      width: '16px', height: '16px', borderRadius: '50%',
                      fontSize: '0.65rem', fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{unread > 9 ? '9+' : unread}</span>
                  )}
                </button>
                {notifOpen && (
                  <div style={{
                    position: 'absolute', top: '110%', right: 0,
                    backgroundColor: 'white', borderRadius: '0.75rem',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                    minWidth: '280px', overflow: 'hidden',
                    border: '1px solid #e8eaed', zIndex: 200,
                  }}>
                    <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1a1a2e' }}>Notifications</span>
                      {unreadCount > 0 && <span style={{ fontSize: '0.75rem', color: '#0A3D62', fontWeight: 600 }}>{unreadCount} nouvelle{unreadCount > 1 ? 's' : ''}</span>}
                    </div>
                    {notifs.map(n => (
                      <div key={n.id} style={{
                        padding: '0.75rem 1rem',
                        backgroundColor: n.read ? 'white' : '#EBF5FB',
                        borderBottom: '1px solid #f9fafb',
                        display: 'flex', gap: '0.75rem', alignItems: 'flex-start',
                      }}>
                        <div style={{
                          width: '8px', height: '8px', borderRadius: '50%',
                          backgroundColor: n.read ? '#cbd5e1' : '#0A3D62',
                          marginTop: '5px', flexShrink: 0,
                        }} />
                        <div>
                          <p style={{ fontSize: '0.82rem', color: '#1a1a2e', fontWeight: n.read ? 400 : 500 }}>{n.text}</p>
                          <p style={{ fontSize: '0.72rem', color: '#9ca3af', marginTop: '0.15rem' }}>{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Panier */}
            <Link to="/panier" style={{ ...navLink, position: 'relative', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
              {count > 0 && (
                <span style={{
                  backgroundColor: '#e74c3c', color: 'white',
                  borderRadius: '9999px', fontSize: '0.65rem', fontWeight: 700,
                  padding: '0.1rem 0.4rem', minWidth: '18px', textAlign: 'center',
                }}>{count}</span>
              )}
            </Link>

            {/* Menu utilisateur */}
            {user ? (
              <div ref={menuRef} style={{ position: 'relative' }}>
                <button onClick={() => setMenuOpen(o => !o)} style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  color: 'white', border: 'none',
                  borderRadius: '0.6rem', padding: '0.4rem 0.85rem',
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  fontWeight: 500, fontSize: '0.875rem', transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.12)'}>
                  <span style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    backgroundColor: '#f39c12', color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 700, fontSize: '0.85rem',
                  }}>
                    {user.name?.[0]?.toUpperCase()}
                  </span>
                  {user.name?.split(' ')[0]}
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>

                {menuOpen && (
                  <div style={{
                    position: 'absolute', top: '110%', right: 0,
                    backgroundColor: 'white', borderRadius: '0.75rem',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                    minWidth: '200px', overflow: 'hidden',
                    border: '1px solid #e8eaed', zIndex: 200,
                  }}>
                    {/* Profil */}
                    <div style={{ padding: '0.85rem 1rem', borderBottom: '1px solid #f1f5f9', backgroundColor: '#f8f9fa' }}>
                      <p style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1a1a2e' }}>{user.name}</p>
                      <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.1rem' }}>{user.email}</p>
                      <span style={{
                        display: 'inline-block', marginTop: '0.3rem',
                        backgroundColor: user.role === 'admin' ? '#fef3c7' : user.role === 'vendor' ? '#ede9fe' : '#dbeafe',
                        color: user.role === 'admin' ? '#92400e' : user.role === 'vendor' ? '#5b21b6' : '#1e40af',
                        fontSize: '0.7rem', fontWeight: 600,
                        padding: '0.15rem 0.5rem', borderRadius: '9999px',
                      }}>{user.role === 'admin' ? 'Administrateur' : user.role === 'vendor' ? 'Vendeur' : 'Client'}</span>
                    </div>

                    {user.role === 'vendor' && <>
                      <DropItem to="/vendeur"           label="Dashboard"       Icon={LayoutDashboard} onClick={() => setMenuOpen(false)} />
                      <DropItem to="/vendeur/produits"  label="Mes produits"    Icon={Package}         onClick={() => setMenuOpen(false)} />
                      <DropItem to="/vendeur/ajouter"   label="Ajouter produit" Icon={Plus}            onClick={() => setMenuOpen(false)} />
                      <DropItem to="/vendeur/commandes" label="Commandes"       Icon={ClipboardList}   onClick={() => setMenuOpen(false)} />
                    </>}
                    {user.role === 'admin' && <>
                      <DropItem to="/admin"                  label="Dashboard admin"  Icon={LayoutDashboard} onClick={() => setMenuOpen(false)} />
                      <DropItem to="/admin/vendeurs"         label="Vendeurs"         Icon={Store}           onClick={() => setMenuOpen(false)} />
                      <DropItem to="/admin/utilisateurs"     label="Utilisateurs"     Icon={Users}           onClick={() => setMenuOpen(false)} />
                      <DropItem to="/admin/commissions"      label="Commissions"      Icon={DollarSign}      onClick={() => setMenuOpen(false)} />
                    </>}
                    {user.role === 'client' && <>
                      <DropItem to="/panier"    label="Mon panier"    Icon={ShoppingCart} onClick={() => setMenuOpen(false)} />
                      <DropItem to="/commander" label="Mes commandes" Icon={ClipboardList} onClick={() => setMenuOpen(false)} />
                    </>}

                    <div style={{ borderTop: '1px solid #f1f5f9' }} />
                    <button onClick={handleLogout} style={{
                      width: '100%', textAlign: 'left',
                      padding: '0.7rem 1rem',
                      display: 'flex', alignItems: 'center', gap: '0.6rem',
                      background: 'none', border: 'none',
                      color: '#dc2626', cursor: 'pointer',
                      fontSize: '0.875rem', fontFamily: 'Inter, sans-serif', fontWeight: 500,
                    }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#fef2f2'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
                      </svg>
                      Se déconnecter
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/inscription" style={{
                backgroundColor: '#f39c12', color: 'white',
                padding: '0.5rem 1.1rem', borderRadius: '0.6rem',
                fontWeight: 600, fontSize: '0.875rem',
                textDecoration: 'none', transition: 'background 0.2s',
                flexShrink: 0,
              }}
              onMouseEnter={e => e.target.style.backgroundColor = '#e67e22'}
              onMouseLeave={e => e.target.style.backgroundColor = '#f39c12'}>
                S'inscrire
              </Link>
            )}
          </div>
        </div>

        {/* ── Barre de navigation secondaire ── */}
        <div style={{ backgroundColor: '#072d48', padding: '0 1.5rem' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '0', overflowX: 'auto' }}>
            {[
              { to: '/',                                    label: 'Accueil',      Icon: Home },
              { to: '/catalogue?category=Électronique',     label: 'Électronique', Icon: Smartphone },
              { to: '/catalogue?category=Mode',             label: 'Mode',         Icon: Shirt },
              { to: '/catalogue?category=Maison',           label: 'Maison',       Icon: Home },
              { to: '/catalogue?category=Alimentaire',      label: 'Alimentaire',  Icon: UtensilsCrossed },
              { to: '/catalogue?category=Beauté',           label: 'Beauté',       Icon: Sparkles },
              { to: '/catalogue?category=Sport',            label: 'Sport',        Icon: Dumbbell },
            ].map(item => (
              <Link key={item.to + item.label} to={item.to} style={{
                color: 'rgba(255,255,255,0.75)', textDecoration: 'none',
                padding: '0.5rem 1rem', fontSize: '0.8rem', fontWeight: 500,
                whiteSpace: 'nowrap', borderBottom: '2px solid transparent',
                transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '0.35rem',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'white'; e.currentTarget.style.borderBottomColor = '#f39c12'; }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; e.currentTarget.style.borderBottomColor = 'transparent'; }}>
                <item.Icon size={13} />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
};

const navLink = {
  color: 'rgba(255,255,255,0.85)',
  textDecoration: 'none', fontSize: '0.875rem',
  fontWeight: 500, transition: 'color 0.2s',
};

const DropItem = ({ to, label, Icon, onClick }) => (
  <Link to={to} onClick={onClick} style={{
    display: 'flex', alignItems: 'center', gap: '0.6rem',
    padding: '0.65rem 1rem', color: '#1a1a2e',
    textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500,
    transition: 'background 0.15s',
  }}
  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f8f9fa'}
  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
    {Icon && <Icon size={15} color="#6b7280" />}
    {label}
  </Link>
);

export default Navbar;