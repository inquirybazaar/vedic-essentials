
import { notFound } from "next/navigation";

import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import Product from "@/models/Product";

import AllProducts from "../our-products/AllProducts";
import ProductPage from "@/components/product/ProductPage";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  await connectDB();

  // Check category first
  const category = await Category.findOne({
    slug,
    status: "active",
  })
    .select("name metaTitle metaDescription")
    .lean();

  if (category) {
    return {
      title: category.metaTitle || category.name,
      description: category.metaDescription || `Explore ${category.name} at Golden Tree Premium.`,
    };
  }

  // Check product
  const product = await Product.findOne({
    slug,
    status: "active",
  })
    .select("name metaTitle metaDescription shortDescription description")
    .lean();

  if (product) {
    const cleanDescription = (product.description || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    return {
      title: product.metaTitle || product.name,
      description:
        product.metaDescription ||
        product.shortDescription ||
        cleanDescription ||
        `Discover ${product.name} at Golden Tree Premium.`,
    };
  }

  return {
    title: "Page Not Found | Golden Tree Premium",
    description: "Explore premium dates and products at Golden Tree Premium.",
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  await connectDB();

  // Check whether this slug belongs to an active category
  const category = await Category.findOne({ slug, status: "active", }).lean();

  if (category) {
    const [categories, products] = await Promise.all([
      Category.find({ status: "active" })
        .sort({ name: 1 })
        .lean(),

      // Fetch ALL active products, not only this category's products
      Product.find({ status: "active" })
        .populate("category", "name slug")
        .sort({ sortOrder: 1, createdAt: -1 })
        .lean(),
    ]);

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

    const formattedCategories = categories.map((item) => ({
      _id: item._id.toString(),
      name: item.name,
      slug: item.slug,
      image: item.image?.url || "",
    }));

    return (
      <AllProducts
        initialCategory={category.name}
        allProducts={formattedProducts}
        categories={formattedCategories}
      />
    );
  }

  // If not a category, check for an active product
  const product = await Product.findOne({
    slug,
    status: "active",
  }).populate("category", "name slug").lean();

  if (!product) {
    notFound();
  }

  // Fetch related products
  const relatedProducts = await Product.find({
    category: product.category?._id,
    status: "active",
    _id: { $ne: product._id },
  })
    .populate("category", "name slug")
    .sort({ sortOrder: 1, createdAt: -1 })
    .limit(6)
    .lean();

  const formatDetailProduct = (item) => ({
    id: item._id.toString(),

    name: item.name,
    slug: item.slug,
    sku: item.sku || "",

    category: item.category?.name || "",
    categorySlug: item.category?.slug || "",

    shortDescription: item.shortDescription || "",
    description: item.description || "",

    images: (item.images || []).map((image) => ({
      url: image.url,
      alt: image.alt || item.name,
    })),

    // Keep first image for compatibility with existing component
    image: item.images?.[0]?.url || "",

    packs: (item.packs || [])
      .filter((pack) => pack.status === "active")
      .map((pack) => ({
        id: pack._id.toString(),
        packName: pack.packName,
        weight: `${pack.weight} ${pack.unit}`,
        price: pack.price,
        oldPrice: pack.mrp || 0,
        sku: pack.sku || "",
        stock: pack.stock,
      })),

    features: item.features || [],

    specifications: (item.specifications || []).map((spec) => ({
      name: spec.name || "",
      value: spec.value || "",
    })),
  });

  return (
    <ProductPage
      product={formatDetailProduct(product)}
      products={relatedProducts.map(formatDetailProduct)}
    />
  );
}
