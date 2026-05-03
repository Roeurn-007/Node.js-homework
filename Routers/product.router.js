import express from "express";

import {
    getAllProducts,
    getProductByID,
    createProduct,
    updateProduct,
    deleteProduct
} from "../Controller/ProductController.js";

const productRouter = express.Router();

productRouter.get("/", getAllProducts);
productRouter.get("/:id", getProductByID);
productRouter.post("/", createProduct);
productRouter.put("/:id", updateProduct);
productRouter.delete("/:id", deleteProduct);

export default productRouter;