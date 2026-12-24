
import { NextResponse } from "next/server";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import R2 from "@/lib/cloudflare";

export async function DELETE(request) {
    try {
        const { key } = await request.json();

        if (
            typeof key !== "string" ||
            !/^(products|categories|blogs)\/[a-zA-Z0-9._-]+$/.test(key)
        ) {
            return NextResponse.json(
                { success: false, message: "Invalid image key" },
                { status: 400 }
            );
        }

        await R2.send(
            new DeleteObjectCommand({
                Bucket: process.env.R2_BUCKET_NAME,
                Key: key,
            })
        );

        return NextResponse.json({
            success: true,
            message: "Image deleted successfully",
        });

    } catch (error) {
        console.error("R2 Delete Error:", error);

        return NextResponse.json(
            { success: false, message: "Image deletion failed" },
            { status: 500 }
        );
    }
}
