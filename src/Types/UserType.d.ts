export type UserType = {
    id?: number;
    name: string;
    email: string;
    password: string;
    avatar: string;
    address?: string;
    date_of_birth?: string;
    religion_id: number;
    email_verified_at?: string;
    is_active?: number;
    roles?: number[];
    avatarUrl?: string;
}