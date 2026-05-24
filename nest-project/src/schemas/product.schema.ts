import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ProductDocument = Product & Document;

export enum ProductCategory {
  LIVING_ROOM = 'living_room',   // غرفة المعيشة
  BEDROOM = 'bedroom',           // غرفة النوم
  DINING_ROOM = 'dining_room',   // غرفة الأكل
  OFFICE = 'office',             // مكتب
  OUTDOOR = 'outdoor',           // خارجي
  KIDS = 'kids',                 // أطفال
}

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ min: 0, default: 0 })
  discountPrice: number;

  @Prop({ required: true, enum: ProductCategory })
  category: ProductCategory;

  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop({ min: 0, default: 0 })
  stock: number;

  @Prop({ default: true })
  isAvailable: boolean;

  @Prop({ type: Object, default: {} })
  dimensions: {
    width?: number;
    height?: number;
    depth?: number;
    unit?: string;
  };

  @Prop({ trim: true })
  material: string;

  @Prop({ trim: true })
  color: string;

  @Prop({ default: 0, min: 0, max: 5 })
  rating: number;

  @Prop({ default: 0 })
  reviewsCount: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);

// Full-text search index
ProductSchema.index({ name: 'text', description: 'text' });