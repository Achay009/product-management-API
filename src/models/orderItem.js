import { DataTypes } from "sequelize";

import sequelize from "../config/sequelize.js";

// One line on an order: "2 x Orange Juice at 1500 each".
// An order with three different products has three rows in this table.
const OrderItem = sequelize.define(
  "OrderItem",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    order_id: {
      type: DataTypes.INTEGER, // which order this line belongs to
      allowNull: false,
    },
    product_id: {
      type: DataTypes.INTEGER, // which product was bought
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 },
    },
    price_at_purchase: {
      // A copy of the product's price at the moment of the sale. If the price
      // changes next month, old orders must still show what was actually paid.
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0.01 },
    },
    discount_percentage: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: { min: 1, max: 100 },
    },
  },
  {
    tableName: "order_items",
    timestamps: false, // this table has no created_at / updated_at columns

    // Stops the same product being added to one order twice - increase the
    // quantity on the existing row instead.
    indexes: [
      {
        name: "uq_order_product",
        unique: true,
        fields: ["order_id", "product_id"],
      },
    ],
  }
);

export default OrderItem;
