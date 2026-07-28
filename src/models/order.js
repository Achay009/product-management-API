import { DataTypes } from "sequelize";

import sequelize from "../config/sequelize.js";

// Every stage an order can be in, in the order it normally moves through them.
export const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Processing",
  "Delivered",
  "Cancelled",
];

const Order = sequelize.define(
  "Order",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER, // which user placed this order
      allowNull: false,
    },
    total_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0.01 },
    },
    order_status: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: "Pending", // a brand new order starts here
      validate: { isIn: [ORDER_STATUSES] },
    },
  },
  {
    tableName: "orders",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

export default Order;
