import connectDB from "@/lib/mongodb";
import Blog from "@/models/Blogs";
import Articles from "./Articles";

export const dynamic = "force-dynamic";

export default async function ArticlesPage() {
    await connectDB();

    const blogs = await Blog.find({})
        .sort({ publishDate: -1, createdAt: -1 })
        .lean();

    const formattedArticles = blogs.map((blog) => ({
        id: blog._id.toString(),
        title: blog.title,
        slug: blog.slug,
        content: blog.content || "",
        image:
            typeof blog.image === "string"
                ? blog.image
                : blog.image?.url || "",
        imageAlt: blog.imageAlt || blog.title,
        publishDate: blog.publishDate
            ? new Date(blog.publishDate).toISOString()
            : null,
        metaTitle: blog.metaTitle || "",
        metaDescription: blog.metaDescription || "",
    }));

    return <Articles articles={formattedArticles} />;
}