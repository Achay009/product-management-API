import { DataTypes } from "sequelize";

import sequelize from "../config/sequelize.js";

const Product = sequelize.define(
  "Product",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    sku: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: { notEmpty: true },
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: { notEmpty: true },
    },
    description: {
      type: DataTypes.TEXT, // TEXT has no length limit, unlike STRING(n)
      allowNull: false,
      validate: { notEmpty: true },
    },
    image_url: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: true },
    },
    price: {
      // DECIMAL(10, 2) = up to 10 digits, 2 of them after the decimal point.
      // Money should never be stored as a FLOAT - floats round badly.
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0.01 }, // must be greater than zero
    },
    discount_percentage: {
      type: DataTypes.INTEGER,
      allowNull: true, // optional: null means "no discount"
      validate: { min: 1, max: 100 },
    },
    stock_quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 0 }, // zero is fine (sold out), negative is not
    },
    category_id: {
      // This is a "foreign key": it holds the id of a row in the categories
      // table. The actual relationship is declared in models/index.js.
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "products",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

export default Product;
