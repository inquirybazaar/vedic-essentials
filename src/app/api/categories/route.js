
import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import { getAdmin } from "@/lib/auth";
import { uploadImage } from "@/lib/r2";

export async function GET() {
    try {
        await connectDB();

        const categories = await Category.find().sort({
            createdAt: -1,
        });

        return NextResponse.json({
            success: true,
            categories,
        });

    } catch (error) {
        console.error("Fetch Categories Error:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch categories" },
            { status: 500 }
        );
    }
}

export async function POST(request) {
    let uploadedImage = null;

    try {
        const admin = await getAdmin();

        if (!admin) {
            return NextResponse.json(
                { success: false, message: "Unauthorized" },
                { status: 401 }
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

        const existing = await Category.findOne({
            $or: [{ name }, { slug }],
        });

        if (existing) {
            return NextResponse.json(
                { success: false, message: "Category already exists" },
                { status: 409 }
            );
        }

        if (image && image.size > 0) {
            uploadedImage = await uploadImage(image, "vedic-essentials/categories");
        }

        const category = await Category.create({
            name,
            slug,
            description,
            metaTitle,
            metaDescription,
            status,
            image: uploadedImage || { url: "", key: "" },
        });

        return NextResponse.json(
            {
                success: true,
                message: "Category created successfully",
                category,
            },
            { status: 201 }
        );

    } catch (error) {
        // Clean up R2 image if MongoDB save fails
        if (uploadedImage?.key) {
            try {
                const { deleteImage } = await import("@/lib/r2");
                await deleteImage(uploadedImage.key);
            } catch (cleanupError) {
                console.error("Image cleanup failed:", cleanupError);
            }
        }

        console.error("Create Category Error:", error);

        return NextResponse.json(
            { success: false, message: error.message || "Failed to create category" },
            { status: 500 }
        );
    }
}
