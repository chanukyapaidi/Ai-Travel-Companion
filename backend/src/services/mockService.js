import { logger } from '../utils/logger.js';

export const mockWeather = (city, country) => {
  logger.warn(`Mock weather returned for ${city}, ${country}`);
  const now = new Date();
  return {
    temperature: 27 + Math.floor(Math.random() * 6) - 2,
    feelsLike: 28,
    humidity: 65,
    pressure: 1012,
    windSpeed: 6.5,
    description: 'Partly cloudy with sunny intervals',
    icon: '03d',
    sunrise: new Date(now.setHours(6, 15, 0)),
    sunset: new Date(now.setHours(18, 30, 0)),
  };
};

export const mockForecast = (city, country, days = 5) => {
  logger.warn(`Mock forecast returned for ${city}, ${country}`);
  const forecast = {};
  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    const key = date.toISOString().split('T')[0];
    forecast[key] = [
      {
        time: new Date(date.setHours(9, 0, 0)).toISOString(),
        temperature: 26 + i,
        description: 'Sunny',
        icon: '01d',
        windSpeed: 5 + i,
        humidity: 60 - i,
      },
    ];
  }
  return forecast;
};

export const mockGeocode = (address) => {
  logger.warn(`Mock geocode for ${address}`);
  // Very simple deterministic mock: hash address to lat/lng
  let hash = 0;
  for (let i = 0; i < address.length; i++) {
    hash = (hash << 5) - hash + address.charCodeAt(i);
    hash |= 0;
  }
  const lat = 12 + (hash % 10) * 0.1;
  const lng = 77 + (hash % 10) * 0.1;
  return {
    latitude: lat,
    longitude: lng,
    address: `${address} (mocked)`,
  };
};

export const mockNearbyAttractions = (latitude, longitude) => {
  logger.warn('Mock nearby attractions used');
  return [
    { id: 'mock-1', name: 'Heritage Museum', address: 'Old Town', latitude, longitude, rating: 4.5, userRatings: 1200 },
    { id: 'mock-2', name: 'Sunset Beach', address: 'Beach Road', latitude: latitude + 0.01, longitude: longitude + 0.01, rating: 4.7, userRatings: 2300 },
    { id: 'mock-3', name: 'Local Market', address: 'Market Street', latitude: latitude - 0.01, longitude: longitude - 0.01, rating: 4.3, userRatings: 900 },
  ];
};

export const mockHotels = (latitude, longitude) => {
  logger.warn('Mock hotels used');
  return [
    { id: 'hotel-1', name: 'Comfort Stay Inn', address: '1 Central Plaza', latitude, longitude, rating: 4.2, pricePerNight: 55 },
    { id: 'hotel-2', name: 'Seaside Resort', address: '2 Ocean Drive', latitude: latitude + 0.02, longitude: longitude + 0.02, rating: 4.6, pricePerNight: 120 },
  ];
};

export const mockRestaurants = (latitude, longitude) => {
  logger.warn('Mock restaurants used');
  return [
    { id: 'rest-1', name: 'Spice Corner', address: 'Food Lane', latitude, longitude, rating: 4.4, priceLevel: 2 },
    { id: 'rest-2', name: 'Ocean Bites', address: 'Harbor Road', latitude: latitude + 0.015, longitude: longitude + 0.015, rating: 4.5, priceLevel: 3 },
  ];
};

export default {
  mockWeather,
  mockForecast,
  mockGeocode,
  mockNearbyAttractions,
  mockHotels,
  mockRestaurants,
};
