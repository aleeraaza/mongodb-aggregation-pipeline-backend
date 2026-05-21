import mongoose from "mongoose";
import dotenv from "dotenv";

import { Car } from "../modules/car/car.model.js";

dotenv.config();

const cars = [
  {
    maker: "Hyundai",
    model: "Creta",
    fuel_type: "Diesel",
    transmission: "Manual",

    engine: {
      type: "Naturally Aspirated",
      cc: 1493,
      torque: "250 Nm",
    },

    features: [
      "Sunroof",
      "Leather Seats",
      "Wireless Charging",
      "Ventilated Seats",
      "Bluetooth",
    ],

    sunroof: true,

    airbags: 6,

    price: 1500000,

    owners: [
      {
        name: "Raju",
        purchase_date: "2021-03-15",
        location: "Mumbai",
      },

      {
        name: "Shyam",
        purchase_date: "2023-01-10",
        location: "Delhi",
      },
    ],

    service_history: [
      {
        date: "2022-04-10",
        service_type: "Oil Change",
        cost: 5000,
      },

      {
        date: "2023-07-18",
        service_type: "Brake Replacement",
        cost: 12000,
      },
    ],
  },

  {
    maker: "Maruti Suzuki",
    model: "Baleno",
    fuel_type: "Petrol",
    transmission: "Automatic",

    engine: {
      type: "Naturally Aspirated",
      cc: 1197,
      torque: "113 Nm",
    },

    features: ["Projector Headlamps", "Apple CarPlay", "ABS"],

    sunroof: false,

    airbags: 2,

    price: 800000,

    owners: [
      {
        name: "Baburao",
        purchase_date: "2020-08-22",
        location: "Pune",
      },
    ],

    service_history: [
      {
        date: "2021-05-12",
        service_type: "Tire Rotation",
        cost: 2000,
      },

      {
        date: "2022-11-05",
        service_type: "Battery Replacement",
        cost: 7000,
      },
    ],
  },

  {
    maker: "Mahindra",
    model: "XUV500",
    fuel_type: "Diesel",
    transmission: "Manual",

    engine: {
      type: "Turbocharged",
      cc: 2179,
      torque: "360 Nm",
    },

    features: ["All-Wheel Drive", "Navigation System", "Cruise Control"],

    sunroof: true,

    airbags: 6,

    price: 1800000,

    owners: [
      {
        name: "Raju",
        purchase_date: "2019-11-30",
        location: "Bangalore",
      },

      {
        name: "Shyam",
        purchase_date: "2022-02-15",
        location: "Hyderabad",
      },
    ],

    service_history: [
      {
        date: "2021-02-25",
        service_type: "Transmission Repair",
        cost: 35000,
      },

      {
        date: "2023-03-10",
        service_type: "Tire Replacement",
        cost: 15000,
      },
    ],
  },

  {
    maker: "Honda",
    model: "City",
    fuel_type: "Petrol",
    transmission: "Automatic",

    engine: {
      type: "Naturally Aspirated",
      cc: 1498,
      torque: "145 Nm",
    },

    features: ["Keyless Entry", "Auto AC", "Multi-angle Rearview Camera"],

    sunroof: false,

    airbags: 4,

    price: 1200000,

    owners: [
      {
        name: "Baburao",
        purchase_date: "2020-05-20",
        location: "Chennai",
      },
    ],

    service_history: [
      {
        date: "2021-08-10",
        service_type: "Oil Change",
        cost: 5000,
      },

      {
        date: "2022-10-25",
        service_type: "Brake Replacement",
        cost: 10000,
      },
    ],
  },

  {
    maker: "Tata",
    model: "Nexon EV",
    fuel_type: "Electric",
    transmission: "Automatic",

    engine: {
      type: "Electric Motor",
      battery_capacity: "30.2 kWh",
      torque: "245 Nm",
    },

    features: [
      "Touchscreen Infotainment",
      "Wireless Charging",
      "Connected Car Tech",
      "Sunroof",
    ],

    sunroof: true,

    airbags: 6,

    price: 1400000,

    owners: [
      {
        name: "Vikas",
        purchase_date: "2021-05-20",
        location: "Bangalore",
      },
    ],

    service_history: [
      {
        date: "2022-06-10",
        service_type: "Battery Check",
        cost: 0,
      },

      {
        date: "2023-03-15",
        service_type: "Tire Rotation",
        cost: 3000,
      },
    ],
  },
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.DATABASE_URL!);

    console.log("MongoDB Connected");

    // DELETE OLD DATA

    await Car.deleteMany();

    console.log("Old Cars Deleted");

    // INSERT NEW DATA

    await Car.insertMany(cars);

    console.log("Cars Seeded Successfully");

    process.exit(0);
  } catch (error) {
    console.log(error);

    process.exit(1);
  }
}

seedDB();
