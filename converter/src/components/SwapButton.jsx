// components/SwapButton.jsx
import React, { useRef } from 'react';

export const SwapButton = ({ onSwap }) => {
  const iconRef = useRef(null);

  const handleClick = () => {
    if (iconRef.current) {
      iconRef.current.style.transform = 'rotate(180deg)';
      setTimeout(() => {
        if (iconRef.current) iconRef.current.style.transform = 'rotate(0deg)';
      }, 300);
    }
    onSwap();
  };

  return (
    <div className="relative flex justify-center items-center">
      <button
        onClick={handleClick}
        className="bg-emerald-400/20 w-42 h-13 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-105 border border-emerald-500/50 text-bold text-[#cbcfd9]"
      >
        <i
          ref={iconRef}
          className="fas fa-exchange-alt text-2xl transition-transform duration-300"
        ></i> Swap Currencies
      </button>
    </div>
  );
};