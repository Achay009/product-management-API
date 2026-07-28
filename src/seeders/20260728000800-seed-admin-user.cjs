"use strict";

module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("users", [
      {
        name: "Admin",
        email: "admin@inventory.com",
        password: "$2b$10$dummyHashedPassword",
        role: "Admin",
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("users", {
      email: "admin@inventory.com",
    });
  },
};
