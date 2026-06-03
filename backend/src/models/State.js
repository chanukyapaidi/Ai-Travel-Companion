import mongoose from 'mongoose';

const StateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    region: {
      type: String,
      default: 'India',
    },
    capital: String,
    type: {
      type: String,
      enum: ['State', 'Union Territory'],
      default: 'State',
    },
    description: String,
    imageUrl: String,
    popularDestinations: [String],
  },
  {
    timestamps: true,
  }
);

StateSchema.index({ code: 1, name: 1 });

export default mongoose.model('State', StateSchema);
