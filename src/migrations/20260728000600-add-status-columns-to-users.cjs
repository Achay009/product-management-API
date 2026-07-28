"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn("users", "updated_at", {
      type: "TIMESTAMP",
      allowNull: true,
    });

    await queryInterface.addColumn("users", "is_active", {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    });

    await queryInterface.addColumn("users", "deleted_at", {
      type: "TIMESTAMP",
      allowNull: true,
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn("users", "deleted_at");
    await queryInterface.removeColumn("users", "is_active");
    await queryInterface.removeColumn("users", "updated_at");
  },
};
