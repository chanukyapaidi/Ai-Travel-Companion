import mongoose from 'mongoose';

const TripSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Trip title is required'],
      trim: true,
    },
    destination: {
      type: String,
      required: [true, 'Destination is required'],
      trim: true,
    },
    description: String,
    notes: {
      type: String,
      default: '',
    },
    travelers: {
      type: Number,
      default: 1,
      min: 1,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    days: {
      type: Number,
      required: true,
    },
    budget: {
      total: Number,
      currency: {
        type: String,
        default: 'USD',
      },
      spent: {
        type: Number,
        default: 0,
      },
    },
    travelStyle: {
      type: String,
      enum: ['budget', 'moderate', 'luxury'],
      default: 'moderate',
    },
    interests: [String],
    itinerary: [
      {
        day: Number,
        title: String,
        description: String,
        activities: [
          {
            time: String,
            activity: String,
            location: String,
            cost: Number,
            notes: String,
          },
        ],
        meals: [
          {
            type: String, // breakfast, lunch, dinner
            restaurant: String,
            cuisine: String,
            estimatedCost: Number,
          },
        ],
        accommodation: {
          name: String,
          address: String,
          checkInTime: String,
          checkOutTime: String,
          costPerNight: Number,
          amenities: [String],
          bookingUrl: String,
        },
      },
    ],
    accommodations: [
      {
        name: String,
        type: String,
        address: String,
        city: String,
        country: String,
        latitude: Number,
        longitude: Number,
        rating: Number,
        pricePerNight: Number,
        amenities: [String],
        bookingUrl: String,
        imageUrl: String,
      },
    ],
    restaurants: [
      {
        name: String,
        cuisine: String,
        address: String,
        rating: Number,
        averageCost: Number,
        latitude: Number,
        longitude: Number,
        imageUrl: String,
        bookingUrl: String,
      },
    ],
    attractions: [
      {
        name: String,
        type: String,
        description: String,
        address: String,
        latitude: Number,
        longitude: Number,
        rating: Number,
        entryFee: Number,
        openingHours: String,
        imageUrl: String,
      },
    ],
    transportation: [
      {
        type: String, // flight, train, bus, car, etc.
        from: String,
        to: String,
        departureTime: Date,
        arrivalTime: Date,
        cost: Number,
        bookingUrl: String,
        confirmationNumber: String,
      },
    ],
    tips: [String],
    visaRequirements: [
      {
        country: String,
        required: Boolean,
        processingTime: String,
        cost: Number,
        notes: String,
      },
    ],
    packingList: [
      {
        category: String,
        items: [String],
      },
    ],
    status: {
      type: String,
      enum: ['planning', 'booked', 'ongoing', 'completed', 'archived'],
      default: 'planning',
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    aiGenerated: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

TripSchema.index({ userId: 1, createdAt: -1 });
TripSchema.index({ destination: 1 });
TripSchema.index({ isPublic: 1 });

export default mongoose.model('Trip', TripSchema);
