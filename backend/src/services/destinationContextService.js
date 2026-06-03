import Destination from '../models/Destination.js';
import IndiaDestination from '../models/IndiaDestination.js';
import { wrapCache } from '../utils/cache.js';

const normalizeName = (value) => String(value || '').trim().toLowerCase();

export const getDestinationContext = async (name, limit = 5) => {
  if (!name) return null;
  const cacheKey = `dest:ctx:${normalizeName(name)}`;
  return wrapCache(cacheKey, 60 * 10, async () => {
    // Try to find exact or fuzzy match across standard and India destination databases
    const regex = new RegExp(`^${escapeRegExp(name)}$`, 'i');
    const loose = new RegExp(escapeRegExp(name), 'i');

    const dest = await Destination.findOne({ name: regex })
      || await Destination.findOne({ name: loose })
      || await Destination.findOne({ tags: normalizeName(name) });

    if (dest) {
      return {
        name: dest.name,
        country: dest.country,
        shortDescription: dest.description || dest.longDescription || null,
        bestTimeToVisit: dest.bestTimeToVisit || [],
        currency: dest.currency || 'USD',
        language: dest.language || ['English'],
        budget: dest.budget || null,
        topAttractions: (dest.attractions || []).slice(0, limit),
        cuisine: dest.cuisine || [],
        visaRequirements: dest.visaRequirements || null,
        tags: dest.tags || [],
      };
    }

    const indiaDest = await IndiaDestination.findOne({ name: regex })
      || await IndiaDestination.findOne({ name: loose })
      || await IndiaDestination.findOne({ city: loose })
      || await IndiaDestination.findOne({ state: loose })
      || await IndiaDestination.findOne({ tags: normalizeName(name) });

    if (indiaDest) {
      return {
        name: indiaDest.name,
        country: 'India',
        state: indiaDest.state,
        shortDescription: indiaDest.description,
        bestTimeToVisit: indiaDest.bestTimeToVisit || [],
        currency: 'INR',
        language: ['English', 'Hindi'],
        budget: indiaDest.averageBudget ? { daily: { moderate: Number(indiaDest.averageBudget.replace(/[^0-9]/g, '')) || 100 } } : null,
        topAttractions: (indiaDest.attractions || []).slice(0, limit),
        cuisine: indiaDest.famousFoods || [],
        travelTips: indiaDest.travelTips || [],
        hotels: indiaDest.hotels || [],
        restaurants: indiaDest.restaurants || [],
        tags: indiaDest.tags || [],
      };
    }

    return null;
  });
};

const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export default getDestinationContext;
