export const formatAIResponse = (text: string) => {
  if (!text) return '';
  let parsed = null;
  let s = text.trim();
  // remove code fences
  if (s.startsWith('```')) {
    s = s.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/i, '').trim();
  }
  try {
    parsed = JSON.parse(s);
  } catch (e) {
    // try to find first JSON object inside text
    const first = s.indexOf('{');
    const last = s.lastIndexOf('}');
    if (first !== -1 && last !== -1 && last > first) {
      try {
        parsed = JSON.parse(s.slice(first, last + 1));
      } catch (e2) {
        parsed = null;
      }
    }
  }

  if (!parsed) {
    // if not JSON, return original text
    return s;
  }

  const isEmptyTravelData = (data: any) => {
    if (!data || typeof data !== 'object') return true;

    const d = data.destinationOverview || data.destination || {};
    const name = String(d.name || '').trim();
    const summary = String(d.shortSummary || d.description || '').trim();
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
    if (language.length) return false;
    return true;
  };

  if (isEmptyTravelData(parsed)) {
    return 'I couldn’t generate a complete travel plan with the current information. Please provide a specific destination and any travel preferences you have.';
  }

  const lines: string[] = [];
  const d = parsed.destinationOverview || parsed.destination || {};
  lines.push(`🌍 Destination Overview`);
  if (d.name || d.country) lines.push(`${d.name || ''}${d.country ? ', ' + d.country : ''}`);
  if (d.shortSummary || d.description) lines.push(`${d.shortSummary || d.description || ''}`);
  if (d.bestTimeToVisit && d.bestTimeToVisit.length) lines.push(`Best time to visit: ${d.bestTimeToVisit.join(', ')}`);
  if (d.currency) lines.push(`Currency: ${d.currency}`);
  if (d.language && d.language.length) lines.push(`Language(s): ${d.language.join(', ')}`);

  lines.push('');
  lines.push('📅 Day-wise Itinerary');
  const itinerary = parsed.itinerary || [];
  if (Array.isArray(itinerary) && itinerary.length) {
    itinerary.forEach((day: any) => {
      lines.push(`\nDay ${day.day || ''}: ${day.title || ''}`);
      if (day.description) lines.push(`${day.description}`);
      if (day.activities && day.activities.length) {
        day.activities.forEach((a: any) => {
          lines.push(`- ${a.time || ''} ${a.activity || ''}${a.location ? ' @ ' + a.location : ''}${a.cost ? ' (Est: $' + a.cost + ')' : ''}`);
        });
      }
    });
  } else {
    lines.push('No itinerary provided.');
  }

  lines.push('\n💰 Budget Estimate');
  const budget = parsed.budgetEstimate || parsed.budget || null;
  if (budget) {
    lines.push(`Total (USD): ${budget.totalUSD || budget.total || 'N/A'}`);
    if (budget.breakdown) {
      lines.push('Breakdown:');
      Object.keys(budget.breakdown).forEach((k) => lines.push(`- ${k}: $${budget.breakdown[k]}`));
    }
  } else {
    lines.push('No budget estimate provided.');
  }

  lines.push('\n🏨 Recommended Hotels');
  const hotels = parsed.hotels || [];
  if (hotels.length) {
    hotels.slice(0, 5).forEach((h: any) => {
      lines.push(`${h.name} — ${h.rating ? h.rating + '★' : ''} ${h.priceRange ? ' | ' + h.priceRange : ''}`);
      if (h.bookingHint) lines.push(`  Tip: ${h.bookingHint}`);
    });
  } else {
    lines.push('No hotel recommendations.');
  }

  lines.push('\n🍽 Recommended Restaurants');
  const restaurants = parsed.restaurants || [];
  if (restaurants.length) {
    restaurants.slice(0, 6).forEach((r: any) => {
      lines.push(`${r.name} — ${r.cuisine || ''} ${r.priceRange ? ' | ' + r.priceRange : ''}`);
      if (r.recommendedDish) lines.push(`  Try: ${r.recommendedDish}`);
    });
  } else {
    lines.push('No restaurant recommendations.');
  }

  lines.push('\n📍 Attractions');
  const attractions = parsed.attractions || [];
  if (attractions.length) {
    attractions.slice(0, 8).forEach((a: any) => {
      lines.push(`${a.name} — ${a.type || ''}`);
      if (a.description) lines.push(`  ${a.description}`);
    });
  } else {
    lines.push('No attractions listed.');
  }

  lines.push('\n✈ Travel Tips');
  const tips = parsed.travelTips || parsed.tips || [];
  if (Array.isArray(tips) && tips.length) {
    tips.forEach((t: string) => lines.push(`- ${t}`));
  } else if (typeof parsed.travelTips === 'string' && parsed.travelTips.length) {
    lines.push(parsed.travelTips);
  } else {
    lines.push('No tips provided.');
  }

  return lines.join('\n');
};

export default formatAIResponse;
