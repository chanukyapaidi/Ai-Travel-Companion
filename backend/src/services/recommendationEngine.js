export const buildRecommendations = (destinationCtx, preferences = {}) => {
  if (!destinationCtx) return null;

  // Budget mapping defaults
  const budgetType = (preferences.budget || preferences.travelStyle || 'moderate').toLowerCase();
  const multiplier = budgetType === 'luxury' ? 1.8 : budgetType === 'budget' ? 0.6 : 1.0;

  const hotels = [];
  // Create synthetic hotel suggestions based on difficulty and budget
  for (let i = 1; i <= 3; i++) {
    hotels.push({
      name: `${destinationCtx.name} ${['Inn','Suites','Resort'][i%3]}`,
      rating: Math.round((3 + i * 0.5) * 10) / 10,
      priceRange: `$${Math.round(40 * multiplier * i)} - $${Math.round(80 * multiplier * i)}`,
      bookingHint: 'Search nearby review sites and book early for discounts',
    });
  }

  const restaurants = (destinationCtx.cuisine || []).slice(0, 5).map((c, idx) => ({
    name: `${c} Bistro ${idx + 1}`,
    cuisine: c,
    priceRange: idx === 0 ? '$$' : '$',
    recommendedDish: 'Local specialty',
  }));

  const attractions = (destinationCtx.topAttractions || []).map((a) => ({
    name: a.name,
    type: a.type || 'attraction',
    description: a.description || null,
    openingHours: null,
    entryFee: null,
  }));

  // Budget estimate: rough daily multipliers
  const dailyBase = budgetType === 'luxury' ? 250 : budgetType === 'budget' ? 40 : 100;
  const days = preferences.days || 3;
  const totalUSD = Math.round(days * dailyBase * multiplier);

  const budgetEstimate = {
    totalUSD,
    breakdown: {
      accommodation: Math.round(totalUSD * 0.45),
      food: Math.round(totalUSD * 0.2),
      transport: Math.round(totalUSD * 0.15),
      activities: Math.round(totalUSD * 0.15),
      misc: Math.round(totalUSD * 0.05),
    },
  };

  return { hotels, restaurants, attractions, budgetEstimate };
};

export default buildRecommendations;
