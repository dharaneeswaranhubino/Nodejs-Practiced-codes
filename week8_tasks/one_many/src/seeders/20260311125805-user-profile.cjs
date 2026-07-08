"use strict";

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("user_profiles", [
      {
        bio: "Backend Developer",
        avatar: "avatar1.png",
        address: "Chennai",
        userId: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("user_profiles", null, {});
  },
};