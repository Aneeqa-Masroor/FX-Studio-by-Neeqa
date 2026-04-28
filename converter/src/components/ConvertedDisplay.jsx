// components/ConvertedDisplay.jsx - Cleaner design
import React from 'react';
import { useCurrency } from '../context/CurrencyContext';

export const ConvertedDisplay = () => {
  const { toCurrency, convertedAmount, amount, fromCurrency, exchangeRate } = useCurrency();

  return (
    <div>
      <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">
        Converted Amount
      </label>
      <div className="bg-gradient-to-r from-black/40 to-black/20 rounded-xl p-4 border border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{toCurrency.flag}</span>
            <div>
              <div className="text-white text-2xl md:text-1xl font-bold">
                {convertedAmount}
              </div>
              <div className="text-white/40 text-sm">
                {toCurrency.code} - {toCurrency.name}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-white/60 text-sm">
              1 {fromCurrency.code} = {exchangeRate.toFixed(4)} {toCurrency.code}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};