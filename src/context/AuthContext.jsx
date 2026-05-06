// Chemin : frontend/src/context/AuthContext.jsx
// Gère l'état de connexion dans toute l'application

import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true); // true le temps de lire localStorage

  // Au démarrage, on relit les infos sauvegardées dans localStorage
  useEffect(() => {
    const stored = localStorage.getItem('legacy_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('legacy_user');
      }
    }
    setLoading(false);
  }, []);

  // Appelé après un login ou register réussi
  const login = (userData, token) => {
    localStorage.setItem('legacy_token', token);
    localStorage.setItem('legacy_user', JSON.stringify(userData));
    setUser(userData);
  };

  // Déconnexion
  const logout = () => {
    localStorage.removeItem('legacy_token');
    localStorage.removeItem('legacy_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {/* On n'affiche rien tant que le chargement initial n'est pas fini */}
      {!loading && children}
    </AuthContext.Provider>
  );
};

// Hook personnalisé pour utiliser le contexte facilement
export const useAuth = () => useContext(AuthContext);