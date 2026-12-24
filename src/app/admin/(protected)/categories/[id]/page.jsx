
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
    ArrowLeft,
    ImagePlus,
    X,
    Save,
    LoaderCircle,
    RefreshCw,
} from "lucide-react";

const JoditEditor = dynamic(() => import("jodit-react"), {
    ssr: false,
});

export default function EditCategoryPage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id;

    const [form, setForm] = useState({
        name: "",
        slug: "",
        description: "",
        metaTitle: "",
        metaDescription: "",
        status: "active",
    });

    const [currentImage, setCurrentImage] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [slugEdited, setSlugEdited] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const editorConfig = useMemo(
        () => ({
            readonly: false,
            height: 350,
            placeholder: "Write category description...",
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

    const fetchCategory = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(`/api/categories/${id}`, {
                cache: "no-store",
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to fetch category.");
            }

            const category = result.category || result;

            setForm({
                name: category.name || "",
                slug: category.slug || "",
                description: category.description || "",
                metaTitle: category.metaTitle || "",
                metaDescription: category.metaDescription || "",
                status: category.status || "active",
            });

            setCurrentImage(category.image?.url || "");
        } catch (err) {
            setError(err.message || "Unable to load category.");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchCategory();
    }, [fetchCategory]);

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const makeSlug = (value) =>
        value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

    const handleNameChange = (value) => {
        setForm((prev) => ({
            ...prev,
            name: value,
            ...(!slugEdited ? { slug: makeSlug(value) } : {}),
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (
            !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(
                file.type
            )
        ) {
            setError("Please select a JPG, PNG, WEBP or AVIF image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5MB.");
            return;
        }

        setError("");
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const removeNewImage = () => {
        setImage(null);
        setPreview("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!form.name.trim() || !form.slug.trim()) {
            setError("Category name and slug are required.");
            return;
        }

        try {
            setSaving(true);

            const formData = new FormData();

            Object.entries(form).forEach(([key, value]) => {
                formData.append(key, value);
            });

            if (image) {
                formData.append("image", image);
            }

            const response = await fetch(`/api/categories/${id}`, {
                method: "PUT",
                body: formData,
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Unable to update category.");
            }

            router.push("/admin/categories");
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
                Loading category...
            </div>
        );
    }

    if (error && !form.name) {
        return (
            <div className="mx-auto max-w-4xl p-6">
                <Link
                    href="/admin/categories"
                    className="mb-6 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-[#193D30]"
                >
                    <ArrowLeft size={17} />
                    Back to Categories
                </Link>

                <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
                    {error}
                </div>

                <button
                    onClick={fetchCategory}
                    className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#193D30] px-4 py-2.5 text-sm text-white"
                >
                    <RefreshCw size={15} />
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <Link
                            href="/admin/categories"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                        >
                            <ArrowLeft size={18} />
                        </Link>

                        <div>
                            <h1 className="text-2xl font-semibold tracking-tight text-[#193D30]">
                                Edit Category
                            </h1>
                            <p className="mt-1 text-sm text-gray-500">
                                Update category information and SEO settings.
                            </p>
                        </div>
                    </div>

                    <button
                        type="submit"
                        form="edit-category-form"
                        disabled={saving}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#193D30] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#245441] disabled:opacity-60"
                    >
                        {saving ? (
                            <LoaderCircle size={17} className="animate-spin" />
                        ) : (
                            <Save size={17} />
                        )}
                        {saving ? "Updating..." : "Update Category"}
                    </button>
                </div>

                <form
                    id="edit-category-form"
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]"
                >
                    {/* Main Content */}
                    <div className="space-y-6">

                        {/* Basic Information */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                            <h2 className="mb-1 text-base font-semibold text-gray-900">
                                Basic Information
                            </h2>
                            <p className="mb-6 text-sm text-gray-500">
                                Edit your category details.
                            </p>

                            <div className="space-y-5">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Category Name *
                                    </label>
                                    <input
                                        required
                                        value={form.name}
                                        onChange={(e) => handleNameChange(e.target.value)}
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B] focus:ring-2 focus:ring-[#A4863B]/10"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        URL Slug *
                                    </label>
                                    <input
                                        required
                                        value={form.slug}
                                        onChange={(e) => {
                                            setSlugEdited(true);
                                            setForm((prev) => ({
                                                ...prev,
                                                slug: makeSlug(e.target.value),
                                            }));
                                        }}
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B] focus:ring-2 focus:ring-[#A4863B]/10"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Description
                                    </label>
                                    <div className="overflow-hidden rounded-xl border border-gray-200">
                                        <JoditEditor
                                            value={form.description}
                                            config={editorConfig}
                                            onBlur={(value) =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    description: value,
                                                }))
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* SEO */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                            <h2 className="mb-1 text-base font-semibold text-gray-900">
                                SEO Settings
                            </h2>
                            <p className="mb-6 text-sm text-gray-500">
                                Manage search engine metadata.
                            </p>

                            <div className="space-y-5">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Meta Title
                                    </label>
                                    <input
                                        maxLength={70}
                                        value={form.metaTitle}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                metaTitle: e.target.value,
                                            }))
                                        }
                                        placeholder="Enter meta title"
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                                    />
                                    <p className="mt-1 text-right text-xs text-gray-400">
                                        {form.metaTitle.length}/70
                                    </p>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Meta Description
                                    </label>
                                    <textarea
                                        rows={4}
                                        maxLength={160}
                                        value={form.metaDescription}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                metaDescription: e.target.value,
                                            }))
                                        }
                                        placeholder="Enter meta description"
                                        className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                                    />
                                    <p className="mt-1 text-right text-xs text-gray-400">
                                        {form.metaDescription.length}/160
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-6">

                        {/* Image */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <h2 className="mb-1 text-base font-semibold text-gray-900">
                                Category Image
                            </h2>
                            <p className="mb-4 text-sm text-gray-500">
                                Replace the existing image if required.
                            </p>

                            {preview || currentImage ? (
                                <div className="relative overflow-hidden rounded-xl border border-gray-200">
                                    <img
                                        src={preview || currentImage}
                                        alt="Category"
                                        className="h-52 w-full object-cover"
                                    />

                                    {preview && (
                                        <button
                                            type="button"
                                            onClick={removeNewImage}
                                            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-700 shadow hover:text-red-500"
                                        >
                                            <X size={16} />
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <div className="flex h-52 flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-[#FAF9F5] text-gray-400">
                                    <ImagePlus size={25} />
                                    <p className="mt-2 text-sm">No image uploaded</p>
                                </div>
                            )}

                            <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 transition hover:border-[#A4863B] hover:bg-[#FAF9F5]">
                                <ImagePlus size={17} />
                                {currentImage || preview ? "Change Image" : "Upload Image"}
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp,image/avif"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>

                            <p className="mt-2 text-center text-xs text-gray-400">
                                JPG, PNG, WEBP or AVIF · Max 5MB
                            </p>
                        </section>

                        {/* Status */}
                        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <h2 className="mb-4 text-base font-semibold text-gray-900">
                                Publish Status
                            </h2>

                            <select
                                value={form.status}
                                onChange={(e) =>
                                    setForm((prev) => ({
                                        ...prev,
                                        status: e.target.value,
                                    }))
                                }
                                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </section>

                        {error && (
                            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={saving}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#193D30] px-5 py-3.5 text-sm font-medium text-white hover:bg-[#245441] disabled:opacity-60"
                        >
                            {saving ? (
                                <LoaderCircle size={17} className="animate-spin" />
                            ) : (
                                <Save size={17} />
                            )}
                            {saving ? "Updating..." : "Update Category"}
                        </button>
                    </aside>
                </form>
            </div>
        </div>
    );
}
