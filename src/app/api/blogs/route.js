import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Blog from "@/models/Blogs";
import { getAdmin } from "@/lib/auth";
import { uploadImage } from "@/lib/r2";

// GET ALL BLOGS
export async function GET() {
    try {
        await connectDB();

        const blogs = await Blog.find()
            .sort({ publishDate: -1 })
            .lean();

        return NextResponse.json({
            success: true,
            blogs,
        });
    } catch (error) {
        console.error("GET BLOGS ERROR:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch blogs." },
            { status: 500 }
        );
    }
}

// ADD BLOG
export async function POST(request) {
    let uploadedImage = null;

    try {
        const admin = await getAdmin();

        if (!admin) {
            return NextResponse.json(
                { success: false, message: "Unauthorized access." },
                { status: 401 }
            );
        }

        await connectDB();

        const formData = await request.formData();

        const title = formData.get("title")?.toString().trim();
        const slug = formData.get("slug")?.toString().trim().toLowerCase();
        const content = formData.get("content")?.toString();
        const imageAlt = formData.get("imageAlt")?.toString().trim() || "";
        const metaTitle = formData.get("metaTitle")?.toString().trim() || "";
        const metaDescription = formData.get("metaDescription")?.toString().trim() || "";
        const publishDate = formData.get("publishDate");

        let keywords = [];

        try {
            keywords = JSON.parse(formData.get("keywords") || "[]");
        } catch {
            return NextResponse.json(
                { success: false, message: "Invalid keywords format." },
                { status: 400 }
            );
        }

        if (!title || !slug || !content) {
            return NextResponse.json(
                { success: false, message: "Title, slug and content are required." },
                { status: 400 }
            );
        }

        if (!Array.isArray(keywords)) {
            return NextResponse.json(
                { success: false, message: "Keywords must be an array." },
                { status: 400 }
            );
        }

        const existingBlog = await Blog.findOne({ slug });

        if (existingBlog) {
            return NextResponse.json(
                { success: false, message: "A blog with this slug already exists." },
                { status: 409 }
            );
        }

        const imageFile = formData.get("image");

        if (imageFile && typeof imageFile.arrayBuffer === "function" && imageFile.size > 0) {
            uploadedImage = await uploadImage(imageFile, "vedic-essentials/blogs");
        }

        const blog = await Blog.create({
            title,
            slug,
            content,
            image: uploadedImage?.url || "",
            imageFileId: uploadedImage?.key || "",
            imageAlt,
            keywords: keywords
                .map((keyword) => String(keyword).trim())
                .filter(Boolean),
            metaTitle,
            metaDescription,
            publishDate: publishDate ? new Date(publishDate) : new Date(),
        });

        return NextResponse.json(
            {
                success: true,
                message: "Blog created successfully.",
                blog,
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("CREATE BLOG ERROR:", error);

        // Clean up uploaded image if blog creation fails
        if (uploadedImage?.key) {
            try {
                const { deleteImage } = await import("@/lib/r2");
                await deleteImage(uploadedImage.key);
            } catch (cleanupError) {
                console.error("R2 IMAGE CLEANUP ERROR:", cleanupError);
            }
        }

        return NextResponse.json(
            { success: false, message: error.message || "Failed to create blog." },
            { status: 500 }
        );
    }
}