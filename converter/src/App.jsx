// App.js
import React from 'react';
import { CurrencyProvider } from './context/CurrencyContext';
import { MainCard } from './components/MainCard';
import { LiveTicker } from './components/LiveTicker';
import { TrendChart } from './components/TrendChart';
import { StatusBar } from './components/StatusBar';
import { Footer } from './components/Footer';
import Heading from './components/Heading';

const AppContent = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-6 relative">
      <div className="w-full max-w-6xl mx-auto relative z-10">
        <LiveTicker />
        <Heading />
        <MainCard />
        <TrendChart />
        <StatusBar />
        <Footer />
      </div>
    </div>
  );
};

function App() {
  return (
    <CurrencyProvider>
      <AppContent />
    </CurrencyProvider>
  );
}

export default App;