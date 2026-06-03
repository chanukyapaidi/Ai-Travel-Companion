const isEmptyTravelData = (data) => {
  if (!data || typeof data !== 'object') return true;

  const d = data.destinationOverview || data.destination || {};
  const name = String(d.name || '').trim();
  const summary = String(d.shortSummary || d.description || '').trim();
  const currency = String(d.currency || '').trim();
  const language = Array.isArray(d.language) ? d.language.filter(Boolean) : [];

  const hasDestination = name && name.toLowerCase() !== 'unknown';
  const hasSummary = summary && !['a lovely destination.', 'a beautiful destination.'].includes(summary.toLowerCase());
  const hasItinerary = Array.isArray(data.itinerary) && data.itinerary.length > 0;
  const hasHotels = Array.isArray(data.hotels) && data.hotels.length > 0;
  const hasRestaurants = Array.isArray(data.restaurants) && data.restaurants.length > 0;
  const hasAttractions = Array.isArray(data.attractions) && data.attractions.length > 0;
  const hasTips = (Array.isArray(data.travelTips) && data.travelTips.length > 0) || (typeof data.travelTips === 'string' && data.travelTips.trim().length > 0);
  const hasBudget = data.budgetEstimate || data.budget;

  if (hasDestination || hasSummary || hasItinerary || hasHotels || hasRestaurants || hasAttractions || hasTips || hasBudget) {
    return false;
  }
  if (currency || language.length) return false;
  return true;
};

export const formatTravelResponse = (jsonLike) => {
  console.log('AI Response:', jsonLike);
  if (jsonLike == null) {
    return 'No travel data available. Please try again.';
  }

  let data = null;

  const normalizeTravelData = (rawData) => {
    if (!rawData || typeof rawData !== 'object') return null;
    return {
      ...rawData,
      itinerary: Array.isArray(rawData.itinerary) && rawData.itinerary.length
        ? rawData.itinerary
        : [{ day: 0, title: 'Travel itinerary is being generated', description: 'Please wait while we prepare your travel plan.', activities: [] }],
      hotels: Array.isArray(rawData.hotels) && rawData.hotels.length
        ? rawData.hotels
        : [{ name: 'No hotel recommendations available', rating: 0, priceRange: '', bookingHint: '' }],
      restaurants: Array.isArray(rawData.restaurants) && rawData.restaurants.length
        ? rawData.restaurants
        : [{ name: 'No restaurant recommendations available', cuisine: '', priceRange: '', recommendedDish: '' }],
      attractions: Array.isArray(rawData.attractions) && rawData.attractions.length
        ? rawData.attractions
        : [{ name: 'No attraction recommendations available', type: '', description: '' }],
      travelTips: Array.isArray(rawData.travelTips) && rawData.travelTips.length
        ? rawData.travelTips
        : Array.isArray(rawData.tips) && rawData.tips.length
          ? rawData.tips
          : ['No travel tips available at the moment.'],
      budgetEstimate: rawData.budgetEstimate || rawData.budget || { totalUSD: 0, breakdown: {} },
    };
  };
  // If already object
  if (typeof jsonLike === 'object') {
    data = jsonLike;
  } else if (typeof jsonLike === 'string') {
    // Try to extract JSON from string (strip markdown fences)
    let s = jsonLike.trim();
    if (s.startsWith('```')) {
      s = s.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/i, '').trim();
    }
    try {
      data = JSON.parse(s);
    } catch (e) {
      // Not parseable — try to eval-like fallback by searching for first { ... }
      const firstBrace = s.indexOf('{');
      const lastBrace = s.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        const sub = s.slice(firstBrace, lastBrace + 1);
        try {
          data = JSON.parse(sub);
        } catch (e2) {
          // give up parsing
          data = null;
        }
      }
    }
  }

  // If we have structured data, build readable text
  if (data && typeof data === 'object') {
    data = normalizeTravelData(data);
    if (isEmptyTravelData(data)) {
      return 'I couldn’t generate a complete travel plan with the current information. Please provide a specific destination and any travel preferences you have.';
    }
    const out = [];
    const d = data.destinationOverview || data.destination || {};

    out.push(`🌍 Destination Overview\n`);
    if (d.name || d.country) out.push(`${d.name || ''}${d.country ? ', ' + d.country : ''}`);
    if (d.shortSummary || d.description) out.push(`${d.shortSummary || d.description || ''}\n`);
    if (d.bestTimeToVisit && d.bestTimeToVisit.length) out.push(`Best time to visit: ${d.bestTimeToVisit.join(', ')}`);
    if (d.currency) out.push(`Currency: ${d.currency}`);
    if (d.language && d.language.length) out.push(`Language(s): ${d.language.join(', ')}`);

    out.push('\n📅 Day-wise Itinerary\n');
    const itinerary = data.itinerary || data.itineraries || [];
    if (Array.isArray(itinerary) && itinerary.length) {
      itinerary.forEach((day) => {
        const dayTitle = day.title || `Day ${day.day || '?'}:`;
        out.push(`${dayTitle}`);
        if (day.description) out.push(`${day.description}`);
        if (day.activities && day.activities.length) {
          day.activities.forEach((act) => {
            out.push(`- ${act.time || ''} ${act.activity || ''}${act.location ? ' @ ' + act.location : ''}${act.cost ? ' (Est: $' + act.cost + ')' : ''}`);
          });
        }
        out.push('');
      });
    } else {
      out.push('No itinerary provided.');
    }

    out.push('\n💰 Budget Estimate\n');
    const budget = data.budgetEstimate || data.budget || data.budgetEstimate || null;
    if (budget) {
      out.push(`Total (USD): ${budget.totalUSD || budget.total || 'N/A'}`);
      if (budget.breakdown) {
        out.push('Breakdown:');
        for (const k of Object.keys(budget.breakdown)) {
          out.push(`- ${k}: $${budget.breakdown[k]}`);
        }
      }
    } else {
      out.push('No budget estimate provided.');
    }

    out.push('\n🏨 Recommended Hotels\n');
    const hotels = data.hotels || [];
    if (hotels.length) {
      hotels.slice(0, 5).forEach((h) => {
        out.push(`${h.name} — ${h.rating ? h.rating + '★' : ''} ${h.priceRange ? ' | ' + h.priceRange : ''}`);
        if (h.bookingHint) out.push(`  Tip: ${h.bookingHint}`);
      });
    } else {
      out.push('No hotel recommendations.');
    }

    out.push('\n🍽 Recommended Restaurants\n');
    const restaurants = data.restaurants || [];
    if (restaurants.length) {
      restaurants.slice(0, 6).forEach((r) => {
        out.push(`${r.name} — ${r.cuisine || ''} ${r.priceRange ? ' | ' + r.priceRange : ''}`);
        if (r.recommendedDish) out.push(`  Try: ${r.recommendedDish}`);
      });
    } else {
      out.push('No restaurant recommendations.');
    }

    out.push('\n📍 Attractions\n');
    const attractions = data.attractions || [];
    if (attractions.length) {
      attractions.slice(0, 8).forEach((a) => {
        out.push(`${a.name} — ${a.type || ''}`);
        if (a.description) out.push(`  ${a.description}`);
      });
    } else {
      out.push('No attractions listed.');
    }

    out.push('\n✈ Travel Tips\n');
    const tips = data.travelTips || data.tips || [];
    if (Array.isArray(tips) && tips.length) {
      tips.forEach((t) => out.push(`- ${t}`));
    } else if (typeof data.travelTips === 'string' && data.travelTips.length) {
      out.push(data.travelTips);
    } else {
      out.push('No tips provided.');
    }

    return out.join('\n');
  }

  // Fallback: if it's a string that isn't JSON, return trimmed string
  if (typeof jsonLike === 'string') {
    return jsonLike;
  }

  return '';
};

export default formatTravelResponse;
