import { Car } from "./car.model.js";

export class CarService {
  // GET ALL CARS WITH FILTER + PAGINATION

  static async getCars(query: any) {
    const page = Number(query.page) || 1;

    const limit = Number(query.limit) || 5;

    const skip = (page - 1) * limit;

    const filter: any = {};

    if (query.maker) {
      filter.maker = query.maker;
    }

    if (query.fuel_type) {
      filter.fuel_type = query.fuel_type;
    }

    const cars = await Car.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Car.countDocuments(filter);

    return {
      page,
      limit,
      total,
      cars,
    };
  }

  // AGGREGATION 1

  static async getCarStats() {
    return await Car.aggregate([
      {
        $group: {
          _id: "$maker",

          averagePrice: {
            $avg: "$price",
          },

          totalCars: {
            $sum: 1,
          },

          maxPrice: {
            $max: "$price",
          },

          minPrice: {
            $min: "$price",
          },
        },
      },

      {
        $sort: {
          averagePrice: -1,
        },
      },
    ]);
  }

  // AGGREGATION 2

  static async getTopFeatures() {
    return await Car.aggregate([
      {
        $unwind: "$features",
      },

      {
        $group: {
          _id: "$features",

          count: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          count: -1,
        },
      },
    ]);
  }

  // AGGREGATION 3

  static async getServiceCosts() {
    return await Car.aggregate([
      {
        $unwind: "$service_history",
      },

      {
        $group: {
          _id: "$model",

          totalServiceCost: {
            $sum: "$service_history.cost",
          },

          averageServiceCost: {
            $avg: "$service_history.cost",
          },
        },
      },

      {
        $sort: {
          totalServiceCost: -1,
        },
      },
    ]);
  }

  // AGGREGATION 4

  static async expensiveCars(price: number) {
    return await Car.aggregate([
      {
        $match: {
          price: {
            $gte: price,
          },
        },
      },

      {
        $project: {
          maker: 1,
          model: 1,
          fuel_type: 1,
          price: 1,

          priceInLakhs: {
            $divide: ["$price", 100000],
          },
        },
      },

      {
        $sort: {
          price: -1,
        },
      },
    ]);
  }

  // AGGREGATION 5

  static async carsByOwnerLocation() {
    return await Car.aggregate([
      {
        $unwind: "$owners",
      },

      {
        $group: {
          _id: "$owners.location",

          totalCars: {
            $sum: 1,
          },
        },
      },

      {
        $sort: {
          totalCars: -1,
        },
      },
    ]);
  }
}
