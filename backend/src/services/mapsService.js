import axios from 'axios';
import { logger } from '../utils/logger.js';
import { wrapCache } from '../utils/cache.js';
import { withRetries } from '../utils/retry.js';
import * as mock from './mockService.js';

const MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
const PLACES_API = 'https://maps.googleapis.com/maps/api/place';
const GEOCODE_API = 'https://maps.googleapis.com/maps/api/geocode/json';

const TTL = {
  geocode: Number(process.env.CACHE_TTL_GEOCODE || 60 * 60),
  nearby: Number(process.env.CACHE_TTL_NEARBY || 60 * 5),
  place: Number(process.env.CACHE_TTL_PLACE || 60 * 60),
  search: Number(process.env.CACHE_TTL_SEARCH || 60 * 5),
};

const hasMapsKey = Boolean(MAPS_API_KEY);
if (!hasMapsKey) logger.warn('GOOGLE_MAPS_API_KEY is missing — using mock maps responses');

export const getCoordinates = async (address) => {
  const cacheKey = `geocode:${address}`;
  if (!hasMapsKey) return mock.mockGeocode(address);

  return wrapCache(cacheKey, TTL.geocode, async () => {
    const resp = await withRetries(() => axios.get(GEOCODE_API, { params: { address, key: MAPS_API_KEY }, timeout: 6000 }), { maxRetries: 3, baseDelay: 300 });

    if (!resp.data.results || resp.data.results.length === 0) {
      throw new Error('Location not found');
    }

    const location = resp.data.results[0];
    logger.info(`Got coordinates for ${address}`);

    return {
      latitude: location.geometry.location.lat,
      longitude: location.geometry.location.lng,
      address: location.formatted_address,
    };
  });
};

const fetchNearby = async (latitude, longitude, radius, type) => {
  const cacheKey = `nearby:${type}:${latitude}:${longitude}:${radius}`;
  if (!hasMapsKey) {
    if (type === 'tourist_attraction') return mock.mockNearbyAttractions(latitude, longitude);
    if (type === 'restaurant') return mock.mockRestaurants(latitude, longitude);
    if (type === 'lodging') return mock.mockHotels(latitude, longitude);
  }

  return wrapCache(cacheKey, TTL.nearby, async () => {
    const resp = await withRetries(() => axios.get(`${PLACES_API}/nearbysearch/json`, {
      params: { location: `${latitude},${longitude}`, radius, type, key: MAPS_API_KEY },
      timeout: 7000,
    }), { maxRetries: 3, baseDelay: 300 });

    logger.info(`Fetched nearby ${type} for coordinates`);

    return resp.data.results.map((place) => ({
      id: place.place_id,
      name: place.name,
      address: place.vicinity || place.formatted_address,
      latitude: place.geometry?.location?.lat,
      longitude: place.geometry?.location?.lng,
      rating: place.rating,
      userRatings: place.user_ratings_total,
      openNow: place.opening_hours?.open_now,
      icon: place.icon,
      types: place.types,
      priceLevel: place.price_level,
    }));
  });
};

export const getNearbyAttractions = (latitude, longitude, radius = 5000) => fetchNearby(latitude, longitude, radius, 'tourist_attraction');
export const getNearbyRestaurants = (latitude, longitude, radius = 5000) => fetchNearby(latitude, longitude, radius, 'restaurant');
export const getNearbyHotels = (latitude, longitude, radius = 5000) => fetchNearby(latitude, longitude, radius, 'lodging');

export const getPlaceDetails = async (placeId) => {
  const cacheKey = `place:${placeId}`;
  if (!hasMapsKey) {
    return {
      name: 'Mock Place',
      address: 'Mocked Address',
      phone: null,
      website: null,
      rating: 4.2,
      reviews: [],
      latitude: null,
      longitude: null,
      openingHours: [],
      photos: [],
    };
  }

  return wrapCache(cacheKey, TTL.place, async () => {
    const resp = await withRetries(() => axios.get(`${PLACES_API}/details/json`, {
      params: {
        place_id: placeId,
        fields: ['name','rating','formatted_address','formatted_phone_number','website','opening_hours','reviews','photos','geometry','types'].join(','),
        key: MAPS_API_KEY,
      },
      timeout: 7000,
    }), { maxRetries: 3, baseDelay: 300 });

    logger.info(`Fetched place details for ${placeId}`);

    const place = resp.data.result || {};
    return {
      name: place.name,
      address: place.formatted_address,
      phone: place.formatted_phone_number,
      website: place.website,
      rating: place.rating,
      reviews: place.reviews,
      latitude: place.geometry?.location?.lat,
      longitude: place.geometry?.location?.lng,
      openingHours: place.opening_hours?.weekday_text,
      photos: place.photos?.map((p) => p.photo_reference) || [],
    };
  });
};

export const searchPlaces = async (query, latitude, longitude) => {
  const cacheKey = `search:${query}:${latitude}:${longitude}`;
  if (!hasMapsKey) return mock.mockNearbyAttractions(latitude, longitude);

  return wrapCache(cacheKey, TTL.search, async () => {
    const resp = await withRetries(() => axios.get(`${PLACES_API}/textsearch/json`, {
      params: { query, location: `${latitude},${longitude}`, radius: 50000, key: MAPS_API_KEY },
      timeout: 7000,
    }), { maxRetries: 3, baseDelay: 300 });

    logger.info(`Searched for places: ${query}`);

    return resp.data.results.map((place) => ({
      id: place.place_id,
      name: place.name,
      address: place.formatted_address,
      latitude: place.geometry?.location?.lat,
      longitude: place.geometry?.location?.lng,
      rating: place.rating,
      types: place.types,
    }));
  });
};
