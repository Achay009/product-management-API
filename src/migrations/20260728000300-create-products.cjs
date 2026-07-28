"use strict";

const { Op } = require("sequelize");

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("products", {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      sku: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true,
      },
      name: {
        type: Sequelize.STRING(150),
        allowNull: false,
        unique: true,
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      image_url: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      discount_percentage: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      stock_quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      category_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: "categories", key: "id" },
        onUpdate: "NO ACTION",
        onDelete: "NO ACTION",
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

    await queryInterface.addConstraint("products", {
      name: "products_price_check",
      type: "check",
      fields: ["price"],
      where: {
        price: { [Op.gt]: 0 },
      },
    });

    await queryInterface.addConstraint("products", {
      name: "products_discount_percentage_check",
      type: "check",
      fields: ["discount_percentage"],
      where: {
        [Op.or]: [
          { discount_percentage: { [Op.is]: null } },
          { discount_percentage: { [Op.between]: [1, 100] } },
        ],
      },
    });

    await queryInterface.addConstraint("products", {
      name: "products_stock_quantity_check",
      type: "check",
      fields: ["stock_quantity"],
      where: {
        stock_quantity: { [Op.gte]: 0 },
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("products");
  },
};
