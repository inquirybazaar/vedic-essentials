
import mongoose from "mongoose";

const PackSchema = new mongoose.Schema(
    {
        packName: {
            type: String,
            required: true,
            trim: true,
        },

        weight: {
            type: Number,
            required: true,
            min: 0,
        },

        unit: {
            type: String,
            enum: ["g", "kg", "ml", "l", "pcs", "box", "bag"],
            default: "g",
        },

        sku: {
            type: String,
            trim: true,
            default: "",
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        mrp: {
            type: Number,
            default: 0,
            min: 0,
        },

        stock: {
            type: Boolean,
            default: true,
        },

        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
    },
    { _id: true }
);

const ProductSchema = new mongoose.Schema(
    {
        // Basic Information
        name: {
            type: String,
            required: true,
            trim: true,
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        sku: {
            type: String,
            trim: true,
            default: "",
        },

        shortDescription: {
            type: String,
            default: "",
            trim: true,
        },

        description: {
            type: String,
            default: "",
        },

        // Pack-wise Pricing
        packs: {
            type: [PackSchema],
            validate: {
                validator: (packs) => packs.length > 0,
                message: "At least one product pack is required.",
            },
        },

        // Product Images
        images: [
            {
                url: {
                    type: String,
                    required: true,
                },
                key: {
                    type: String,
                    required: true,
                },
                alt: {
                    type: String,
                    default: "",
                },
            },
        ],

        // Category
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },

        // Product Details
        features: [
            {
                type: String,
                trim: true,
            },
        ],

        specifications: [
            {
                name: {
                    type: String,
                    trim: true,
                },
                value: {
                    type: String,
                    trim: true,
                },
            },
        ],

        // SEO
        metaTitle: {
            type: String,
            default: "",
            trim: true,
        },

        metaDescription: {
            type: String,
            default: "",
            trim: true,
        },

        // Publishing
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },

        // Display Order
        sortOrder: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

const Product =
    mongoose.models.Product ||
    mongoose.model("Product", ProductSchema);

export default Product;
