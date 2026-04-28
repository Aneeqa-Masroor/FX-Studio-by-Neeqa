// context/CurrencyContext.jsx
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { currencyList, generateSevenDayTrend, fetchExchangeRate, fetchTickerRates as fetchTicker } from '../services/api';

const CurrencyContext = createContext();

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return context;
};

export const CurrencyProvider = ({ children }) => {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState(currencyList[0]);
  const [toCurrency, setToCurrency] = useState(currencyList[1]);
  const [exchangeRate, setExchangeRate] = useState(0.92);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [trendData, setTrendData] = useState([]);
  const [tickerRates, setTickerRates] = useState([]);

  const refreshRate = useCallback(async () => {
    if (fromCurrency.code === toCurrency.code) {
      setExchangeRate(1);
      setLastUpdated(new Date());
      setTrendData(generateSevenDayTrend(fromCurrency.code, toCurrency.code, 1));
      return;
    }
    
    setIsLoading(true);
    const result = await fetchExchangeRate(fromCurrency.code, toCurrency.code);
    if (result.success) {
      setExchangeRate(result.rate);
      setLastUpdated(new Date());
      setErrorMsg('');
      setTrendData(generateSevenDayTrend(fromCurrency.code, toCurrency.code, result.rate));
    } else {
      setErrorMsg(result.error || 'Using offline rates');
      setExchangeRate(result.rate);
      setTrendData(generateSevenDayTrend(fromCurrency.code, toCurrency.code, result.rate));
      setLastUpdated(new Date());
    }
    setIsLoading(false);
  }, [fromCurrency.code, toCurrency.code]);

  const refreshTicker = useCallback(async () => {
    const rates = await fetchTicker();
    setTickerRates(rates);
  }, []);

  const refreshRates = useCallback(() => {
    refreshRate();
    refreshTicker();
  }, [refreshRate, refreshTicker]);

  useEffect(() => {
    refreshRate();
  }, [refreshRate]);

  useEffect(() => {
    refreshTicker();
    const tickerInterval = setInterval(refreshTicker, 25000);
    const rateInterval = setInterval(refreshRate, 20000);
    return () => {
      clearInterval(tickerInterval);
      clearInterval(rateInterval);
    };
  }, [refreshRate, refreshTicker]);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const convertedAmount = (amount * exchangeRate).toFixed(2);

  const value = {
    amount,
    setAmount,
    fromCurrency,
    setFromCurrency,
    toCurrency,
    setToCurrency,
    exchangeRate,
    lastUpdated,
    isLoading,
    errorMsg,
    trendData,
    tickerRates,
    convertedAmount,
    handleSwap,
    refreshRates,
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};