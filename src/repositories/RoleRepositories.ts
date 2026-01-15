import { pool } from "../database/database";
import { IRoleRepositories } from "../Interface/IRoleRepositories";
import { Role } from "../models/Role";

export class RoleRepositories implements IRoleRepositories {
  async getAll(): Promise<Role[] | null> {
    const [rows] = await pool.query(`SELECT * FROM roles LIMIT 10`);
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

  async deleteData(slug: string): Promise<boolean | null> {
    const [result]: any = await pool.query(`DELETE FROM roles WHERE slug = ?`, [slug]);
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
