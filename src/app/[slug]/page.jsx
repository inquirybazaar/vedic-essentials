
import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { categories, allProducts } from "@/data";
import AllProducts from "../our-products/AllProducts";
import ProductPage from "@/components/product/ProductPage";

export function generateStaticParams() {
  return [
    ...categories.map((category) => ({
      slug: category.slug,
    })),
    ...allProducts.map((product) => ({
      slug: product.slug,
    })),
  ];
}

export default async function Page({ params }) {
  const { slug } = await params;

  // Find category
  const category = categories.find((item) => item.slug === slug);

  // If category exists, show same All Products UI filtered by category
  if (category) {
    return <AllProducts initialCategory={category.name} />;
  }

  // Find individual product
  const product = allProducts.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  // Individual Product Page
  return (
    <ProductPage product={product} />
  );
}
