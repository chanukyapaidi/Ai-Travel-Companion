import mongoose from 'mongoose';

const DestinationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    country: {
      type: String,
      required: true,
    },
    description: String,
    longDescription: String,
    latitude: Number,
    longitude: Number,
    imageUrls: [String],
    currency: String,
    language: [String],
    bestTimeToVisit: [String],
    weather: {
      type: String,
      description: String,
      averageTemperature: String,
    },
    budget: {
      daily: {
        budget: Number,
        moderate: Number,
        luxury: Number,
      },
    },
    attractions: [
      {
        name: String,
        type: String,
        description: String,
      },
    ],
    cuisine: [String],
    visaRequirements: String,
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviews: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        rating: Number,
        comment: String,
        createdAt: Date,
      },
    ],
    trending: {
      type: Boolean,
      default: false,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'moderate', 'difficult'],
      default: 'moderate',
    },
    tags: [String],
  },
  {
    timestamps: true,
  }
);

DestinationSchema.index({ name: 1, country: 1 });
DestinationSchema.index({ trending: 1 });
DestinationSchema.index({ tags: 1 });

export default mongoose.model('Destination', DestinationSchema);
