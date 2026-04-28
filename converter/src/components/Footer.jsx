// components/Footer.jsx - New component for footer text
import React from 'react';

export const Footer = () => {
  return (
    <div className="flex justify-center gap-6 mt-4 mb-2">
      <span className="text-white/30 text-[11px] flex items-center gap-1.5">
        <i className="fas fa-shield-alt text-emerald-400/60 text-xs"></i>
        Secure & Real-time
      </span>
      <span className="text-white/30 text-[11px] flex items-center gap-1.5">
        <i className="fas fa-gem text-amber-400/60 text-xs"></i>
        Premium Fintech Suite
      </span>
    </div>
  );
};