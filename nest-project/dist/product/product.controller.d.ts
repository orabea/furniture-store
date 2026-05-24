import { ProductService } from './product.service';
import { CreateProductDto, FilterProductDto, UpdateProductDto } from './dto/create-product.dto';
export declare class ProductController {
    private readonly productService;
    constructor(productService: ProductService);
    findAll(filterDto: FilterProductDto): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("../schemas/product.schema").ProductDocument, {}, {}> & import("../schemas/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string): Promise<import("../schemas/product.schema").ProductDocument>;
    create(createProductDto: CreateProductDto): Promise<import("../schemas/product.schema").ProductDocument>;
    update(id: string, updateProductDto: UpdateProductDto): Promise<import("../schemas/product.schema").ProductDocument>;
    remove(id: string): Promise<void>;
}
