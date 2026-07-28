"use strict";

const { Op } = require("sequelize");

const CATEGORY_NAMES = ["fruit juice", "healthy sip"];

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert(
      "categories",
      CATEGORY_NAMES.map((name) => ({ name }))
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("categories", {
      name: { [Op.in]: CATEGORY_NAMES },
    });
  },
};
