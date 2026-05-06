// Chemin : frontend/src/components/ui/MobileMoney.jsx

// ── Logos SVG inline (pas besoin d'images externes) ────────

const LogoCash = () => (
  <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
      <rect x="2" y="6" width="20" height="13" rx="2"/>
      <circle cx="12" cy="12" r="3"/>
      <path d="M6 12h.01M18 12h.01"/>
    </svg>
  </div>
);

const LogoOrangeMoney = () => (
  <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#FF6600', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
    <svg viewBox="0 0 40 40" width="40" height="40">
      <rect width="40" height="40" fill="#FF6600"/>
      {/* Cercle orange signature */}
      <circle cx="20" cy="20" r="13" fill="white" opacity="0.95"/>
      <circle cx="20" cy="20" r="9" fill="#FF6600"/>
      <circle cx="20" cy="20" r="5" fill="white"/>
      {/* Texte OM */}
      <text x="20" y="37" textAnchor="middle" fill="white" fontSize="5" fontWeight="900" fontFamily="Arial">MONEY</text>
    </svg>
  </div>
);

const LogoMTN = () => (
  <div style={{ width: '40px', height: '40px', borderRadius: '10px', overflow: 'hidden' }}>
    <svg viewBox="0 0 40 40" width="40" height="40">
      <rect width="40" height="40" fill="#FFCC00"/>
      {/* Bande bleue MTN */}
      <rect y="27" width="40" height="13" fill="#003087"/>
      {/* Logo MTN stylisé */}
      <text x="20" y="22" textAnchor="middle" fill="#003087" fontSize="10" fontWeight="900" fontFamily="Arial, sans-serif">MTN</text>
      <text x="20" y="36" textAnchor="middle" fill="white" fontSize="5.5" fontWeight="700" fontFamily="Arial">MoMo</text>
    </svg>
  </div>
);

const LogoWave = () => (
  <div style={{ width: '40px', height: '40px', borderRadius: '10px', overflow: 'hidden' }}>
    <svg viewBox="0 0 40 40" width="40" height="40">
      <rect width="40" height="40" fill="#1DC8EE"/>
      {/* W stylisé Wave */}
      <polyline
        points="6,13 11,27 16,17 20,27 24,17 29,27 34,13"
        fill="none" stroke="white" strokeWidth="3.5"
        strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  </div>
);

const LogoMoov = () => (
  <div style={{ width: '40px', height: '40px', borderRadius: '10px', overflow: 'hidden' }}>
    <svg viewBox="0 0 40 40" width="40" height="40">
      <rect width="40" height="40" fill="#003087"/>
      {/* Arc Moov */}
      <path d="M8 26 Q20 8 32 26" fill="none" stroke="#00AEEF" strokeWidth="4" strokeLinecap="round"/>
      <path d="M11 26 Q20 12 29 26" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      <text x="20" y="37" textAnchor="middle" fill="white" fontSize="5.5" fontWeight="700" fontFamily="Arial">MONEY</text>
    </svg>
  </div>
);

// ── Données des méthodes ────────────────────────────────────
const METHODS = [
  {
    id:    'cash',
    label: 'Cash à la livraison',
    desc:  'Payez en espèces à la réception',
    color: '#16a34a',
    bg:    '#f0fdf4',
    border:'#bbf7d0',
    icon:  <LogoCash />,
  },
  {
    id:    'orange_money',
    label: 'Orange Money',
    desc:  'Composez *144# pour payer',
    color: '#FF6600',
    bg:    '#fff7ed',
    border:'#fed7aa',
    icon:  <LogoOrangeMoney />,
  },
  {
    id:    'mtn_momo',
    label: 'MTN MoMo',
    desc:  'Composez *133# pour payer',
    color: '#FFCC00',
    bg:    '#fefce8',
    border:'#fde047',
    icon:  <LogoMTN />,
  },
  {
    id:    'wave',
    label: 'Wave',
    desc:  'Payez via l\'app Wave',
    color: '#1DC8EE',
    bg:    '#ecfeff',
    border:'#a5f3fc',
    icon:  <LogoWave />,
  },
  {
    id:    'moov_money',
    label: 'Moov Money',
    desc:  'Composez *555# pour payer',
    color: '#003087',
    bg:    '#eff6ff',
    border:'#bfdbfe',
    icon:  <LogoMoov />,
  },
];

// ── Composant principal ─────────────────────────────────────
const MobileMoney = ({ selected, onChange }) => {
  return (
    <div>
      <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#374151', marginBottom: '0.75rem' }}>
        Moyen de paiement
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {METHODS.map(m => (
          <button
            key={m.id}
            type="button"
            onClick={() => onChange(m.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.85rem',
              padding: '0.75rem 1rem',
              borderRadius: '0.75rem',
              border: `2px solid ${selected === m.id ? m.color : '#e2e8f0'}`,
              backgroundColor: selected === m.id ? m.bg : 'white',
              cursor: 'pointer', textAlign: 'left',
              transition: 'all 0.15s',
              fontFamily: 'Inter, sans-serif',
              width: '100%',
            }}
          >
            {/* Logo */}
            <div style={{ flexShrink: 0 }}>{m.icon}</div>

            {/* Texte */}
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1a1a2e', margin: 0 }}>
                {m.label}
              </p>
              <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: '0.1rem 0 0' }}>
                {m.desc}
              </p>
            </div>

            {/* Bouton radio */}
            <div style={{
              width: '18px', height: '18px', borderRadius: '50%',
              border: `2px solid ${selected === m.id ? m.color : '#d1d5db'}`,
              backgroundColor: selected === m.id ? m.color : 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, transition: 'all 0.15s',
            }}>
              {selected === m.id && (
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'white' }} />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Instructions dynamiques */}
      {selected && selected !== 'cash' && (
        <div style={{
          marginTop: '0.75rem',
          backgroundColor: '#f8f9fa', borderRadius: '0.6rem',
          padding: '0.75rem 1rem', fontSize: '0.8rem', color: '#4b5563',
          border: '1px solid #e2e8f0', lineHeight: 1.6,
        }}>
          {selected === 'orange_money' && <p>📱 Composez <strong>*144#</strong> → Paiement marchand → Numéro vendeur → Valider</p>}
          {selected === 'mtn_momo'     && <p>📱 Composez <strong>*133#</strong> → Payer un marchand → Numéro → Confirmer avec PIN</p>}
          {selected === 'wave'         && <p>📱 Ouvrez l'app <strong>Wave</strong> → Scanner → Montant → Confirmer</p>}
          {selected === 'moov_money'   && <p>📱 Composez <strong>*555#</strong> → Paiement → Numéro vendeur → Valider</p>}
        </div>
      )}
    </div>
  );
};

export default MobileMoney;
export { METHODS };