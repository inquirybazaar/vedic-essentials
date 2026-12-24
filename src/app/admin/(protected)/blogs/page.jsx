
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    FileText,
    CalendarDays,
    RefreshCw,
    Eye,
} from "lucide-react";
import { toast } from "react-hot-toast";

export default function BlogsPage() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    const fetchBlogs = async () => {
        try {
            setLoading(true);

            const response = await fetch("/api/blogs");
            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to fetch blogs");
            }

            setBlogs(data.blogs || []);
        } catch (error) {
            toast.error(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const filteredBlogs = useMemo(() => {
        return blogs.filter((blog) =>
            blog.title?.toLowerCase().includes(search.toLowerCase()) ||
            blog.slug?.toLowerCase().includes(search.toLowerCase())
        );
    }, [blogs, search]);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this blog?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(id);

            const response = await fetch(`/api/blogs/${id}`, {
                method: "DELETE",
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to delete blog");
            }

            setBlogs((prev) => prev.filter((blog) => blog._id !== id));

            toast.success("Blog deleted successfully");

            if (data.storageCleanupPending) {
                toast.warning(
                    "Blog deleted, but its image could not be removed from storage."
                );
            }
        } catch (error) {
            toast.error(error.message || "Failed to delete blog");
        } finally {
            setDeletingId(null);
        }
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const publishedCount = blogs.filter(
        (blog) => new Date(blog.publishDate) <= new Date()
    ).length;

    const upcomingCount = blogs.filter(
        (blog) => new Date(blog.publishDate) > new Date()
    ).length;

    return (
        <div className="space-y-7">

            {/* HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A4863B]">
                        Content Management
                    </p>

                    <h1 className="mt-2 text-2xl font-semibold text-[#193D30]">
                        Blogs
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage your website articles and SEO content.
                    </p>
                </div>

                <Link
                    href="/admin/blogs/add"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#193D30] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#244f3e]"
                >
                    <Plus size={18} />
                    Add New Blog
                </Link>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Total Blogs</p>
                            <h2 className="mt-2 text-2xl font-semibold text-[#193D30]">
                                {blogs.length}
                            </h2>
                        </div>

                        <div className="rounded-xl bg-[#193D30]/10 p-3 text-[#193D30]">
                            <FileText size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Published / Past Date</p>
                            <h2 className="mt-2 text-2xl font-semibold text-green-700">
                                {publishedCount}
                            </h2>
                        </div>

                        <div className="rounded-xl bg-green-50 p-3 text-green-700">
                            <Eye size={22} />
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Upcoming</p>
                            <h2 className="mt-2 text-2xl font-semibold text-amber-600">
                                {upcomingCount}
                            </h2>
                        </div>

                        <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                            <CalendarDays size={22} />
                        </div>
                    </div>
                </div>

            </div>

            {/* BLOG TABLE */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                {/* SEARCH */}
                <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="relative w-full sm:max-w-sm">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Search blogs..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#A4863B]"
                        />
                    </div>

                    <button
                        onClick={fetchBlogs}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-600 transition hover:bg-gray-50"
                    >
                        <RefreshCw size={16} />
                        Refresh
                    </button>
                </div>

                {/* TABLE */}
                <div className="overflow-x-auto">

                    <table className="w-full min-w-[800px] text-left">

                        <thead className="bg-[#FAF9F5]">
                            <tr>
                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Blog
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Slug
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Publish Date
                                </th>

                                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Status
                                </th>

                                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Actions
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">

                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-5 py-14 text-center text-sm text-gray-500">
                                        Loading blogs...
                                    </td>
                                </tr>
                            ) : filteredBlogs.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-5 py-14 text-center">
                                        <FileText className="mx-auto mb-3 text-gray-300" size={32} />

                                        <p className="text-sm font-medium text-gray-600">
                                            No blogs found
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            Add a new blog to get started.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                filteredBlogs.map((blog) => {
                                    const isUpcoming =
                                        new Date(blog.publishDate) > new Date();

                                    return (
                                        <tr key={blog._id} className="transition hover:bg-gray-50/70">

                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-3">

                                                    <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                                        {blog.image ? (
                                                            <img
                                                                src={blog.image}
                                                                alt={blog.imageAlt || blog.title}
                                                                className="h-full w-full"
                                                            />
                                                        ) : (
                                                            <div className="flex h-full items-center justify-center text-gray-400">
                                                                <FileText size={20} />
                                                            </div>
                                                        )}
                                                    </div>

                                                    <div className="max-w-xs">
                                                        <p className="line-clamp-2 text-sm font-semibold text-gray-800">
                                                            {blog.title}
                                                        </p>

                                                        <p className="mt-1 text-xs text-gray-400">
                                                            {formatDate(blog.createdAt)}
                                                        </p>
                                                    </div>

                                                </div>
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="max-w-[180px] truncate text-sm text-gray-500">
                                                    /{blog.slug}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4 text-sm text-gray-600">
                                                {formatDate(blog.publishDate)}
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${isUpcoming
                                                        ? "bg-amber-50 text-amber-700"
                                                        : "bg-green-50 text-green-700"
                                                        }`}
                                                >
                                                    {isUpcoming ? "Scheduled" : "Published"}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex items-center justify-end gap-2">

                                                    <Link
                                                        href={`/admin/blogs/${blog._id}`}
                                                        title="Edit blog"
                                                        className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:border-[#A4863B] hover:text-[#A4863B]"
                                                    >
                                                        <Pencil size={16} />
                                                    </Link>

                                                    <button
                                                        onClick={() => handleDelete(blog._id)}
                                                        disabled={deletingId === blog._id}
                                                        title="Delete blog"
                                                        className="rounded-lg border border-gray-200 p-2 text-red-500 transition hover:border-red-200 hover:bg-red-50 disabled:opacity-50"
                                                    >
                                                        {deletingId === blog._id ? (
                                                            <RefreshCw size={16} className="animate-spin" />
                                                        ) : (
                                                            <Trash2 size={16} />
                                                        )}
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    );
                                })
                            )}

                        </tbody>
                    </table>
                </div>

                {/* FOOTER */}
                {!loading && (
                    <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
                        Showing {filteredBlogs.length} of {blogs.length} blogs
                    </div>
                )}

            </div>
        </div>
    );
}
