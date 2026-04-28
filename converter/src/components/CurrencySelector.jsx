// components/CurrencySelector.jsx - Fixed z-index
import React, { useState, useEffect, useRef } from 'react';
import { currencyList } from '../services/api';

export const CurrencySelector = ({ selectedCurrency, onSelect, variant, label }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getVariantClasses = (isSelected) => {
    if (isSelected) {
      return variant === 'gold'
        ? 'bg-gradient-to-r from-amber-500/20 to-amber-600/10 border-amber-500/50'
        : 'bg-gradient-to-r from-emerald-500/20 to-emerald-600/10 border-emerald-500/50';
    }
    return 'hover:bg-white/5 bg-black/30 border-white/10';
  };

  const filteredCurrencies = currencyList.filter(currency =>
    currency.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    currency.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    currency.country.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="text-white/50 text-xs uppercase tracking-wider mb-2 block">
        {label}
      </label>
      
      {/* Selected Currency Display */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-xl transition-all border ${getVariantClasses(true)}`}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">{selectedCurrency.flag}</span>
          <div className="text-left">
            <div className="text-white font-semibold">{selectedCurrency.code}</div>
            <div className="text-white/40 text-xs hidden sm:block">{selectedCurrency.name}</div>
          </div>
        </div>
        <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'} text-white/50 text-xs transition-transform duration-200`}></i>
      </button>

      {/* Dropdown with Search - Fixed z-index */}
      {isOpen && (
        <div className="absolute z-[100] mt-2 w-full min-w-[280px] bg-[#0F1420] border border-white/10 rounded-xl shadow-2xl backdrop-blur-xl overflow-hidden">
          {/* Search Input */}
          <div className="p-3 border-b border-white/10 bg-black/40">
            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-white/40 text-xs"></i>
              <input
                type="text"
                placeholder="Search currency..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-8 pr-3 text-white text-sm focus:outline-none focus:border-amber-400/40"
              />
            </div>
          </div>
          
          {/* Currency List */}
          <div className="max-h-64 overflow-y-auto">
            {filteredCurrencies.length > 0 ? (
              filteredCurrencies.map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => {
                    onSelect(currency);
                    setIsOpen(false);
                    setSearchTerm('');
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all hover:bg-white/5 ${selectedCurrency.code === currency.code ? 'bg-amber-500/10' : ''}`}
                >
                  <span className="text-2xl">{currency.flag}</span>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold text-sm">{currency.code}</span>
                      <span className="text-white/40 text-xs">{currency.name}</span>
                    </div>
                    <div className="text-white/30 text-xs">{currency.country}</div>
                  </div>
                  {selectedCurrency.code === currency.code && (
                    <i className="fas fa-check-circle text-amber-400 text-sm"></i>
                  )}
                </button>
              ))
            ) : (
              <div className="text-center py-8 text-white/40 text-sm">
                <i className="fas fa-search mb-2 block text-2xl"></i>
                No currencies found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};