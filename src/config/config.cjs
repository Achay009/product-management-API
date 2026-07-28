// Consumed by sequelize-cli only. The app itself uses ./sequelize.js.
// This file is .cjs because package.json sets "type": "module" and the CLI
// loads its config with require().
require("dotenv").config();

const base = {
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  dialect: "postgres",
};

module.exports = {
  development: { ...base },
  test: { ...base, database: `${process.env.DB_NAME}_test` },
  production: { ...base },
};
