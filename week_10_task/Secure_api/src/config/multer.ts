import multer from "multer";
import path from "node:path";
import fs from "fs";

//Create upload folder if not exists
const uploadDir = "uploads/Profiles";
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

//Where and how to save the file
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        //filename: userId_timestamp.ext example:1_1234567890.jpg
        const uniqueName = `${Date.now()}_${file.originalname}`;
        cb(null, uniqueName);
    },
});

//One allow image files
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

    if (allowedTypes.includes(file.mimetype)) {     //mime = Multipurpose Internet Mail Extensions
        cb(null, true); //accept
    } else {
        cb(new Error("Only jpeg,png,jpg,webp files are allowed")); //reject
    }
};

export const upload = multer({    // this also act like anext() used to send the err to the error hanler middleware.
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024, //max size 2mb
    }
})