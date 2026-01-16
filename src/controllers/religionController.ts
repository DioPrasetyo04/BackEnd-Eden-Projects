import { Request, Response } from "express";
import { ReligionRepositories } from "../repositories/ReligionRepositories";
import { ReligionServices } from "../services/ReligionServices";
import { createReligionSchema, updateReligionSchema } from "../Schema/religionSchema";
import fs from "fs";
import path from "path";
import { generateSlug } from "../utility/helpers";

const religionRepository = new ReligionRepositories();
const religionService = new ReligionServices(religionRepository);

export const getAllReligions = async (req: Request, res: Response): Promise<any> => {
  try {
    const religions = await religionService.getAll();
    if (!religions) {
      return res.json({ status: 404, data: [],message: "Religions not found" });
    }
    return res.json({ status: 200, message: "Religions fetched successfully", data: religions });
  } catch (error) {
    return res.json({status: 500, message: "Internal server error", data: error });
  }
};

export const createReligion = async (req: Request, res: Response): Promise<any> => {
  try {
    const validData = createReligionSchema.safeParse(req.body);
    if (!validData.success) {
      return res.json({ status: 400, message: validData.error.issues });
    }

    if (!req.file) {
      return res.json({ status: 400, message: "Photo is required" });
    }

    const { name, is_active } = validData.data;
    const photo = req.file.filename;

    const newReligion = await religionService.postData({
      name,
      is_active: validData.data.is_active ?? 1,
      slug: generateSlug(name),
      photo,
    });

    return res.json({
      status: 201,
      message: "Religion created successfully",
      data: newReligion,
    });
  } catch (error) {
    if (req.file) {
        fs.unlinkSync(req.file.path); 
    }
    console.error(error);
    return res.json({status: 500, message: "Internal server error", data: error });
  }
};

export const findDetailReligion = async (req: Request, res: Response): Promise<any> => {
  try {
    const slug = req.params.slug as string;
    const religion = await religionService.findDetailData(slug);
    
    if (!religion) {
      return res.json({ status: 404, message: "Religion not found" });
    }

    return res.json({ status: 200, message: "Religion fetched successfully", data: religion });
  } catch (error) {
    return res.json({ status: 500, message: "Internal server error", data: error });
  }
};

export const updateReligion = async (req: Request, res: Response): Promise<any> => {
  try {
    const slug = req.params.slug as string;
    
    const validData = updateReligionSchema.safeParse(req.body);
     if (!validData.success) {
      return res.status(400).json({ message: validData.error.issues });
    }

    const religion = await religionService.findDetailData(slug);
    if (!religion) {
      return res.json({ status: 404, message: "Religion not found" });
    }

    let photo = religion.photo;
    if (req.file) {
        const oldPath = path.join("public", "images", "religions", "photos", photo);
        if(fs.existsSync(oldPath)){
            fs.unlinkSync(oldPath);
        }
        photo = req.file.filename;
    }
    
    const updatedData = {
        ...validData.data,
        photo,
    };

    const updatedReligion = await religionService.updateData(slug, updatedData);

    return res.json({
        status: 200,
        message: "Religion updated successfully",
        data: updatedReligion
    });

  } catch (error) {
     if (req.file) fs.unlinkSync(req.file.path);
    return res.json({ status: 500, message: "Internal server error", data: error });
  }
};

export const softDeleteReligion = async (req: Request, res: Response): Promise<any> => {
  try {
    const slug = req.params.slug as string;
    const findReligion = await religionService.findDetailData(slug);
    if (!findReligion) return res.json({ status: 404, message: "Religion not found" });
    
    const result = await religionService.softDeleteData(slug);
    
    return res.json({ status: 200, message: "Religion soft deleted", data: result });
  } catch (error) {
    return res.json({ status: 500, message: "Internal server error", data: error });
  }
};

export const restoreReligion = async (req: Request, res: Response): Promise<any> => {
    try {
      const slug = req.params.slug as string;
      const findReligion = await religionService.findDetailData(slug);
      if (!findReligion) return res.json({ status: 404, message: "Religion not found" });
      
      const result = await religionService.updateSoftDeleteData(slug);
      
      return res.json({ status: 200, message: "Religion restored", data: result });
    } catch (error) {
      return res.json({ status: 500, message: "Internal server error", data: error });
    }
  };

export const hardDeleteReligion = async (req: Request, res: Response): Promise<any> => {
    try {
      const slug = req.params.slug as string;
      const findReligion = await religionService.findDetailData(slug);
      if (!findReligion) return res.json({ status: 404, message: "Religion not found" });

      if(findReligion.photo !== null){
        const oldPath = path.join("public", "images", "religions", "photos", findReligion.photo);
        if(fs.existsSync(oldPath)){
            fs.unlinkSync(oldPath);
        }
      }

      await religionService.hardDeleteData(slug);
      
      return res.json({ status: 200, message: "Religion permanently deleted" });
    } catch (error) {
      return res.json({ status: 500, message: "Internal server error", data: error });
    }
  };
