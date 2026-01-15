import { Religion } from "./Religion";
import { Role } from "./Role";

export interface User {
  id: number;
  name: string;
  slug: string;
  email: string;
  password: string;
  avatar: string;
  address: string;
  date_of_birth: Date;
  email_verified_at: Date;
  religion_id: Religion;
  is_active: number;
  roles: Role[];
}
