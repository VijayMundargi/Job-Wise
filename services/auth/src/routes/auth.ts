import express from "express";
import { registerUser } from "../controllers/auth.js";
import uploadFile from "../middleware/multer.js";

const router = express.Router();

router.post("/register", (req, res, next) => {
    uploadFile(req, res, (err) => {
        if (err) {
            console.log("Multer Error:", err);
            return res.status(500).json(err);
        }

        next();
    });
}, registerUser);

export default router;