import { DataTypes } from "sequelize";

import sequelize from "../config/sequelize.js";

// The only two roles a user is allowed to have. Exported so other files can
// reuse the list instead of retyping the strings and risking a typo.
export const USER_ROLES = ["Admin", "Customer"];

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notEmpty: true },
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: { isEmail: true }, // rejects "not-an-email" before it hits the DB
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
      // Always store a hashed password here, never the plain text one.
    },
    role: {
      type: DataTypes.STRING(20),
      allowNull: false,
      validate: { isIn: [USER_ROLES] }, // must be "Admin" or "Customer"
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
  },
  {
    tableName: "users",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",

    // "paranoid" means deleting is not permanent. User.destroy() just writes
    // the current time into deleted_at, and Sequelize then hides that row from
    // normal queries. The data is still in the table if you ever need it back.
    paranoid: true,
    deletedAt: "deleted_at",
  }
);

export default User;
