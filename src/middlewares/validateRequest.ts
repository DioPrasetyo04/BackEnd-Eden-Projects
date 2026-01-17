import { Request, Response, NextFunction } from "express"
import z from "zod"

export const validateRequest = (schema: z.ZodSchema) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error) {
            if(error instanceof z.ZodError){
                const errMessages = error.issues.map((err) => err.message);
                return res.status(400).json({
                    status: 400,
                    message: errMessages,
                })
            }
        }
    }
}