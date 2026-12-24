
import { NextResponse } from "next/server";
import mongoose from "mongoose";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { getAdmin } from "@/lib/auth";
import { uploadImage, deleteImage } from "@/lib/r2";

// GET ALL PRODUCTS
export async function GET() {
    try {
        await connectDB();

        const products = await Product.find()
            .populate("category", "name slug")
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json({
            success: true,
            products,
        });
    } catch (error) {
        console.error("GET PRODUCTS ERROR:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch products.",
            },
            { status: 500 }
        );
    }
}

// CREATE PRODUCT
export async function POST(request) {
    const uploadedImages = [];

    try {
        // Admin Authentication
        const admin = await getAdmin();

        if (!admin) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized access.",
                },
                { status: 401 }
            );
        }

        const formData = await request.formData();

        // Basic Information
        const name = formData.get("name")?.toString().trim();
        const slug = formData.get("slug")?.toString().trim().toLowerCase();
        const sku = formData.get("sku")?.toString().trim() || "";
        const shortDescription =
            formData.get("shortDescription")?.toString() || "";
        const description = formData.get("description")?.toString() || "";

        // Category
        const categoryId = formData.get("category")?.toString();

        // Product Details
        const metaTitle = formData.get("metaTitle")?.toString() || "";
        const metaDescription =
            formData.get("metaDescription")?.toString() || "";

        const status = formData.get("status")?.toString() || "active";
        const sortOrder = Number(formData.get("sortOrder") || 0);

        // Parse JSON Fields
        let packs;
        let features;
        let specifications;

        try {
            packs = JSON.parse(formData.get("packs") || "[]");
            features = JSON.parse(formData.get("features") || "[]");
            specifications = JSON.parse(
                formData.get("specifications") || "[]"
            );
        } catch {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid packs, features or specifications data.",
                },
                { status: 400 }
            );
        }

        // Validation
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
                {
                    success: false,
                    message: "Invalid category ID.",
                },
                { status: 400 }
            );
        }

        if (!Array.isArray(packs) || packs.length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Add at least one product pack.",
                },
                { status: 400 }
            );
        }

        if (!Array.isArray(features) || !Array.isArray(specifications)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid product details.",
                },
                { status: 400 }
            );
        }

        if (!["active", "inactive"].includes(status)) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid product status.",
                },
                { status: 400 }
            );
        }

        if (!Number.isFinite(sortOrder) || sortOrder < 0) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid sort order.",
                },
                { status: 400 }
            );
        }

        // Validate Packs
        const allowedUnits = ["g", "kg", "ml", "l", "pcs"];

        for (const pack of packs) {
            if (
                !pack.packName?.trim() ||
                !Number.isFinite(Number(pack.weight)) ||
                Number(pack.weight) <= 0 ||
                !allowedUnits.includes(pack.unit) ||
                !Number.isFinite(Number(pack.price)) ||
                Number(pack.price) < 0 ||
                (pack.mrp !== undefined &&
                    (!Number.isFinite(Number(pack.mrp)) || Number(pack.mrp) < 0))
            ) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "One or more product packs have invalid details.",
                    },
                    { status: 400 }
                );
            }

            if (
                pack.status &&
                !["active", "inactive"].includes(pack.status)
            ) {
                return NextResponse.json(
                    {
                        success: false,
                        message: "Invalid pack status.",
                    },
                    { status: 400 }
                );
            }
        }

        await connectDB();

        // Check Category
        const category = await Category.findById(categoryId);

        if (!category) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Selected category not found.",
                },
                { status: 404 }
            );
        }

        // Check Duplicate Slug
        const existingProduct = await Product.findOne({ slug });

        if (existingProduct) {
            return NextResponse.json(
                {
                    success: false,
                    message: "A product with this slug already exists.",
                },
                { status: 409 }
            );
        }

        // Get Multiple Images
        const imageFiles = formData.getAll("images").filter(
            (file) =>
                file &&
                typeof file.arrayBuffer === "function" &&
                file.size > 0
        );

        if (imageFiles.length > 10) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Maximum 10 product images are allowed.",
                },
                { status: 400 }
            );
        }

        // Upload Images to Cloudflare R2
        for (const file of imageFiles) {
            const uploaded = await uploadImage(file, "vedic-essentials/products");

            uploadedImages.push(uploaded);
        }

        // Create Product
        const product = await Product.create({
            name,
            slug,
            sku,
            shortDescription,
            description,

            packs: packs.map((pack) => ({
                packName: pack.packName.trim(),
                weight: Number(pack.weight),
                unit: pack.unit,
                sku: pack.sku || "",
                price: Number(pack.price),
                mrp: Number(pack.mrp || 0),
                stock: pack.stock !== false,
                status: pack.status || "active",
            })),

            images: uploadedImages.map((image, index) => ({
                url: image.url,
                key: image.key,
                alt: imageFiles[index].name || name,
            })),

            category: categoryId,
            features,
            specifications,
            metaTitle,
            metaDescription,
            status,
            sortOrder,
        });

        return NextResponse.json(
            {
                success: true,
                message: "Product created successfully.",
                product,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("CREATE PRODUCT ERROR:", error);

        // Remove uploaded R2 images if product creation fails
        await Promise.allSettled(
            uploadedImages.map((image) => deleteImage(image.key))
        );

        if (error.code === 11000) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Product slug or SKU already exists.",
                },
                { status: 409 }
            );
        }

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Failed to create product.",
            },
            { status: 500 }
        );
    }
}
