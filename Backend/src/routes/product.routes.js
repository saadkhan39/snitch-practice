import express from "express";
import { authenticateSeller } from "../middleware/auth.middleware.js";
import { createProductValidator } from "../validator/product.validator.js";
import multer from "multer";
import { createProduct ,getSellerProducts ,getAllProducts,  getProductDetails} from "../controllers/product.controller.js";

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

const router = express.Router();

router.post(
    "/",
    authenticateSeller,
    upload.array("images", 7),
    createProductValidator,
    createProduct
);

router.get("/seller",authenticateSeller, getSellerProducts);

router.get("/",getAllProducts)

router.get("/detail/:id",getProductDetails)

export default router;