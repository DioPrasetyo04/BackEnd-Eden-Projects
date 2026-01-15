import { pool } from "../database/database";
import { IRoleRepositories } from "../Interface/IRoleRepositories";
import { Role } from "../models/Role";

export class RoleRepositories implements IRoleRepositories {
  async getAll(): Promise<Role[] | null> {
    const [rows] = await pool.query(`SELECT * FROM roles WHERE deleted_at IS NULL`);
    return rows as Role[];
  }

  async postData(data: {
    name: string;
    slug: string;
    is_active: number;
  }): Promise<Role> {
    const [result]: any = await pool.query(
      `INSERT INTO roles (name, slug, is_active) values (?, ?, ?)`,
      [data.name, data.slug, data.is_active]
    );

    return {
      id: result.insertId,
      name: data.name,
      slug: data.slug,
      is_active: data.is_active !== undefined ? data.is_active : 1,
    };
  }

  async updateData(slug: string, data: Partial<Role>): Promise<Role | null> {
    await pool.query(`UPDATE roles SET ? WHERE slug = ?`, [data, slug]);
    
    const newSlug = data.slug || slug;

    const updatedRole = await this.findDetailData(newSlug);

    if (!updatedRole) {
      return null;
    }
    
    return updatedRole;
  }

  async softdeleteData(slug: string): Promise<Role | null> {
    const findDataRoles = await this.findDetailData(slug);

    if (!findDataRoles) {
      return null;
    }

    await pool.query(`UPDATE roles SET deleted_at = CURRENT_TIMESTAMP WHERE slug = ? `, [slug]);
    
    return{
      id: findDataRoles.id,
      name: findDataRoles.name,
      slug: findDataRoles.slug,
      is_active: findDataRoles.is_active,
      deleted_at: findDataRoles.deleted_at,
    };
  }

  async updateSoftDeleteData(slug: string): Promise<Role | null> {

    const findDataRoles = await this.findDetailData(slug);

    if (!findDataRoles) {
      return null;
    }


    await pool.query(`UPDATE roles SET deleted_at = NULL WHERE slug = ? `, [slug]);

    return{
      id: findDataRoles.id,
      name: findDataRoles.name,
      slug: findDataRoles.slug,
      is_active: findDataRoles.is_active,
      deleted_at: findDataRoles.deleted_at,
    }
  }

  async hardDeleteData(slug: string): Promise<boolean | null> {
    const [result]: any = await pool.query(`DELETE FROM roles WHERE slug = ? `, [slug]);
    return result;
  }

  async findDetailData(slug: string): Promise<Role | null> {
    const [rows]: any = await pool.query(`SELECT * FROM roles WHERE slug = ?`, [
      slug,
    ]);

    if(rows.length === 0) return null;

    const row = rows[0];

    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      is_active: row.is_active,
    };
  }
}
