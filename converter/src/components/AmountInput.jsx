// components/AmountInput.jsx - Cleaner design
import React from 'react';
import { useCurrency } from '../context/CurrencyContext';

export const AmountInput = () => {
  const { amount, setAmount } = useCurrency();

  const handleChange = (e) => {
    const value = parseFloat(e.target.value);
    setAmount(isNaN(value) ? 0 : value);
  };

  return (
    <div>
      <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">
        Amount
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-amber-400 text-lg"></span>
        <input
          // type="number"
          value={amount}
          onChange={handleChange}
          className="w-full bg-black/30 border border-white/10 rounded-xl py-4 pl-8 pr-4 text-white text-2xl font-semibold focus:outline-none focus:border-amber-400/60 transition"
          step="any"
          placeholder="0.00"
        />
      </div>
    </div>
  );
};