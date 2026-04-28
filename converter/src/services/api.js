// services/api.js - Updated with 50+ currencies
const API_BASE = 'https://api.exchangerate.host/latest';

export const currencyList = [
  // Major Currencies
  { code: 'USD', flag: '🇺🇸', name: 'US Dollar', country: 'United States' },
  { code: 'EUR', flag: '🇪🇺', name: 'Euro', country: 'European Union' },
  { code: 'GBP', flag: '🇬🇧', name: 'British Pound', country: 'United Kingdom' },
  { code: 'JPY', flag: '🇯🇵', name: 'Japanese Yen', country: 'Japan' },
  { code: 'CNY', flag: '🇨🇳', name: 'Chinese Yuan', country: 'China' },
  { code: 'INR', flag: '🇮🇳', name: 'Indian Rupee', country: 'India' },
  
  // Americas
  { code: 'CAD', flag: '🇨🇦', name: 'Canadian Dollar', country: 'Canada' },
  { code: 'MXN', flag: '🇲🇽', name: 'Mexican Peso', country: 'Mexico' },
  { code: 'BRL', flag: '🇧🇷', name: 'Brazilian Real', country: 'Brazil' },
  { code: 'ARS', flag: '🇦🇷', name: 'Argentine Peso', country: 'Argentina' },
  { code: 'CLP', flag: '🇨🇱', name: 'Chilean Peso', country: 'Chile' },
  { code: 'COP', flag: '🇨🇴', name: 'Colombian Peso', country: 'Colombia' },
  { code: 'PEN', flag: '🇵🇪', name: 'Peruvian Sol', country: 'Peru' },
  
  // Europe
  { code: 'CHF', flag: '🇨🇭', name: 'Swiss Franc', country: 'Switzerland' },
  { code: 'SEK', flag: '🇸🇪', name: 'Swedish Krona', country: 'Sweden' },
  { code: 'NOK', flag: '🇳🇴', name: 'Norwegian Krone', country: 'Norway' },
  { code: 'DKK', flag: '🇩🇰', name: 'Danish Krone', country: 'Denmark' },
  { code: 'PLN', flag: '🇵🇱', name: 'Polish Zloty', country: 'Poland' },
  { code: 'CZK', flag: '🇨🇿', name: 'Czech Koruna', country: 'Czech Republic' },
  { code: 'HUF', flag: '🇭🇺', name: 'Hungarian Forint', country: 'Hungary' },
  { code: 'RON', flag: '🇷🇴', name: 'Romanian Leu', country: 'Romania' },
  { code: 'BGN', flag: '🇧🇬', name: 'Bulgarian Lev', country: 'Bulgaria' },
  { code: 'HRK', flag: '🇭🇷', name: 'Croatian Kuna', country: 'Croatia' },
  { code: 'TRY', flag: '🇹🇷', name: 'Turkish Lira', country: 'Turkey' },
  { code: 'RUB', flag: '🇷🇺', name: 'Russian Ruble', country: 'Russia' },
  { code: 'UAH', flag: '🇺🇦', name: 'Ukrainian Hryvnia', country: 'Ukraine' },
  
  // Asia
  { code: 'PKR', flag: '🇵🇰', name: 'Pakistani Rupee', country: 'Pakistan' },
  { code: 'BDT', flag: '🇧🇩', name: 'Bangladeshi Taka', country: 'Bangladesh' },
  { code: 'LKR', flag: '🇱🇰', name: 'Sri Lankan Rupee', country: 'Sri Lanka' },
  { code: 'NPR', flag: '🇳🇵', name: 'Nepalese Rupee', country: 'Nepal' },
  { code: 'IDR', flag: '🇮🇩', name: 'Indonesian Rupiah', country: 'Indonesia' },
  { code: 'MYR', flag: '🇲🇾', name: 'Malaysian Ringgit', country: 'Malaysia' },
  { code: 'SGD', flag: '🇸🇬', name: 'Singapore Dollar', country: 'Singapore' },
  { code: 'THB', flag: '🇹🇭', name: 'Thai Baht', country: 'Thailand' },
  { code: 'VND', flag: '🇻🇳', name: 'Vietnamese Dong', country: 'Vietnam' },
  { code: 'PHP', flag: '🇵🇭', name: 'Philippine Peso', country: 'Philippines' },
  { code: 'KRW', flag: '🇰🇷', name: 'South Korean Won', country: 'South Korea' },
  { code: 'TWD', flag: '🇹🇼', name: 'New Taiwan Dollar', country: 'Taiwan' },
  { code: 'AED', flag: '🇦🇪', name: 'UAE Dirham', country: 'UAE' },
  { code: 'SAR', flag: '🇸🇦', name: 'Saudi Riyal', country: 'Saudi Arabia' },
  { code: 'QAR', flag: '🇶🇦', name: 'Qatari Riyal', country: 'Qatar' },
  { code: 'KWD', flag: '🇰🇼', name: 'Kuwaiti Dinar', country: 'Kuwait' },
  { code: 'ILS', flag: '🇮🇱', name: 'Israeli Shekel', country: 'Israel' },
  
  // Africa
  { code: 'ZAR', flag: '🇿🇦', name: 'South African Rand', country: 'South Africa' },
  { code: 'EGP', flag: '🇪🇬', name: 'Egyptian Pound', country: 'Egypt' },
  { code: 'NGN', flag: '🇳🇬', name: 'Nigerian Naira', country: 'Nigeria' },
  { code: 'KES', flag: '🇰🇪', name: 'Kenyan Shilling', country: 'Kenya' },
  { code: 'GHS', flag: '🇬🇭', name: 'Ghanaian Cedi', country: 'Ghana' },
  { code: 'MAD', flag: '🇲🇦', name: 'Moroccan Dirham', country: 'Morocco' },
  { code: 'DZD', flag: '🇩🇿', name: 'Algerian Dinar', country: 'Algeria' },
  { code: 'TND', flag: '🇹🇳', name: 'Tunisian Dinar', country: 'Tunisia' },
  
  // Oceania
  { code: 'AUD', flag: '🇦🇺', name: 'Australian Dollar', country: 'Australia' },
  { code: 'NZD', flag: '🇳🇿', name: 'New Zealand Dollar', country: 'New Zealand' },
  { code: 'FJD', flag: '🇫🇯', name: 'Fijian Dollar', country: 'Fiji' },
  { code: 'PGK', flag: '🇵🇬', name: 'Papua New Guinean Kina', country: 'Papua New Guinea' },
  
  // Middle East
  { code: 'OMR', flag: '🇴🇲', name: 'Omani Rial', country: 'Oman' },
  { code: 'BHD', flag: '🇧🇭', name: 'Bahraini Dinar', country: 'Bahrain' },
  { code: 'JOD', flag: '🇯🇴', name: 'Jordanian Dinar', country: 'Jordan' },
  { code: 'LBP', flag: '🇱🇧', name: 'Lebanese Pound', country: 'Lebanon' },
];

// Updated fallback rates for more currencies
export const fallbackRates = {
  USD: { EUR: 0.92, GBP: 0.79, JPY: 151.2, CNY: 7.24, INR: 83.4, CAD: 1.36, MXN: 16.8, BRL: 5.12, CHF: 0.88, SEK: 10.45, NOK: 10.82, DKK: 6.89, PLN: 3.98, CZK: 23.45, HUF: 365.2, TRY: 32.15, RUB: 92.3, PKR: 278.5, BDT: 117.8, IDR: 15980, MYR: 4.73, SGD: 1.35, THB: 36.5, VND: 25450, PHP: 56.2, KRW: 1345, AED: 3.67, SAR: 3.75, ZAR: 18.9, EGP: 47.3, NGN: 1510, AUD: 1.52, NZD: 1.66 },
  EUR: { USD: 1.087, GBP: 0.86, JPY: 164.3, CNY: 7.87, INR: 90.6, CAD: 1.48, MXN: 18.26, BRL: 5.56, CHF: 0.96, SEK: 11.35, NOK: 11.76, DKK: 7.46, PLN: 4.32, CZK: 25.48, HUF: 397, TRY: 34.95, RUB: 100.4, PKR: 302.4, AUD: 1.65, NZD: 1.80 },
  GBP: { USD: 1.265, EUR: 1.163, JPY: 191.5, CNY: 9.16, INR: 105.2, CAD: 1.72, MXN: 21.2, BRL: 6.46, CHF: 1.12, SEK: 13.2, NOK: 13.68, DKK: 8.68, PLN: 5.02, CZK: 29.6, HUF: 461, TRY: 40.6, RUB: 116.7, PKR: 352.8, AUD: 1.92, NZD: 2.10 },
  PKR: { USD: 0.00359, EUR: 0.00331, GBP: 0.00283, JPY: 0.544, CNY: 0.026, INR: 0.30, CAD: 0.00486, AUD: 0.00543, SAR: 0.0135, AED: 0.0132, TRY: 0.115, RUB: 0.332 },
};

export const fetchExchangeRate = async (base, target) => {
  try {
    const url = `${API_BASE}?base=${base}&symbols=${target}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Network error');
    const data = await response.json();
    if (data && data.rates && data.rates[target]) {
      return { success: true, rate: data.rates[target] };
    }
    throw new Error('Invalid response');
  } catch (err) {
    let fallbackRate = 1;
    if (fallbackRates[base] && fallbackRates[base][target]) {
      fallbackRate = fallbackRates[base][target];
    } else if (base === target) {
      fallbackRate = 1;
    } else {
      // Try to calculate through USD if direct fallback doesn't exist
      if (fallbackRates['USD'] && fallbackRates['USD'][base] && fallbackRates['USD'][target]) {
        const baseToUSD = 1 / fallbackRates['USD'][base];
        const usdToTarget = fallbackRates['USD'][target];
        fallbackRate = baseToUSD * usdToTarget;
      } else {
        fallbackRate = 1.15;
      }
    }
    return { success: false, rate: fallbackRate, error: 'Using offline rates' };
  }
};

export const fetchTickerRates = async () => {
  const pairs = [
    { base: 'USD', target: 'EUR' },
    { base: 'USD', target: 'GBP' },
    { base: 'USD', target: 'JPY' },
    { base: 'USD', target: 'PKR' },
    { base: 'EUR', target: 'USD' },
    { base: 'GBP', target: 'USD' },
    { base: 'USD', target: 'CAD' },
    { base: 'USD', target: 'AUD' },
    { base: 'USD', target: 'CHF' },
    { base: 'USD', target: 'CNY' },
    { base: 'USD', target: 'INR' },
    { base: 'EUR', target: 'GBP' },
    { base: 'GBP', target: 'PKR' },
    { base: 'USD', target: 'TRY' },
    { base: 'USD', target: 'RUB' },
    { base: 'USD', target: 'ZAR' },
    { base: 'USD', target: 'BRL' },
    { base: 'USD', target: 'MXN' },
    { base: 'USD', target: 'SGD' },
    { base: 'USD', target: 'NZD' },
  ];
  
  const results = [];
  
  for (const pair of pairs) {
    try {
      const url = `${API_BASE}?base=${pair.base}&symbols=${pair.target}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.rates && data.rates[pair.target]) {
          results.push({
            pair: `${pair.base}/${pair.target}`,
            rate: data.rates[pair.target]
          });
          continue;
        }
      }
      throw new Error();
    } catch {
      const fallbackMap = {
        'USD/EUR': 0.92, 'USD/GBP': 0.79, 'USD/JPY': 151.2, 'USD/PKR': 278.5,
        'EUR/USD': 1.087, 'GBP/USD': 1.265, 'USD/CAD': 1.36, 'USD/AUD': 1.52,
        'USD/CHF': 0.88, 'USD/CNY': 7.24, 'USD/INR': 83.4, 'EUR/GBP': 0.862,
        'GBP/PKR': 352.8, 'USD/TRY': 32.15, 'USD/RUB': 92.3, 'USD/ZAR': 18.9,
        'USD/BRL': 5.12, 'USD/MXN': 16.8, 'USD/SGD': 1.35, 'USD/NZD': 1.66
      };
      results.push({
        pair: `${pair.base}/${pair.target}`,
        rate: fallbackMap[`${pair.base}/${pair.target}`] || 1.0
      });
    }
  }
  return results;
};

export const generateSevenDayTrend = (base, target, currentRate) => {
  const trend = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const variance = 1 + (Math.sin(i * 0.9) * 0.012) + (Math.random() * 0.008 - 0.004);
    let rate = currentRate * variance;
    rate = parseFloat(rate.toFixed(4));
    trend.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      rate: rate
    });
  }
  return trend;
};