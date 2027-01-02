import { Injectable } from "@nestjs/common";
import { Product, ProductDocument, ProductStatus } from "./product.schema.js";
import { isValidObjectId, Model } from "mongoose";
import { InjectModel } from "@nestjs/mongoose";
import { rpcBadRequest, rpcNotFound } from "@app/rpc";


@Injectable()
export class ProductService {

    constructor(
        @InjectModel(Product.name)
        private readonly productModel: Model<ProductDocument>) {}


     // I made it bcos the code will be used in multiple places and also to keep the code clean and readable
    private missingFieldsRPCInput(input: {name : string , description : string , price : number , status? : ProductStatus,
        imageUrl? : string,createdByClerkUserId : string}) {

        if(!input.name || !input.description || !input.price || !input.createdByClerkUserId) throw rpcBadRequest('Missing required fields');
        if(input.price <= 0 || isNaN(input.price)) throw rpcBadRequest('Price must be a positive number');
        if(input.status && !['DRAFT','ACTIVE'].includes(input.status)) throw rpcBadRequest('Invalid status value. Must be either DRAFT or ACTIVE');

    }

    //creating a new product
    async createNewProd(input : {name : string , description : string , price : number , status? : ProductStatus,
        imageUrl? : string,createdByClerkUserId : string}) : Promise<Product> {

        this.missingFieldsRPCInput(input);

        const newProduct = await this.productModel.create({
            name : input.name,
            description : input.description,
            price : input.price,
            status : input.status ?? 'DRAFT',
            imageUrl : input.imageUrl ?? '',
            createdByClerkUserId : input.createdByClerkUserId
        });

        return newProduct;
    }
    
    //listing all products
    async listProducts() {
        return await this.productModel.find().sort({createdAt : -1}).exec();

        // await is not strictly needed here, because .exec() already returns a native Promise that the caller can await directly 
        // Stack traces: If the Mongoose query throws a database error, return await includes the current service method in the V8 stack trace, making debugging easier.


        // .exec() runs the Mongoose query and returns a real JavaScript Promise.
// Without .exec(), methods like this.productModel.find() 
// return a Mongoose Query object 
// (which is "thenable", meaning await still works on it,
//  though it isn't a true Promise). 
// didn't need .exec() on this.productModel.create(...) earlier in your service because .create() already returns a real Promise directly—it doesn't build a Query object first.)
    }
    
    //fetching a product by id
    async getProductById(input : {id : string}) {

        if(!input.id) throw rpcNotFound('Missing required field: id');
        if(!isValidObjectId(input.id)) throw rpcBadRequest('Invalid product id');

        const product = await this.productModel.findById(input.id).exec();

        if(!product) throw rpcNotFound('Product not found');

        return product;
    }


}