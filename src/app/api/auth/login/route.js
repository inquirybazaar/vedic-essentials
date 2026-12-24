
import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { createToken } from "@/lib/auth";

function secureCompare(a, b) {
    const first = Buffer.from(a);
    const second = Buffer.from(b);

    return (
        first.length === second.length &&
        timingSafeEqual(first, second)
    );
}

export async function POST(request) {
    try {
        const { email, password } = await request.json();

        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        if (!adminEmail || !adminPassword) {
            return NextResponse.json(
                { success: false, message: "Admin credentials not configured" },
                { status: 500 }
            );
        }

        const validEmail =
            typeof email === "string" &&
            secureCompare(email.trim().toLowerCase(), adminEmail.toLowerCase());

        const validPassword =
            typeof password === "string" &&
            secureCompare(password, adminPassword);

        if (!validEmail || !validPassword) {
            return NextResponse.json(
                { success: false, message: "Invalid email or password" },
                { status: 401 }
            );
        }

        const token = await createToken();

        const response = NextResponse.json({
            success: true,
            message: "Login successful",
        });

        response.cookies.set("admin_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        });

        return response;

    } catch (error) {
        console.error("Login error:", error);

        return NextResponse.json(
            { success: false, message: "Login failed" },
            { status: 500 }
        );
    }
}
