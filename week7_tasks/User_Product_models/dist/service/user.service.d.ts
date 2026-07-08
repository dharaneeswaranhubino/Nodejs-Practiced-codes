import { User } from "../models/User.model.js";
type CreateUserData = {
    name: string;
    email: string;
    phone: string;
};
type UpdateUserData = Partial<CreateUserData>;
export declare class UserService {
    createUser(data: CreateUserData): Promise<User>;
    getAllUsers(): Promise<User[]>;
    getUserById(id: number): Promise<User | null>;
    getUserByEmail(email: string): Promise<User | null>;
    updateUser(id: number, data: UpdateUserData): Promise<User | null>;
    deleteUser(id: number): Promise<User | null>;
}
declare const _default: UserService;
export default _default;
//# sourceMappingURL=user.service.d.ts.map