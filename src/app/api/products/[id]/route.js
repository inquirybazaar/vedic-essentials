
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { getAdmin } from "@/lib/auth";
import { uploadImage, deleteImage } from "@/lib/r2";

// GET PRODUCT BY ID
export async function GET(request, { params }) {
    try {
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid product ID." },
                { status: 400 }
            );
        }

        await connectDB();

        const product = await Product.findById(id)
            .populate("category", "name slug")
            .lean();

        if (!product) {
            return NextResponse.json(
                { success: false, message: "Product not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            product,
        });
    } catch (error) {
        console.error("GET PRODUCT ERROR:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch product." },
            { status: 500 }
        );
    }
}

// UPDATE PRODUCT
export async function PUT(request, { params }) {
    const newlyUploadedImages = [];

    try {
        const admin = await getAdmin();

        if (!admin) {
            return NextResponse.json(
                { success: false, message: "Unauthorized access." },
                { status: 401 }
            );
        }

        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid product ID." },
                { status: 400 }
            );
        }

        await connectDB();

        const product = await Product.findById(id);

        if (!product) {
            return NextResponse.json(
                { success: false, message: "Product not found." },
                { status: 404 }
            );
        }

        const formData = await request.formData();

        const name = formData.get("name")?.toString().trim();
        const slug = formData.get("slug")?.toString().trim().toLowerCase();
        const sku = formData.get("sku")?.toString().trim() || "";
        const shortDescription =
            formData.get("shortDescription")?.toString() || "";
        const description = formData.get("description")?.toString() || "";
        const categoryId = formData.get("category")?.toString();

        const metaTitle = formData.get("metaTitle")?.toString() || "";
        const metaDescription =
            formData.get("metaDescription")?.toString() || "";

        const status = formData.get("status")?.toString() || "active";
        const sortOrder = Number(formData.get("sortOrder") || 0);

        let packs;
        let features;
        let specifications;
        let existingImages;

        try {
            packs = JSON.parse(formData.get("packs") || "[]");
            features = JSON.parse(formData.get("features") || "[]");
            specifications = JSON.parse(
                formData.get("specifications") || "[]"
            );
            existingImages = JSON.parse(
                formData.get("existingImages") || "[]"
            );
        } catch {
            return NextResponse.json(
                { success: false, message: "Invalid product data." },
                { status: 400 }
            );
        }

        // Required fields
        if (!name || !slug || !categoryId) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Name, slug and category are required.",
                },
                { status: 400 }
            );
        }

        if (!mongoose.Types.ObjectId.isValid(categoryId)) {
            return NextResponse.json(
                { success: false, message: "Invalid category ID." },
                { status: 400 }
            );
        }

        if (
            !Array.isArray(packs) ||
            packs.length === 0 ||
            !Array.isArray(features) ||
            !Array.isArray(specifications) ||
            !Array.isArray(existingImages)
        ) {
            return NextResponse.json(
                { success: false, message: "Invalid product details." },
                { status: 400 }
            );
        }

        if (!["active", "inactive"].includes(status)) {
            return NextResponse.json(
                { success: false, message: "Invalid product status." },
                { status: 400 }
            );
        }

        if (!Number.isFinite(sortOrder) || sortOrder < 0) {
            return NextResponse.json(
                { success: false, message: "Invalid display order." },
                { status: 400 }
            );
        }

        // Validate packs
        const allowedUnits = ["g", "kg", "ml", "l", "pcs"];

        for (const pack of packs) {
            if (
                typeof pack.packName !== "string" ||
                !pack.packName.trim() ||
                !Number.isFinite(Number(pack.weight)) ||
                Number(pack.weight) <= 0 ||
                !allowedUnits.includes(pack.unit) ||
                !Number.isFinite(Number(pack.price)) ||
                Number(pack.price) < 0 ||
                (pack.mrp !== undefined &&
                    (!Number.isFinite(Number(pack.mrp)) ||
                        Number(pack.mrp) < 0)) ||
                (pack.status &&
                    !["active", "inactive"].includes(pack.status))
            ) {
                return NextResponse.json(
                    { success: false, message: "Invalid pack details." },
                    { status: 400 }
                );
            }
        }

        // Validate features and specifications
        if (
            !features.every((item) => typeof item === "string") ||
            !specifications.every(
                (item) =>
                    item &&
                    typeof item.name === "string" &&
                    typeof item.value === "string"
            )
        ) {
            return NextResponse.json(
                { success: false, message: "Invalid product features or specifications." },
                { status: 400 }
            );
        }

        // Validate category
        const category = await Category.findById(categoryId);

        if (!category) {
            return NextResponse.json(
                { success: false, message: "Selected category not found." },
                { status: 404 }
            );
        }

        // Check duplicate slug, excluding current product
        const duplicate = await Product.findOne({
            slug,
            _id: { $ne: id },
        });

        if (duplicate) {
            return NextResponse.json(
                { success: false, message: "This product slug already exists." },
                { status: 409 }
            );
        }

        // Only retain images that belong to this product
        const currentImages = product.images.map((image) => ({
            url: image.url,
            key: image.key,
            alt: image.alt || "",
        }));

        const currentImageKeys = new Set(
            currentImages.map((image) => image.key)
        );

        const safeExistingImages = existingImages.filter(
            (image) =>
                image &&
                typeof image.key === "string" &&
                currentImageKeys.has(image.key)
        );

        const retainedImages = safeExistingImages.map((image) => {
            const original = currentImages.find(
                (item) => item.key === image.key
            );

            return original;
        });

        const newImageFiles = formData.getAll("images").filter(
            (file) =>
                file &&
                typeof file.arrayBuffer === "function" &&
                file.size > 0
        );

        if (retainedImages.length + newImageFiles.length > 10) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Maximum 10 product images are allowed.",
                },
                { status: 400 }
            );
        }

        // Upload newly selected images
        for (const file of newImageFiles) {
            const uploaded = await uploadImage(file, "vedic-essentials/products");

            newlyUploadedImages.push({
                url: uploaded.url,
                key: uploaded.key,
                alt: file.name || name,
            });
        }

        const updatedImages = [
            ...retainedImages,
            ...newlyUploadedImages,
        ];

        // Update product
        product.name = name;
        product.slug = slug;
        product.sku = sku;
        product.shortDescription = shortDescription;
        product.description = description;
        product.category = categoryId;

        product.packs = packs.map((pack) => ({
            packName: pack.packName.trim(),
            weight: Number(pack.weight),
            unit: pack.unit,
            sku: pack.sku || "",
            price: Number(pack.price),
            mrp: Number(pack.mrp || 0),
            stock: pack.stock !== false,
            status: pack.status || "active",
        }));

        product.features = features
            .map((item) => item.trim())
            .filter(Boolean);

        product.specifications = specifications
            .map((item) => ({
                name: item.name.trim(),
                value: item.value.trim(),
            }))
            .filter((item) => item.name && item.value);

        product.images = updatedImages;
        product.metaTitle = metaTitle;
        product.metaDescription = metaDescription;
        product.status = status;
        product.sortOrder = sortOrder;

        await product.save();

        // Delete removed images only after database update succeeds
        const retainedKeys = new Set(
            retainedImages.map((image) => image.key)
        );

        const removedImages = currentImages.filter(
            (image) => !retainedKeys.has(image.key)
        );

        await Promise.allSettled(
            removedImages.map((image) => deleteImage(image.key))
        );

        return NextResponse.json({
            success: true,
            message: "Product updated successfully.",
            product,
        });
    } catch (error) {
        console.error("UPDATE PRODUCT ERROR:", error);

        // Clean up new uploads if the database update failed
        await Promise.allSettled(
            newlyUploadedImages.map((image) => deleteImage(image.key))
        );

        if (error.code === 11000) {
            return NextResponse.json(
                { success: false, message: "Product slug already exists." },
                { status: 409 }
            );
        }

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to update product.",
            },
            { status: 500 }
        );
    }
}

// DELETE PRODUCT
export async function DELETE(request, { params }) {
    try {
        const admin = await getAdmin();

        if (!admin) {
            return NextResponse.json(
                { success: false, message: "Unauthorized access." },
                { status: 401 }
            );
        }

        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid product ID." },
                { status: 400 }
            );
        }

        await connectDB();

        const product = await Product.findById(id);

        if (!product) {
            return NextResponse.json(
                { success: false, message: "Product not found." },
                { status: 404 }
            );
        }

        const imageKeys = product.images
            .map((image) => image.key)
            .filter(Boolean);

        await Product.findByIdAndDelete(id);

        // Delete associated R2 images after database deletion
        const cleanupResults = await Promise.allSettled(
            imageKeys.map((key) => deleteImage(key))
        );

        const failedCleanupCount = cleanupResults.filter(
            (result) => result.status === "rejected"
        ).length;

        return NextResponse.json({
            success: true,
            message:
                failedCleanupCount > 0
                    ? "Product deleted. Some image files require storage cleanup."
                    : "Product deleted successfully.",
            storageCleanupPending: failedCleanupCount > 0,
        });
    } catch (error) {
        console.error("DELETE PRODUCT ERROR:", error);

        return NextResponse.json(
            { success: false, message: "Failed to delete product." },
            { status: 500 }
        );
    }
}
