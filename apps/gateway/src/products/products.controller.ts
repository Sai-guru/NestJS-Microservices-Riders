import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CurrentUser } from '../auth/current-user.decorator.js';
import type { UserContext } from '../auth/auth.types.js';
import { mapRpcErrorToHttp } from '@app/rpc';
import { firstValueFrom } from 'rxjs';
import { AdminOnly } from '../auth/admin.decorator.js';
import { Public } from '../auth/public.decorator.js';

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
    
//media and image logic later placeholder

    @Post('/products')
    @AdminOnly()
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

    @Get('products')
    @Public()
    async listProducts() {
        try{
            return await firstValueFrom(this.catalogClient.send('product.list', {}))


        }catch(err){ mapRpcErrorToHttp(err) }

    }

    @Get('products/:id')
    @Public()
    //here must pass the id bcos this is gonna receive the payload check catalog products controller file
    async getProductById(@Param('id') id: string ) {
        try {
            return await firstValueFrom(this.catalogClient.send('product.getById', { id }));

        }catch(err){ mapRpcErrorToHttp(err) }
    }




}