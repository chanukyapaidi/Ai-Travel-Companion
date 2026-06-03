import mongoose from 'mongoose';

const FavoriteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    tripId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trip',
    },
    destination: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['accommodation', 'restaurant', 'attraction', 'destination'],
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    description: String,
    address: String,
    city: String,
    country: String,
    latitude: Number,
    longitude: Number,
    rating: Number,
    imageUrl: String,
    websiteUrl: String,
    bookingUrl: String,
    phoneNumber: String,
    email: String,
    priceRange: String, // e.g., "$$", "$$$"
    tags: [String],
    notes: String,
    visitedDate: Date,
    visited: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

FavoriteSchema.index({ userId: 1, destination: 1 });
FavoriteSchema.index({ type: 1 });
FavoriteSchema.index({ visited: 1 });

export default mongoose.model('Favorite', FavoriteSchema);
