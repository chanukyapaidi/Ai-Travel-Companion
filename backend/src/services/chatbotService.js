import { OpenAI } from 'openai';
import { getTravelSystemPrompt } from './travelSystemPrompt.js';
import { getDestinationContext } from './destinationContextService.js';
import { buildRecommendations } from './recommendationEngine.js';
import { parseTripRequest } from './nlpService.js';
import { logger } from '../utils/logger.js';
import { wrapCache } from '../utils/cache.js';
import { withRetries } from '../utils/retry.js';
import IndiaDestination from '../models/IndiaDestination.js';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4';

const memory = new Map(); // userId -> [{role, content}]
const preferencesStore = new Map(); // userId -> prefs

const getOpenAIClient = () => {
  if (!OPENAI_API_KEY) throw new Error('OpenAI API key not configured');
  return new OpenAI({ apiKey: OPENAI_API_KEY });
};

const attachToMemory = (userId, message) => {
  if (!userId) return;
  const arr = memory.get(userId) || [];
  arr.push(message);
  if (arr.length > 20) arr.shift();
  memory.set(userId, arr);
};

const safeParseJSON = (text) => {
  if (!text || typeof text !== 'string') return null;
  let s = text.trim();
  if (s.startsWith('```')) {
    s = s.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/i, '').trim();
  }
  try {
    return JSON.parse(s);
  } catch (err) {
    const firstBrace = s.indexOf('{');
    const lastBrace = s.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(s.slice(firstBrace, lastBrace + 1));
      } catch (ignored) {
        return null;
      }
    }
    return null;
  }
};

const mergeTravelData = (aiData, fallbackData) => {
  if (!aiData || typeof aiData !== 'object') return fallbackData;

  return {
    destinationOverview: {
      ...fallbackData.destinationOverview,
      ...(aiData.destinationOverview || {}),
    },
    itinerary: Array.isArray(aiData.itinerary) && aiData.itinerary.length ? aiData.itinerary : fallbackData.itinerary,
    budgetEstimate: aiData.budgetEstimate && Object.keys(aiData.budgetEstimate).length ? aiData.budgetEstimate : fallbackData.budgetEstimate,
    hotels: Array.isArray(aiData.hotels) && aiData.hotels.length ? aiData.hotels : fallbackData.hotels,
    restaurants: Array.isArray(aiData.restaurants) && aiData.restaurants.length ? aiData.restaurants : fallbackData.restaurants,
    attractions: Array.isArray(aiData.attractions) && aiData.attractions.length ? aiData.attractions : fallbackData.attractions,
    travelTips: Array.isArray(aiData.travelTips) && aiData.travelTips.length ? aiData.travelTips : fallbackData.travelTips,
    transportation: Array.isArray(aiData.transportation) && aiData.transportation.length ? aiData.transportation : fallbackData.transportation,
  };
};

const buildBudgetEstimate = (ctx, parsed) => {
  const days = parsed.days || 3;
  const style = parsed.travelStyle || 'moderate';
  const currency = parsed.currency || ctx?.currency || 'USD';
  const base = ctx?.budget?.daily?.moderate || ctx?.budget?.daily?.budget || 70;
  const multiplier = style === 'luxury' ? 2.2 : style === 'budget' ? 0.55 : 1.0;

  const total = Math.round(days * base * multiplier);
  const totalUSD = currency === 'USD' ? total : Math.round(total / 82);

  const breakdown = {
    accommodation: Math.round(total * 0.42),
    food: Math.round(total * 0.2),
    transport: Math.round(total * 0.16),
    activities: Math.round(total * 0.14),
    misc: Math.max(50, Math.round(total * 0.08)),
  };

  return {
    totalUSD,
    breakdown,
    currency,
  };
};

const buildFallbackHotels = (ctx, parsed) => {
  if (Array.isArray(ctx.hotels) && ctx.hotels.length) return ctx.hotels.slice(0, 4);
  const name = ctx?.name || parsed.destination || 'Destination';
  const priceLabel = parsed.currency === 'INR' ? '₹' : '$';
  return [
    {
      name: `${name} Heritage Retreat`,
      rating: 4.6,
      priceRange: `${priceLabel}${parsed.currency === 'INR' ? '3,500 - 6,500' : '70 - 120'}`,
      bookingHint: 'Book early to secure a hill view room with breakfast included.',
    },
    {
      name: `${name} Comfort Suites`,
      rating: 4.3,
      priceRange: `${priceLabel}${parsed.currency === 'INR' ? '2,000 - 4,000' : '40 - 70'}`,
      bookingHint: 'Choose a room close to local attractions for easy sightseeing.',
    },
    {
      name: `${name} Riverside Resort`,
      rating: 4.4,
      priceRange: `${priceLabel}${parsed.currency === 'INR' ? '2,500 - 5,500' : '50 - 90'}`,
      bookingHint: 'Look for a package that includes airport transfers.',
    },
  ];
};

const buildFallbackRestaurants = (ctx, parsed) => {
  if (Array.isArray(ctx.restaurants) && ctx.restaurants.length) return ctx.restaurants.slice(0, 5);
  const cuisines = ctx?.cuisine || ['Local cuisine', 'Street food'];
  return cuisines.slice(0, 3).map((cuisine, idx) => ({
    name: `${ctx?.name || parsed.destination} ${cuisine} House ${idx + 1}`,
    cuisine,
    priceRange: parsed.currency === 'INR' ? '₹400 - ₹1,200' : '$8 - $18',
    recommendedDish: `Signature ${cuisine} special`,
  }));
};

const buildFallbackItinerary = (ctx, parsed) => {
  const days = Math.max(1, parsed.days || 3);
  const attractions = ctx?.topAttractions || [];
  const restaurants = buildFallbackRestaurants(ctx, parsed);
  const hotels = buildFallbackHotels(ctx, parsed);

  return Array.from({ length: days }, (_, index) => {
    const attraction = attractions[index % attractions.length] || { name: `${ctx?.name || parsed.destination} highlights`, type: 'Attraction', description: 'Explore the best local sights and cultural experiences.' };
    const lunch = restaurants[index % restaurants.length] || restaurants[0];
    const hotel = hotels[0];

    return {
      day: index + 1,
      title: `Day ${index + 1}: Explore ${ctx?.name || parsed.destination}`,
      description: `A balanced day mixing sightseeing, local cuisine, and relaxation in ${ctx?.name || parsed.destination}.`,
      activities: [
        {
          time: '09:00 AM',
          activity: `Visit ${attraction.name}`,
          location: attraction.type || 'Local area',
          cost: 15,
        },
        {
          time: '12:30 PM',
          activity: `Lunch at ${lunch.name}`,
          location: lunch.cuisine,
          cost: 12,
        },
        {
          time: '03:00 PM',
          activity: `Discover another local site or market`,
          location: ctx?.name || parsed.destination,
          cost: 10,
        },
        {
          time: '07:00 PM',
          activity: `Return to ${hotel.name} and unwind`,
          location: hotel.address || 'Hotel',
          cost: 0,
        },
      ],
    };
  });
};

const createFallbackTravelData = (ctx, parsed) => {
  const destinationName = ctx?.name || parsed.destination || 'Travel destination';
  return {
    destinationOverview: {
      name: destinationName,
      country: ctx?.country || 'India',
      shortSummary: ctx?.shortDescription || `A complete travel plan for ${destinationName}.`,
      bestTimeToVisit: ctx?.bestTimeToVisit || ['October', 'March'],
      currency: parsed.currency || ctx?.currency || 'INR',
      language: ctx?.language || ['English'],
    },
    itinerary: buildFallbackItinerary(ctx, parsed),
    budgetEstimate: buildBudgetEstimate(ctx, parsed),
    hotels: buildFallbackHotels(ctx, parsed),
    restaurants: buildFallbackRestaurants(ctx, parsed),
    attractions: (ctx?.topAttractions || []).slice(0, 6).map((item) => ({
      name: item.name || 'Local attraction',
      type: item.type || 'Attraction',
      description: item.description || `Enjoy the best of ${destinationName}.`,
      openingHours: item.openingHours || '09:00 AM - 06:00 PM',
      entryFee: item.entryFee || null,
    })),
    travelTips: ctx?.travelTips && ctx.travelTips.length
      ? ctx.travelTips
      : [
          'Book accommodations early to lock in the best rates.',
          `Use local transport or shared rides to save money in ${destinationName}.`,
          'Travel with a refillable water bottle and stay hydrated.',
        ],
    transportation: ctx?.transportationTips || [
      'Use local trains, buses, or taxi apps for short-distance travel.',
      'Confirm return transfers when booking tours or hotels.',
    ],
  };
};

const getDestinationSearchNames = async () => {
  const destinations = await Promise.all([
    (await import('../models/Destination.js')).default.find({}).limit(200).select('name'),
    IndiaDestination.find({}).limit(200).select('name'),
  ]);
  return destinations.flatMap((list) => list.map((d) => d.name));
};

export const generateTravelResponse = async (messages = [], opts = {}) => {
  const { userId = null, preferences = null } = opts;

  // Persist preferences
  if (userId && preferences) {
    preferencesStore.set(userId, { ...(preferencesStore.get(userId) || {}), ...preferences });
  }

  const lastUser = messages.slice().reverse().find((m) => m.role === 'user');
  const parsedRequest = parseTripRequest(lastUser?.content || '');
  let destinationName = parsedRequest.destination;
  let destinationCtx = null;

  if (destinationName) {
    try {
      destinationCtx = await getDestinationContext(destinationName, 6);
    } catch (e) {
      logger.warn('Destination context lookup failed', e?.message || e);
    }
  }

  if (!destinationCtx && lastUser && lastUser.content) {
    const maybe = lastUser.content.trim().split(/[,.!?;\n]/).slice(-3).join(' ');
    try {
      const searchKey = `dest:search:${maybe.slice(0, 120)}`;
      const cached = await wrapCache(searchKey, 60, async () => {
        const all = await getDestinationSearchNames();
        return all;
      });

      for (const n of cached || []) {
        if (lastUser.content.toLowerCase().includes(n.toLowerCase())) {
          destinationCtx = await getDestinationContext(n, 6);
          destinationName = n;
          break;
        }
      }
    } catch (e) {
      logger.debug('Fallback destination scanning failed', e?.message || e);
    }
  }

  const prefs = userId ? preferencesStore.get(userId) || preferences || {} : preferences || {};
  const mergedPrefs = {
    ...prefs,
    budget: prefs.budget || parsedRequest.budget,
    travelStyle: prefs.travelStyle || parsedRequest.travelStyle,
    interests: prefs.interests || parsedRequest.interests,
    days: prefs.days || parsedRequest.days,
  };
  const systemPrompt = getTravelSystemPrompt(mergedPrefs);

  const fallbackData = createFallbackTravelData(destinationCtx, {
    ...parsedRequest,
    ...mergedPrefs,
  });

  let ragContext = null;
  if (destinationCtx) {
    const recs = buildRecommendations(destinationCtx, mergedPrefs);
    ragContext = {
      destination: destinationCtx,
      recommendations: recs,
    };
  }

  const chatMessages = [{ role: 'system', content: systemPrompt }];
  if (ragContext) {
    chatMessages.push({ role: 'system', content: `Context: ${JSON.stringify(ragContext)}` });
  }
  chatMessages.push({ role: 'system', content: `Fallback destination data is available for ${destinationName}. Use it to fill any missing sections.` });
  if (userId && memory.has(userId)) {
    const mem = memory.get(userId) || [];
    chatMessages.push(...mem.slice(-6));
  }
  chatMessages.push(...messages);

  try {
    if (!OPENAI_API_KEY) {
      logger.warn('OPENAI_API_KEY not configured — using local fallback for travel responses');
      const { formatTravelResponse } = await import('./aiFormatter.js');
      return formatTravelResponse(fallbackData);
    }

    const openai = getOpenAIClient();
    const resp = await withRetries(
      () => openai.chat.completions.create({
        model: OPENAI_MODEL,
        messages: chatMessages,
        temperature: Number(process.env.AI_TEMP || 0.6),
        max_tokens: Number(process.env.AI_MAX_TOKENS || 900),
        top_p: 0.9,
      }),
      { maxRetries: 3, baseDelay: 300 }
    );

    const text = resp?.choices?.[0]?.message?.content ?? resp?.choices?.[0]?.text ?? '';
    logger.debug('Raw OpenAI text response:', text);

    if (!text.trim()) {
      logger.warn('AI response text was empty; using fallback travel data');
      const { formatTravelResponse } = await import('./aiFormatter.js');
      return formatTravelResponse(fallbackData);
    }

    if (userId) {
      attachToMemory(userId, { role: 'assistant', content: text });
    }

    const aiData = safeParseJSON(text);
    if (!aiData) {
      logger.warn('AI response could not be parsed; using fallback travel data');
      const { formatTravelResponse } = await import('./aiFormatter.js');
      return formatTravelResponse(fallbackData);
    }

    const mergedData = mergeTravelData(aiData, fallbackData);
    try {
      const { formatTravelResponse } = await import('./aiFormatter.js');
      const formatted = formatTravelResponse(mergedData);
      if (formatted && formatted.trim().length) return formatted;
    } catch (e) {
      logger.debug('Formatter failed', e?.message || e);
    }

    return formatTravelResponse(fallbackData);
  } catch (error) {
    logger.error('Chatbot error', error);
    throw error;
  }
};

export default generateTravelResponse;
