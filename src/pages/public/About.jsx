// Chemin : frontend/src/pages/public/About.jsx

import { Link } from 'react-router-dom';
import { ShieldCheck, CreditCard, MapPin, Zap, Mail, MessageCircle, BadgePercent } from 'lucide-react';

const About = () => (
  <div style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1.5rem' }}>

    {/* Hero */}
    <div style={{
      background: 'linear-gradient(135deg, #0A3D62, #1a6494)',
      borderRadius: '1.25rem', padding: '3rem 2rem',
      textAlign: 'center', color: 'white', marginBottom: '3rem',
    }}>
      <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.75rem' }}>
        À propos de LEGACY
      </h1>
      <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem', lineHeight: 1.7 }}>
        La marketplace ivoirienne qui connecte acheteurs et vendeurs locaux
      </p>
    </div>

    {/* Mission */}
    <section style={{ marginBottom: '2.5rem' }}>
      <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0A3D62', marginBottom: '1rem' }}>
        Notre mission
      </h2>
      <p style={{ color: '#4b5563', lineHeight: 1.8, fontSize: '0.95rem' }}>
        LEGACY est une marketplace e-commerce multi-vendeurs créée pour simplifier les échanges commerciaux en Côte d'Ivoire. Notre objectif est de permettre à tout entrepreneur ivoirien de vendre ses produits en ligne facilement, et à tout acheteur de trouver ce dont il a besoin avec confiance.
      </p>
    </section>

    {/* Valeurs */}
    <section style={{ marginBottom: '2.5rem' }}>
      <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0A3D62', marginBottom: '1.25rem' }}>
        Nos valeurs
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        {[
          { Icon: ShieldCheck, color: '#0A3D62', title: 'Confiance',       desc: 'Tous nos vendeurs sont vérifiés et validés par notre équipe.' },
          { Icon: CreditCard,  color: '#16a34a', title: 'Accessibilité',   desc: 'Paiement à la livraison, pas besoin de carte bancaire.' },
          { Icon: MapPin,      color: '#f39c12', title: 'Local d\'abord',  desc: 'Nous soutenons les entrepreneurs et producteurs ivoiriens.' },
          { Icon: Zap,         color: '#7c3aed', title: 'Simplicité',      desc: 'Une interface pensée pour être utilisée sur mobile, partout.' },
        ].map((v, i) => (
          <div key={i} style={{
            backgroundColor: 'white', borderRadius: '1rem',
            border: '1px solid #e8eaed', padding: '1.25rem',
          }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '0.75rem',
              backgroundColor: v.color + '15',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '0.75rem',
            }}>
              <v.Icon size={22} color={v.color} />
            </div>
            <h3 style={{ fontWeight: 600, color: '#1a1a2e', marginBottom: '0.3rem', fontSize: '0.95rem' }}>{v.title}</h3>
            <p style={{ fontSize: '0.82rem', color: '#6b7280', lineHeight: 1.6 }}>{v.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Modèle économique */}
    <section style={{ marginBottom: '2.5rem' }}>
      <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0A3D62', marginBottom: '1rem' }}>
        Notre modèle économique
      </h2>
      <div style={{
        backgroundColor: '#EBF5FB', border: '1px solid #bfdbfe',
        borderRadius: '1rem', padding: '1.25rem 1.5rem',
        display: 'flex', gap: '1rem', alignItems: 'flex-start',
      }}>
        <BadgePercent size={24} color="#0A3D62" style={{ flexShrink: 0, marginTop: '2px' }} />
        <p style={{ color: '#1e40af', fontSize: '0.95rem', lineHeight: 1.7 }}>
          LEGACY perçoit une <strong>commission de seulement 1%</strong> sur chaque vente réalisée sur la plateforme. Les vendeurs conservent 99% de leurs revenus. L'inscription est <strong>100% gratuite</strong>.
        </p>
      </div>
    </section>

    {/* Contact */}
    <section style={{ marginBottom: '2.5rem' }}>
      <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0A3D62', marginBottom: '1rem' }}>
        Nous contacter
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {[
          { Icon: Mail,           color: '#0A3D62', href: 'mailto:contact@legacy.ci',        label: 'contact@legacy.ci' },
          { Icon: MessageCircle,  color: '#25D366', href: 'https://wa.me/2250779917447',      label: 'WhatsApp : +225 07 79 91 74 47' },
          { Icon: MapPin,         color: '#e74c3c', href: null,                               label: 'Abidjan, Côte d\'Ivoire' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '0.6rem',
              backgroundColor: item.color + '15',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <item.Icon size={17} color={item.color} />
            </div>
            {item.href
              ? <a href={item.href} target="_blank" rel="noopener noreferrer"
                  style={{ color: '#0A3D62', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>
                  {item.label}
                </a>
              : <span style={{ color: '#4b5563', fontSize: '0.9rem' }}>{item.label}</span>
            }
          </div>
        ))}
      </div>
    </section>

    {/* CTA */}
    <div style={{ textAlign: 'center', padding: '2rem 0', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
      <Link to="/inscription" style={{
        backgroundColor: '#0A3D62', color: 'white',
        padding: '0.9rem 2.5rem', borderRadius: '0.75rem',
        fontWeight: 700, textDecoration: 'none', fontSize: '1rem',
      }}>
        Rejoindre LEGACY
      </Link>
      <Link to="/catalogue" style={{
        border: '2px solid #0A3D62', color: '#0A3D62',
        padding: '0.85rem 2.5rem', borderRadius: '0.75rem',
        fontWeight: 600, textDecoration: 'none', fontSize: '1rem',
      }}>
        Explorer le catalogue
      </Link>
    </div>
  </div>
);

export default About;