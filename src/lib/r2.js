
import R2 from "@/lib/cloudflare";
import {
    PutObjectCommand,
    DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { randomUUID } from "crypto";

const BUCKET_NAME = process.env.R2_BUCKET_NAME;
const PUBLIC_URL = process.env.R2_PUBLIC_URL;

const ALLOWED_TYPES = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

// Upload image to Cloudflare R2
export async function uploadImage(file, folder) {
    try {
        const allowedFolders = ["vedic-essentials/products", "vedic-essentials/categories", "vedic-essentials/blogs"];

        if (!allowedFolders.includes(folder)) {
            throw new Error("Invalid upload folder");
        }

        if (!file || typeof file.arrayBuffer !== "function") {
            throw new Error("Invalid image file");
        }

        if (!ALLOWED_TYPES.includes(file.type)) {
            throw new Error("Only JPG, PNG, WEBP and AVIF images are allowed");
        }

        if (file.size > MAX_FILE_SIZE) {
            throw new Error("Image size must be less than 5MB");
        }

        const extensionMap = {
            "image/jpeg": "jpg",
            "image/png": "png",
            "image/webp": "webp",
            "image/avif": "avif",
        };

        const fileName = `${randomUUID()}.${extensionMap[file.type]}`;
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

        return {
            url: `${PUBLIC_URL.replace(/\/$/, "")}/${key}`,
            key,
        };

    } catch (error) {
        console.error("R2 Upload Error:", error);
        throw error;
    }
}


// Delete image from Cloudflare R2
export async function deleteImage(key) {
    try {
        await R2.send(
            new DeleteObjectCommand({
                Bucket: BUCKET_NAME,
                Key: key,
            })
        );

        return true;

    } catch (error) {
        console.error("R2 Delete Error:", error);
        throw error;
    }
}
