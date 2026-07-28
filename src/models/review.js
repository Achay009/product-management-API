import { DataTypes } from "sequelize";

import sequelize from "../config/sequelize.js";

const Review = sequelize.define(
  "Review",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.INTEGER, // who wrote the review
      allowNull: false,
    },
    product_id: {
      type: DataTypes.INTEGER, // what they reviewed
      allowNull: false,
    },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 5 }, // stars
    },
    comment: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { notEmpty: true },
    },
  },
  {
    tableName: "reviews",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false,

    // One review per person per product.
    indexes: [
      {
        name: "uq_user_product_review",
        unique: true,
        fields: ["user_id", "product_id"],
      },
    ],
  }
);

export default Review;
