import { generateSlug } from "../utility/helpers";
import { IRoleRepositories } from "../Interface/IRoleRepositories";
import { Role } from "../models/Role";
import { CreateRoleSchema } from "../Schema/roleSchema";
import { RoleType } from "../Types/RoleType";

export class RoleServices {
  protected roleServices: any;

  constructor(private roleRepositories: IRoleRepositories) {
    this.roleServices = roleRepositories;
  }

  async getAll(): Promise<Role[] | null> {
    return this.roleServices.getAll();
  }

  async postData(data: RoleType): Promise<Role> {
    const { name } = data;
    const slug = generateSlug(name);
    return this.roleServices.postData({
      name,
      slug,
      is_active: data.is_active,
    });
  }

  async updateData(slug: string, data: Partial<Role>): Promise<Role | null> {
    if(data.name) {
      data.slug = generateSlug(data.name);
    }
    return this.roleServices.updateData(slug, data);
  }

  async softDeleteData(slug: string): Promise<boolean | null> {
    return this.roleServices.softdeleteData(slug);
  }

  async updateSoftDeleteData(slug: string): Promise<boolean | null> {
    return this.roleServices.updateSoftDeleteData(slug);
  }

  async hardDeleteData(slug: string): Promise<boolean | null> {
    return this.roleServices.hardDeleteData(slug);
  }

  async findDetailData(slug: string): Promise<Role | null> {
    return this.roleServices.findDetailData(slug);
  }
}
