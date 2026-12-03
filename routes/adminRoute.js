import mongoose from "mongoose";
import express from "express";
import Admin from "../model/Admin.js";

const router = express.Router();

// Validate Admin ID
function validateAdminId(req, res, next) {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ error: "Invalid Admin ID" });
    }
    next();
}

// POST - Create Admin
router.post("/", async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const admin = await Admin.create({ name, email, password });

        res.status(201).json({
            message: "Admin created successfully",
            admin: {
                _id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });

    } catch (error) {
        next(error);
    }
});

// GET - Get All Admins
router.get("/", async (req, res, next) => {
    try {
        const admins = await Admin.find().select("-password");

        res.status(200).json(admins);

    } catch (error) {
        next(error);
    }
});

// GET - Get Admin by ID
router.get("/:id", validateAdminId, async (req, res, next) => {
    try {
        const admin = await Admin.findById(req.params.id).select("-password");

        if (!admin) {
            return res.status(404).json({ error: "Admin not found" });
        }

        res.status(200).json(admin);

    } catch (error) {
        next(error);
    }
});

// PUT - Update Admin by ID
router.put("/:id", validateAdminId, async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (email !== undefined) updates.email = email;
        if (password !== undefined) updates.password = password;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                error: "No fields provided for update"
            });
        }

        const admin = await Admin.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!admin) {
            return res.status(404).json({ error: "Admin not found" });
        }

        res.status(200).json({
            message: "Admin updated successfully",
            admin
        });

    } catch (error) {
        next(error);
    }
});

// DELETE - Delete Admin by ID
router.delete("/:id", validateAdminId, async (req, res, next) => {
    try {
        const admin = await Admin.findByIdAndDelete(req.params.id);

        if (!admin) {
            return res.status(404).json({ error: "Admin not found" });
        }

        res.status(200).json({
            message: "Admin deleted successfully"
        });

    } catch (error) {
        next(error);
    }
});

export default router;