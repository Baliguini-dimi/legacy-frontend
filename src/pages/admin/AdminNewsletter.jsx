// Chemin : frontend/src/pages/admin/AdminNewsletter.jsx

import { useState } from 'react';
import { Mail, Send, Users, CheckCircle, AlertCircle } from 'lucide-react';
import { subscribeNewsletter } from '../../utils/newsletter';

const TEMPLATES = [
  {
    id: 'promo',
    label: 'Offre promotionnelle',
    subject: 'Offre exclusive LEGACY — Ne manquez pas ca !',
    body: `Bonjour,\n\nNous avons une offre exceptionnelle pour vous sur LEGACY Marketplace !\n\n[Décrivez votre offre ici]\n\nVisitez notre catalogue dès maintenant.\n\nL'équipe LEGACY`,
  },
  {
    id: 'nouveautes',
    label: 'Nouveaux produits',
    subject: 'Découvrez les nouveautés sur LEGACY !',
    body: `Bonjour,\n\nDe nouveaux produits viennent d'être ajoutés sur LEGACY Marketplace !\n\n[Listez les nouveaux produits ici]\n\nCommandez maintenant avec paiement à la livraison.\n\nL'équipe LEGACY`,
  },
  {
    id: 'info',
    label: 'Information générale',
    subject: 'Information importante de LEGACY',
    body: `Bonjour,\n\nNous souhaitons vous informer de :\n\n[Votre message ici]\n\nMerci de votre confiance.\n\nL'équipe LEGACY`,
  },
];

const AdminNewsletter = () => {
  const [subject, setSubject]   = useState('');
  const [body, setBody]         = useState('');
  const [testEmail, setTestEmail] = useState('');
  const [sending, setSending]   = useState(false);
  const [status, setStatus]     = useState(''); // 'ok' | 'error' | ''
  const [tab, setTab]           = useState('compose'); // 'compose' | 'test'

  const applyTemplate = (tpl) => {
    setSubject(tpl.subject);
    setBody(tpl.body);
  };

  const sendTest = async () => {
    if (!testEmail || !subject) return;
    setSending(true);
    try {
      await subscribeNewsletter(testEmail, subject, body);
      setStatus('ok');
    } catch {
      setStatus('error');
    } finally {
      setSending(false);
      setTimeout(() => setStatus(''), 4000);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <Mail size={24} color="#0A3D62" />
        <div>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 700, color: '#1a1a2e' }}>Newsletter</h1>
          <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>Envoyez des emails à vos abonnés</p>
        </div>
      </div>

      {/* Onglets */}
      <div style={{ display: 'flex', gap: '0', marginBottom: '1.5rem', backgroundColor: '#f1f5f9', borderRadius: '0.75rem', padding: '0.25rem' }}>
        {[
          { key: 'compose', label: 'Composer' },
          { key: 'test',    label: 'Envoyer un test' },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{
            flex: 1, padding: '0.6rem', borderRadius: '0.6rem',
            border: 'none',
            backgroundColor: tab === t.key ? 'white' : 'transparent',
            color: tab === t.key ? '#0A3D62' : '#6b7280',
            fontWeight: tab === t.key ? 600 : 400,
            cursor: 'pointer', fontFamily: 'Inter, sans-serif',
            fontSize: '0.875rem',
            boxShadow: tab === t.key ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
            transition: 'all 0.15s',
          }}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: '1.75rem' }}>

        {/* Templates */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={lbl}>Modèles prédéfinis</label>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {TEMPLATES.map(t => (
              <button key={t.id} onClick={() => applyTemplate(t)} style={{
                padding: '0.4rem 0.85rem', borderRadius: '0.6rem',
                border: '1.5px solid #e2e8f0', backgroundColor: 'white',
                color: '#374151', fontSize: '0.8rem', fontWeight: 500,
                cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#0A3D62'; e.currentTarget.style.color = '#0A3D62'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#374151'; }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sujet */}
        <div style={{ marginBottom: '1rem' }}>
          <label style={lbl}>Sujet de l'email *</label>
          <input className="input" placeholder="Ex: Offre exclusive LEGACY !"
            value={subject} onChange={e => setSubject(e.target.value)} />
        </div>

        {/* Corps */}
        <div style={{ marginBottom: '1.5rem' }}>
          <label style={lbl}>Message</label>
          <textarea className="input" rows={10}
            placeholder="Rédigez votre message..."
            value={body} onChange={e => setBody(e.target.value)}
            style={{ resize: 'vertical', fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}
          />
        </div>

        {tab === 'test' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={lbl}>Email de test</label>
            <input className="input" type="email"
              placeholder="votre@email.com"
              value={testEmail} onChange={e => setTestEmail(e.target.value)} />
          </div>
        )}

        {/* Status */}
        {status === 'ok' && (
          <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '0.75rem', padding: '0.75rem 1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#166534' }}>
            <CheckCircle size={16} /> Email envoyé avec succès !
          </div>
        )}
        {status === 'error' && (
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.75rem', padding: '0.75rem 1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#dc2626' }}>
            <AlertCircle size={16} /> Erreur lors de l'envoi. Vérifiez la config EmailJS.
          </div>
        )}

        {/* Info */}
        <div style={{ backgroundColor: '#EBF5FB', border: '1px solid #bfdbfe', borderRadius: '0.75rem', padding: '0.85rem 1rem', marginBottom: '1.25rem', fontSize: '0.82rem', color: '#1e40af', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
          <Users size={15} style={{ flexShrink: 0, marginTop: '1px' }} />
          <span>
            {tab === 'compose'
              ? 'La fonctionnalité d\'envoi en masse nécessite un service email professionnel (SendGrid, Mailchimp). Pour l\'instant, utilisez le mode test pour valider votre contenu.'
              : 'Envoyez un email de test à votre adresse pour vérifier le rendu avant l\'envoi en masse.'}
          </span>
        </div>

        <button onClick={sendTest} disabled={sending || !subject || (tab === 'test' && !testEmail)} style={{
          width: '100%', padding: '0.9rem',
          borderRadius: '0.75rem', border: 'none',
          backgroundColor: '#0A3D62', color: 'white',
          fontWeight: 600, fontSize: '0.95rem',
          cursor: 'pointer', fontFamily: 'Inter, sans-serif',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
          opacity: (sending || !subject || (tab === 'test' && !testEmail)) ? 0.6 : 1,
          transition: 'opacity 0.2s',
        }}>
          <Send size={16} />
          {sending ? 'Envoi en cours...' : tab === 'test' ? 'Envoyer le test' : 'Préparer l\'envoi en masse'}
        </button>
      </div>
    </div>
  );
};

const lbl = { display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#374151', marginBottom: '0.4rem' };

export default AdminNewsletter;