
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import Product from "@/models/Product";
import AllProducts from "./AllProducts";

export const dynamic = "force-dynamic";

export default async function OurProductsPage() {
    await connectDB();

    const [categories, products] = await Promise.all([
        Category.find({ status: "active" })
            .sort({ name: 1 })
            .lean(),

        Product.find({ status: "active" })
            .populate("category", "name slug")
            .sort({ sortOrder: 1, createdAt: -1 })
            .lean(),
    ]);

    // Convert MongoDB data into the format expected by AllProducts UI
    const formattedProducts = products.map((product) => ({
        _id: product._id.toString(),
        name: product.name,
        slug: product.slug,
        category: product.category?.name || "",
        categorySlug: product.category?.slug || "",
        image: product.images?.[0]?.url || "",
        weight: product.packs?.[0]
            ? `${product.packs[0].weight} ${product.packs[0].unit}`
            : "",
        price: product.packs?.[0]?.price || 0,
        oldPrice: product.packs?.[0]?.mrp || 0,
        badge: "",
    }));

    const formattedCategories = categories.map((category) => ({
        _id: category._id.toString(),
        name: category.name,
        slug: category.slug,
        image: category.image?.url || "",
    }));

    return (
        <AllProducts
            initialCategory="All Products"
            allProducts={formattedProducts}
            categories={formattedCategories}
        />
    );
}
