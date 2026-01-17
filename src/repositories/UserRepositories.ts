import path from "node:path";
import fs from "node:fs";
import { pool } from "../database/database";
import { IUserRepositories } from "../Interface/IUserRepositories";
import { User } from "../models/User";
import { getPublicAvatarURL } from "../utility/helpers";

export class UserRepositories implements IUserRepositories {
    async getAllUsers(): Promise<User[]> {
        const [rows]: any = await pool.query(`SELECT us.id, us.name, us.email, us.avatar, us.address, us.date_of_birth, us.email_verified_at, us.created_at, us.updated_at, us.deleted_at, re.name as religion_name, ro.id as role_id, ro.name as role_name FROM users as us INNER JOIN religions as re ON us.religion_id = re.id INNER JOIN user_roles as ur ON us.id = ur.user_id INNER JOIN roles as ro ON ur.role_id = ro.id WHERE us.deleted_at IS NULL AND us.is_active = 1`);
        
        // convert role to array object
        const usersMap = new Map<number, any>();
        for (const row of rows) {
            const { role_id, role_name, ...userData } = row;
            if (!usersMap.has(row.id)) {
                usersMap.set(row.id, {
                    ...userData,
                    roles: []
                });
            }
            usersMap.get(row.id).roles.push({ id: role_id, name: role_name });
        }

        return Array.from(usersMap.values()) as User[];
    }

    async getUserByEmail(email: string): Promise<User | null> {
        const [rows]: any = await pool.query(`SELECT us.id, us.name, us.email, us.avatar, us.address, us.date_of_birth, us.email_verified_at, us.created_at, us.updated_at, us.deleted_at, re.name as religion_name, ro.id as role_id, ro.name as role_name FROM users as us INNER JOIN religions as re ON us.religion_id = re.id INNER JOIN user_roles as ur ON us.id = ur.user_id INNER JOIN roles as ro ON ur.role_id = ro.id WHERE us.deleted_at IS NULL AND us.is_active = 1 AND us.email = ?`, [email]);

        if(rows.length === 0){
            return null;
        }

        // convert role to array object
        const { role_id, role_name, ...userData } = rows[0];
        const user: any = {
            ...userData,
            roles: rows.map((r: any) => ({ id: r.role_id, name: r.role_name }))
        };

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

    async updateUser(email: string, data: Partial<User>): Promise<User | null> {
        const checkkingUserByEmail = await this.getUserByEmail(email);

        if(!checkkingUserByEmail){
            return null;
        }

        if(data.avatar !== checkkingUserByEmail.avatar && checkkingUserByEmail.avatar){
            const oldPath = path.join("public", "images", "users", "avatars", checkkingUserByEmail.avatar);

            if(fs.existsSync(oldPath)){
                fs.unlinkSync(oldPath);
            }
        }

        const { roles, avatarUrl, ...userData } = data as any;

        if (Object.keys(userData).length > 0) {
            await pool.query(`UPDATE users SET ? WHERE email = ?`, [userData, email]);
        }

        const userId = checkkingUserByEmail.id;

        if(roles){
            await pool.query(`DELETE FROM user_roles WHERE user_id = ?`, [userId])

            for(const roleId of roles){
                await pool.query(`INSERT INTO user_roles (user_id, role_id) values (?, ?)`, [userId, roleId]);
            }
        }

        const updatedDataUser = await this.getUserByEmail(data.email || email);

        return updatedDataUser;
    }

    async softDeleteUser(email: string): Promise<User | null> {
        const checkkingUserByEmail = await this.getUserByEmail(email);

        if(!checkkingUserByEmail){
            return null;
        }

        if(checkkingUserByEmail.deleted_at !== null){
            return null;
        }

        await pool.query(`UPDATE users SET deleted_at = CURRENT_TIMESTAMP WHERE email = ?`, [email]);

        return checkkingUserByEmail;
    }

    async restoreSoftDeleteUser(email: string): Promise<User | null> {

        await pool.query(`UPDATE users SET deleted_at = NULL WHERE email = ?`, [email]);

        const restoreDataUser = await this.getUserByEmail(email);

        if(!restoreDataUser){
            return null;
        }

        return restoreDataUser;
    }

    async hardDeleteUser(email: string): Promise<boolean | null> {
        const checkkingUserByEmail = await this.getUserByEmail(email);

        if(!checkkingUserByEmail){
            return null;
        }
        

        const userId = checkkingUserByEmail.id;

        if(checkkingUserByEmail.roles){
            await pool.query(`DELETE FROM user_roles WHERE user_id = ?`, [userId]);
        }

        if(checkkingUserByEmail.avatar){
            const oldPath = path.join("public", "images", "users", "avatars", checkkingUserByEmail.avatar);

            if(fs.existsSync(oldPath)){
                fs.unlinkSync(oldPath);
            }
        }

        await pool.query(`DELETE FROM users WHERE email = ?`, [email]);

        return true;
    }

    async getAllUsersDeleted(): Promise<User[] | null>{
        const [rows]: any = await pool.query(`SELECT us.id, us.name, us.email, us.avatar, us.address, us.date_of_birth, us.email_verified_at, re.name as religion_name, ro.id as role_id, ro.name as role_name FROM users as us INNER JOIN religions as re ON us.religion_id = re.id INNER JOIN user_roles as ur ON us.id = ur.user_id INNER JOIN roles as ro ON ur.role_id = ro.id WHERE us.deleted_at IS NOT NULL AND us.is_active = 1`);

        if(rows.length === 0){
            return null;
        }

        // convert role to array object
        const usersMap = new Map<number, any>();
        for (const row of rows) {
            const { role_id, role_name, ...userData } = row;
            if (!usersMap.has(row.id)) {
                usersMap.set(row.id, {
                    ...userData,
                    roles: []
                });
            }
            usersMap.get(row.id).roles.push({ id: role_id, name: role_name });
        }

        return Array.from(usersMap.values()) as User[];
    }

    async getAllUsersNotDeletedIsDeleted(): Promise<User[] | null>{
        const [rows]: any = await pool.query(`SELECT us.id, us.name, us.email, us.avatar, us.address, us.date_of_birth, us.email_verified_at, re.name as religion, us.is_active, us.created_at, us.updated_at, us.deleted_at, ro.id as role_id, ro.name as role_name FROM users as us LEFT JOIN religions as re on us.religion_id = re.id LEFT JOIN user_roles as ur on us.id = ur.user_id LEFT JOIN roles as ro on ur.role_id = ro.id WHERE us.deleted_at IS NULL OR us.deleted_at IS NOT NULL AND us.is_active = 1`);

        if(rows.length === 0){
            return null;
        }

        // Mapping data customize
        const usersMap = new Map<number, any>();

        for(const row of rows){
            const {role_id, role_name, ...userData} = row;
            if(!usersMap.has(row.id)){
                usersMap.set(row.id, {
                    ...userData,
                    roles: []
                })
            }
            usersMap.get(row.id).roles.push({id: role_id, name: role_name})
        }

        return Array.from(usersMap.values()) as User[];
    }
}