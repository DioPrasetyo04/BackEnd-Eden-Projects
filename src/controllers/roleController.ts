import { generateSlug } from "../utility/helpers";
import { RoleRepositories } from "../repositories/RoleRepositories";
import { createRoleSchema, updateRoleSchema } from "../Schema/roleSchema";
import { RoleServices } from "../services/RoleServices";
import { Request, Response } from "express";

const roleRepo = new RoleRepositories();
const roleServices = new RoleServices(roleRepo);

export const getAllRoles = async (req: Request, res: Response) => {
  try {
    const roles = await roleServices.getAll();

    if (!roles || roles.length === 0) {
      return res.status(404).json({
        data: [],
        message: "Data not found",
        status: 404,
      });
    }

    return res.status(200).json({
      data: roles,
      message: "Success Get Data Roles",
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: error,
      status: 500,
    });
  }
};

export const getDetailRole = async (req: Request, res: Response) => {
  const slug = req.params.slug as string;
  try {
    const role = await roleServices.findDetailData(slug);

    if (!role) {
      return res.status(404).json({
        data: null,
        message: "Data not found",
        status: 404,
      });
    }

    return res.status(200).json({
      data: role,
      message: "Success Get Detail Role",
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: error,
      status: 500,
    });
  }
};

export const postDataRoles = async (req: Request, res: Response) => {
  try {
    const parsed = createRoleSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(422).json({
        data: null,
        message: parsed.error.issues.map((issue: any) => issue.message),
        status: 422,
      });
    }

    const role = await roleServices.postData({
      name: parsed.data.name,
      slug: generateSlug(parsed.data.name),
      is_active: parsed.data.is_active ?? 1,
    });

    return res.status(201).json({
      data: role,
      message: "Success Post Data Roles",
      status: 201,
    });
  } catch (error: any) {
    return res.status(500).json({
      data: null,
      message: error,
      status: 500,
    });
  }
};

export const updateDataRoles = async (req: Request, res: Response) => {
  const slug = req.params.slug as string;
  const parsed = updateRoleSchema.safeParse(req.body);

  if (!parsed.success) {
      return res.status(422).json({
        data: null,
        message: parsed.error.issues.map((issue: any) => issue.message),
        status: 422,
      });
  }

  try {
    const findDataRoles = await roleServices.findDetailData(slug);
    
    if (!findDataRoles) {
      return res.status(404).json({
        data: null,
        message: "Data not found",
        status: 404,
      });
    }

    const updateData = await roleServices.updateData(slug, parsed.data);

    return res.status(200).json({
      data: updateData,
      message: "Success Update Data Roles",
      status: 200,
    });
  } catch (error) {
     return res.status(500).json({
        data: null,
        message: error,
        status: 500,
      });
  }
};

export const softDeleteDataRoles = async (req: Request, res: Response) => {
  const slug = req.params.slug as string;
  try {
    const findDataRoles = await roleServices.findDetailData(slug);
    
    if (!findDataRoles) {
      return res.status(404).json({
        data: null,
        message: "Data not found",
        status: 404,
      });
    }

    const softDeleteData = await roleServices.softDeleteData(slug);
    
    if(!softDeleteData) {
       return res.status(500).json({
        data: null,
        message: "Failed to soft delete data",
        status: 500,
      });
    }

    return res.status(200).json({
      data: softDeleteData,
      message: "Success Soft Delete Data Roles",
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: error,
      status: 500,
    });
  }
};

export const updateSoftDeleteDataRoles = async (req: Request, res: Response) => {
  const slug = req.params.slug as string;
  try {
    const findDataRoles = await roleServices.findDetailData(slug);
    
    if (!findDataRoles) {
      return res.status(404).json({
        data: null,
        message: "Data not found",
        status: 404,
      });
    }

    const updateSoftDeleteData = await roleServices.updateSoftDeleteData(slug);
    
    if(!updateSoftDeleteData) {
       return res.status(500).json({
        data: null,
        message: "Failed to update soft delete data",
        status: 500,
      });
    }

    return res.status(200).json({
      data: updateSoftDeleteData,
      message: "Success Restore Data Roles",
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: error,
      status: 500,
    });
  }
};

export const hardDeleteDataRoles = async (req: Request, res: Response) => {
  const slug = req.params.slug as string;
  try {
    const findDataRoles = await roleServices.findDetailData(slug);
    
    if (!findDataRoles) {
      return res.status(404).json({
        data: null,
        message: "Data not found",
        status: 404,
      });
    }

    const hardDeleteData = await roleServices.hardDeleteData(slug);
    
    if(!hardDeleteData) {
       return res.status(500).json({
        data: null,
        message: "Failed to hard delete data",
        status: 500,
      });
    }

    return res.status(200).json({
      data: hardDeleteData,
      message: "Success Hard Delete Data Roles",
      status: 200,
    });
  } catch (error) {
    return res.status(500).json({
      data: null,
      message: error,
      status: 500,
    });
  }
};

