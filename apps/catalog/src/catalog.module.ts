import { Module } from '@nestjs/common';
import { CatalogController } from './catalog.controller.js';
import { CatalogService } from './catalog.service.js';
import { Product, ProductSchema } from './products/product.schema.js';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { ProductController } from './products/product.controller.js';
import { ProductService } from './products/products.service.js';

@Module({
  imports: [

    
    //after product service and controller..
    ConfigModule.forRoot({
      isGlobal: true ,// makes the ConfigService available globally without needing to import ConfigModule in other modules
      envFilePath: ['apps/catalog/.env', '.env'],
    }),

    MongooseModule.forRoot(process.env.MONGO_URI_CATALOG as string),
    MongooseModule.forFeature([{name: Product.name, schema:ProductSchema}]),
  ],
  controllers: [CatalogController, ProductController],
  providers: [CatalogService, ProductService],
})
export class CatalogModule {}
