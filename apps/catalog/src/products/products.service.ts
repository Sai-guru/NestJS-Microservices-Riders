import { Injectable } from "@nestjs/common";
import { Product, ProductDocument } from "./product.schema.js";
import { Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";


@Injectable()
export class ProductService {

    constructor(
        @InjectModel(Product.name)
        private readonly productModel: Model<ProductDocument>
    ) {}

    // async createNewProd() {
    //     return await this.productModel.create({});
    // }
}