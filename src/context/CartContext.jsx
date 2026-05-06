// Chemin : frontend/src/context/CartContext.jsx
// Gère le panier — persisté dans localStorage

import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  // On initialise depuis localStorage si des articles existent déjà
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('legacy_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // On sauvegarde dans localStorage à chaque changement du panier
  useEffect(() => {
    localStorage.setItem('legacy_cart', JSON.stringify(items));
  }, [items]);

  // Ajouter un produit (ou augmenter la quantité si déjà présent)
  const addToCart = (product, qty = 1) => {
    setItems(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        return prev.map(i =>
          i.id === product.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...prev, { ...product, qty }];
    });
  };

  // Supprimer un produit du panier
  const removeFromCart = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  // Modifier la quantité d'un produit
  const updateQty = (id, qty) => {
    if (qty <= 0) return removeFromCart(id);
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };

  // Vider le panier (après une commande)
  const clearCart = () => setItems([]);

  // Total en FCFA
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Nombre total d'articles
  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);