'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
     await queryInterface.createTable("orders", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },

      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "user_details",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      status: {
        type: Sequelize.STRING,
      },

      totalAmount: {
        type: Sequelize.FLOAT,
      },

      createdAt: {
        type: Sequelize.DATE,
        allowNull:false,
        defaultValue:Sequelize.NOW
      },

      updatedAt: {
        type: Sequelize.DATE,
        allowNull:true
      },
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable("orders");
  }
};
