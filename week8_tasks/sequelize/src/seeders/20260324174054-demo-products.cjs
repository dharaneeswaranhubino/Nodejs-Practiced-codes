'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("Products", [
      {
        name: "iPhone",
        price: 80000,
        quantity: 10,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Laptop",
        price: 60000,
        quantity: 5,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Headphones",
        price: 3000,
        quantity: 20,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Smart Watch",
        price: 5000,
        quantity: 15,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Products", null, {});
  }
};
