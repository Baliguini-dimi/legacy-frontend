// Chemin : frontend/src/utils/formatPrice.js
// Formate un nombre en prix FCFA lisible

// Exemple : formatPrice(15000) → "15 000 FCFA"
export const formatPrice = (amount) => {
  return new Intl.NumberFormat('fr-CI', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
  }).format(amount);
};
