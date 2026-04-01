import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TileCustomizerDashboard from './components/TileCustomizerDashboard';
import ShopPage from './pages/ShopPage';
import OrdersPage from './pages/OrdersPage';
import PaymentPage from './pages/PaymentPage';

function HomePage({ onTabChange }) {
  return (
    <>
      <HeroSection onTabChange={onTabChange} />
      <TileCustomizerDashboard />
    </>
  );
}

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');

  const handleTabChange = (tab) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Navbar
          currentTab={currentTab}
          onTabChange={handleTabChange}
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
