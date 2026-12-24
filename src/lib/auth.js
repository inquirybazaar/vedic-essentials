
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const secretKey = new TextEncoder().encode(process.env.JWT_SECRET);

export async function createToken() {
    return await new SignJWT({
        email: process.env.ADMIN_EMAIL,
        role: "admin",
    })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("1d")
        .sign(secretKey);
}

export async function verifyToken(token) {
    try {
        const { payload } = await jwtVerify(token, secretKey);

        if (
            payload.role !== "admin" ||
            payload.email !== process.env.ADMIN_EMAIL
        ) {
            return null;
        }

        return payload;
    } catch {
        return null;
    }
}

export async function getAdmin() {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token")?.value;

    if (!token) return null;

    return await verifyToken(token);
}
