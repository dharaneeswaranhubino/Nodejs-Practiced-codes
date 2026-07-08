"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const users = await queryInterface.sequelize.query(
      `SELECT id FROM user_details ORDER BY id ASC`,{type:Sequelize.QueryTypes.SELECT}
    );
    await queryInterface.bulkInsert("product_details", [
      {
        productName: "iPhone 15 Pro",
        description:
          "Apple iPhone 15 Pro with A17 Pro chip, titanium design, and 48MP camera system.",
        price: 99999.99,
        stock: 50,
        category: "Electronics",
        imageUrl: "https://via.placeholder.com/400x400?text=iPhone+15+Pro",
        isActive: true,
        userId:users[0].id,
        createdAt: new Date(),
        updatedAt: null,
      },
      {
        productName: "Samsung Galaxy S24",
        description:
          "Samsung flagship with Snapdragon 8 Gen 3, 200MP camera, and AI-powered features.",
        price: 79999.99,
        stock: 35,
        category: "Electronics",
        imageUrl: null,
        isActive: true,
        userId:users[1].id,
        createdAt: new Date(),
        updatedAt: null,
      },
      {
        productName: "Nike Air Max 270",
        description:
          "Lightweight running shoes with Air Max cushioning and breathable mesh upper.",
        price: 8999.99,
        stock: 100,
        category: "Footwear",
        imageUrl: null,
        isActive: true,
        userId:users[2].id,
        createdAt: new Date(),
        updatedAt: null,
      },
      {
        productName: "Sony WH-1000XM5",
        description:
          "Industry-leading noise cancelling wireless headphones with 30-hour battery life.",
        price: 24999.99,
        stock: 20,
        category: "Audio",
        imageUrl: null,
        isActive: true,
        userId:users[3].id,
        createdAt: new Date(),
        updatedAt: null,
      },
      {
        productName: "Levi's 501 Original Jeans",
        description: "Classic straight fit jeans made from 100% cotton denim.",
        price: 3999.99,
        stock: users[4].id,
        category: "Clothing",
        imageUrl: null,
        isActive: false,
        userId:5,
        createdAt: new Date(),
        updatedAt: null,
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("product_details", null, {});
  },
};
