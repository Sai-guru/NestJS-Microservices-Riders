import { Controller } from "@nestjs/common";
import { ProductService } from "./products.service.js";
import { CreateProductDto, GetProductByIdDto } from "./product.dto.js";
import { Payload,MessagePattern } from "@nestjs/microservices";

@Controller('')
export class ProductController {

    constructor(private readonly productService : ProductService) {}

    //main thing here is message pattern communication req/resp pattern...
    //  Best Practice: Avoid Magic Strings

    // --------------eg-------------------
    // eg : // shared/patterns/user.patterns.ts
// export const USER_PATTERNS = {
//   CREATE: { cmd: 'users.create' },
//   FIND_ONE: { cmd: 'users.find_one' },
//   CREATED_EVENT: 'users.created',
// } as const;

// In your Microservice Controller
// @MessagePattern(product.create)
// create(@Payload() dto: CreateUserDto) { ... }

// // In your API Gateway / Client
// this.userClient.send(product.create, dto);
// ---------------------------------------/

// @Payload() is the microservice
// equivalent of @Body() in regular HTTP
// NestJS controllers—it extracts the actual data
// sent by the client out of the incoming microservice message.

    @MessagePattern('product.create')
    createNewProd(@Payload() payload : CreateProductDto){
        return this.productService.createNewProd(payload);
    }

    @MessagePattern('product.list')
    listProducts() {
        return this.productService.listProducts();
    }

    @MessagePattern('product.getById')
    getProductById(@Payload() payload : GetProductByIdDto) {
        return this.productService.getProductById(payload);
    }

    //next go and config the catalog module to import the product controller and service and also add the product schema to the mongoose module imports array in the catalog module.
    
}