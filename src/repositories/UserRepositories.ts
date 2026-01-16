import { pool } from "../database/database";
import { IUserRepositories } from "../Interface/IUserRepositories";
import { User } from "../models/User";
import { getPublicAvatarURL } from "../utility/helpers";

export class UserRepositories implements IUserRepositories {
    async getAllUsers(): Promise<User[]> {
        const [users]: any = await pool.query(`SELECT us.id, us.name, us.email, us.avatar, us.address, us.date_of_birth, us.email_verified_at, re.id as religion_id, re.slug as religion_slug, re.name as religion_name, ro.id as role_id, ro.name as role_name, ro.slug as role_slug FROM users as us INNER JOIN religions as re ON us.religion_id = re.id INNER JOIN user_roles as ur ON us.id = ur.user_id INNER JOIN roles as ro ON ur.role_id = ro.id WHERE us.deleted_at IS NULL`);
        return users as User[];
    }

    async getUserByEmail(email: string): Promise<User | null> {
        const [user]: any = await pool.query(`SELECT us.id, us.name, us.email, us.avatar, us.address, us.date_of_birth, us.email_verified_at, re.id as religion_id, re.slug as religion_slug, re.name as religion_name, ro.id as role_id, ro.name as role_name, ro.slug as role_slug FROM users as us INNER JOIN religions as re ON us.religion_id = re.id INNER JOIN user_roles as ur ON us.id = ur.user_id INNER JOIN roles as ro ON ur.role_id = ro.id WHERE us.deleted_at IS NULL AND us.email = ?`, [email]);
        if(user.length === 0){
            return null;
        }

        return user as User;
    }

    async postUser(data: User & {roles: number[]}): Promise<User> {
        const [userResult]: any = await pool.query(`INSERT INTO users (name, email, password, avatar, address, date_of_birth, email_verified_at, religion_id, is_active) values (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [data.name, data.email, data.password, data.avatar, data.address, data.date_of_birth, data.email_verified_at, data.religion_id, data.is_active]);
        
        const userId = userResult.insertId;

        for(const roleId of data.roles){
            await pool.query(`INSERT INTO user_roles (user_id, role_id) values (?, ?)`, [userId, roleId]);
        }

        const [roles]: any = await pool.query(`SELECT id, name, slug from roles WHERE id IN (?)`, [data.roles]);

        return {
           ...data,
           id: userId,
           roles,
           avatarUrl: data.avatar ? getPublicAvatarURL("avatar", data.avatar) : "",
        };
    }
}