
"use client";

import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import { Menu, Bell } from "lucide-react";

export default function AdminLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#F5F4EF]">

            <AdminSidebar
                open={sidebarOpen}
                setOpen={setSidebarOpen}
            />

            <div className="min-h-screen lg:pl-[260px]">

                {/* Header */}
                <header className="sticky top-0 z-30 flex h-[75px] items-center justify-between border-b border-[#193D30]/10 bg-white/95 px-5 backdrop-blur-xl sm:px-8">

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="text-[#193D30] lg:hidden"
                        >
                            <Menu size={23} />
                        </button>

                        <div>
                            <p className="text-sm font-semibold text-[#193D30]">
                                Admin Panel
                            </p>
                            <p className="text-xs text-[#77776B]">
                                Manage your website
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <span className="hidden text-sm text-[#77776B] sm:block">
                            Golden Tree Premium
                        </span>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#193D30] text-sm font-semibold text-[#D9BC72]">
                            GT
                        </div>
                    </div>

                </header>

                <main className="p-5 sm:p-8">
                    {children}
                </main>

            </div>
        </div>
    );
}
