
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    Layers3,
    FileText,
    LogOut,
    Leaf,
    X,
} from "lucide-react";

const navigation = [
    {
        title: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Products",
        href: "/admin/products",
        icon: Package,
    },
    {
        title: "Categories",
        href: "/admin/categories",
        icon: Layers3,
    },
    {
        title: "Blogs",
        href: "/admin/blogs",
        icon: FileText,
    },
];

export default function AdminSidebar({ open, setOpen }) {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        await fetch("/api/auth/logout", {
            method: "POST",
        });

        router.replace("/admin/login");
        router.refresh();
    };

    return (
        <>
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-white/10 bg-[#193D30] text-white transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {/* Brand */}
                <div className="flex h-[90px] items-center justify-between border-b border-white/10 px-6">
                    <div>
                        <h2 className="font-serif text-2xl">
                            Golden Tree
                        </h2>
                        <span className="text-[10px] uppercase tracking-[0.3em] text-[#D9BC72]">
                            Premium Admin
                        </span>
                    </div>

                    <button
                        onClick={() => setOpen(false)}
                        className="lg:hidden"
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-2 px-4 py-7">
                    <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">
                        Main Menu
                    </p>

                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href ||
                            (item.href !== "/admin/dashboard" &&
                                pathname.startsWith(item.href));

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${active
                                        ? "bg-[#D9BC72] font-semibold text-[#193D30]"
                                        : "text-white/70 hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                <Icon size={19} />
                                {item.title}
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout */}
                <div className="border-t border-white/10 p-4">
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/70 transition hover:bg-red-500/10 hover:text-red-300"
                    >
                        <LogOut size={19} />
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}
