"use strict";

const { Op } = require("sequelize");

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("order_items", {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      order_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "orders", key: "id" },
        onUpdate: "NO ACTION",
        onDelete: "CASCADE",
      },
      product_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "products", key: "id" },
        onUpdate: "NO ACTION",
        onDelete: "NO ACTION",
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      price_at_purchase: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      discount_percentage: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
    });

    await queryInterface.addConstraint("order_items", {
      name: "uq_order_product",
      type: "unique",
      fields: ["order_id", "product_id"],
    });

    await queryInterface.addConstraint("order_items", {
      name: "order_items_quantity_check",
      type: "check",
      fields: ["quantity"],
      where: {
        quantity: { [Op.gt]: 0 },
      },
    });

    await queryInterface.addConstraint("order_items", {
      name: "order_items_price_at_purchase_check",
      type: "check",
      fields: ["price_at_purchase"],
      where: {
        price_at_purchase: { [Op.gt]: 0 },
      },
    });

    await queryInterface.addConstraint("order_items", {
      name: "order_items_discount_percentage_check",
      type: "check",
      fields: ["discount_percentage"],
      where: {
        [Op.or]: [
          { discount_percentage: { [Op.is]: null } },
          { discount_percentage: { [Op.between]: [1, 100] } },
        ],
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("order_items");
  },
};
