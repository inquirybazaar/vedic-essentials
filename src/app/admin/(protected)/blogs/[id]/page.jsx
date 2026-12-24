
"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
    ArrowLeft,
    ImagePlus,
    X,
    Save,
    CalendarDays,
    Search,
    Tag,
    FileText,
    RefreshCw,
} from "lucide-react";
import { toast } from "react-hot-toast";

const JoditEditor = dynamic(() => import("jodit-react"), {
    ssr: false,
});

const makeSlug = (value) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

export default function EditBlogPage() {
    const router = useRouter();
    const params = useParams();
    const id = params.id;

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState({
        title: "",
        slug: "",
        content: "",
        imageAlt: "",
        metaTitle: "",
        metaDescription: "",
        publishDate: "",
    });

    const [keywords, setKeywords] = useState([]);
    const [keywordInput, setKeywordInput] = useState("");

    const [existingImage, setExistingImage] = useState("");
    const [imageFileId, setImageFileId] = useState("");
    const [newImage, setNewImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const [slugEdited, setSlugEdited] = useState(true);

    const [editorConfig] = useState({
        readonly: false,
        height: 450,
        placeholder: "Write your blog content here...",
        toolbarAdaptive: false,
        buttons: [
            "source",
            "|",
            "bold",
            "italic",
            "underline",
            "strikethrough",
            "|",
            "ul",
            "ol",
            "|",
            "font",
            "fontsize",
            "brush",
            "paragraph",
            "|",
            "image",
            "link",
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
    });

    useEffect(() => {
        const fetchBlog = async () => {
            try {
                setLoading(true);

                const response = await fetch(`/api/blogs/${id}`);
                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Failed to fetch blog.");
                }

                const blog = data.blog;

                setForm({
                    title: blog.title || "",
                    slug: blog.slug || "",
                    content: blog.content || "",
                    imageAlt: blog.imageAlt || "",
                    metaTitle: blog.metaTitle || "",
                    metaDescription: blog.metaDescription || "",
                    publishDate: blog.publishDate
                        ? new Date(blog.publishDate).toISOString().slice(0, 10)
                        : "",
                });

                setKeywords(blog.keywords || []);
                setExistingImage(blog.image || "");
                setImageFileId(blog.imageFileId || "");
            } catch (error) {
                toast.error(error.message || "Failed to load blog.");
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchBlog();
    }, [id]);

    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const handleTitleChange = (value) => {
        setForm((prev) => ({
            ...prev,
            title: value,
            slug: !slugEdited ? makeSlug(value) : prev.slug,
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.type)) {
            toast.error("Only JPG, PNG, WEBP and AVIF images are allowed.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB.");
            e.target.value = "";
            return;
        }

        setNewImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    const removeNewImage = () => {
        setNewImage(null);
        setImagePreview("");
    };

    const addKeyword = () => {
        const value = keywordInput.trim();

        if (!value) return;

        if (keywords.some((item) => item.toLowerCase() === value.toLowerCase())) {
            toast.error("Keyword already added.");
            return;
        }

        setKeywords((prev) => [...prev, value]);
        setKeywordInput("");
    };

    const removeKeyword = (keyword) => {
        setKeywords((prev) => prev.filter((item) => item !== keyword));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.title.trim()) {
            toast.error("Please enter blog title.");
            return;
        }

        if (!form.slug.trim()) {
            toast.error("Please enter blog slug.");
            return;
        }

        if (!form.content.trim()) {
            toast.error("Please write blog content.");
            return;
        }

        try {
            setSaving(true);

            const formData = new FormData();

            formData.append("title", form.title.trim());
            formData.append("slug", form.slug.trim());
            formData.append("content", form.content);
            formData.append("imageAlt", form.imageAlt);
            formData.append("metaTitle", form.metaTitle);
            formData.append("metaDescription", form.metaDescription);
            formData.append("keywords", JSON.stringify(keywords));
            formData.append("publishDate", form.publishDate);

            if (newImage) {
                formData.append("image", newImage);
            }

            const response = await fetch(`/api/blogs/${id}`, {
                method: "PUT",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to update blog.");
            }

            toast.success("Blog updated successfully.");
            router.push("/admin/blogs");
            router.refresh();
        } catch (error) {
            toast.error(error.message || "Something went wrong.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <div className="flex items-center gap-3 text-sm text-gray-500">
                    <RefreshCw size={18} className="animate-spin" />
                    Loading blog...
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl space-y-7 pb-10">

            {/* HEADER */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <Link
                        href="/admin/blogs"
                        className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#193D30]"
                    >
                        <ArrowLeft size={16} />
                        Back to Blogs
                    </Link>

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A4863B]">
                        Content Management
                    </p>

                    <h1 className="mt-2 text-2xl font-semibold text-[#193D30]">
                        Edit Blog
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Update your article and SEO information.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={saving}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#193D30] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#244f3e] disabled:opacity-60"
                >
                    <Save size={17} />
                    {saving ? "Updating..." : "Update Blog"}
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* BASIC DETAILS */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-[#193D30]/10 p-2.5 text-[#193D30]">
                            <FileText size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-[#193D30]">
                                Blog Information
                            </h2>
                            <p className="text-xs text-gray-400">
                                Update the main blog details.
                            </p>
                        </div>
                    </div>

                    <div className="grid gap-5">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Blog Title *
                            </label>

                            <input
                                type="text"
                                value={form.title}
                                onChange={(e) => handleTitleChange(e.target.value)}
                                placeholder="Enter blog title"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Blog Slug *
                            </label>

                            <input
                                type="text"
                                value={form.slug}
                                onChange={(e) => {
                                    setSlugEdited(true);
                                    setForm((prev) => ({
                                        ...prev,
                                        slug: makeSlug(e.target.value),
                                    }));
                                }}
                                placeholder="blog-url-slug"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                                required
                            />

                            <p className="mt-2 text-xs text-gray-400">
                                URL: /blogs/{form.slug}
                            </p>
                        </div>
                    </div>
                </section>

                {/* FEATURED IMAGE */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-[#A4863B]/10 p-2.5 text-[#A4863B]">
                            <ImagePlus size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-[#193D30]">
                                Featured Image
                            </h2>
                            <p className="text-xs text-gray-400">
                                Replace the existing image if required.
                            </p>
                        </div>
                    </div>

                    {imagePreview ? (
                        <div className="relative max-w-md overflow-hidden rounded-xl border border-gray-200">
                            <img
                                src={imagePreview}
                                alt="New blog preview"
                                className="h-56 w-full object-cover"
                            />

                            <button
                                type="button"
                                onClick={removeNewImage}
                                className="absolute right-3 top-3 rounded-full bg-white p-2 text-red-500 shadow"
                            >
                                <X size={17} />
                            </button>
                        </div>
                    ) : existingImage ? (
                        <div className="relative max-w-md overflow-hidden rounded-xl border border-gray-200">
                            <img
                                src={existingImage}
                                alt={form.imageAlt || form.title}
                                className="h-56 w-full object-cover"
                            />
                        </div>
                    ) : (
                        <div className="flex max-w-md flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 bg-[#FAF9F5] px-5 py-12 text-center">
                            <ImagePlus size={30} className="mb-3 text-[#A4863B]" />
                            <span className="text-sm text-gray-500">
                                No featured image uploaded.
                            </span>
                        </div>
                    )}

                    <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50">
                        <ImagePlus size={16} />
                        {existingImage || imagePreview ? "Choose Replacement Image" : "Upload Image"}

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/avif"
                            onChange={handleImageChange}
                            className="hidden"
                        />
                    </label>

                    <p className="mt-2 text-xs text-gray-400">
                        JPG, PNG, WEBP or AVIF · Maximum 5MB
                    </p>

                    <div className="mt-5">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Image Alt Text
                        </label>

                        <input
                            type="text"
                            value={form.imageAlt}
                            onChange={(e) =>
                                setForm({ ...form, imageAlt: e.target.value })
                            }
                            placeholder="Describe the featured image"
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                        />
                    </div>
                </section>

                {/* BLOG CONTENT */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-[#193D30]/10 p-2.5 text-[#193D30]">
                            <FileText size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-[#193D30]">
                                Blog Content
                            </h2>
                            <p className="text-xs text-gray-400">
                                Edit and format your article.
                            </p>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-gray-200">
                        <JoditEditor
                            value={form.content}
                            config={editorConfig}
                            onBlur={(newContent) =>
                                setForm((prev) => ({
                                    ...prev,
                                    content: newContent,
                                }))
                            }
                            onChange={() => { }}
                        />
                    </div>
                </section>

                {/* SEO SETTINGS */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="rounded-xl bg-[#A4863B]/10 p-2.5 text-[#A4863B]">
                            <Search size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-[#193D30]">
                                SEO Settings
                            </h2>
                            <p className="text-xs text-gray-400">
                                Manage keywords and search engine metadata.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                SEO Keywords
                            </label>

                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={keywordInput}
                                    onChange={(e) => setKeywordInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            e.preventDefault();
                                            addKeyword();
                                        }
                                    }}
                                    placeholder="Enter keyword and press Add"
                                    className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                                />

                                <button
                                    type="button"
                                    onClick={addKeyword}
                                    className="rounded-xl bg-[#193D30] px-5 text-sm font-medium text-white"
                                >
                                    Add
                                </button>
                            </div>

                            {keywords.length > 0 && (
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {keywords.map((keyword) => (
                                        <span
                                            key={keyword}
                                            className="inline-flex items-center gap-2 rounded-lg bg-[#FAF0DF] px-3 py-2 text-xs font-medium text-[#193D30]"
                                        >
                                            <Tag size={13} />
                                            {keyword}

                                            <button
                                                type="button"
                                                onClick={() => removeKeyword(keyword)}
                                                className="text-gray-500 hover:text-red-500"
                                            >
                                                <X size={13} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Meta Title
                            </label>

                            <input
                                type="text"
                                value={form.metaTitle}
                                onChange={(e) =>
                                    setForm({ ...form, metaTitle: e.target.value })
                                }
                                placeholder="Enter SEO meta title"
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                            />

                            <p className="mt-1 text-xs text-gray-400">
                                {form.metaTitle.length} characters
                            </p>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Meta Description
                            </label>

                            <textarea
                                rows={4}
                                value={form.metaDescription}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        metaDescription: e.target.value,
                                    })
                                }
                                placeholder="Write SEO meta description..."
                                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                            />

                            <p className="mt-1 text-xs text-gray-400">
                                {form.metaDescription.length} characters
                            </p>
                        </div>

                    </div>
                </section>

                {/* PUBLISH DATE */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-[#193D30]/10 p-2.5 text-[#193D30]">
                            <CalendarDays size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-[#193D30]">
                                Publishing
                            </h2>
                            <p className="text-xs text-gray-400">
                                Update the publication date.
                            </p>
                        </div>
                    </div>

                    <div className="max-w-sm">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Publish Date
                        </label>

                        <input
                            type="date"
                            value={form.publishDate}
                            onChange={(e) =>
                                setForm({
                                    ...form,
                                    publishDate: e.target.value,
                                })
                            }
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#A4863B]"
                        />
                    </div>
                </section>

                {/* ACTIONS */}
                <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                    <Link
                        href="/admin/blogs"
                        className="rounded-xl border border-gray-200 px-6 py-3 text-center text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                    >
                        Cancel
                    </Link>

                    <button
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#193D30] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#244f3e] disabled:opacity-60"
                    >
                        <Save size={17} />
                        {saving ? "Updating Blog..." : "Update Blog"}
                    </button>
                </div>

            </form>
        </div>
    );
}
