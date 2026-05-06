// Chemin : frontend/src/utils/whatsapp.js
// Génère un lien WhatsApp pour contacter le vendeur

// Exemple : whatsappLink("+2250701020304", "Chaise en rotin")
// → "https://wa.me/2250701020304?text=Bonjour..."
export const whatsappLink = (phone, productName) => {
  // Nettoyer le numéro : supprimer espaces et le 0 initial si présent
  const cleaned = phone.replace(/\s+/g, '').replace(/^\+/, '');

  const message = encodeURIComponent(
    `Bonjour, je suis intéressé(e) par votre produit "${productName}" sur LEGACY. Est-il toujours disponible ?`
  );

  return `https://wa.me/${cleaned}?text=${message}`;
};
