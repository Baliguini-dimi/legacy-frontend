// Chemin : frontend/src/components/layout/Footer.jsx

import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#0A3D62',
      color: 'rgba(255,255,255,0.8)',
      marginTop: 'auto',
      padding: '3rem 1.5rem 1.5rem',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Grille liens */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '2rem',
          marginBottom: '2.5rem',
        }}>
          {/* Brand */}
          <div>
            <h3 style={{ color: 'white', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.75rem' }}>
              LEGACY
            </h3>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
              La marketplace ivoirienne qui connecte acheteurs et vendeurs locaux.
            </p>
          </div>

          {/* Acheter */}
          <div>
            <h4 style={footerHeading}>Acheter</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <FooterLink to="/catalogue">Catalogue</FooterLink>
              <FooterLink to="/panier">Mon panier</FooterLink>
              <FooterLink to="/commander">Commander</FooterLink>
            </div>
          </div>

          {/* Vendre */}
          <div>
            <h4 style={footerHeading}>Vendre</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <FooterLink to="/inscription">Créer un compte</FooterLink>
              <FooterLink to="/vendeur">Espace vendeur</FooterLink>
            </div>
          </div>

          {/* Infos */}
          <div>
            <h4 style={footerHeading}>Infos</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span style={footerText}>Abidjan, Côte d'Ivoire</span>
              <span style={footerText}>Paiement à la livraison</span>
              <span style={footerText}>Commission : 1% par vente</span>
            </div>
          </div>
        </div>

        {/* Bas de page */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.45)',
        }}>
          <span>© {new Date().getFullYear()} LEGACY · Tous droits réservés</span>
          <span>Fait avec ❤️ en Côte d'Ivoire</span>
        </div>
      </div>
    </footer>
  );
};

const footerHeading = {
  color: 'white',
  fontWeight: 600,
  fontSize: '0.9rem',
  marginBottom: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const footerText = {
  fontSize: '0.85rem',
  color: 'rgba(255,255,255,0.6)',
};

const FooterLink = ({ to, children }) => (
  <Link to={to} style={{
    color: 'rgba(255,255,255,0.6)',
    textDecoration: 'none',
    fontSize: '0.85rem',
    transition: 'color 0.2s',
  }}
  onMouseEnter={e => e.target.style.color = 'white'}
  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}
  >
    {children}
  </Link>
);

export default Footer;