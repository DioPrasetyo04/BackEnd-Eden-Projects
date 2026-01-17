import { User } from "../models/User";

export interface IUserRepositories {
  getAllUsers(): Promise<User[]>;
  getAllUsersDeleted(): Promise<User[] | null>;
  getAllUsersNotDeletedIsDeleted(): Promise<User[] | null>;
  // getAllUsersActive(): Promise<User[] | null>;
  // getAllUsersInactive(): Promise<User[] | null>;
  // getAllUsersInActiveIsActive(): Promise<User[]>;
  // getAllUsersVerified(): Promise<User[] | null>;
  // getAllUsersUnverified(): Promise<User[] | null>;
  // getAllUsersUnVerifiedIsVerified(): Promise<User[]>;
  getUserByEmail(email: string): Promise<User | null>;
  postUser(data: User): Promise<User>;
  updateUser(email: string, data: Partial<User>): Promise<User | null>;
  softDeleteUser(email: string): Promise<User | null>;
  restoreSoftDeleteUser(email: string): Promise<User | null>;
  hardDeleteUser(email: string): Promise<boolean | null>;
}
