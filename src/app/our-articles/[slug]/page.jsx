import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";

import connectDB from "@/lib/mongodb";
import Blog from "@/models/Blogs";

export const dynamic = "force-dynamic";

async function getArticle(slug) {
    await connectDB();

    return Blog.findOne({ slug }).lean();
}

// Dynamic SEO
export async function generateMetadata({ params }) {
    const { slug } = await params;

    await connectDB();

    const article = await Blog.findOne({ slug })
        .select("title metaTitle metaDescription content")
        .lean();

    if (!article) {
        return {
            title: "Article Not Found | Golden Tree Premium",
        };
    }

    const plainContent = (article.content || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    return {
        title: article.metaTitle || article.title,
        description:
            article.metaDescription ||
            plainContent.slice(0, 160) ||
            `Read ${article.title} on Golden Tree Premium.`,
    };
}

export default async function SingleArticlePage({ params }) {
    const { slug } = await params;

    const article = await getArticle(slug);

    if (!article) {
        notFound();
    }

    const image =
        typeof article.image === "string"
            ? article.image
            : article.image?.url || "";

    return (
        <main className="min-h-screen bg-[#FAF9F5]">
            {/* Article Hero */}
            <section className="bg-[#193D30] px-5 pb-10 pt-24 text-[#FAF0DF] md:pt-30">
                <div className="mx-auto max-w-4xl">
                    <span className="block text-[10px] uppercase tracking-[0.25em] text-[#D9BC72]">
                        Vedic Essentials Journal
                    </span>

                    <h1 className="font-serif text-4xl font-bold leading-tight md:text-6xl">
                        {article.title}
                    </h1>

                    <div className="mt-2 flex items-center gap-2 text-xs text-[#FAF0DF]/60">
                        <CalendarDays size={15} />

                        {article.publishDate
                            ? new Date(article.publishDate).toLocaleDateString(
                                "en-IN",
                                {
                                    day: "2-digit",
                                    month: "long",
                                    year: "numeric",
                                }
                            )
                            : "Golden Tree Premium"}
                    </div>
                </div>
            </section>

            {/* Article Content */}
            <section className="px-5 py-8 md:py-10">
                <div className="mx-auto max-w-4xl">

                    {image && (
                        <div className="mb-10 overflow-hidden bg-[#E9E8D5]">
                            <img
                                src={image}
                                alt={article.imageAlt || article.title}
                                className="max-h-[550px] w-full object-cover"
                            />
                        </div>
                    )}

                    <article
                        className="
                            article-content
                            text-sm leading-8 text-[#55594F]
                            [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:font-serif
                            [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-[#193D30]
                            [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:font-serif
                            [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-[#193D30]
                            [&_p]:mb-5
                            [&_ul]:mb-5 [&_ul]:ml-6 [&_ul]:list-disc
                            [&_ol]:mb-5 [&_ol]:ml-6 [&_ol]:list-decimal
                            [&_li]:mb-2
                            [&_a]:text-[#A4863B] [&_a]:underline
                            [&_strong]:font-semibold [&_strong]:text-[#193D30]
                            [&_img]:my-8 [&_img]:h-auto [&_img]:max-w-full
                        "
                        dangerouslySetInnerHTML={{
                            __html: article.content || "",
                        }}
                    />

                    <div className="mt-5 border-t border-[#D9BC72]/50 pt-2">
                        <Link
                            href="/our-articles"
                            className="inline-flex items-center gap-2 text-xs font-medium text-[#193D30] transition hover:text-[#A4863B]"
                        >
                            <ArrowLeft size={16} />
                            Explore More Articles
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}