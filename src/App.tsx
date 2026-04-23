import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuBook from './components/MenuBook';
import ProductShowcase from './components/ProductShowcase';
import OrderSection from './components/OrderSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-alta-dark">
      <Navbar />
      <main>
        <Hero />
        <MenuBook />
        <ProductShowcase />
        <OrderSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;