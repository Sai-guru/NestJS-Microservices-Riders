import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { CreateProductDto } from './product.dto.js';


// HydratedDocument<Product> represents that ORM document wrapper
// and it still works after building 
// because Mongoose creates those methods at runtime using ProductSchema, not ProductDocument.
export type ProductDocument = HydratedDocument<Product>;

// When your code compiles to JavaScript, ProductDocument disappears completely 
// because it is just a blueprint for your code editor.
//  The actual CRUD methods (.save(), .deleteOne(), etc.) are built and attached by the Mongoose library itself 
// when your server is running.

export type ProductStatus = 'DRAFT' | 'ACTIVE';


@Schema({timestamps: true})
export class Product {

    @Prop({ required: true })
    name : string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true })
    price : number;

    // @Prop({ required: true })
    // status : string;

    @Prop({required:true,enum:['DRAFT','ACTIVE'],default:'DRAFT'})
    status : ProductStatus;

    @Prop({ required: false })
    imageUrl? : string;

    @Prop({ required: true })
    createdByClerkUserId : string;

}

export const ProductSchema = SchemaFactory.createForClass(Product);