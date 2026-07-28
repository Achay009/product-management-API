// This file creates the ONE connection to Postgres that the whole app shares.
// Every model file imports it, so there is only ever one connection pool.
import dotenv from "dotenv";
import { Sequelize } from "sequelize";

// Reads the .env file and puts its values on process.env, so passwords never
// have to be typed into the code (and .env stays out of git).
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME, // which database
  process.env.DB_USER, // which user
  process.env.DB_PASSWORD, // their password
  {
    host: process.env.DB_HOST, // which machine Postgres runs on
    port: Number(process.env.DB_PORT), // .env values are text, so convert to a number

    dialect: "postgres", // tells Sequelize to speak Postgres, not MySQL etc.

    // Prints every SQL statement Sequelize sends while you develop. This is
    // the fastest way to learn what the ORM is actually doing on your behalf.
    // Set to false once the noise stops being useful.
    logging: console.log,

    define: {
      // Use snake_case (created_at) for any column Sequelize generates itself,
      // matching the naming already used in the migrations.
      underscored: true,
      // Never guess a table name by pluralising the model name - each model
      // states its own tableName explicitly.
      freezeTableName: true,
    },
  }
);

export default sequelize;
