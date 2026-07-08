import type { Request, Response } from "express";
import type { AuthRequest } from "../middleware/authMiddelware.js";

export class uploadController {
    async uploadProfilePicture(req: Request, res: Response) {
        try {
            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "No file uploaded",
                });
            }

            //File path to access it
            const filePath = `uploads/profile/${req.file.filename}`

            return res.status(200).json({
                success: true,
                message: "Profile Picture uploaded successfully",
                data: {
                    filename: req.file.filename,
                    path: filePath,
                    size: req.file.size,
                    mimetype: req.file.mimetype,
                },
            });
        } catch (error: any) {
            return res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }
}