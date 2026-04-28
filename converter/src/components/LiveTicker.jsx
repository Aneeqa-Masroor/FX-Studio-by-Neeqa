// components/LiveTicker.jsx - Cleaner design
import React from 'react';
import { useCurrency } from '../context/CurrencyContext';

export const LiveTicker = () => {
  const { tickerRates } = useCurrency();
  const duplicatedRates = [...tickerRates, ...tickerRates];

  return (
    <div className="mb-6 overflow-hidden ticker-container glass-card rounded-xl py-2.5 px-3">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 bg-emerald-500/20 px-2 py-1 rounded-full">
          <i className="fas fa-circle text-[6px] text-emerald-400 animate-pulse"></i>
          <span className="text-emerald-400 text-[10px] font-mono font-semibold">LIVE</span>
        </div>
        <div className="ticker-scroll flex gap-6">
          {duplicatedRates.map((rate, idx) => (
            <span key={idx} className="text-white/70 font-mono text-xs tracking-wide flex items-center gap-1.5 whitespace-nowrap">
              <i className="fas fa-chart-line text-emerald-400/70 text-[10px]"></i>
              <span className="font-medium">{rate.pair}</span>
              <span className="text-amber-400">{rate.rate.toFixed(4)}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};