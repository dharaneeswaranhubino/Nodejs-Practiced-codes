import { User } from "./User.model.js";
import { Profile } from "./profile.model.js";
import { Products } from "./product.model.js";

export const setupAssociations = () => {

  //one-to-one
  User.hasOne(Profile, {
    foreignKey: "userId",
    as: "profile",
  });

  Profile.belongsTo(User, {
    foreignKey: "userId",
    as: "user",
  });

  //one-to-many
  User.hasMany(Products,{
    foreignKey:"userId",
    as:"products"
  })

  Products.belongsTo(User,{
    foreignKey:"userId",
    as:"user"
  })
};
