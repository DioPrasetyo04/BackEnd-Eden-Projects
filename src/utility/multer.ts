import express, { Request, Response } from "express";
import multer, { StorageEngine } from "multer";
import { allowedFileTypesPhoto } from "./merge";
import path from "node:path"
import fs from "node:fs"

export const fileFilter = (req: Request, file: Express.Multer.File, cb: any) => {
    if(file.fieldname === "photo" && !allowedFileTypesPhoto.includes(file.mimetype.split("/")[1])){
        return cb(new Error("Invalid file type"), false);
    }
    
    cb(null, true);
}

export const dynamicStorage = (): StorageEngine => {
    return multer.diskStorage({
        destination(req, file, cb) {
            let uploadPath;

            if(file.fieldname === "photo"){
                uploadPath = path.join("public", "images", "religions", "photos");
            }else{
                return cb(new Error("Invalid fieldname, must be photo"), "");
            }

            if(!fs.existsSync(uploadPath)){
                fs.mkdirSync(uploadPath, { recursive: true });
            }

            cb(null, uploadPath);
        },
        filename: (req, file, cb) => {
            const date = new Date();

            const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;

            const uniqueSuffix = `${formattedDate}-${Math.round(Math.random() * 1e9)}`;

            const fileType = file.mimetype.split("/")[1];

            const filename = `${uniqueSuffix}.${fileType}`;

            cb(null, filename);
        },
    });
};

export const uploadDynamic = multer({ storage: dynamicStorage(), fileFilter });