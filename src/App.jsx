import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoriesSection from './components/CategoriesSection';
import FeaturedProducts from './components/FeaturedProducts';
import MarbleTilesShowcase from './components/MarbleTilesShowcase';
import InspirationGallery from './components/InspirationGallery';
import Footer from './components/Footer';
import ShopPage from './pages/ShopPage';
import OrdersPage from './pages/OrdersPage';
import PaymentPage from './pages/PaymentPage';
import TileCustomizerDashboard from './components/TileCustomizerDashboard';
function HomePage({ onTabChange }) {
  return (
    <>
      <HeroSection onTabChange={onTabChange} />
      <CategoriesSection onTabChange={onTabChange} />
      <FeaturedProducts onTabChange={onTabChange} />
      <MarbleTilesShowcase onTabChange={onTabChange} />
      <InspirationGallery onTabChange={onTabChange} />
      <Footer onTabChange={onTabChange} />
    </>
  );
}


export default function App() {
  const [currentTab, setCurrentTab] = useState('customizer');
  const [darkMode, setDarkMode] = useState(false);

  const handleTabChange = (tab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CartProvider>
      <div className={`${darkMode ? 'dark' : ''} min-h-screen bg-white`}>
        <Navbar
          currentTab={currentTab}
          onTabChange={handleTabChange}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(d => !d)}
        />

        {currentTab === 'customizer' && <TileCustomizerDashboard />}
        {currentTab === 'home'     && <HomePage onTabChange={handleTabChange} />}
        {currentTab === 'shop'     && <ShopPage />}
        {currentTab === 'orders'   && <OrdersPage onTabChange={handleTabChange} />}
        {currentTab === 'payment'  && <PaymentPage onTabChange={handleTabChange} />}
      </div>
    </CartProvider>
  );
}
