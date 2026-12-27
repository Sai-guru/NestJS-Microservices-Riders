import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CurrentUser } from '../auth/current-user.decorator.js';
import type { UserContext } from '../auth/auth.types.js';
import { mapRpcErrorToHttp } from '@app/rpc';
import { firstValueFrom } from 'rxjs';

type Product = {
    _id : string;
    name: string;
    description: string;
    price: number;
    status: 'DRAFT'|'ACTIVE';
    imageUrl?: string | undefined;
    createdByClerkUserId: string;

}

@Controller('')
export class ProductsHttpController {

    constructor(
        //gateway to communicate with other services via RMQ client
        @Inject('CATALOG_CLIENT') private readonly catalogClient: ClientProxy,
        @Inject('SEARCH_CLIENT') private readonly searchClient: ClientProxy,
        @Inject('MEDIA_CLIENT') private readonly mediaClient: ClientProxy,
    ) {}
    

    @Post('/products')
    async createProd(
        @CurrentUser() user : UserContext,
        @Body() body: { name: string; description: string; price: number; status?: string ; imageUrl? : string }
    ){
        let product : Product;

        const payload = {
            name : body.name,
            description : body.description,
            price : Number(body.price),
            status : body.status ?? 'DRAFT',
            imageUrl : body.imageUrl ?? '',
            createdByClerkUserId : user.clerkUserId
        }
        //rmq req/resp pattern

        try{
            product = await firstValueFrom(this.catalogClient.send('product.create', payload))

        }catch(err){ mapRpcErrorToHttp(err) }

        return product;        
    }


}