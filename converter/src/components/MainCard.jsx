// components/MainCard.jsx - Cleaner UI
import React from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { CurrencySelector } from './CurrencySelector';
import { SwapButton } from './SwapButton';
import { AmountInput } from './AmountInput';
import { ConvertedDisplay } from './ConvertedDisplay';

export const MainCard = () => {
  const { fromCurrency, setFromCurrency, toCurrency, setToCurrency, handleSwap } = useCurrency();

  return (
    <div className="glass-card rounded-2xl p-6 md:p-8 shadow-2xl mb-6">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr,auto,1fr] gap-6 items-start">
        {/* Left Section - From Currency */}
        <div>
          <AmountInput />
          <div className="mt-4">
            <CurrencySelector
              selectedCurrency={fromCurrency}
              onSelect={setFromCurrency}
              variant="gold"
              label="From"
            />
          </div>
        </div>

        {/* Center - Swap Button */}
        <div className="flex justify-center items-center py-4 lg:py-0">
          <SwapButton onSwap={handleSwap} />
        </div>

        {/* Right Section - To Currency */}
        <div>
          <ConvertedDisplay />
          <div className="mt-4">
            <CurrencySelector
              selectedCurrency={toCurrency}
              onSelect={setToCurrency}
              variant="emerald"
              label="To"
            />
          </div>
        </div>
      </div>
    </div>
  );
};