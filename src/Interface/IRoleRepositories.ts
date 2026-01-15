import { Role } from "../models/Role";

export interface IRoleRepositories {
  getAll(): Promise<Role[] | null>;
  postData(data: Role): Promise<Role>;
  updateData(slug: string, data: Partial<Role>): Promise<Role | null>;
  softdeleteData(slug: string): Promise<Role | null>;
  updateSoftDeleteData(slug: string): Promise<Role | null>;
  hardDeleteData(slug: string): Promise<boolean | null>;
  findDetailData(slug: string): Promise<Role | null>;
}
