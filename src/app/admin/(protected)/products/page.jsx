
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Package,
    LoaderCircle,
    RefreshCw,
    ImageIcon,
    IndianRupee,
    Layers3,
} from "lucide-react";

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const [productResponse, categoryResponse] = await Promise.all([
                fetch("/api/products", { cache: "no-store" }),
                fetch("/api/categories", { cache: "no-store" }),
            ]);

            const [productResult, categoryResult] = await Promise.all([
                productResponse.json(),
                categoryResponse.json(),
            ]);

            if (!productResponse.ok) {
                throw new Error(
                    productResult.message || "Unable to fetch products."
                );
            }

            if (!categoryResponse.ok) {
                throw new Error(
                    categoryResult.message || "Unable to fetch categories."
                );
            }

            setProducts(
                Array.isArray(productResult.products)
                    ? productResult.products
                    : []
            );

            setCategories(
                Array.isArray(categoryResult.categories)
                    ? categoryResult.categories
                    : []
            );
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                product.name?.toLowerCase().includes(searchText) ||
                product.slug?.toLowerCase().includes(searchText) ||
                product.sku?.toLowerCase().includes(searchText);

            const categoryId =
                product.category?._id || product.category;

            const matchesCategory =
                categoryFilter === "all" ||
                String(categoryId) === String(categoryFilter);

            const matchesStatus =
                statusFilter === "all" ||
                product.status === statusFilter;

            return matchesSearch && matchesCategory && matchesStatus;
        });
    }, [products, search, categoryFilter, statusFilter]);

    const activeCount = products.filter(
        (product) => product.status === "active"
    ).length;

    const inactiveCount = products.filter(
        (product) => product.status === "inactive"
    ).length;

    const handleDelete = async (product) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${product.name}"?`
        );

        if (!confirmed) return;

        try {
            setDeletingId(product._id);
            setError("");

            const response = await fetch(`/api/products/${product._id}`, {
                method: "DELETE",
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to delete product.");
            }

            setProducts((prev) =>
                prev.filter((item) => item._id !== product._id)
            );
        } catch (err) {
            setError(err.message || "Unable to delete product.");
        } finally {
            setDeletingId(null);
        }
    };

    const formatPrice = (value) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2,
        }).format(Number(value || 0));

    const getPriceRange = (packs = []) => {
        const activePacks = packs.filter(
            (pack) => pack.status === "active"
        );

        if (!activePacks.length) return "No active packs";

        const prices = activePacks.map((pack) => Number(pack.price || 0));

        const min = Math.min(...prices);
        const max = Math.max(...prices);

        return min === max
            ? formatPrice(min)
            : `${formatPrice(min)} - ${formatPrice(max)}`;
    };

    const getStockLabel = (packs = []) => {
        const available = packs.some(
            (pack) => pack.stock && pack.status === "active"
        );

        return available ? "In Stock" : "Out of Stock";
    };

    return (
        <div className="min-h-screen">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
                            <span>Dashboard</span>
                            <span>/</span>
                            <span className="text-[#193D30]">Products</span>
                        </div>

                        <h1 className="text-2xl font-semibold tracking-tight text-[#193D30] md:text-3xl">
                            Products
                        </h1>

                        <p className="mt-1 text-sm text-gray-500">
                            Manage your Golden Tree Premium product catalogue.
                        </p>
                    </div>

                    <Link
                        href="/admin/products/add"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#193D30] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#245441]"
                    >
                        <Plus size={18} />
                        Add Product
                    </Link>
                </div>

                {/* Stats */}
                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-500">Total Products</p>
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193D30]/10 text-[#193D30]">
                                <Package size={19} />
                            </div>
                        </div>
                        <h2 className="mt-3 text-2xl font-semibold text-gray-900">
                            {products.length}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-gray-500">Active Products</p>
                        <h2 className="mt-3 text-2xl font-semibold text-green-700">
                            {activeCount}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                        <p className="text-sm text-gray-500">Inactive Products</p>
                        <h2 className="mt-3 text-2xl font-semibold text-gray-500">
                            {inactiveCount}
                        </h2>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                    {/* Filters */}
                    <div className="flex flex-col gap-3 border-b border-gray-100 p-4 lg:flex-row lg:items-center lg:justify-between md:p-5">
                        <div className="relative w-full lg:max-w-sm">
                            <Search
                                size={18}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search product name or SKU..."
                                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#A4863B] focus:ring-2 focus:ring-[#A4863B]/10"
                            />
                        </div>

                        <div className="flex flex-col gap-2 sm:flex-row">
                            <select
                                value={categoryFilter}
                                onChange={(e) => setCategoryFilter(e.target.value)}
                                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                            >
                                <option value="all">All Categories</option>
                                {categories.map((category) => (
                                    <option key={category._id} value={category._id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>

                            <button
                                type="button"
                                onClick={fetchData}
                                disabled={loading}
                                title="Refresh products"
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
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
                            <LoaderCircle
                                size={28}
                                className="animate-spin text-[#193D30]"
                            />
                            <p className="text-sm">Loading products...</p>
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
                            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#193D30]/10 text-[#193D30]">
                                <Package size={25} />
                            </div>

                            <h3 className="font-semibold text-gray-800">
                                {products.length === 0
                                    ? "No products added yet"
                                    : "No matching products"}
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                {products.length === 0
                                    ? "Add your first product to get started."
                                    : "Try changing your search or filters."}
                            </p>

                            {products.length === 0 && (
                                <Link
                                    href="/admin/products/add"
                                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#193D30] px-4 py-2.5 text-sm text-white hover:bg-[#245441]"
                                >
                                    <Plus size={16} />
                                    Add Product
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
                                            <th className="px-6 py-4 font-medium">Product</th>
                                            <th className="px-6 py-4 font-medium">Category</th>
                                            <th className="px-6 py-4 font-medium">Pack Pricing</th>
                                            <th className="px-6 py-4 font-medium">Stock</th>
                                            <th className="px-6 py-4 font-medium">Status</th>
                                            <th className="px-6 py-4 text-right font-medium">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">
                                        {filteredProducts.map((product) => (
                                            <tr
                                                key={product._id}
                                                className="transition hover:bg-[#FAF9F5]/70"
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="flex min-w-56 items-center gap-3">
                                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                                                            {product.images?.[0]?.url ? (
                                                                <img
                                                                    src={product.images[0].url}
                                                                    alt={product.images[0].alt || product.name}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                <ImageIcon
                                                                    size={20}
                                                                    className="text-gray-400"
                                                                />
                                                            )}
                                                        </div>

                                                        <div className="min-w-0">
                                                            <p className="truncate font-medium text-gray-900">
                                                                {product.name}
                                                            </p>
                                                            <p className="mt-1 text-xs text-gray-400">
                                                                SKU: {product.sku || "—"}
                                                            </p>
                                                            <p className="mt-1 text-xs text-gray-400">
                                                                {product.images?.length || 0} images
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {product.category?.name || "—"}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <div className="min-w-36">
                                                        <p className="text-sm font-semibold text-[#193D30]">
                                                            {getPriceRange(product.packs)}
                                                        </p>
                                                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-400">
                                                            <Layers3 size={12} />
                                                            {product.packs?.length || 0} pack options
                                                        </p>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStockLabel(product.packs) === "In Stock"
                                                                ? "bg-green-50 text-green-700"
                                                                : "bg-red-50 text-red-600"
                                                            }`}
                                                    >
                                                        {getStockLabel(product.packs)}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${product.status === "active"
                                                                ? "bg-green-50 text-green-700"
                                                                : "bg-gray-100 text-gray-600"
                                                            }`}
                                                    >
                                                        {product.status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <div className="flex justify-end gap-2">
                                                        <Link
                                                            href={`/admin/products/${product._id}`}
                                                            title="Edit product"
                                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:border-[#A4863B] hover:bg-[#A4863B]/10 hover:text-[#193D30]"
                                                        >
                                                            <Pencil size={16} />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(product)}
                                                            disabled={deletingId === product._id}
                                                            title="Delete product"
                                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                                                        >
                                                            {deletingId === product._id ? (
                                                                <LoaderCircle
                                                                    size={16}
                                                                    className="animate-spin"
                                                                />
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
                                {filteredProducts.map((product) => (
                                    <div key={product._id} className="p-4">
                                        <div className="flex gap-3">
                                            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                                                {product.images?.[0]?.url ? (
                                                    <img
                                                        src={product.images[0].url}
                                                        alt={product.name}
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
                                                            {product.name}
                                                        </h3>
                                                        <p className="mt-1 text-xs text-gray-400">
                                                            {product.category?.name || "Uncategorised"}
                                                        </p>
                                                    </div>

                                                    <span
                                                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${product.status === "active"
                                                                ? "bg-green-50 text-green-700"
                                                                : "bg-gray-100 text-gray-600"
                                                            }`}
                                                    >
                                                        {product.status}
                                                    </span>
                                                </div>

                                                <p className="mt-2 text-sm font-semibold text-[#193D30]">
                                                    {getPriceRange(product.packs)}
                                                </p>

                                                <p className="mt-1 text-xs text-gray-400">
                                                    {product.packs?.length || 0} pack options
                                                </p>

                                                <div className="mt-3 flex items-center justify-between">
                                                    <span
                                                        className={`text-xs font-medium ${getStockLabel(product.packs) === "In Stock"
                                                                ? "text-green-700"
                                                                : "text-red-600"
                                                            }`}
                                                    >
                                                        {getStockLabel(product.packs)}
                                                    </span>

                                                    <div className="flex gap-2">
                                                        <Link
                                                            href={`/admin/products/${product._id}`}
                                                            className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
                                                        >
                                                            <Pencil size={14} />
                                                            Edit
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() => handleDelete(product)}
                                                            disabled={deletingId === product._id}
                                                            className="flex items-center gap-1.5 rounded-lg border border-red-100 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                                                        >
                                                            {deletingId === product._id ? (
                                                                <LoaderCircle
                                                                    size={14}
                                                                    className="animate-spin"
                                                                />
                                                            ) : (
                                                                <Trash2 size={14} />
                                                            )}
                                                            Delete
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {!loading && filteredProducts.length > 0 && (
                        <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-500">
                            Showing {filteredProducts.length} of {products.length} products
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
