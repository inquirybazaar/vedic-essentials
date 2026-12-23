
export const categories = [
    {
        name: "Ajwa Dates",
        slug: "ajwa-dates",
        description: "Finest Dates of Saudi Arabia",
        products: [
            {
                id: 1,
                slug: "premium-ajwa-dates",
                name: "Premium Ajwa Dates",
                weight: "500g",
                price: 799,
                oldPrice: 999,
                packs: [
                    {
                        id: "500g",
                        weight: "500g",
                        price: 799,
                        oldPrice: 999,
                    },
                    {
                        id: "1kg",
                        weight: "1kg",
                        price: 1499,
                        oldPrice: 1799,
                    },
                ],
                image: "/bowl-1.webp",
                badge: "Bestseller",
                description: "Finest quality Ajwa dates from Saudi Arabia.",
            },
            {
                id: 2,
                slug: "royal-ajwa-dates",
                name: "Royal Ajwa Dates",
                weight: "1kg",
                price: 1499,
                oldPrice: 1799,
                image: "/bowl-1.webp",
                description: "Premium Royal Ajwa dates.",
            },
        ],
    },
    {
        name: "Sukkari Dates",
        slug: "sukkari-dates",
        description: "Naturally Soft & Sweet",
        products: [
            {
                id: 3,
                slug: "premium-sukkari-dates",
                name: "Premium Sukkari Dates",
                weight: "500g",
                price: 499,
                oldPrice: 599,
                image: "/bowl-2.webp",
                badge: "Popular",
                description: "Naturally soft and sweet Sukkari dates.",
            },
            {
                id: 4,
                slug: "golden-sukkari-dates",
                name: "Golden Sukkari Dates",
                weight: "1kg",
                price: 899,
                oldPrice: 1099,
                image: "/bowl-2.webp",
                description: "A delicious selection of Golden Sukkari dates.",
            },
        ],
    },
    {
        name: "Mabroom Dates",
        slug: "mabroom-dates",
        description: "Premium Quality Dates",
        products: [
            {
                id: 5,
                slug: "premium-mabroom-dates",
                name: "Premium Mabroom Dates",
                weight: "500g",
                price: 699,
                oldPrice: 849,
                image: "/bowl-3.webp",
                badge: "Premium",
                description: "Premium quality Mabroom dates.",
            },
            {
                id: 6,
                slug: "mabroom-dates-1kg",
                name: "Mabroom Dates",
                weight: "1kg",
                price: 1299,
                oldPrice: 1499,
                image: "/bowl-3.webp",
                description: "Carefully selected premium Mabroom dates.",
            },
        ],
    },
    {
        name: "Medjoul Dates",
        slug: "medjoul-dates",
        description: "Rich, Naturally Delicious",
        products: [
            {
                id: 7,
                slug: "premium-medjoul-dates",
                name: "Premium Medjoul Dates",
                weight: "500g",
                price: 899,
                oldPrice: 1099,
                image: "/bowl-4.webp",
                badge: "Bestseller",
                description: "Rich and naturally delicious Medjoul dates.",
            },
            {
                id: 8,
                slug: "jumbo-medjoul-dates",
                name: "Jumbo Medjoul Dates",
                weight: "1kg",
                price: 1699,
                oldPrice: 1999,
                image: "/bowl-4.webp",
                description: "Large, naturally sweet Medjoul dates.",
            },
        ],
    },
];

export const allProducts = categories.flatMap((category) =>
    category.products.map((product) => ({
        ...product,
        category: category.name,
        categorySlug: category.slug,
    }))
);
