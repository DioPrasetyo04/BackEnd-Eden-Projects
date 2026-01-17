import fs from "node:fs";
import { User } from "../models/User";
import { UserRepositories } from "../repositories/UserRepositories";
import { createUserSchema, updateUserSchema } from "../Schema/userSchema";
import { UserService } from "../services/UserService";
import express, { Request, Response } from "express";

const userRepositories = new UserRepositories();
const userService = new UserService(userRepositories);

export const getAllUsers = async (req: Request, res: Response): Promise<Response<User[]>> => {
    try {
        const users = await userService.getAllUser();
        if (!users || users.length === 0) {
            return res.json({ status: 404, data: [], message: "Users not found" });
        }
        return res.json({ status: 200, message: "Users fetched successfully", data: users });
    } catch (error) {
        return res.json({ status: 500, message: "Internal server error", data: error });
    }
};

export const getAllUsersDeleted = async (req: Request, res: Response): Promise<Response<User[]>> => {
    try {
        const users = await userService.getAllUserDeleted();
        if (!users || users.length === 0) {
            return res.json({ status: 404, data: [], message: "Users not found" });
        }
        return res.json({ status: 200, message: "Users fetched successfully", data: users });
    } catch (error) {
        return res.json({ status: 500, message: "Internal server error", data: error });
    }
};

export const getUserByEmail = async (req: Request, res: Response): Promise<Response<User>> => {
    const email = req.params.email as string;
    try {
        const user = await userService.findUserByEmail(email) as User;
        if (!user) {
            return res.json({ status: 404, data: [], message: "User not found" });
        }
        return res.json({ status: 200, message: "User fetched successfully", data: user });
    } catch (error) {
        return res.json({ status: 500, message: "Internal server error", data: error });
    }
};

export const postUser = async (req: Request, res: Response): Promise<Response<User>> => {
    try {
        const validData = createUserSchema.safeParse(req.body);
        if (!validData.success) {
            return res.json({ status: 400, message: validData.error.issues });
        }

        if(!req.file){
            return res.json({ status: 400, message: "Avatar is required type (png, jpg, jpeg, webp)" });
        }

        const user = await userService.postUser({
            ...validData.data,
            avatar: req.file.filename,
        });

        return res.json({
            status: 201,
            message: "User created successfully",
            data: user,
        })
    } catch (error) {
        if (req.file){
            fs.unlinkSync(req.file.path)
        };
        return res.json({ status: 500, message: "Internal server error", data: error });
    }
}

export const updateUser = async (req: Request, res: Response): Promise<Response<User>> => {
    const email = req.params.email as string;
    try {
        const validData = updateUserSchema.safeParse(req.body);
        if (!validData.success) {
            return res.json({ status: 400, message: validData.error.issues.map((issue) => issue.message) });
        }

        const updateData = {
            ...validData.data,
            ...(req.file ? { avatar: req.file.filename } : {})
        };
        
        const user = await userService.updateUser(email, updateData as any);
        if (!user) {
            return res.json({ status: 404, data: [], message: "User not found" });
        }
        return res.json({ status: 200, message: "User updated successfully", data: user });
    } catch (error) {
        if (req.file) {
            fs.unlinkSync(req.file.path);
        }
        return res.json({ status: 500, message: "Internal server error", data: error });
    }
}

export const softDeleteUser = async (req: Request, res: Response): Promise<Response<User>> => {
    const email = req.params.email as string;
    try {

        const getUser = await userService.findUserByEmail(email);

        if (!getUser) {
            return res.json({ status: 404, message: "User not found" });
        }

        if(getUser.deleted_at){
            return res.json({ status: 400, message: "User already deleted" });
        }

        await userService.softDeleteUser(email);
        return res.json({ status: 200, message: "User deleted successfully", data: getUser });
    } catch (error) {
        return res.json({ status: 500, message: "Internal server error", data: error });
    }
}

export const restoreSoftDeleteUser = async (req: Request, res: Response): Promise<Response<User>> => {
    const email = req.params.email as string;
    try {
        await userService.restoreSoftDeleteUser(email);

        const getUser = await userService.findUserByEmail(email);

        if (!getUser) {
            return res.json({ status: 404, message: "User not found" });
        }
        return res.json({ status: 200, message: "User restored successfully", data: getUser });
    } catch (error) {
        return res.json({ status: 500, message: "Internal server error", data: error });
    }
}

export const hardDeleteUser = async (req: Request, res: Response): Promise<Response<User>> => {
    const email = req.params.email as string;
    try {
        await userService.hardDeleteUser(email);

        return res.json({ status: 200, message: "User deleted successfully" });
    } catch (error) {
        return res.json({ status: 500, message: "Internal server error", data: error });
    }
}


export const getAllUsersNotDeletedIsDeleted = async (req: Request, res: Response): Promise<Response<User[] | null>> => {
    try {
        const users = await userService.getAllUsersNotDeletedIsDeleted();
        if (!users || users.length === 0) {
            return res.json({ status: 404, data: [], message: "Users not found" });
        }
        return res.json({ status: 200, message: "Users fetched successfully", data: users });
    } catch (error) {
        return res.json({ status: 500, message: "Internal server error", data: error });
    }
};