
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    LockKeyhole,
    Mail,
    Eye,
    EyeOff,
    ArrowRight,
    Leaf,
} from "lucide-react";

export default function AdminLogin() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            router.replace("/admin/dashboard");
            router.refresh();

        } catch (error) {
            setError(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#193D30] px-5 py-10">

            <div className="w-full max-w-[460px]">

                {/* Brand */}
                <div className="mb-5 flex items-center justify-center">
                    <img src="/logo-1.webp" alt="logo" className="h-30 w-auto" />
                </div>

                {/* Login Card */}
                <div className="rounded-2xl border border-white/10 bg-[#FAF9F5] p-7 shadow-2xl sm:p-10">

                    <div className="mb-8">
                        <h2 className="font-serif text-3xl text-[#193D30]">
                            Welcome Back
                        </h2>

                        <p className="mt-2 text-sm text-[#77776B]">
                            Sign in to manage your website.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#193D30]">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A4863B]"
                                />

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                    autoComplete="username"
                                    className="h-13 w-full rounded-lg border border-[#193D30]/15 bg-white pl-12 pr-4 text-sm text-[#193D30] outline-none transition focus:border-[#A4863B] focus:ring-2 focus:ring-[#A4863B]/10"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-[#193D30]">
                                Password
                            </label>

                            <div className="relative">
                                <LockKeyhole
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A4863B]"
                                />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                    autoComplete="current-password"
                                    className="h-13 w-full rounded-lg border border-[#193D30]/15 bg-white pl-12 pr-12 text-sm text-[#193D30] outline-none transition focus:border-[#A4863B] focus:ring-2 focus:ring-[#A4863B]/10"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#77776B] hover:text-[#193D30]"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="group flex h-13 w-full items-center justify-center gap-3 rounded-lg bg-[#193D30] px-5 text-sm font-semibold text-white transition hover:bg-[#28513F] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Signing In..." : "Sign In"}

                            {!loading && (
                                <ArrowRight
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            )}
                        </button>

                    </form>
                </div>

                <p className="mt-7 text-center text-xs text-white/40">
                    © {new Date().getFullYear()} Golden Tree Premium. All rights reserved.
                </p>

            </div>
        </main>
    );
}
