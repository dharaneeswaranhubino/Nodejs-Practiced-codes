import { User } from "../models/User.model.js";
export class UserService {
    async createUser(data) {
        const user = await User.create(data);
        return user;
    }
    async getAllUsers() {
        const allUsers = await User.findAll();
        return allUsers;
    }
    async getUserById(id) {
        const getUserById = await User.findByPk(id);
        return getUserById;
    }
    async getUserByEmail(email) {
        const getUserByEmail = await User.findOne({ where: { email } });
        return getUserByEmail;
    }
    async updateUser(id, data) {
        const updatedUser = await User.findByPk(id);
        if (!updatedUser) {
            return null;
        }
        await updatedUser.update(data);
        return updatedUser;
    }
    async deleteUser(id) {
        const deletedUser = await User.findByPk(id);
        if (!deletedUser) {
            return null;
        }
        ;
        await deletedUser.destroy();
        return deletedUser;
    }
}
export default new UserService;
//# sourceMappingURL=user.service.js.map