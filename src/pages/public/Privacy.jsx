// Chemin : frontend/src/pages/public/Privacy.jsx

import { Shield, Database, Share2, Cookie, UserCheck, Mail, MessageCircle, MapPin } from 'lucide-react';

const Section = ({ title, Icon, color = '#0A3D62', children }) => (
  <section style={{ marginBottom: '2.5rem' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '2px solid #EBF5FB' }}>
      <div style={{ width: '34px', height: '34px', borderRadius: '8px', backgroundColor: color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <Icon size={18} color={color} />
      </div>
      <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0A3D62' }}>{title}</h2>
    </div>
    <div style={{ color: '#4b5563', lineHeight: 1.8, fontSize: '0.9rem' }}>
      {children}
    </div>
  </section>
);

const Privacy = () => (
  <div style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1.5rem' }}>

    {/* En-tête */}
    <div style={{ marginBottom: '2.5rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0A3D62', marginBottom: '0.5rem' }}>
        Politique de confidentialité
      </h1>
      <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
        Dernière mise à jour : {new Date().toLocaleDateString('fr-CI', { day: 'numeric', month: 'long', year: 'numeric' })}
      </p>
    </div>

    <Section title="1. Collecte des données" Icon={Database} color="#3b82f6">
      <p>LEGACY collecte les données personnelles que vous nous fournissez lors de :</p>
      <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <li>La création de votre compte (nom, email, téléphone)</li>
        <li>La passation d'une commande (adresse de livraison, téléphone)</li>
        <li>La publication de produits (pour les vendeurs)</li>
        <li>L'abonnement à notre newsletter</li>
      </ul>
    </Section>

    <Section title="2. Utilisation des données" Icon={UserCheck} color="#16a34a">
      <p>Vos données sont utilisées exclusivement pour :</p>
      <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <li>Gérer votre compte et vos commandes</li>
        <li>Faciliter la mise en relation acheteurs-vendeurs</li>
        <li>Envoyer des notifications relatives à vos commandes</li>
        <li>Améliorer nos services et l'expérience utilisateur</li>
        <li>Envoyer notre newsletter (avec votre consentement)</li>
      </ul>
    </Section>

    <Section title="3. Protection des données" Icon={Shield} color="#0A3D62">
      <p>
        Nous utilisons des mesures de sécurité robustes pour protéger vos données :
        chiffrement des mots de passe (bcrypt), tokens JWT sécurisés, base de données
        hébergée sur Supabase avec chiffrement au repos. Vos données ne sont jamais
        revendues à des tiers.
      </p>
    </Section>

    <Section title="4. Partage des données" Icon={Share2} color="#f39c12">
      <p>
        Vos données ne sont partagées qu'avec le vendeur concerné lors d'une commande
        (nom, téléphone, adresse de livraison) afin de permettre la livraison. Aucune
        donnée n'est transmise à des tiers à des fins commerciales.
      </p>
    </Section>

    <Section title="5. Cookies" Icon={Cookie} color="#a855f7">
      <p>
        LEGACY utilise uniquement le stockage local (localStorage) de votre navigateur
        pour sauvegarder votre panier et votre session de connexion. Aucun cookie de
        tracking tiers n'est utilisé.
      </p>
    </Section>

    <Section title="6. Vos droits" Icon={UserCheck} color="#0891b2">
      <p>Conformément aux lois en vigueur, vous disposez des droits suivants :</p>
      <ul style={{ marginLeft: '1.5rem', marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
        <li>Droit d'accès à vos données personnelles</li>
        <li>Droit de rectification des informations inexactes</li>
        <li>Droit à la suppression de votre compte</li>
        <li>Droit de désinscription de la newsletter à tout moment</li>
      </ul>
      <p style={{ marginTop: '0.75rem' }}>
        Pour exercer ces droits, contactez-nous à{' '}
        <a href="mailto:contact@legacy.ci" style={{ color: '#0A3D62', fontWeight: 600 }}>
          contact@legacy.ci
        </a>
      </p>
    </Section>

    <Section title="7. Contact" Icon={Mail} color="#e74c3c">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {[
          { Icon: Mail,          color: '#0A3D62', href: 'mailto:contact@legacy.ci',   label: 'contact@legacy.ci' },
          { Icon: MessageCircle, color: '#25D366', href: 'https://wa.me/2250779917447', label: 'WhatsApp : +225 07 79 91 74 47' },
          { Icon: MapPin,        color: '#e74c3c', href: null,                          label: 'Abidjan, Côte d\'Ivoire' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: item.color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <item.Icon size={15} color={item.color} />
            </div>
            {item.href
              ? <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ color: '#0A3D62', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>{item.label}</a>
              : <span style={{ color: '#4b5563', fontSize: '0.9rem' }}>{item.label}</span>
            }
          </div>
        ))}
      </div>
    </Section>
  </div>
);

export default Privacy;