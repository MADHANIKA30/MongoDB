import mongoose from "mongoose";
import express from "express";
import Product from "../model/Product.js";

const router = express.Router();

// Validate Product ID
function validateProductId(req, res, next) {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ error: "Invalid Product ID" });
    }
    next();
}

// POST - Create Product
router.post("/", async (req, res, next) => {
    try {
        const { name, price, category, stock, availability } = req.body;

        const product = await Product.create({
            name,
            price,
            category,
            stock,
            availability
        });

        res.status(201).json({
            message: "Product created successfully",
            product
        });

    } catch (error) {
        next(error);
    }
});

// GET - Get All Products
router.get("/", async (req, res, next) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        next(error);
    }
});

// GET - Get Product by ID
router.get("/:id", validateProductId, async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.status(200).json(product);

    } catch (error) {
        next(error);
    }
});

// PUT - Update Product by ID
router.put("/:id", validateProductId, async (req, res, next) => {
    try {
        const { name, price, category, stock, availability } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (price !== undefined) updates.price = price;
        if (category !== undefined) updates.category = category;
        if (stock !== undefined) updates.stock = stock;
        if (availability !== undefined) updates.availability = availability;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                error: "No fields provided for update"
            });
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });

    } catch (error) {
        next(error);
    }
});

// DELETE - Delete Product by ID
router.delete("/:id", validateProductId, async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        next(error);
    }
});

export default router;