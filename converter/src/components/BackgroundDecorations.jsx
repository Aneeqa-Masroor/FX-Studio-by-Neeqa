// components/BackgroundDecorations.jsx
import React from 'react';

export const BackgroundDecorations = () => {
  return (
    <>
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-400/10 rounded-full blur-[100px]">
        </div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>
      <div className="text-center mt-6 text-white/30 text-[11px] flex justify-center gap-4 relative z-10">
        <span><i className="fas fa-shield-alt text-emerald-400/60"></i> Secure & Real-time</span>
        <span><i className="fas fa-gem text-amber-400/60"></i> Premium Fintech Suite</span>
      </div>
    </>
  );
};