// Chemin : frontend/src/utils/newsletter.js
// Envoi d'email de confirmation via EmailJS

import emailjs from '@emailjs/browser';

// Remplis ces valeurs depuis ton dashboard EmailJS :
// https://dashboard.emailjs.com
const SERVICE_ID  = 'service_82sne8j';  // ← ton Service ID
const TEMPLATE_ID = 'templates/zgplxlj'; // ← ton Template ID
const PUBLIC_KEY  = '4bqTg6CGWDTvEfWoT';  // ← ta Public Key

export const subscribeNewsletter = async (email) => {
  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      to_email: email,
      from_name: 'LEGACY Marketplace',
      message: `Merci de vous être abonné à la newsletter LEGACY ! Vous recevrez en avant-première toutes nos offres et nouveautés.`,
    },
    PUBLIC_KEY
  );
};
