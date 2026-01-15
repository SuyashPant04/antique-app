import express from "express";

import { getProduct, getAllProducts, createProduct, deleteProduct, updateProduct, getProductBySlug } from "../controllers/product.controller.js";

const router = express.Router();

//Get product
router.get("/all", getProduct); 
//View all products
router.get("/", getAllProducts);
//Create a new product
router.post("/", createProduct);
//Delete a product
router.delete("/:id", deleteProduct);
//Update a product
router.put("/:id", updateProduct);
//Get product by slug
router.get("/:slug", getProductBySlug);

export default router;
