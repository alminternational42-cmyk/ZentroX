
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MarketData from './components/MarketData';
import Stats from './components/Stats';
import AIInsight from './components/AIInsight';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-orbitron bg-dark-bg text-text-primary overflow-x-hidden relative">
      <div className="bg-animation fixed top-0 left-0 w-full h-full -z-10 opacity-40 bg-[radial-gradient(circle_at_20%_30%,rgba(0,243,255,0.1)_0%,transparent_30%),radial-gradient(circle_at_80%_70%,rgba(106,0,255,0.1)_0%,transparent_30%),radial-gradient(circle_at_40%_80%,rgba(255,0,255,0.05)_0%,transparent_30%)] animate-bgPulse"></div>

      <Header />
      <main>
        <Hero />
        <MarketData />
        <Stats />
        <AIInsight />
        <Features />
        <Pricing />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
