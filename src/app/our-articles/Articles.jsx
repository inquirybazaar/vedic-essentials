import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import Image from "next/image";

const title = "font-serif font-bold leading-tight";

export default function Articles({ articles = [] }) {
    return (
        <main className="bg-[#FAF9F5]">
            <section className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-[#193D30] sm:min-h-[450px]">

                {/* Background image */}
                <Image
                    src="/image.webp"
                    alt="Golden Tree Premium dates and date palm plantation"
                    fill
                    unoptimized
                    priority
                    sizes="100vw"
                    className="object-cover"
                />

                {/* Dark green overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#102D23]/35 via-[#193D30]/45 to-[#102D23]/60" />

                <div className="relative z-10 mx-auto max-w-4xl px-5 pt-20 text-center">

                    <span className="inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.35em] text-[#D9BC72] sm:text-[10px]">
                        <span className="h-px w-7 bg-[#D9BC72]" />
                        Vedic Essentials
                        <span className="h-px w-7 bg-[#D9BC72]" />
                    </span>

                    <h1 className={`font-serif mt-5 text-5xl font-semibold text-[#FAF0DF] sm:text-6xl lg:text-7xl`}>
                        Stories Of Natural Goodness
                    </h1>

                    <p className="mx-auto mt-5 max-w-3xl text-xs leading-7 text-white/80 sm:text-base">
                        Explore our latest articles, insights, product stories
                        and everything about the goodness of premium dates.
                    </p>
                </div>
            </section>

            {/* Articles */}
            <section className="px-5 py-12 md:py-15">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A4863B]">
                                Our Journal
                            </span>

                            <h2 className={`${title} text-3xl text-[#193D30] md:text-4xl`}>
                                Latest Articles
                            </h2>
                        </div>

                        <span className="text-xs text-[#77776B]">
                            {articles.length} Articles
                        </span>
                    </div>

                    {articles.length > 0 ? (
                        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                            {articles.map((article) => (
                                <article
                                    key={article.id}
                                    className="group overflow-hidden border border-[#E8DFC9] bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <Link href={`/our-articles/${article.slug}`}>
                                        {/* Image */}
                                        <div className="relative aspect-[4/3] overflow-hidden bg-[#E9E8D5]">
                                            {article.image ? (
                                                <img
                                                    src={article.image}
                                                    alt={article.imageAlt}
                                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="grid h-full place-items-center text-sm text-[#77776B]">
                                                    Golden Tree Premium
                                                </div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="p-3 md:p-4">
                                            <div className="flex items-center gap-2 text-[10px] text-[#A4863B]">
                                                <CalendarDays size={13} />

                                                {article.publishDate
                                                    ? new Date(article.publishDate).toLocaleDateString(
                                                        "en-IN",
                                                        {
                                                            day: "2-digit",
                                                            month: "long",
                                                            year: "numeric",
                                                        }
                                                    )
                                                    : "Latest Article"}
                                            </div>

                                            <h3 className={`${title} mt-1 line-clamp-2 text-2xl text-[#193D30] transition-colors group-hover:text-[#A4863B]`}>
                                                {article.title}
                                            </h3>

                                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#77776B]">
                                                {article.content
                                                    .replace(/<[^>]*>/g, " ")
                                                    .replace(/\s+/g, " ")
                                                    .trim()}
                                            </p>

                                            <div className="mt-2 flex items-center justify-between border-t border-[#E8DFC9] pt-2">
                                                <span className="text-[10px] uppercase tracking-widest text-[#193D30]">
                                                    Read Article
                                                </span>

                                                <ArrowUpRight
                                                    size={18}
                                                    className="text-[#A4863B] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                                                />
                                            </div>
                                        </div>
                                    </Link>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="py-20 text-center">
                            <h3 className={`${title} text-2xl text-[#193D30]`}>
                                No Articles Available
                            </h3>
                            <p className="mt-3 text-sm text-[#77776B]">
                                Our latest articles will appear here soon.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}