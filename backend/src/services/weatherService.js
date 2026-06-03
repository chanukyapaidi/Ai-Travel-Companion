import axios from 'axios';
import { logger } from '../utils/logger.js';
import { getCache, setCache, wrapCache } from '../utils/cache.js';
import { withRetries } from '../utils/retry.js';
import * as mock from './mockService.js';

const WEATHER_API = 'https://api.openweathermap.org/data/2.5';

const TTL = {
  weather: Number(process.env.CACHE_TTL_WEATHER || 300),
  forecast: Number(process.env.CACHE_TTL_FORECAST || 60 * 60),
};

const hasWeatherKey = Boolean(process.env.WEATHER_API_KEY);
if (!hasWeatherKey) logger.warn('WEATHER_API_KEY is missing — using mock weather responses');

export const getWeatherByCity = async (city, country) => {
  const cacheKey = `weather:${city}:${country}`;

  // If key missing, return mock immediately
  if (!hasWeatherKey) return mock.mockWeather(city, country);

  return wrapCache(cacheKey, TTL.weather, async () => {
    const resp = await withRetries(() => axios.get(`${WEATHER_API}/weather`, {
      params: { q: `${city},${country}`, appid: process.env.WEATHER_API_KEY, units: 'metric' },
      timeout: 5000,
    }), { maxRetries: 3, baseDelay: 300 });

    logger.info(`Fetched weather for ${city}, ${country}`);
    const data = resp.data;
    return {
      temperature: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      pressure: data.main.pressure,
      windSpeed: data.wind.speed,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      sunrise: new Date(data.sys.sunrise * 1000),
      sunset: new Date(data.sys.sunset * 1000),
    };
  });
};

export const getWeatherForecast = async (city, country, days = 5) => {
  const cacheKey = `forecast:${city}:${country}:${days}`;

  if (!hasWeatherKey) return mock.mockForecast(city, country, days);

  return wrapCache(cacheKey, TTL.forecast, async () => {
    const resp = await withRetries(() => axios.get(`${WEATHER_API}/forecast`, {
      params: { q: `${city},${country}`, appid: process.env.WEATHER_API_KEY, units: 'metric', cnt: days * 8 },
      timeout: 7000,
    }), { maxRetries: 3, baseDelay: 400 });

    logger.info(`Fetched forecast for ${city}, ${country}`);

    const forecast = {};
    resp.data.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toISOString().split('T')[0];
      if (!forecast[date]) forecast[date] = [];
      forecast[date].push({
        time: new Date(item.dt * 1000).toISOString(),
        temperature: item.main.temp,
        description: item.weather[0].description,
        icon: item.weather[0].icon,
        windSpeed: item.wind.speed,
        humidity: item.main.humidity,
      });
    });

    return forecast;
  });
};

export const getWeatherAlerts = async (city, country) => {
  if (!hasWeatherKey) return [];

  try {
    const resp = await withRetries(() => axios.get(`${WEATHER_API}/weather`, {
      params: { q: `${city},${country}`, appid: process.env.WEATHER_API_KEY },
      timeout: 5000,
    }), { maxRetries: 3, baseDelay: 300 });

    const alerts = [];
    if (resp.data.weather) {
      resp.data.weather.forEach((w) => {
        const severeConditions = ['thunderstorm', 'snow', 'rain', 'mist'];
        if (severeConditions.some((cond) => w.main.toLowerCase().includes(cond))) {
          alerts.push({
            type: w.main,
            description: w.description,
            severity: w.main.toLowerCase() === 'thunderstorm' ? 'high' : 'medium',
          });
        }
      });
    }

    logger.info(`Fetched weather alerts for ${city}, ${country}`);
    return alerts;
  } catch (error) {
    logger.error(`Error fetching weather alerts for ${city}:`, error);
    return []; // graceful fallback
  }
};
