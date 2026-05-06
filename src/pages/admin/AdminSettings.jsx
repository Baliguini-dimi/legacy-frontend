// Chemin : frontend/src/pages/admin/AdminSettings.jsx

import { useState } from 'react';
import { Settings, Save, CheckCircle, Globe, DollarSign, Mail, Phone, MapPin, Shield } from 'lucide-react';

const AdminSettings = () => {
  const [saved, setSaved]   = useState(false);
  const [form, setForm]     = useState({
    site_name:        'LEGACY',
    site_tagline:     'La marketplace ivoirienne',
    contact_email:    'contact@legacy.ci',
    contact_phone:    '+225 07 79 91 74 47',
    contact_address:  'Abidjan, Côte d\'Ivoire',
    commission_rate:  '1',
    min_order:        '0',
    whatsapp:         '+225 07 79 91 74 47',
    facebook:         'https://facebook.com/legacy.ci',
    instagram:        'https://instagram.com/legacy.ci',
    tiktok:           'https://tiktok.com/@legacy.ci',
    maintenance:      false,
    auto_validate:    false,
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    // Sauvegarder dans localStorage (à connecter à Supabase plus tard)
    localStorage.setItem('legacy_settings', JSON.stringify(form));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Settings size={24} color="#0A3D62" />
          <div>
            <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Paramètres</h1>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Configuration générale de la plateforme</p>
          </div>
        </div>
        <button onClick={handleSave} style={{
          display: 'flex', alignItems: 'center', gap: '0.5rem',
          backgroundColor: saved ? '#16a34a' : '#0A3D62', color: 'white',
          padding: '0.65rem 1.5rem', borderRadius: '0.75rem',
          border: 'none', fontWeight: 600, cursor: 'pointer',
          fontFamily: 'Inter, sans-serif', transition: 'background 0.2s',
        }}>
          {saved ? <CheckCircle size={16} /> : <Save size={16} />}
          {saved ? 'Enregistré !' : 'Enregistrer'}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        {/* Identité du site */}
        <Section title="Identité du site" Icon={Globe}>
          <Field label="Nom du site">
            <input className="input" value={form.site_name} onChange={e => set('site_name', e.target.value)} />
          </Field>
          <Field label="Slogan">
            <input className="input" value={form.site_tagline} onChange={e => set('site_tagline', e.target.value)} />
          </Field>
        </Section>

        {/* Contact */}
        <Section title="Informations de contact" Icon={Mail}>
          <Field label="Email" Icon={Mail}>
            <input className="input" type="email" value={form.contact_email} onChange={e => set('contact_email', e.target.value)} />
          </Field>
          <Field label="Téléphone / WhatsApp" Icon={Phone}>
            <input className="input" value={form.contact_phone} onChange={e => set('contact_phone', e.target.value)} />
          </Field>
          <Field label="Adresse" Icon={MapPin}>
            <input className="input" value={form.contact_address} onChange={e => set('contact_address', e.target.value)} />
          </Field>
        </Section>

        {/* Finances */}
        <Section title="Paramètres financiers" Icon={DollarSign}>
          <Field label="Taux de commission (%)">
            <div style={{ position: 'relative' }}>
              <input className="input" type="number" min="0" max="100" step="0.5"
                value={form.commission_rate} onChange={e => set('commission_rate', e.target.value)}
                style={{ paddingRight: '2.5rem' }} />
              <span style={{ position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontSize: '0.875rem' }}>%</span>
            </div>
          </Field>
          <Field label="Commande minimum (FCFA)">
            <input className="input" type="number" min="0"
              value={form.min_order} onChange={e => set('min_order', e.target.value)} />
          </Field>
        </Section>

        {/* Réseaux sociaux */}
        <Section title="Réseaux sociaux" Icon={Globe}>
          <Field label="Facebook">
            <input className="input" placeholder="https://facebook.com/votrepage"
              value={form.facebook} onChange={e => set('facebook', e.target.value)} />
          </Field>
          <Field label="Instagram">
            <input className="input" placeholder="https://instagram.com/votrepage"
              value={form.instagram} onChange={e => set('instagram', e.target.value)} />
          </Field>
          <Field label="TikTok">
            <input className="input" placeholder="https://tiktok.com/@votrecompte"
              value={form.tiktok} onChange={e => set('tiktok', e.target.value)} />
          </Field>
          <Field label="WhatsApp Business">
            <input className="input" placeholder="+225 07 00 00 00 00"
              value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} />
          </Field>
        </Section>

        {/* Sécurité & comportement */}
        <Section title="Comportement plateforme" Icon={Shield}>
          <Toggle
            label="Mode maintenance"
            desc="Désactive l'accès au site pour les visiteurs"
            value={form.maintenance}
            onChange={v => set('maintenance', v)}
            color="#dc2626"
          />
          <Toggle
            label="Validation auto des vendeurs"
            desc="Les nouveaux vendeurs sont validés automatiquement sans vérification admin"
            value={form.auto_validate}
            onChange={v => set('auto_validate', v)}
            color="#f59e0b"
          />
        </Section>
      </div>
    </div>
  );
};

const Section = ({ title, Icon, children }) => (
  <div className="card" style={{ padding: '1.5rem' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid #f1f5f9' }}>
      <Icon size={18} color="#0A3D62" />
      <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e' }}>{title}</h2>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>{children}</div>
  </div>
);

const Field = ({ label, children }) => (
  <div>
    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.4rem' }}>{label}</label>
    {children}
  </div>
);

const Toggle = ({ label, desc, value, onChange, color }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
    <div>
      <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#1a1a2e' }}>{label}</p>
      <p style={{ fontSize: '0.78rem', color: '#6b7280', marginTop: '0.15rem' }}>{desc}</p>
    </div>
    <button onClick={() => onChange(!value)} style={{
      width: '48px', height: '26px', borderRadius: '9999px',
      backgroundColor: value ? color : '#e2e8f0',
      border: 'none', cursor: 'pointer',
      position: 'relative', transition: 'background 0.2s', flexShrink: 0,
    }}>
      <div style={{
        width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'white',
        position: 'absolute', top: '3px',
        left: value ? '25px' : '3px',
        transition: 'left 0.2s',
        boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
      }} />
    </button>
  </div>
);

export default AdminSettings;