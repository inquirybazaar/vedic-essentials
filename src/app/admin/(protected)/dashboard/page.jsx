
import Link from "next/link";
import {
    Package,
    Layers3,
    FileText,
    ArrowUpRight,
    Plus,
} from "lucide-react";

import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";
import Blog from "@/models/Blogs";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
    let stats = [
        {
            title: "Total Products",
            value: 0,
            description: "Products in your catalogue",
            icon: Package,
            href: "/admin/products",
        },
        {
            title: "Total Categories",
            value: 0,
            description: "Product categories",
            icon: Layers3,
            href: "/admin/categories",
        },
        {
            title: "Total Blogs",
            value: 0,
            description: "Published and draft blogs",
            icon: FileText,
            href: "/admin/blogs",
        },
    ];

    try {
        await connectDB();

        const [productCount, categoryCount, blogCount] =
            await Promise.all([
                Product.countDocuments(),
                Category.countDocuments(),
                Blog.countDocuments(),
            ]);

        stats = [
            {
                ...stats[0],
                value: productCount,
            },
            {
                ...stats[1],
                value: categoryCount,
            },
            {
                ...stats[2],
                value: blogCount,
            },
        ];
    } catch (error) {
        console.error("DASHBOARD STATS ERROR:", error);
    }

    return (
        <div className="mx-auto max-w-[1400px]">

            {/* Heading */}
            <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A4863B]">
                        Overview
                    </p>

                    <h1 className="font-serif text-3xl text-[#193D30] sm:text-4xl">
                        Dashboard
                    </h1>

                    <p className="mt-2 text-sm text-[#77776B]">
                        Welcome to your Golden Tree Premium admin panel.
                    </p>
                </div>

                <Link
                    href="/admin/products/add"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#193D30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#28513F]"
                >
                    <Plus size={18} />
                    Add Product
                </Link>
            </div>

            {/* Statistics */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <Link
                            key={stat.title}
                            href={stat.href}
                            className="group rounded-xl border border-[#193D30]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#193D30]/5 text-[#193D30]">
                                    <Icon size={23} />
                                </div>

                                <ArrowUpRight
                                    size={19}
                                    className="text-[#A4863B] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </div>

                            <h3 className="mt-7 text-sm font-medium text-[#77776B]">
                                {stat.title}
                            </h3>

                            <p className="mt-2 font-serif text-4xl text-[#193D30]">
                                {stat.value.toLocaleString("en-IN")}
                            </p>

                            <p className="mt-2 text-xs text-[#77776B]">
                                {stat.description}
                            </p>
                        </Link>
                    );
                })}
            </div>

            {/* Quick Actions */}
            <div className="mt-9 rounded-xl border border-[#193D30]/10 bg-white p-6 sm:p-8">
                <h2 className="font-serif text-2xl text-[#193D30]">
                    Quick Actions
                </h2>

                <p className="mt-2 text-sm text-[#77776B]">
                    Manage your website content from here.
                </p>

                <div className="mt-7 grid gap-4 md:grid-cols-3">

                    <QuickAction
                        title="Add New Product"
                        description="Add dates and product details."
                        href="/admin/products/add"
                    />

                    <QuickAction
                        title="Manage Categories"
                        description="Create and organise categories."
                        href="/admin/categories"
                    />

                    <QuickAction
                        title="Write New Blog"
                        description="Publish articles and updates."
                        href="/admin/blogs/add"
                    />

                </div>
            </div>

        </div>
    );
}

function QuickAction({ title, description, href }) {
    return (
        <Link
            href={href}
            className="rounded-lg border border-[#193D30]/10 p-5 transition hover:border-[#A4863B] hover:bg-[#FAF9F5]"
        >
            <h3 className="font-semibold text-[#193D30]">
                {title}
            </h3>

            <p className="mt-2 text-sm text-[#77776B]">
                {description}
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#A4863B]">
                Manage
                <ArrowUpRight size={15} />
            </span>
        </Link>
    );
}
