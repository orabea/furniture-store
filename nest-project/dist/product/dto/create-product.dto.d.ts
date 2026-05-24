import { ProductCategory } from 'src/schemas/product.schema';
export declare class CreateProductDto {
    name: string;
    description: string;
    price: number;
    discountPrice?: number;
    category: ProductCategory;
    images?: string[];
    stock?: number;
    dimensions?: {
        width?: number;
        height?: number;
        depth?: number;
        unit?: string;
    };
    material?: string;
    color?: string;
}
export declare class UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    discountPrice?: number;
    category?: ProductCategory;
    images?: string[];
    stock?: number;
    isAvailable?: boolean;
    dimensions?: {
        width?: number;
        height?: number;
        depth?: number;
        unit?: string;
    };
    material?: string;
    color?: string;
}
export declare class FilterProductDto {
    category?: ProductCategory;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    page?: number;
    limit?: number;
}
