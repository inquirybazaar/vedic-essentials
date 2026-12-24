
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import { getAdmin } from "@/lib/auth";
import { uploadImage, deleteImage } from "@/lib/r2";

export async function GET(request, { params }) {
    try {
        const { id } = await params;

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid category ID." },
                { status: 400 }
            );
        }

        await connectDB();

        const category = await Category.findById(id).lean();

        if (!category) {
            return NextResponse.json(
                { success: false, message: "Category not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            category,
        });
    } catch (error) {
        console.error("GET CATEGORY ERROR:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch category." },
            { status: 500 }
        );
    }
}

export async function PUT(request, { params }) {
    let newImage = null;

    try {
        const admin = await getAdmin();

        if (!admin) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { id } = await params;

        if (!mongoose.isValidObjectId(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid category ID" },
                { status: 400 }
            );
        }

        const formData = await request.formData();

        const name = formData.get("name")?.trim();
        const slug = formData.get("slug")?.trim().toLowerCase();
        const description = formData.get("description") || "";
        const metaTitle = formData.get("metaTitle") || "";
        const metaDescription = formData.get("metaDescription") || "";
        const status = formData.get("status") || "active";
        const image = formData.get("image");

        if (!name || !slug) {
            return NextResponse.json(
                { success: false, message: "Name and slug are required" },
                { status: 400 }
            );
        }

        await connectDB();

        const category = await Category.findById(id);

        if (!category) {
            return NextResponse.json(
                { success: false, message: "Category not found" },
                { status: 404 }
            );
        }

        const duplicate = await Category.findOne({
            _id: { $ne: id },
            $or: [{ name }, { slug }],
        });

        if (duplicate) {
            return NextResponse.json(
                { success: false, message: "Category name or slug already exists" },
                { status: 409 }
            );
        }

        if (image && image.size > 0) {
            newImage = await uploadImage(image, "vedic-essentials/categories");
        }

        const oldImageKey = category.image?.key;

        category.name = name;
        category.slug = slug;
        category.description = description;
        category.metaTitle = metaTitle;
        category.metaDescription = metaDescription;
        category.status = status;

        if (newImage) {
            category.image = newImage;
        }

        await category.save();

        // Delete previous image after successful DB update
        if (newImage && oldImageKey) {
            try {
                await deleteImage(oldImageKey);
            } catch (cleanupError) {
                console.error("Old image deletion failed:", cleanupError);
            }
        }

        return NextResponse.json({
            success: true,
            message: "Category updated successfully",
            category,
        });

    } catch (error) {
        if (newImage?.key) {
            try {
                await deleteImage(newImage.key);
            } catch (cleanupError) {
                console.error("New image cleanup failed:", cleanupError);
            }
        }

        console.error("Update Category Error:", error);

        return NextResponse.json(
            { success: false, message: error.message || "Failed to update category" },
            { status: 500 }
        );
    }
}

export async function DELETE(request, { params }) {
    try {
        const admin = await getAdmin();

        if (!admin) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
            );
        }

        const { id } = await params;

        if (!mongoose.isValidObjectId(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid category ID" },
                { status: 400 }
            );
        }

        await connectDB();

        const category = await Category.findById(id);

        if (!category) {
            return NextResponse.json(
                { success: false, message: "Category not found" },
                { status: 404 }
            );
        }

        await Category.findByIdAndDelete(id);

        if (category.image?.key) {
            try {
                await deleteImage(category.image.key);
            } catch (cleanupError) {
                console.error("R2 image deletion failed:", cleanupError);
            }
        }

        return NextResponse.json({
            success: true,
            message: "Category deleted successfully",
        });

    } catch (error) {
        console.error("Delete Category Error:", error);

        return NextResponse.json(
            { success: false, message: "Failed to delete category" },
            { status: 500 }
        );
    }
}