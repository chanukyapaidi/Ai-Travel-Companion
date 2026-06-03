import { asyncHandler } from '../utils/errorHandler.js';
import { getWeatherByCity, getWeatherForecast, getWeatherAlerts } from '../services/weatherService.js';

export const getWeather = asyncHandler(async (req, res) => {
  const { city } = req.params;
  const country = req.query.country || 'IN';

  const [weather, forecast, alerts] = await Promise.all([
    getWeatherByCity(city, country),
    getWeatherForecast(city, country, 5),
    getWeatherAlerts(city, country),
  ]);

  res.status(200).json({
    success: true,
    city,
    country,
    weather,
    forecast,
    alerts,
  });
});
