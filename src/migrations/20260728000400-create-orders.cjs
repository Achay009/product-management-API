"use strict";

const { Op } = require("sequelize");

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("orders", {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "users", key: "id" },
        onUpdate: "NO ACTION",
        onDelete: "NO ACTION",
      },
      total_amount: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      order_status: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: "Pending",
      },
      created_at: {
        type: "TIMESTAMP",
        allowNull: true,
        defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
      },
      updated_at: {
        type: "TIMESTAMP",
        allowNull: true,
      },
    });

    await queryInterface.addConstraint("orders", {
      name: "orders_total_amount_check",
      type: "check",
      fields: ["total_amount"],
      where: {
        total_amount: { [Op.gt]: 0 },
      },
    });

    await queryInterface.addConstraint("orders", {
      name: "orders_order_status_check",
      type: "check",
      fields: ["order_status"],
      where: {
        order_status: {
          [Op.in]: [
            "Pending",
            "Confirmed",
            "Processing",
            "Delivered",
            "Cancelled",
          ],
        },
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("orders");
  },
};
