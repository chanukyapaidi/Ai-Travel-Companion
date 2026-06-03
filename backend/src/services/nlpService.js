export const parseTripRequest = (input) => {
  const normalized = input.toLowerCase();
  const digits = [...normalized.matchAll(/(\d+)\s*(day|days|night|nights)/g)].map((m) => Number(m[1]));
  const days = digits.length ? digits[0] : 3;

  const budgetMatch = normalized.match(/(\d+[\,\d]*)\s*(usd|inr|rs|rupees|dollars)?/i);
  const budget = budgetMatch ? Number(budgetMatch[1].replace(/,/g, '')) : 5000;
  const currency = budgetMatch && /inr|rs|rupees/i.test(budgetMatch[2] || '') ? 'INR' : 'USD';

  const destinationMatch = normalized.match(/to\s+([a-z\s]+)/i) || normalized.match(/in\s+([a-z\s]+)/i);
  const destination = destinationMatch
    ? destinationMatch[1].trim().split(/\s+with|for|under|on|from|under|in|at/)[0].trim()
    : 'Goa';

  const travelStyle = /luxury/.test(normalized)
    ? 'luxury'
    : /budget|cheap|economy|affordable/.test(normalized)
    ? 'budget'
    : 'moderate';

  const interests = [];
  const interestOptions = ['beach', 'nightlife', 'adventure', 'culture', 'food', 'hiking', 'relaxation', 'shopping', 'nature', 'heritage', 'history'];
  interestOptions.forEach((term) => {
    if (normalized.includes(term)) {
      interests.push(term);
    }
  });

  const mood = /peaceful|romantic|fun|adventure|relaxing|party|budget|luxury/.exec(normalized)?.[0] || 'travel';

  return {
    query: input,
    destination: destination || 'Goa',
    budget,
    currency,
    days,
    interests: interests.length ? interests : ['sightseeing', 'local food'],
    travelStyle,
    mood,
  };
};

export const buildAIItineraryPrompt = (tripData) => {
  const { destination, days, budget, travelStyle, interests } = tripData;
  return `Create a ${days}-day ${travelStyle} travel itinerary for ${destination}.
  The traveler has a budget of ${budget}.
  Interests include: ${interests.join(', ')}.
  Provide day-by-day activities, hotel suggestions, restaurants, transport tips, budget estimates, weather expectations, and local must-see attractions. Format it as a friendly travel plan.`;
};
