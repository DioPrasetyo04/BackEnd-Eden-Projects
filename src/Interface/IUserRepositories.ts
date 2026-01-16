import { User } from "../models/User"

export interface IUserRepositories {
    getAllUsers(): Promise<User[]>
    getUserByEmail(email: string): Promise<User | null>
    postUser(data: User): Promise<User>
    // updateUser(email: string, data: Partial<User>): Promise<User>
    // softDeleteUser(email: string): Promise<User | null>
    // updateSoftDeleteUser(email: string): Promise<User | null>
    // hardDeleteUser(email: string): Promise<boolean>
}