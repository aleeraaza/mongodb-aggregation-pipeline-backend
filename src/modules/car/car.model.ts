import mongoose from "mongoose";

const ownerSchema = new mongoose.Schema(
  {
    name: String,

    purchase_date: Date,

    location: String,
  },
  { _id: false },
);

const serviceHistorySchema = new mongoose.Schema(
  {
    date: Date,

    service_type: String,

    cost: Number,
  },
  { _id: false },
);

const engineSchema = new mongoose.Schema(
  {
    type: String,

    cc: Number,

    torque: String,

    battery_capacity: String,
  },
  { _id: false },
);

const carSchema = new mongoose.Schema(
  {
    maker: {
      type: String,
      required: true,
      index: true,
    },

    model: {
      type: String,
      required: true,
    },

    fuel_type: {
      type: String,
      enum: ["Petrol", "Diesel", "Electric", "CNG"],
      index: true,
    },

    transmission: {
      type: String,
      enum: ["Manual", "Automatic"],
    },

    engine: engineSchema,

    features: [String],

    sunroof: Boolean,

    airbags: Number,

    price: {
      type: Number,
      index: true,
    },

    owners: [ownerSchema],

    service_history: [serviceHistorySchema],
  },
  {
    timestamps: true,
  },
);

carSchema.index({
  maker: 1,
  fuel_type: 1,
});

export const Car = mongoose.model("Car", carSchema);
