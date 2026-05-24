import { Document } from 'mongoose';
export type ProductDocument = Product & Document;
export declare enum ProductCategory {
    LIVING_ROOM = "living_room",
    BEDROOM = "bedroom",
    DINING_ROOM = "dining_room",
    OFFICE = "office",
    OUTDOOR = "outdoor",
    KIDS = "kids"
}
export declare class Product {
    name: string;
    description: string;
    price: number;
    discountPrice: number;
    category: ProductCategory;
    images: string[];
    stock: number;
    isAvailable: boolean;
    dimensions: {
        width?: number;
        height?: number;
        depth?: number;
        unit?: string;
    };
    material: string;
    color: string;
    rating: number;
    reviewsCount: number;
}
export declare const ProductSchema: import("mongoose").Schema<Product, import("mongoose").Model<Product, any, any, any, Document<unknown, any, Product, any, {}> & Product & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Product, Document<unknown, {}, import("mongoose").FlatRecord<Product>, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").FlatRecord<Product> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
