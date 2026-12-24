
import { NextResponse } from "next/server";
import {
    PutObjectCommand,
    DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";
import R2 from "@/lib/cloudflare";

const BUCKET_NAME = process.env.R2_BUCKET_NAME;
const PUBLIC_URL = process.env.R2_PUBLIC_URL;

const ALLOWED_FOLDERS = ["products", "categories", "blogs"];

const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function POST(request) {
    try {
        const formData = await request.formData();

        const files = formData.getAll("files");
        const folder = formData.get("folder");

        if (!ALLOWED_FOLDERS.includes(folder)) {
            return NextResponse.json(
                { success: false, message: "Invalid upload folder" },
                { status: 400 }
            );
        }

        if (!files.length) {
            return NextResponse.json(
                { success: false, message: "Please select an image" },
                { status: 400 }
            );
        }

        if (files.length > 10) {
            return NextResponse.json(
                { success: false, message: "Maximum 10 images allowed" },
                { status: 400 }
            );
        }

        const uploadedFiles = [];

        for (const file of files) {
            if (!(file instanceof File)) {
                throw new Error("Invalid file");
            }

            if (!ALLOWED_TYPES.includes(file.type)) {
                throw new Error(`Unsupported image format: ${file.name}`);
            }

            if (file.size > MAX_FILE_SIZE) {
                throw new Error(`${file.name} exceeds 5 MB`);
            }

            const extension = file.type.split("/")[1].replace("jpeg", "jpg");
            const fileName = `${randomUUID()}.${extension}`;
            const key = `${folder}/${fileName}`;

            const buffer = Buffer.from(await file.arrayBuffer());

            await R2.send(
                new PutObjectCommand({
                    Bucket: BUCKET_NAME,
                    Key: key,
                    Body: buffer,
                    ContentType: file.type,
                    CacheControl: "public, max-age=31536000, immutable",
                })
            );

            uploadedFiles.push({
                key,
                url: `${PUBLIC_URL.replace(/\/$/, "")}/${key}`,
                fileName,
            });
        }

        return NextResponse.json({
            success: true,
            message: "Images uploaded successfully",
            files: uploadedFiles,
        });

    } catch (error) {
        console.error("R2 Upload Error:", error);

        return NextResponse.json(
            {
                success: false,
                message: error.message || "Image upload failed",
            },
            { status: 500 }
        );
    }
}
