import { pool } from "../database/database";
import { IReligionRepositories } from "../Interface/IReligionRepositories";
import { Religion } from "../models/Religion";
import { getPublicPhotoURL } from "../utility/helpers";

export class ReligionRepositories implements IReligionRepositories {
  async getAll(): Promise<Religion[] | null> {
    const [rows]: any = await pool.query(
      `SELECT * FROM religions WHERE deleted_at IS NULL`
    );

    if (rows.length === 0) return null;

    // Apply "Virtual" logic
    return rows.map((row: Religion) => ({
      ...row,
      photoUrl: row.photo ? getPublicPhotoURL("photo", row.photo) : null,
    }));
  }

  async postData(data: {
    name: string;
    slug: string;
    photo: string;
    is_active: number;
  }): Promise<Religion> {
    const [result]: any = await pool.query(
      `INSERT INTO religions (name, slug, photo, is_active) values (?, ?, ?, ?)`,
      [data.name, data.slug, data.photo, data.is_active]
    );

    return {
      id: result.insertId,
      name: data.name,
      slug: data.slug,
      photo: data.photo,
      photoUrl: getPublicPhotoURL("photo", data.photo),
      is_active: data.is_active !== undefined ? data.is_active : 1,
    };
  }

  async updateData(
    slug: string,
    data: Partial<Religion>
  ): Promise<Religion | null> {
    await pool.query(`UPDATE religions SET ? WHERE slug = ?`, [data, slug]);
    const updatedReligion = await this.findDetailData(data.slug || slug);
    return updatedReligion;
  }

  async softdeleteData(slug: string): Promise<Religion | null> {
    await pool.query(
      `UPDATE religions SET deleted_at = CURRENT_TIMESTAMP WHERE slug = ?`,
      [slug]
    );
    return this.findDetailData(slug);
  }

  async updateSoftDeleteData(slug: string): Promise<Religion | null> {
    await pool.query(`UPDATE religions SET deleted_at = NULL WHERE slug = ?`, [
      slug,
    ]);
    return this.findDetailData(slug);
  }

  async hardDeleteData(slug: string): Promise<boolean | null> {
    const [result]: any = await pool.query(
      `DELETE FROM religions WHERE slug = ?`,
      [slug]
    );
    return result;
  }

  async findDetailData(slug: string): Promise<Religion | null> {
    const [rows]: any = await pool.query(
      `SELECT * FROM religions WHERE slug = ?`,
      [slug]
    );

    if (rows.length === 0) return null;

    const row = rows[0];
    return {
      ...row,
      photoUrl: row.photo ? getPublicPhotoURL("photo", row.photo) : null,
    };
  }
}
