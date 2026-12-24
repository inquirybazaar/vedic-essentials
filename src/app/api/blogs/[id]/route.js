import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Blog from "@/models/Blogs";
import { getAdmin } from "@/lib/auth";
import { uploadImage, deleteImage } from "@/lib/r2";

// GET SINGLE BLOG
export async function GET(request, { params }) {
    try {
        const { id } = await params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: "Invalid blog ID." },
                { status: 400 }
            );
        }

        await connectDB();

        const blog = await Blog.findById(id).lean();

        if (!blog) {
            return NextResponse.json(
                { success: false, message: "Blog not found." },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            blog,
        });
    } catch (error) {
        console.error("GET BLOG ERROR:", error);

        return NextResponse.json(
            { success: false, message: "Failed to fetch blog." },
            { status: 500 }
        );
    }
}

// UPDATE BLOG
export async function PUT(request, { params }) {
    let uploadedImage = null;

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
                { success: false, message: "Invalid blog ID." },
                { status: 400 }
            );
        }

        await connectDB();

        const blog = await Blog.findById(id);

        if (!blog) {
            return NextResponse.json(
                { success: false, message: "Blog not found." },
                { status: 404 }
            );
        }

        const formData = await request.formData();

        const title = formData.get("title")?.toString().trim();
        const slug = formData.get("slug")?.toString().trim().toLowerCase();
        const content = formData.get("content")?.toString();
        const imageAlt = formData.get("imageAlt")?.toString().trim() || "";
        const metaTitle = formData.get("metaTitle")?.toString().trim() || "";
        const metaDescription = formData.get("metaDescription")?.toString().trim() || "";
        const publishDate = formData.get("publishDate");

        let keywords;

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

        const duplicateBlog = await Blog.findOne({
            slug,
            _id: { $ne: id },
        });

        if (duplicateBlog) {
            return NextResponse.json(
                { success: false, message: "This slug is already being used by another blog." },
                { status: 409 }
            );
        }

        const imageFile = formData.get("image");

        if (
            imageFile &&
            typeof imageFile.arrayBuffer === "function" &&
            imageFile.size > 0
        ) {
            uploadedImage = await uploadImage(imageFile, "vedic-essentials/blogs");
        }

        const oldImageFileId = blog.imageFileId;

        blog.title = title;
        blog.slug = slug;
        blog.content = content;
        blog.imageAlt = imageAlt;
        blog.keywords = keywords
            .map((keyword) => String(keyword).trim())
            .filter(Boolean);
        blog.metaTitle = metaTitle;
        blog.metaDescription = metaDescription;

        if (publishDate) {
            const parsedDate = new Date(publishDate);

            if (Number.isNaN(parsedDate.getTime())) {
                if (uploadedImage?.key) {
                    await deleteImage(uploadedImage.key);
                    uploadedImage = null;
                }

                return NextResponse.json(
                    { success: false, message: "Invalid publish date." },
                    { status: 400 }
                );
            }

            blog.publishDate = parsedDate;
        }

        if (uploadedImage) {
            blog.image = uploadedImage.url;
            blog.imageFileId = uploadedImage.key;
        }

        await blog.save();

        // Delete old image only after the updated blog is saved
        if (uploadedImage && oldImageFileId) {
            try {
                await deleteImage(oldImageFileId);
            } catch (cleanupError) {
                console.error("OLD BLOG IMAGE CLEANUP ERROR:", cleanupError);
            }
        }

        return NextResponse.json({
            success: true,
            message: "Blog updated successfully.",
            blog,
        });
    } catch (error) {
        console.error("UPDATE BLOG ERROR:", error);

        if (uploadedImage?.key) {
            try {
                await deleteImage(uploadedImage.key);
            } catch (cleanupError) {
                console.error("NEW BLOG IMAGE CLEANUP ERROR:", cleanupError);
            }
        }

        return NextResponse.json(
            { success: false, message: error.message || "Failed to update blog." },
            { status: 500 }
        );
    }
}

// DELETE BLOG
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
                { success: false, message: "Invalid blog ID." },
                { status: 400 }
            );
        }

        await connectDB();

        const blog = await Blog.findById(id);

        if (!blog) {
            return NextResponse.json(
                { success: false, message: "Blog not found." },
                { status: 404 }
            );
        }

        await Blog.findByIdAndDelete(id);

        let storageCleanupPending = false;

        if (blog.imageFileId) {
            try {
                await deleteImage(blog.imageFileId);
            } catch (cleanupError) {
                storageCleanupPending = true;
                console.error("BLOG IMAGE DELETE ERROR:", cleanupError);
            }
        }

        return NextResponse.json({
            success: true,
            message: "Blog deleted successfully.",
            storageCleanupPending,
        });
    } catch (error) {
        console.error("DELETE BLOG ERROR:", error);

        return NextResponse.json(
            { success: false, message: "Failed to delete blog." },
            { status: 500 }
        );
    }
}