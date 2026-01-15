import { Religion } from "../models/Religion";

export interface IReligionRepositories {
  getAll(): Promise<Religion[] | null>;
  postData(data: { name: string; slug: string; is_active: number; photo: string }): Promise<Religion>;
  updateData(slug: string, data: Partial<Religion>): Promise<Religion | null>;
  softdeleteData(slug: string): Promise<Religion | null>;
  updateSoftDeleteData(slug: string): Promise<Religion | null>;
  hardDeleteData(slug: string): Promise<boolean | null>;
  findDetailData(slug: string): Promise<Religion | null>;
}
