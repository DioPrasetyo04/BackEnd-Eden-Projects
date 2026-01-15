export interface Religion {
  id?: number;
  name: string;
  slug: string;
  photo: string;
  is_active: number;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date | null;
  // virtuals
  photoUrl?: string;
}
