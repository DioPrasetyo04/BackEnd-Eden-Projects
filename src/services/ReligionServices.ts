import { generateSlug } from "../utility/helpers";
import { IReligionRepositories } from "../Interface/IReligionRepositories";
import { Religion } from "../models/Religion";

export class ReligionServices {
  protected religionRepository: IReligionRepositories;

  constructor(religionRepository: IReligionRepositories) {
    this.religionRepository = religionRepository;
  }

  async getAll(): Promise<Religion[] | null> {
    return this.religionRepository.getAll();
  }

  async postData(data: { name: string; is_active: number; photo: string }): Promise<Religion> {
    const { name, is_active, photo } = data;
    const slug = generateSlug(name);
    
    return this.religionRepository.postData({
      name,
      is_active,
      slug,
      photo,
    });
  }

  async updateData(slug: string, data: Partial<Religion>): Promise<Religion | null> {
    if (data.name) {
      data.slug = generateSlug(data.name);
    }
    return this.religionRepository.updateData(slug, data);
  }

  async softDeleteData(slug: string): Promise<Religion | null> {
    return this.religionRepository.softdeleteData(slug);
  }

  async updateSoftDeleteData(slug: string): Promise<Religion | null> {
    return this.religionRepository.updateSoftDeleteData(slug);
  }

  async hardDeleteData(slug: string): Promise<boolean | null> {
    return this.religionRepository.hardDeleteData(slug);
  }

  async findDetailData(slug: string): Promise<Religion | null> {
    return this.religionRepository.findDetailData(slug);
  }
}
