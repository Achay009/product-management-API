// A "model" is a JavaScript object that represents one table in the database.
// Reading a model file tells you exactly what columns that table has.
import { DataTypes } from "sequelize";

import sequelize from "../config/sequelize.js";

const Category = sequelize.define(
  // 1. The name we use in JavaScript.
  "Category",

  // 2. The columns.
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true, // this column uniquely identifies a row
      autoIncrement: true, // the database fills it in: 1, 2, 3, ...
    },
    name: {
      type: DataTypes.STRING(100), // VARCHAR(100) in SQL
      allowNull: false, // NOT NULL - the column is required
      unique: true, // no two categories can share a name
      validate: { notEmpty: true },
    },
  },

  // 3. Settings for the table as a whole.
  {
    tableName: "categories", // the real table name in Postgres
    timestamps: true, // let Sequelize manage the date columns
    createdAt: "created_at", // ...and here is what they are called
    updatedAt: false, // this table has no updated_at column
  }
);

export default Category;
