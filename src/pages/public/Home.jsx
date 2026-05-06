// Chemin : frontend/src/pages/public/Home.jsx

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Smartphone, Shirt, Home as HomeIcon, Apple,
  Sparkles, Dumbbell, CheckCircle, MessageCircle,
  Shield, Zap, Package, Users, ClipboardList, CreditCard,
} from 'lucide-react';
import api from '../../api/axios';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';

// ── Compte à rebours ────────────────────────────────────────
const Countdown = ({ targetHours = 24 }) => {
  const calc = () => {
    const end = new Date();
    end.setHours(end.getHours() + targetHours);
    const diff = end - new Date();
    return {
      h: Math.floor(diff / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const t = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(t);
  }, []);
  const pad = n => String(n).padStart(2, '0');
  return (
    <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
      {[['h', time.h], ['m', time.m], ['s', time.s]].map(([label, val], i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <div style={{
            backgroundColor: 'rgba(0,0,0,0.35)', borderRadius: '0.4rem',
            padding: '0.3rem 0.6rem', textAlign: 'center',
          }}>
            <span style={{ fontSize: '1.2rem', fontWeight: 700, color: 'white', display: 'block' }}>
              {pad(val)}
            </span>
            <span style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>
              {label === 'h' ? 'hrs' : label === 'm' ? 'min' : 'sec'}
            </span>
          </div>
          {i < 2 && <span style={{ color: 'white', fontWeight: 700 }}>:</span>}
        </div>
      ))}
    </div>
  );
};

// ── Carte produit ───────────────────────────────────────────
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };
  return (
    <div style={{
      backgroundColor: 'white', borderRadius: '1rem',
      border: '1px solid #e8eaed', overflow: 'hidden',
      transition: 'transform 0.2s, box-shadow 0.2s',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(10,61,98,0.12)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
      <Link to={`/produit/${product.id}`}>
        <div style={{ height: '190px', backgroundColor: '#f1f5f9', overflow: 'hidden', position: 'relative' }}>
          {product.image_url
            ? <img src={product.image_url} alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
            : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Package size={48} color="#cbd5e1" />
              </div>
          }
          {product.category && (
            <span style={{
              position: 'absolute', top: '0.6rem', left: '0.6rem',
              backgroundColor: 'rgba(10,61,98,0.85)', color: 'white',
              fontSize: '0.68rem', fontWeight: 600, padding: '0.2rem 0.55rem', borderRadius: '9999px',
            }}>{product.category}</span>
          )}
        </div>
      </Link>
      <div style={{ padding: '0.9rem' }}>
        <Link to={`/produit/${product.id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{
            fontSize: '0.88rem', fontWeight: 600, color: '#1a1a2e', marginBottom: '0.2rem',
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>{product.name}</h3>
        </Link>
        <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.6rem' }}>
          {product.vendors?.shop_name}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '1rem', fontWeight: 700, color: '#0A3D62' }}>{formatPrice(product.price)}</span>
          <button onClick={handleAdd} style={{
            backgroundColor: added ? '#16a34a' : '#0A3D62', color: 'white',
            border: 'none', padding: '0.4rem 0.8rem', borderRadius: '0.5rem',
            fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
            transition: 'background-color 0.2s', fontFamily: 'Inter, sans-serif',
          }}>{added ? 'Ajouté' : '+ Panier'}</button>
        </div>
      </div>
    </div>
  );
};

// ── Page Home ───────────────────────────────────────────────
const Home = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [search, setSearch]     = useState('');

  useEffect(() => {
    api.get('/products').then(r => setProducts(r.data)).finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/catalogue?search=${encodeURIComponent(search.trim())}`);
  };

  const categories = [
    { label: 'Électronique', Icon: Smartphone,  color: '#3b82f6' },
    { label: 'Mode',         Icon: Shirt,        color: '#ec4899' },
    { label: 'Maison',       Icon: HomeIcon,     color: '#f59e0b' },
    { label: 'Alimentaire',  Icon: Apple,        color: '#22c55e' },
    { label: 'Beauté',       Icon: Sparkles,     color: '#a855f7' },
    { label: 'Sport',        Icon: Dumbbell,     color: '#ef4444' },
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        background: 'linear-gradient(135deg, #0A3D62 0%, #1a6494 50%, #0e5a8a 100%)',
        padding: '4rem 1.5rem 5rem', textAlign: 'center', color: 'white',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'absolute', bottom: -80, left: -80, width: 300, height: 300, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }} />
        <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            backgroundColor: 'rgba(243,156,18,0.2)', border: '1px solid rgba(243,156,18,0.4)',
            borderRadius: '9999px', padding: '0.35rem 1rem',
            fontSize: '0.8rem', fontWeight: 600, color: '#f39c12', marginBottom: '1.25rem',
          }}>
            La marketplace N°1 d'Abidjan
          </div>
          <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '1.25rem' }}>
            Achetez local,<br />
            <span style={{ color: '#f39c12' }}>payez à la livraison</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.7 }}>
            Des milliers de produits de vendeurs ivoiriens. Commandez en ligne, payez en cash à la réception.
          </p>
          <form onSubmit={handleSearch} style={{ display: 'flex', maxWidth: '540px', margin: '0 auto 2rem' }}>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Que cherchez-vous ?"
              style={{
                flex: 1, padding: '0.9rem 1.25rem',
                borderRadius: '0.75rem 0 0 0.75rem',
                border: 'none', outline: 'none',
                fontSize: '1rem', fontFamily: 'Inter, sans-serif',
              }}
            />
            <button type="submit" style={{
              backgroundColor: '#f39c12', color: 'white',
              padding: '0.9rem 1.5rem', border: 'none',
              borderRadius: '0 0.75rem 0.75rem 0',
              fontSize: '1rem', fontWeight: 600,
              cursor: 'pointer', fontFamily: 'Inter, sans-serif',
            }}>Rechercher</button>
          </form>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/catalogue" style={{ backgroundColor: 'white', color: '#0A3D62', padding: '0.75rem 1.75rem', borderRadius: '0.75rem', fontWeight: 700, textDecoration: 'none' }}>
              Explorer
            </Link>
            <Link to="/inscription" style={{ backgroundColor: 'transparent', border: '2px solid rgba(255,255,255,0.5)', color: 'white', padding: '0.75rem 1.75rem', borderRadius: '0.75rem', fontWeight: 600, textDecoration: 'none' }}>
              Vendre sur LEGACY
            </Link>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ backgroundColor: '#0A3D62', padding: '1.25rem 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', textAlign: 'center' }}>
          {[
            { Icon: Package,       val: '500+',   label: 'Produits'           },
            { Icon: Users,         val: '50+',    label: 'Vendeurs'           },
            { Icon: ClipboardList, val: '1 000+', label: 'Commandes'          },
            { Icon: CreditCard,    val: '100%',   label: 'Paiement livraison' },
          ].map((s, i) => (
            <div key={i} style={{ color: 'white' }}>
              <s.Icon size={22} color="rgba(255,255,255,0.7)" style={{ margin: '0 auto 0.3rem', display: 'block' }} />
              <p style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0.1rem 0' }}>{s.val}</p>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROMO ── */}
      <section style={{ padding: '2rem 1.5rem', backgroundColor: '#F8F9FA' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{
            background: 'linear-gradient(135deg, #e74c3c, #c0392b)',
            borderRadius: '1.25rem', padding: '2rem',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: '1.5rem', color: 'white',
          }}>
            <div>
              <div style={{
                display: 'inline-flex', alignItems: 'center',
                backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '9999px',
                padding: '0.25rem 0.75rem', fontSize: '0.75rem', fontWeight: 700,
                marginBottom: '0.75rem',
              }}>
                OFFRE FLASH
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                Livraison offerte dès 10 000 FCFA
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                Profitez de notre offre de lancement sur toutes les commandes
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
              <div>
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.4rem', textAlign: 'right' }}>
                  L'offre expire dans
                </p>
                <Countdown targetHours={24} />
              </div>
              <Link to="/catalogue" style={{ backgroundColor: 'white', color: '#e74c3c', padding: '0.65rem 1.5rem', borderRadius: '0.6rem', fontWeight: 700, textDecoration: 'none', fontSize: '0.9rem' }}>
                En profiter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATÉGORIES ── */}
      <section style={{ padding: '1rem 1.5rem 2rem', backgroundColor: '#F8F9FA' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1a1a2e' }}>Catégories</h2>
            <Link to="/catalogue" style={{ color: '#0A3D62', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>Voir tout</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '0.75rem' }}>
            {categories.map(cat => (
              <Link key={cat.label} to={`/catalogue?category=${cat.label}`} style={{
                textDecoration: 'none', textAlign: 'center',
                backgroundColor: 'white', borderRadius: '1rem',
                padding: '1.25rem 0.5rem', border: '1px solid #e8eaed',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = cat.color; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 8px 20px ${cat.color}20`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8eaed'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{
                  backgroundColor: cat.color + '15', borderRadius: '50%',
                  width: '52px', height: '52px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 0.5rem',
                }}>
                  <cat.Icon size={24} color={cat.color} />
                </div>
                <p style={{ fontSize: '0.78rem', fontWeight: 600, color: '#374151' }}>{cat.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOUBLES BANNIÈRES ── */}
      <section style={{ padding: '0 1.5rem 2rem', backgroundColor: '#F8F9FA' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #0A3D62, #1a6494)', borderRadius: '1rem', padding: '1.75rem', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '160px' }}>
            <div>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.4rem' }}>Nouveau chez LEGACY</p>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.4rem' }}>Devenez vendeur</h3>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.75)' }}>Vendez vos produits, commission 1% seulement</p>
            </div>
            <Link to="/inscription" style={{ backgroundColor: 'white', color: '#0A3D62', padding: '0.5rem 1.25rem', borderRadius: '0.6rem', fontWeight: 700, textDecoration: 'none', fontSize: '0.85rem', width: 'fit-content', marginTop: '1rem' }}>
              Commencer
            </Link>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #f39c12, #e67e22)', borderRadius: '1rem', padding: '1.75rem', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '160px' }}>
            <div>
              <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)', marginBottom: '0.4rem' }}>Contactez un vendeur</p>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.4rem' }}>Via WhatsApp</h3>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.85)' }}>Discussion directe, réponse rapide garantie</p>
            </div>
            <Link to="/catalogue" style={{ backgroundColor: 'white', color: '#e67e22', padding: '0.5rem 1.25rem', borderRadius: '0.6rem', fontWeight: 700, textDecoration: 'none', fontSize: '0.85rem', width: 'fit-content', marginTop: '1rem' }}>
              Voir les boutiques
            </Link>
          </div>
        </div>
      </section>

      {/* ── PRODUITS RÉCENTS ── */}
      <section style={{ padding: '0 1.5rem 3rem', backgroundColor: '#F8F9FA' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1a1a2e' }}>Derniers produits</h2>
            <Link to="/catalogue" style={{ color: '#0A3D62', fontWeight: 600, fontSize: '0.875rem', textDecoration: 'none' }}>Voir tout</Link>
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>Chargement...</div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', backgroundColor: 'white', borderRadius: '1rem', border: '1px dashed #cbd5e1' }}>
              <Package size={48} color="#cbd5e1" style={{ margin: '0 auto 1rem', display: 'block' }} />
              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Aucun produit pour l'instant.</p>
              <Link to="/inscription" style={{ color: '#0A3D62', fontWeight: 600, textDecoration: 'none' }}>
                Devenir le premier vendeur
              </Link>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
              {products.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── AVANTAGES ── */}
      <section style={{ backgroundColor: 'white', padding: '3rem 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#1a1a2e', textAlign: 'center', marginBottom: '2rem' }}>
            Pourquoi choisir LEGACY ?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {[
              { Icon: CheckCircle,   color: '#16a34a', title: 'Paiement à la livraison', desc: 'Payez en cash uniquement à la réception de votre commande' },
              { Icon: MessageCircle, color: '#25D366', title: 'Contact WhatsApp direct',  desc: 'Discutez directement avec le vendeur avant d\'acheter' },
              { Icon: Shield,        color: '#0A3D62', title: 'Vendeurs vérifiés',        desc: 'Tous nos vendeurs sont validés et basés en Côte d\'Ivoire' },
              { Icon: Zap,           color: '#f39c12', title: 'Commande ultra-rapide',    desc: 'Passez une commande en moins de 2 minutes chrono' },
            ].map((item, i) => (
              <div key={i} style={{ padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e8eaed', backgroundColor: 'white', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = item.color; e.currentTarget.style.boxShadow = `0 4px 16px ${item.color}20`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8eaed'; e.currentTarget.style.boxShadow = 'none'; }}>
                <div style={{ backgroundColor: item.color + '15', width: '52px', height: '52px', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.85rem' }}>
                  <item.Icon size={24} color={item.color} />
                </div>
                <h3 style={{ fontWeight: 600, fontSize: '0.95rem', color: '#1a1a2e', marginBottom: '0.4rem' }}>{item.title}</h3>
                <p style={{ fontSize: '0.82rem', color: '#6b7280', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section style={{ background: 'linear-gradient(135deg, #0A3D62, #1a6494)', padding: '4rem 1.5rem', textAlign: 'center', color: 'white' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            Prêt à vendre sur LEGACY ?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '2rem', lineHeight: 1.7 }}>
            Inscription gratuite, commission de seulement 1% par vente.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/inscription" style={{ backgroundColor: '#f39c12', color: 'white', padding: '0.9rem 2rem', borderRadius: '0.75rem', fontWeight: 700, textDecoration: 'none' }}>
              Créer ma boutique gratuitement
            </Link>
            <Link to="/catalogue" style={{ backgroundColor: 'transparent', border: '2px solid rgba(255,255,255,0.5)', color: 'white', padding: '0.9rem 2rem', borderRadius: '0.75rem', fontWeight: 600, textDecoration: 'none' }}>
              Explorer le catalogue
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;