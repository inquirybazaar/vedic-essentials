
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
    ArrowLeft,
    Plus,
    Trash2,
    ImagePlus,
    X,
    Save,
    LoaderCircle,
    Package,
    Layers3,
} from "lucide-react";

const JoditEditor = dynamic(() => import("jodit-react"), {
    ssr: false,
});

const emptyPack = () => ({
    packName: "",
    weight: "",
    unit: "g",
    sku: "",
    price: "",
    mrp: "",
    stock: true,
    status: "active",
});

const emptySpecification = () => ({
    name: "",
    value: "",
});

export default function EditProductPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id;

    const [form, setForm] = useState({
        name: "",
        slug: "",
        sku: "",
        shortDescription: "",
        description: "",
        category: "",
        packs: [emptyPack()],
        features: [""],
        specifications: [emptySpecification()],
        metaTitle: "",
        metaDescription: "",
        status: "active",
        sortOrder: "0",
    });

    const [categories, setCategories] = useState([]);
    const [existingImages, setExistingImages] = useState([]);
    const [newImages, setNewImages] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [slugEdited, setSlugEdited] = useState(false);

    const editorConfig = useMemo(
        () => ({
            readonly: false,
            height: 350,
            placeholder: "Write detailed product description...",
            toolbarSticky: false,
            buttons: [
                "bold",
                "italic",
                "underline",
                "|",
                "ul",
                "ol",
                "|",
                "font",
                "fontsize",
                "brush",
                "|",
                "link",
                "image",
                "table",
                "|",
                "align",
                "undo",
                "redo",
                "|",
                "hr",
                "eraser",
                "fullsize",
            ],
            uploader: {
                insertImageAsBase64URI: true,
            },
        }),
        []
    );

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#A4863B] focus:ring-2 focus:ring-[#A4863B]/10";

    const labelClass =
        "mb-2 block text-sm font-medium text-gray-700";

    const makeSlug = (value) =>
        value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

    const updateField = (key, value) => {
        setForm((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // Load product and categories
    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const [productResponse, categoryResponse] = await Promise.all([
                fetch(`/api/products/${id}`, { cache: "no-store" }),
                fetch("/api/categories", { cache: "no-store" }),
            ]);

            const [productResult, categoryResult] = await Promise.all([
                productResponse.json(),
                categoryResponse.json(),
            ]);

            if (!productResponse.ok) {
                throw new Error(productResult.message || "Product not found.");
            }

            if (!categoryResponse.ok) {
                throw new Error(categoryResult.message || "Unable to load categories.");
            }

            const product = productResult.product;

            if (!product) {
                throw new Error("Product not found.");
            }

            setForm({
                name: product.name || "",
                slug: product.slug || "",
                sku: product.sku || "",
                shortDescription: product.shortDescription || "",
                description: product.description || "",
                category: product.category?._id || product.category || "",
                packs:
                    product.packs?.length > 0
                        ? product.packs.map((pack) => ({
                            packName: pack.packName || "",
                            weight: String(pack.weight ?? ""),
                            unit: pack.unit || "g",
                            sku: pack.sku || "",
                            price: String(pack.price ?? ""),
                            mrp: String(pack.mrp ?? ""),
                            stock: pack.stock !== false,
                            status: pack.status || "active",
                        }))
                        : [emptyPack()],
                features:
                    product.features?.length > 0 ? product.features : [""],
                specifications:
                    product.specifications?.length > 0
                        ? product.specifications
                        : [emptySpecification()],
                metaTitle: product.metaTitle || "",
                metaDescription: product.metaDescription || "",
                status: product.status || "active",
                sortOrder: String(product.sortOrder ?? 0),
            });

            setExistingImages(product.images || []);

            setCategories(
                (categoryResult.categories || []).filter(
                    (category) =>
                        category.status === "active" ||
                        String(category._id) === String(
                            product.category?._id || product.category
                        )
                )
            );
        } catch (err) {
            setError(err.message || "Unable to load product.");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Clean new image previews
    useEffect(() => {
        return () => {
            newImages.forEach((item) => URL.revokeObjectURL(item.preview));
        };
    }, [newImages]);

    // Basic Information
    const handleNameChange = (value) => {
        setForm((prev) => ({
            ...prev,
            name: value,
            slug: slugEdited ? prev.slug : makeSlug(value),
        }));
    };

    // Pack functions
    const addPack = () => {
        setForm((prev) => ({
            ...prev,
            packs: [...prev.packs, emptyPack()],
        }));
    };

    const updatePack = (index, key, value) => {
        setForm((prev) => ({
            ...prev,
            packs: prev.packs.map((pack, i) =>
                i === index ? { ...pack, [key]: value } : pack
            ),
        }));
    };

    const removePack = (index) => {
        setForm((prev) => ({
            ...prev,
            packs: prev.packs.filter((_, i) => i !== index),
        }));
    };

    // Feature functions
    const addFeature = () => {
        setForm((prev) => ({
            ...prev,
            features: [...prev.features, ""],
        }));
    };

    const updateFeature = (index, value) => {
        setForm((prev) => ({
            ...prev,
            features: prev.features.map((item, i) =>
                i === index ? value : item
            ),
        }));
    };

    const removeFeature = (index) => {
        setForm((prev) => ({
            ...prev,
            features: prev.features.filter((_, i) => i !== index),
        }));
    };

    // Specification functions
    const addSpecification = () => {
        setForm((prev) => ({
            ...prev,
            specifications: [
                ...prev.specifications,
                emptySpecification(),
            ],
        }));
    };

    const updateSpecification = (index, key, value) => {
        setForm((prev) => ({
            ...prev,
            specifications: prev.specifications.map((item, i) =>
                i === index ? { ...item, [key]: value } : item
            ),
        }));
    };

    const removeSpecification = (index) => {
        setForm((prev) => ({
            ...prev,
            specifications: prev.specifications.filter((_, i) => i !== index),
        }));
    };

    // Add new images
    const handleImages = (e) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;

        const validTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/avif",
        ];

        const accepted = [];

        for (const file of files) {
            if (!validTypes.includes(file.type)) {
                setError("Only JPG, PNG, WEBP and AVIF images are allowed.");
                continue;
            }

            if (file.size > 5 * 1024 * 1024) {
                setError(`${file.name} exceeds the 5MB limit.`);
                continue;
            }

            accepted.push({
                file,
                preview: URL.createObjectURL(file),
            });
        }

        const remaining = 10 - existingImages.length - newImages.length;
        const selected = accepted.slice(0, remaining);

        if (selected.length < accepted.length) {
            accepted.slice(remaining).forEach((item) =>
                URL.revokeObjectURL(item.preview)
            );
            setError("Maximum 10 product images are allowed.");
        } else {
            setError("");
        }

        setNewImages((prev) => [...prev, ...selected]);
        e.target.value = "";
    };

    const removeExistingImage = (key) => {
        setExistingImages((prev) =>
            prev.filter((image) => image.key !== key)
        );
    };

    const removeNewImage = (index) => {
        setNewImages((prev) => {
            const item = prev[index];
            if (item) URL.revokeObjectURL(item.preview);

            return prev.filter((_, i) => i !== index);
        });
    };

    // Submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!form.name.trim() || !form.slug.trim() || !form.category) {
            setError("Product name, slug and category are required.");
            return;
        }

        if (!form.packs.length) {
            setError("Please add at least one product pack.");
            return;
        }

        for (const pack of form.packs) {
            if (
                !pack.packName.trim() ||
                !pack.weight ||
                Number(pack.weight) <= 0 ||
                pack.price === "" ||
                Number(pack.price) < 0 ||
                (pack.mrp !== "" && Number(pack.mrp) < 0)
            ) {
                setError("Please complete all required pack details.");
                return;
            }
        }

        if (existingImages.length + newImages.length > 10) {
            setError("Maximum 10 product images are allowed.");
            return;
        }

        try {
            setSaving(true);

            const formData = new FormData();

            formData.append("name", form.name);
            formData.append("slug", form.slug);
            formData.append("sku", form.sku);
            formData.append("shortDescription", form.shortDescription);
            formData.append("description", form.description);
            formData.append("category", form.category);

            formData.append("packs", JSON.stringify(form.packs));
            formData.append(
                "features",
                JSON.stringify(form.features.filter((item) => item.trim()))
            );

            formData.append(
                "specifications",
                JSON.stringify(
                    form.specifications.filter(
                        (item) => item.name.trim() && item.value.trim()
                    )
                )
            );

            formData.append(
                "existingImages",
                JSON.stringify(
                    existingImages.map((image) => ({
                        key: image.key,
                    }))
                )
            );

            newImages.forEach((item) => {
                formData.append("images", item.file);
            });

            formData.append("metaTitle", form.metaTitle);
            formData.append("metaDescription", form.metaDescription);
            formData.append("status", form.status);
            formData.append("sortOrder", form.sortOrder);

            const response = await fetch(`/api/products/${id}`, {
                method: "PUT",
                body: formData,
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to update product.");
            }

            router.push("/admin/products");
            router.refresh();
        } catch (err) {
            setError(err.message || "Something went wrong.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center gap-3 text-sm text-gray-500">
                <LoaderCircle size={24} className="animate-spin text-[#193D30]" />
                Loading product...
            </div>
        );
    }

    if (error && !form.name) {
        return (
            <div className="mx-auto max-w-4xl p-6">
                <Link
                    href="/admin/products"
                    className="mb-6 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#193D30]"
                >
                    <ArrowLeft size={17} />
                    Back to Products
                </Link>

                <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
                    {error}
                </div>

                <button
                    onClick={fetchData}
                    className="mt-4 rounded-lg bg-[#193D30] px-4 py-2.5 text-sm text-white"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <Link
                            href="/admin/products"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                        >
                            <ArrowLeft size={18} />
                        </Link>

                        <div>
                            <h1 className="text-2xl font-semibold text-[#193D30] md:text-3xl">
                                Edit Product
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Update product details, images and pack pricing.
                            </p>
                        </div>
                    </div>

                    <button
                        type="submit"
                        form="edit-product-form"
                        disabled={saving}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#193D30] px-5 py-3 text-sm font-medium text-white hover:bg-[#245441] disabled:opacity-60"
                    >
                        {saving ? (
                            <LoaderCircle size={17} className="animate-spin" />
                        ) : (
                            <Save size={17} />
                        )}
                        {saving ? "Updating..." : "Update Product"}
                    </button>
                </div>

                <form
                    id="edit-product-form"
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]"
                >
                    {/* MAIN CONTENT */}
                    <div className="space-y-6">

                        {/* Basic Information */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#193D30]/10 text-[#193D30]">
                                    <Package size={19} />
                                </div>
                                <div>
                                    <h2 className="font-semibold text-gray-900">
                                        Basic Information
                                    </h2>
                                    <p className="text-xs text-gray-500">
                                        Product name and details
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div className="md:col-span-2">
                                    <label className={labelClass}>Product Name *</label>
                                    <input
                                        required
                                        value={form.name}
                                        onChange={(e) => handleNameChange(e.target.value)}
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>URL Slug *</label>
                                    <input
                                        required
                                        value={form.slug}
                                        onChange={(e) => {
                                            setSlugEdited(true);
                                            updateField("slug", makeSlug(e.target.value));
                                        }}
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>Product SKU</label>
                                    <input
                                        value={form.sku}
                                        onChange={(e) => updateField("sku", e.target.value)}
                                        className={inputClass}
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className={labelClass}>Short Description</label>
                                    <textarea
                                        rows={3}
                                        value={form.shortDescription}
                                        onChange={(e) =>
                                            updateField("shortDescription", e.target.value)
                                        }
                                        className={`${inputClass} resize-none`}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Description */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                            <h2 className="mb-2 font-semibold text-gray-900">
                                Product Description
                            </h2>
                            <p className="mb-5 text-sm text-gray-500">
                                Update your detailed product description.
                            </p>

                            <div className="overflow-hidden rounded-xl border border-gray-200">
                                <JoditEditor
                                    value={form.description}
                                    config={editorConfig}
                                    onBlur={(value) => updateField("description", value)}
                                />
                            </div>
                        </section>

                        {/* Pack Pricing */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Layers3 size={19} className="text-[#A4863B]" />
                                        <h2 className="font-semibold text-gray-900">
                                            Pack & Pricing
                                        </h2>
                                    </div>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Manage individual pack prices and availability.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={addPack}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#193D30]/20 px-4 py-2.5 text-sm font-medium text-[#193D30] hover:bg-[#193D30]/5"
                                >
                                    <Plus size={16} />
                                    Add Pack
                                </button>
                            </div>

                            <div className="space-y-4">
                                {form.packs.map((pack, index) => (
                                    <div
                                        key={index}
                                        className="rounded-xl border border-gray-200 bg-[#FAF9F5] p-4"
                                    >
                                        <div className="mb-4 flex items-center justify-between">
                                            <h3 className="text-sm font-semibold text-[#193D30]">
                                                Pack {index + 1}
                                            </h3>

                                            {form.packs.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removePack(index)}
                                                    className="flex h-8 w-8 items-center justify-center rounded-lg text-red-500 hover:bg-red-50"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
                                        </div>

                                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                            <div>
                                                <label className={labelClass}>Pack Name *</label>
                                                <input
                                                    required
                                                    value={pack.packName}
                                                    onChange={(e) =>
                                                        updatePack(index, "packName", e.target.value)
                                                    }
                                                    placeholder="250g Pack"
                                                    className={inputClass}
                                                />
                                            </div>

                                            <div>
                                                <label className={labelClass}>Weight *</label>
                                                <input
                                                    required
                                                    type="number"
                                                    min="0.01"
                                                    step="any"
                                                    value={pack.weight}
                                                    onChange={(e) =>
                                                        updatePack(index, "weight", e.target.value)
                                                    }
                                                    className={inputClass}
                                                />
                                            </div>

                                            <div>
                                                <label className={labelClass}>Unit</label>
                                                <select
                                                    value={pack.unit}
                                                    onChange={(e) =>
                                                        updatePack(index, "unit", e.target.value)
                                                    }
                                                    className={inputClass}
                                                >
                                                    <option value="g">Gram (g)</option>
                                                    <option value="kg">Kilogram (kg)</option>
                                                    <option value="ml">Millilitre (ml)</option>
                                                    <option value="l">Litre (l)</option>
                                                    <option value="pcs">Pieces (pcs)</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className={labelClass}>Pack SKU</label>
                                                <input
                                                    value={pack.sku}
                                                    onChange={(e) =>
                                                        updatePack(index, "sku", e.target.value)
                                                    }
                                                    className={inputClass}
                                                />
                                            </div>

                                            <div>
                                                <label className={labelClass}>Selling Price (₹) *</label>
                                                <input
                                                    required
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={pack.price}
                                                    onChange={(e) =>
                                                        updatePack(index, "price", e.target.value)
                                                    }
                                                    className={inputClass}
                                                />
                                            </div>

                                            <div>
                                                <label className={labelClass}>MRP (₹)</label>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={pack.mrp}
                                                    onChange={(e) =>
                                                        updatePack(index, "mrp", e.target.value)
                                                    }
                                                    className={inputClass}
                                                />
                                            </div>

                                            <div>
                                                <label className={labelClass}>Pack Status</label>
                                                <select
                                                    value={pack.status}
                                                    onChange={(e) =>
                                                        updatePack(index, "status", e.target.value)
                                                    }
                                                    className={inputClass}
                                                >
                                                    <option value="active">Active</option>
                                                    <option value="inactive">Inactive</option>
                                                </select>
                                            </div>

                                            <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-2">
                                                <input
                                                    type="checkbox"
                                                    checked={pack.stock}
                                                    onChange={(e) =>
                                                        updatePack(index, "stock", e.target.checked)
                                                    }
                                                    className="h-4 w-4 accent-[#193D30]"
                                                />
                                                <span className="text-sm text-gray-700">
                                                    This pack is in stock
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Features */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                            <h2 className="mb-1 font-semibold text-gray-900">
                                Product Features
                            </h2>
                            <p className="mb-5 text-sm text-gray-500">
                                Manage your product highlights.
                            </p>

                            <div className="space-y-3">
                                {form.features.map((feature, index) => (
                                    <div key={index} className="flex gap-2">
                                        <input
                                            value={feature}
                                            onChange={(e) =>
                                                updateFeature(index, e.target.value)
                                            }
                                            placeholder={`Feature ${index + 1}`}
                                            className={inputClass}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => removeFeature(index)}
                                            disabled={form.features.length === 1}
                                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-400 hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={addFeature}
                                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#193D30]"
                            >
                                <Plus size={16} />
                                Add Feature
                            </button>
                        </section>

                        {/* Specifications */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                            <h2 className="mb-1 font-semibold text-gray-900">
                                Specifications
                            </h2>
                            <p className="mb-5 text-sm text-gray-500">
                                Manage product specification details.
                            </p>

                            <div className="space-y-3">
                                {form.specifications.map((spec, index) => (
                                    <div
                                        key={index}
                                        className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_44px]"
                                    >
                                        <input
                                            value={spec.name}
                                            onChange={(e) =>
                                                updateSpecification(index, "name", e.target.value)
                                            }
                                            placeholder="Specification name"
                                            className={inputClass}
                                        />

                                        <input
                                            value={spec.value}
                                            onChange={(e) =>
                                                updateSpecification(index, "value", e.target.value)
                                            }
                                            placeholder="Specification value"
                                            className={inputClass}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => removeSpecification(index)}
                                            disabled={form.specifications.length === 1}
                                            className="flex h-11 items-center justify-center rounded-xl border border-gray-200 text-gray-400 hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={addSpecification}
                                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#193D30]"
                            >
                                <Plus size={16} />
                                Add Specification
                            </button>
                        </section>

                        {/* SEO */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                            <h2 className="mb-1 font-semibold text-gray-900">
                                SEO Settings
                            </h2>
                            <p className="mb-5 text-sm text-gray-500">
                                Manage search engine metadata.
                            </p>

                            <div className="space-y-5">
                                <div>
                                    <label className={labelClass}>Meta Title</label>
                                    <input
                                        maxLength={70}
                                        value={form.metaTitle}
                                        onChange={(e) =>
                                            updateField("metaTitle", e.target.value)
                                        }
                                        className={inputClass}
                                    />
                                    <p className="mt-1 text-right text-xs text-gray-400">
                                        {form.metaTitle.length}/70
                                    </p>
                                </div>

                                <div>
                                    <label className={labelClass}>Meta Description</label>
                                    <textarea
                                        rows={4}
                                        maxLength={160}
                                        value={form.metaDescription}
                                        onChange={(e) =>
                                            updateField("metaDescription", e.target.value)
                                        }
                                        className={`${inputClass} resize-none`}
                                    />
                                    <p className="mt-1 text-right text-xs text-gray-400">
                                        {form.metaDescription.length}/160
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* SIDEBAR */}
                    <aside className="space-y-6">

                        {/* Images */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <h2 className="font-semibold text-gray-900">
                                Product Images
                            </h2>
                            <p className="mb-4 mt-1 text-xs text-gray-500">
                                Manage existing images and upload new ones.
                            </p>

                            <div className="grid grid-cols-2 gap-3">
                                {existingImages.map((image, index) => (
                                    <div
                                        key={image.key}
                                        className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200"
                                    >
                                        <img
                                            src={image.url}
                                            alt={image.alt || form.name}
                                            className="h-full w-full object-cover"
                                        />

                                        {index === 0 && newImages.length === 0 && (
                                            <span className="absolute bottom-2 left-2 rounded-md bg-[#193D30] px-2 py-1 text-[10px] font-medium text-white">
                                                Main Image
                                            </span>
                                        )}

                                        <button
                                            type="button"
                                            onClick={() => removeExistingImage(image.key)}
                                            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-gray-700 shadow hover:text-red-500"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}

                                {newImages.map((item, index) => (
                                    <div
                                        key={item.preview}
                                        className="relative aspect-square overflow-hidden rounded-xl border border-gray-200"
                                    >
                                        <img
                                            src={item.preview}
                                            alt={`New product image ${index + 1}`}
                                            className="h-full w-full object-cover"
                                        />

                                        <span className="absolute bottom-2 left-2 rounded-md bg-[#A4863B] px-2 py-1 text-[10px] font-medium text-white">
                                            New Image
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() => removeNewImage(index)}
                                            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-gray-700 shadow hover:text-red-500"
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}

                                {existingImages.length + newImages.length < 10 && (
                                    <label className="flex aspect-square cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-[#FAF9F5] text-center hover:border-[#A4863B]">
                                        <ImagePlus size={23} className="text-[#193D30]" />
                                        <span className="mt-2 text-xs font-medium text-gray-700">
                                            Add Image
                                        </span>
                                        <input
                                            type="file"
                                            multiple
                                            accept="image/jpeg,image/png,image/webp,image/avif"
                                            onChange={handleImages}
                                            className="hidden"
                                        />
                                    </label>
                                )}
                            </div>

                            <p className="mt-3 text-xs text-gray-400">
                                {existingImages.length + newImages.length}/10 images · Max 5MB each
                            </p>
                        </section>

                        {/* Category */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <h2 className="mb-4 font-semibold text-gray-900">
                                Product Category
                            </h2>

                            <label className={labelClass}>Select Category *</label>
                            <select
                                required
                                value={form.category}
                                onChange={(e) => updateField("category", e.target.value)}
                                className={inputClass}
                            >
                                <option value="">Choose category</option>
                                {categories.map((category) => (
                                    <option key={category._id} value={category._id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </section>

                        {/* Publish */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <h2 className="mb-4 font-semibold text-gray-900">
                                Publish Settings
                            </h2>

                            <label className={labelClass}>Product Status</label>
                            <select
                                value={form.status}
                                onChange={(e) => updateField("status", e.target.value)}
                                className={inputClass}
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>

                            <label className={`${labelClass} mt-4`}>
                                Display Order
                            </label>
                            <input
                                type="number"
                                min="0"
                                value={form.sortOrder}
                                onChange={(e) => updateField("sortOrder", e.target.value)}
                                className={inputClass}
                            />
                        </section>

                        {error && (
                            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={saving}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#193D30] px-5 py-4 text-sm font-semibold text-white hover:bg-[#245441] disabled:opacity-50"
                        >
                            {saving ? (
                                <LoaderCircle size={18} className="animate-spin" />
                            ) : (
                                <Save size={18} />
                            )}
                            {saving ? "Updating Product..." : "Update Product"}
                        </button>
                    </aside>
                </form>
            </div>
        </div>
    );
}
