// components/StatusBar.jsx - Moved to bottom
import React from 'react';
import { useCurrency } from '../context/CurrencyContext';

export const StatusBar = () => {
  const { isLoading, lastUpdated, errorMsg } = useCurrency();

  const timeAgo = () => {
    if (!lastUpdated) return 'updating...';
    const seconds = Math.floor((new Date().getTime() - lastUpdated.getTime()) / 1000);
    if (seconds < 5) return 'just now';
    return `${seconds}s ago`;
  };

  return (
    <div className="flex items-center justify-between px-2 py-3 border-t border-white/10 mt-2">
      <div className="flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${isLoading ? 'bg-yellow-400 animate-pulse' : 'bg-emerald-500'}`}></div>
        <span className="text-white/40 text-xs">
          <i className="far fa-clock mr-1"></i> Updated {timeAgo()}
          {errorMsg && <span className="text-amber-400 ml-2 text-[10px]">{errorMsg}</span>}
        </span>
      </div>
      <div className="text-white/30 text-xs">
        <i className="fas fa-chart-line mr-1"></i> Live mid-market rates
      </div>
    </div>
  );
};