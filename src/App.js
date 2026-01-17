import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import CarShowcase from './components/CarShowcase';
import Gallery from './components/Gallery';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import AdminPage from './components/AdminPage';
import './App.css';

function App() {
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';

  if (isAdminLoggedIn) {
    return <AdminPage />;
  }

  return (
    <div className="App">
      <Header onAdminClick={() => setAdminModalOpen(true)} />
      <AdminLogin isOpen={adminModalOpen} onClose={() => setAdminModalOpen(false)} />
      <Hero />
      <Services />
      <CarShowcase />
      <Gallery />
      <AboutUs />
      <Contact/>
      <Footer />
    </div>
  );
}

export default App;
