"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("orders", [
      {
        userId: 1,
        status: "completed",
        totalAmount: 120000,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        userId: 2,
        status: "pending",
        totalAmount: 80000,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("orders", null, {});
  },
};
