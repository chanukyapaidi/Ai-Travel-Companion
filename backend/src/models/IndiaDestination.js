import mongoose from 'mongoose';

const AttractionSchema = new mongoose.Schema(
  {
    name: String,
    type: String,
    description: String,
  },
  { _id: false }
);

const IndiaDestinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      enum: [
        'beach',
        'hill station',
        'heritage',
        'wildlife',
        'adventure',
        'honeymoon',
        'culture',
        'spiritual',
        'urban',
        'desert',
        'nature',
      ],
    },
    description: {
      type: String,
      required: true,
    },
    bestTimeToVisit: [String],
    images: [String],
    attractions: [AttractionSchema],
    famousFoods: [String],
    hotels: [
      {
        name: String,
        rating: Number,
        priceRange: String,
        bookingHint: String,
        address: String,
      },
    ],
    restaurants: [
      {
        name: String,
        cuisine: String,
        priceRange: String,
        recommendedDish: String,
        address: String,
      },
    ],
    budgetRange: String,
    averageBudget: String,
    travelTips: [String],
    transportationTips: [String],
    nearbyAttractions: [String],
    latitude: Number,
    longitude: Number,
    tags: [String],
  },
  {
    timestamps: true,
  }
);

IndiaDestinationSchema.index({ state: 1, category: 1, city: 1, tags: 1, name: 1 });

export default mongoose.model('IndiaDestination', IndiaDestinationSchema);
