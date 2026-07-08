import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";
export class User extends Model {
}
User.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING(15),
        allowNull: false
    }
}, {
    sequelize,
    tableName: "user_details",
    timestamps: true
});
//# sourceMappingURL=User.model.js.map