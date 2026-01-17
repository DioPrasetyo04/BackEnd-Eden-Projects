import { IUserRepositories } from "../Interface/IUserRepositories";
import { User } from "../models/User";
import { UserType } from "../Types/UserType";

export class UserService {
  protected $userServices: any;

  constructor(private userRepositories: IUserRepositories) {
    this.$userServices = userRepositories;
  }

  async getAllUser(): Promise<User[] | null> {
    return this.$userServices.getAllUsers();
  }

  async getAllUserDeleted(): Promise<User[] | null> {
    return this.$userServices.getAllUsersDeleted();
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.$userServices.getUserByEmail(email);
  }

  async postUser(data: UserType): Promise<User> {
    return this.$userServices.postUser({
      ...data,
      is_active: data.is_active ?? 1,
      email_verified_at: data.email_verified_at ?? null,
    });
  }

  async updateUser(email: string, data: Partial<User>): Promise<User | null> {
    return this.$userServices.updateUser(email, data);
  }

  async softDeleteUser(email: string): Promise<User | null> {
    return this.$userServices.softDeleteUser(email);
  }

  async restoreSoftDeleteUser(email: string): Promise<User | null> {
    return this.$userServices.restoreSoftDeleteUser(email);
  }

  async hardDeleteUser(email: string): Promise<boolean | null> {
    return this.$userServices.hardDeleteUser(email);
  }

  async getAllUsersNotDeletedIsDeleted(): Promise<User[] | null> {
    return this.$userServices.getAllUsersNotDeletedIsDeleted();
  }
}
