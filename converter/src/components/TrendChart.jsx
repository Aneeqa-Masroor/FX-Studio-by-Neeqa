// components/TrendChart.jsx - Fixed z-index and cleaner
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area
} from 'recharts';
import { useCurrency } from '../context/CurrencyContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/90 backdrop-blur-md border border-amber-400/30 rounded-lg p-2 text-xs text-white z-50">
        <p className="font-semibold">{label}</p>
        <p className="text-emerald-400">Rate: {payload[0].value.toFixed(4)}</p>
      </div>
    );
  }
  return null;
};

export const TrendChart = () => {
  const { trendData, fromCurrency, toCurrency } = useCurrency();

  if (trendData.length === 0) return null;

  return (
    <div className="mt-15 glass-card rounded-2xl p-5 mb-6 relative" style={ { zIndex: -1 } }>
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <div>
          <h3 className="text-white font-semibold text-base tracking-wide flex items-center gap-2">
            <i className="fas fa-chart-line text-emerald-400"></i>
            {fromCurrency.code}/{toCurrency.code} · 7-Day Trend
          </h3>
          <p className="text-white/40 text-xs">Historical performance</p>
        </div>
        <div className="bg-black/30 px-3 py-1 rounded-full">
          <span className="text-amber-400 text-xs font-mono">
            <i className="fas fa-circle text-[6px] text-emerald-400 mr-1 animate-pulse"></i>
            Live
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={trendData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis 
            dataKey="date" 
            tick={{ fill: '#9ca3af', fontSize: 10 }} 
            axisLine={{ stroke: '#2d3748' }}
            tickLine={{ stroke: '#2d3748' }}
          />
          <YAxis
            domain={['auto', 'auto']}
            tick={{ fill: '#9ca3af', fontSize: 10 }}
            tickFormatter={(val) => val.toFixed(3)}
            width={45}
            axisLine={{ stroke: '#2d3748' }}
            tickLine={{ stroke: '#2d3748' }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#D4AF37', strokeWidth: 1, strokeDasharray: '4 4' }} />
          <Area
            type="monotone"
            dataKey="rate"
            stroke="none"
            fill="url(#areaGradient)"
          />
          <Line
            type="monotone"
            dataKey="rate"
            stroke="url(#lineGradient)"
            strokeWidth={2.5}
            dot={{ fill: '#D4AF37', r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#10B981', stroke: '#fff', strokeWidth: 1 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};