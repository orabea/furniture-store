import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto, FilterProductDto, UpdateProductDto } from './dto/create-product.dto';
import { JwtAuthGuard } from 'src/auth/securty/jwt-auth.guard';
import { RolesGuard } from 'src/auth/securty/roles.guard';
import { UserRole } from 'src/schemas/user.schema';
import { Roles } from 'src/auth/decorator/roles.decorator';


@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  // GET /products → كل المنتجات (عام)
  @Get()
  findAll(@Query() filterDto: FilterProductDto) {
    return this.productService.findAll(filterDto);
  }

  // GET /products/:id → منتج واحد (عام)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productService.findOne(id);
  }

  // POST /products → إضافة منتج (ADMIN فقط)
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  create(@Body() createProductDto: CreateProductDto) {
    return this.productService.create(createProductDto);
  }

  // PATCH /products/:id → تعديل منتج (ADMIN فقط)
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) {
    return this.productService.update(id, updateProductDto);
  }

  // DELETE /products/:id → حذف منتج (ADMIN فقط)
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.productService.remove(id);
  }
}