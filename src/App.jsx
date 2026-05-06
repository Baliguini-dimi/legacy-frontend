// Chemin : frontend/src/App.jsx
// Racine de l'application — contient le router principal

import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// --- Pages publiques ---
import Home          from './pages/public/Home';
import Catalog       from './pages/public/Catalog';
import ProductDetail from './pages/public/ProductDetail';
import Cart          from './pages/public/Cart';
import Checkout      from './pages/public/Checkout';
import Login         from './pages/public/Login';
import Register      from './pages/public/Register';

import About   from './pages/public/About';
import Privacy from './pages/public/Privacy';
import VendorDashboard  from './pages/vendor/VendorDashboard';
import VendorProducts   from './pages/vendor/VendorProducts';
import VendorAddProduct from './pages/vendor/VendorAddProduct';
import VendorOrders     from './pages/vendor/VendorOrders';

// --- Pages admin ---
import AdminDashboard   from './pages/admin/AdminDashboard';
import AdminVendors     from './pages/admin/AdminVendors';
import AdminOrders      from './pages/admin/AdminOrders';
import AdminCommissions from './pages/admin/AdminCommissions';
import AdminUsers       from './pages/admin/AdminUsers';
import AdminProducts    from './pages/admin/AdminProducts';
import AdminCategories  from './pages/admin/AdminCategories';
import AdminBanners     from './pages/admin/AdminBanners';
import AdminReports     from './pages/admin/AdminReports';
import AdminNewsletter  from './pages/admin/AdminNewsletter';
import AdminSupport     from './pages/admin/AdminSupport';
import AdminAnalytics   from './pages/admin/AdminAnalytics';
import AdminSettings    from './pages/admin/AdminSettings';
import AdminLogs        from './pages/admin/AdminLogs';
import AdminPromos      from './pages/admin/AdminPromos';

// ─────────────────────────────────────────
// Composant de protection des routes
// Redirige vers /connexion si non connecté
// Redirige vers / si le rôle ne correspond pas
// ─────────────────────────────────────────
const Guard = ({ role, children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/connexion" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return children;
};

const App = () => {
  const location = useLocation();
  // Pas de Navbar/Footer sur les pages auth
  const noLayout = ['/connexion', '/inscription'].includes(location.pathname);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {!noLayout && <Navbar />}
      <main style={{ flex: 1 }}>
        <Routes>
      {/* ── Routes publiques ── */}
      <Route path="/"            element={<Home />} />
      <Route path="/catalogue"   element={<Catalog />} />
      <Route path="/produit/:id" element={<ProductDetail />} />
      <Route path="/panier"      element={<Cart />} />
      <Route path="/connexion"   element={<Login />} />
      <Route path="/inscription" element={<Register />} />

      <Route path="/a-propos"              element={<About />} />
      <Route path="/confidentialite"       element={<Privacy />} />

      {/* Checkout : connecté (peu importe le rôle) */}
      <Route path="/commander" element={<Guard><Checkout /></Guard>} />

      {/* ── Routes vendeur ── */}
      <Route path="/vendeur"           element={<Guard role="vendor"><VendorDashboard /></Guard>} />
      <Route path="/vendeur/produits"  element={<Guard role="vendor"><VendorProducts /></Guard>} />
      <Route path="/vendeur/ajouter"   element={<Guard role="vendor"><VendorAddProduct /></Guard>} />
      <Route path="/vendeur/commandes" element={<Guard role="vendor"><VendorOrders /></Guard>} />

      {/* ── Routes admin ── */}
      <Route path="/admin"                element={<Guard role="admin"><AdminDashboard /></Guard>} />
      <Route path="/admin/vendeurs"       element={<Guard role="admin"><AdminVendors /></Guard>} />
      <Route path="/admin/commandes"      element={<Guard role="admin"><AdminOrders /></Guard>} />
      <Route path="/admin/commissions"    element={<Guard role="admin"><AdminCommissions /></Guard>} />
      <Route path="/admin/utilisateurs"   element={<Guard role="admin"><AdminUsers /></Guard>} />
      <Route path="/admin/produits"       element={<Guard role="admin"><AdminProducts /></Guard>} />
      <Route path="/admin/categories"     element={<Guard role="admin"><AdminCategories /></Guard>} />
      <Route path="/admin/bannieres"      element={<Guard role="admin"><AdminBanners /></Guard>} />
      <Route path="/admin/rapports"       element={<Guard role="admin"><AdminReports /></Guard>} />
      <Route path="/admin/newsletter"     element={<Guard role="admin"><AdminNewsletter /></Guard>} />
      <Route path="/admin/support"        element={<Guard role="admin"><AdminSupport /></Guard>} />
      <Route path="/admin/analytiques"    element={<Guard role="admin"><AdminAnalytics /></Guard>} />
      <Route path="/admin/parametres"     element={<Guard role="admin"><AdminSettings /></Guard>} />
      <Route path="/admin/journal"        element={<Guard role="admin"><AdminLogs /></Guard>} />
      <Route path="/admin/promos"         element={<Guard role="admin"><AdminPromos /></Guard>} />

      {/* Toute URL inconnue → accueil */}
      <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      {!noLayout && <Footer />}
    </div>
  );
};
export default App;