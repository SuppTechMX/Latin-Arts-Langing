// Utilidad de conversión de divisas para obras de arte
export const CURRENCY_RATES = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)', suffix: 'USD' },
  MXN: { symbol: '$', rate: 20.0, label: 'MXN ($)', suffix: 'MXN' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)', suffix: 'EUR' }
};

export function parsePriceUSD(priceStr) {
  if (!priceStr) return 0;
  // Extraer números: "$48,500 USD" -> 48500
  const cleaned = priceStr.replace(/[^0-9]/g, '');
  return cleaned ? parseInt(cleaned, 10) : 0;
}

export function formatArtworkPrice(priceStr, currency = 'USD') {
  if (!priceStr) return 'Precio a Consultar';
  const usdAmount = parsePriceUSD(priceStr);
  if (!usdAmount) return priceStr;

  const info = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
  const converted = Math.round(usdAmount * info.rate);
  const formattedNumber = converted.toLocaleString('es-MX');

  if (currency === 'EUR') {
    return '€' + formattedNumber + ' ' + info.suffix;
  }
  return '$' + formattedNumber + ' ' + info.suffix;
}
