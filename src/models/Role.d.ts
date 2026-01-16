export interface Role {
  id?: number;
  name: string;
  slug: string;
  is_active: number;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;

  user?: User[];
}
