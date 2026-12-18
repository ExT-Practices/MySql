import express from "express";
import multer from "multer";
import {
    createProduct,
    getProducts,
    updateProduct,
    deleteProduct,
} from "../controllers/productController.js";

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({ storage });

router.post("/create", upload.single("image"), createProduct);
router.get("/", getProducts); 
router.put("/:id", upload.single("image"), updateProduct);
router.delete("/:id", deleteProduct);

export default router;