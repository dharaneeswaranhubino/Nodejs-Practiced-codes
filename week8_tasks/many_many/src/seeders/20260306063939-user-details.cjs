'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert("user_details",[
      {
        name:"Sudhakar",
        email:"sudhakar1@gmail.com",
        phone:"7878787878",
        createdAt:new Date(),
        updatedAt:new Date(),
      },
      {
        name:"Guna",
        email:"Guna@gmail.com",
        phone:"7878787870",
        createdAt:new Date(),
        updatedAt:new Date(),
      },
      {
        name:"Kumar",
        email:"Kumar@gmail.com",
        phone:"7878787871",
        createdAt:new Date(),
        updatedAt:new Date(),
      },
      {
        name:"Surash",
        email:"surash@gmail.com",
        phone:"7878787871",
        createdAt:new Date(),
        updatedAt:new Date(),
      },
      {
        name:"Meilash",
        email:"meilash@gmail.com",
        phone:"7878787871",
        createdAt:new Date(),
        updatedAt:new Date(),
      },
    ]);
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete("user_details",null,{});
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
