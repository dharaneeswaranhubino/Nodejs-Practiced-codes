import { User } from "./User.model.js";
import { Profile } from "./profile.model.js";

export const setupAssociations = () => {
  User.hasOne(Profile, {
    foreignKey: "userId",
    as: "profile",
  });

  Profile.belongsTo(User, {
    foreignKey: "userId",
    as: "user",
  });
};
