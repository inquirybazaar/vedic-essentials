
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    FolderOpen,
    LoaderCircle,
    RefreshCw,
    ImageIcon,
} from "lucide-react";

export default function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");

    const fetchCategories = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch("/api/categories", {
                cache: "no-store",
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to fetch categories.");
            }

            setCategories(Array.isArray(result.categories) ? result.categories : []);
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    const filteredCategories = useMemo(() => {
        return categories.filter((category) => {
            const matchesSearch =
                category.name?.toLowerCase().includes(search.toLowerCase()) ||
                category.slug?.toLowerCase().includes(search.toLowerCase());

            const matchesStatus =
                status === "all" || category.status === status;

            return matchesSearch && matchesStatus;
        });
    }, [categories, search, status]);

    const handleDelete = async (category) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${category.name}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(category._id);
            setError("");

            const response = await fetch(`/api/categories/${category._id}`, {
                method: "DELETE",
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to delete category.");
            }

            setCategories((prev) =>
                prev.filter((item) => item._id !== category._id)
            );
        } catch (err) {
            setError(err.message || "Unable to delete category.");
        } finally {
            setDeletingId(null);
        }
    };

    const activeCount = categories.filter(
        (item) => item.status === "active"
    ).length;

    const inactiveCount = categories.filter(
        (item) => item.status === "inactive"
    ).length;

    return (
        <div className="min-h-screen">
            <div className="mx-auto max-w-7xl">

                {/* Page Header */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                            <span>Dashboard</span>
                            <span>/</span>
                            <span className="text-[#193D30]">Categories</span>
                        </div>

                        <h1 className="text-2xl font-semibold tracking-tight text-[#193D30] md:text-3xl">
                            Categories
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Manage your product categories and their details.
                        </p>
                    </div>

                    <Link
                        href="/admin/categories/add"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#193D30] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#245441]"
                    >
                        <Plus size={18} />
                        Add Category
                    </Link>
                </div>

                {/* Summary Cards */}
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-500">Total Categories</p>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193D30]/10 text-[#193D30]">
                                <FolderOpen size={19} />
                            </div>
                        </div>
                        <h2 className="mt-3 text-2xl font-semibold text-gray-900">
                            {categories.length}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-gray-500">Active Categories</p>
                        <h2 className="mt-3 text-2xl font-semibold text-green-700">
                            {activeCount}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-gray-500">Inactive Categories</p>
                        <h2 className="mt-3 text-2xl font-semibold text-gray-500">
                            {inactiveCount}
                        </h2>
                    </div>
                </div>

                {/* Main Table */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                    {/* Filters */}
                    <div className="flex flex-col gap-3 border-b border-gray-100 p-4 md:flex-row md:items-center md:justify-between md:p-5">
                        <div className="relative w-full md:max-w-sm">
                            <Search
                                size={18}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search categories..."
                                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#A4863B] focus:ring-2 focus:ring-[#A4863B]/10"
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#A4863B] md:flex-none"
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>

                            <button
                                type="button"
                                onClick={fetchCategories}
                                disabled={loading}
                                title="Refresh categories"
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                            >
                                <RefreshCw
                                    size={17}
                                    className={loading ? "animate-spin" : ""}
                                />
                            </button>
                        </div>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="m-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    {/* Loading */}
                    {loading ? (
                        <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-gray-500">
                            <LoaderCircle size={28} className="animate-spin text-[#193D30]" />
                            <p className="text-sm">Loading categories...</p>
                        </div>
                    ) : filteredCategories.length === 0 ? (
                        <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
                            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#193D30]/10 text-[#193D30]">
                                <FolderOpen size={25} />
                            </div>
                            <h3 className="font-semibold text-gray-800">
                                {categories.length === 0
                                    ? "No categories added yet"
                                    : "No matching categories"}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {categories.length === 0
                                    ? "Create your first category to get started."
                                    : "Try changing your search or status filter."}
                            </p>
                            {categories.length === 0 && (
                                <Link
                                    href="/admin/categories/add"
                                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#193D30] px-4 py-2.5 text-sm text-white hover:bg-[#245441]"
                                >
                                    <Plus size={16} />
                                    Add Category
                                </Link>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left">
                                    <thead className="bg-[#FAF9F5]">
                                        <tr className="text-xs uppercase tracking-wider text-gray-500">
                                            <th className="px-6 py-4 font-medium">Category</th>
                                            <th className="px-6 py-4 font-medium">Slug</th>
                                            <th className="px-6 py-4 font-medium">Status</th>
                                            <th className="px-6 py-4 font-medium">Created</th>
                                            <th className="px-6 py-4 text-right font-medium">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">
                                        {filteredCategories.map((category) => (
                                            <tr
                                                key={category._id}
                                                className="transition hover:bg-[#FAF9F5]/70"
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                                                            {category.image?.url ? (
                                                                <img
                                                                    src={category.image.url}
                                                                    alt={category.name}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <ImageIcon size={20} className="text-gray-400" />
                                                            )}
                                                        </div>

                                                        <div>
                                                            <p className="font-medium text-gray-900">
                                                                {category.name}
                                                            </p>
                                                            <p className="mt-1 text-xs text-gray-400">
                                                                ID: {category._id}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    /{category.slug}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${category.status === "active"
                                                                ? "bg-green-50 text-green-700"
                                                                : "bg-gray-100 text-gray-600"
                                                            }`}
                                                    >
                                                        {category.status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-500">
                                                    {category.createdAt
                                                        ? new Date(category.createdAt).toLocaleDateString(
                                                            "en-IN",
                                                            {
                                                                day: "2-digit",
                                                                month: "short",
                                                                year: "numeric",
                                                            }
                                                        )
                                                        : "—"}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <div className="flex justify-end gap-2">
                                                        <Link
                                                            href={`/admin/categories/${category._id}`}
                                                            title="Edit category"
                                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:border-[#A4863B] hover:bg-[#A4863B]/10 hover:text-[#193D30]"
                                                        >
                                                            <Pencil size={16} />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(category)}
                                                            disabled={deletingId === category._id}
                                                            title="Delete category"
                                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                                                        >
                                                            {deletingId === category._id ? (
                                                                <LoaderCircle size={16} className="animate-spin" />
                                                            ) : (
                                                                <Trash2 size={16} />
                                                            )}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="divide-y divide-gray-100 md:hidden">
                                {filteredCategories.map((category) => (
                                    <div key={category._id} className="p-4">
                                        <div className="flex items-start gap-3">
                                            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                                                {category.image?.url ? (
                                                    <img
                                                        src={category.image.url}
                                                        alt={category.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <ImageIcon size={20} className="text-gray-400" />
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="min-w-0">
                                                        <h3 className="truncate font-medium text-gray-900">
                                                            {category.name}
                                                        </h3>
                                                        <p className="mt-1 truncate text-xs text-gray-400">
                                                            /{category.slug}
                                                        </p>
                                                    </div>

                                                    <span
                                                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${category.status === "active"
                                                                ? "bg-green-50 text-green-700"
                                                                : "bg-gray-100 text-gray-600"
                                                            }`}
                                                    >
                                                        {category.status}
                                                    </span>
                                                </div>

                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    <Link
                                                        href={`/admin/categories/${category._id}`}
                                                        className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
                                                    >
                                                        <Pencil size={14} />
                                                        Edit
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(category)}
                                                        disabled={deletingId === category._id}
                                                        className="flex items-center gap-1.5 rounded-lg border border-red-100 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                                                    >
                                                        {deletingId === category._id ? (
                                                            <LoaderCircle size={14} className="animate-spin" />
                                                        ) : (
                                                            <Trash2 size={14} />
                                                        )}
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {!loading && filteredCategories.length > 0 && (
                        <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
                            Showing {filteredCategories.length} of {categories.length} categories
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
