const DEFAULT_CURRENCY = (import.meta.env.VITE_DEFAULT_CURRENCY as string) || 'USD';
const USD_TO_INR_RATE = parseFloat((import.meta.env.VITE_USD_TO_INR_RATE as string) || '82.5');

export const formatCurrency = (amount: number, currency: string = DEFAULT_CURRENCY) => {
  // If requested currency is INR but amount is in USD, convert using a simple rate.
  if (currency === 'INR') {
    const inrAmount = amount * USD_TO_INR_RATE;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(inrAmount);
  }

  // Default: format as USD
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency || 'USD',
  }).format(amount);
};

export const formatDate = (date: Date | string) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

export const formatTime = (date: Date | string) => {
  return new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

export const getDaysDifference = (startDate: Date | string, endDate: Date | string) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
};

export const getMonthYear = (date: Date | string) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
  }).format(new Date(date));
};
