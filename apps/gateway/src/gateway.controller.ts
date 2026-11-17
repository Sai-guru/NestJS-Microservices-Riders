import { Controller, Get, Inject } from '@nestjs/common';
import { GatewayService } from './gateway.service.js';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { Public } from './auth/public.decorator.js';

@Controller()
export class GatewayController {
  // constructor(private readonly gatewayService: GatewayService) {}
  constructor(
    @Inject('CATALOG_CLIENT') private readonly catalogClient: ClientProxy,
    @Inject('SEARCH_CLIENT') private readonly searchClient: ClientProxy,
    @Inject('MEDIA_CLIENT') private readonly mediaClient: ClientProxy,
    private readonly gatewayService: GatewayService,
  ) {}

  @Get()
  getHello(): string {
    return this.gatewayService.getHello();
  }

  // @Get('/health')
  // healthCheck(): any {

  //   return {
  //    ok: true,
  //     service: 'Gateway Service',
  //     timestamp: new Date().toLocaleDateString(),
  //   }
  // }

  //as of now all routes are guarded by def ult , then for some few routes we can keep it public
  @Get('health')
  @Public()
  async health() {
    const ping  = async(serviceName : string,client : ClientProxy) => {
      try{

        const result = await firstValueFrom(
          client.send(`service.${serviceName}.ping`, {from: 'gateway'}),
        )
        return {
          ok:true,
          service: serviceName,
          result
        }


      }catch(err : any){
        return {
          ok : false,
          service: serviceName,
          error: err.message,
        }
      }
    }

       // Alternative Without Destructuring 
  // If you didn't use destructuring, you would have to access items by index, which is harder to read:

//   const results = await Promise.all([
//   ping('catalog', this.catalogClient),
//   ping('search', this.searchClient),
//   ping('media', this.mediaClient),
// ]);

// const ok = results.every((res) => res.ok);
// return {
//   ok,
//   gateway: { service: 'gateway', timestamp: new Date().toISOString() },
//   services: {
//     catalog: results[0],
//     search: results[1],
//     media: results[2],
//   },
// };

       const [catalog, search, media] = await Promise.all([
        ping('catalog', this.catalogClient),
        ping('search', this.searchClient),
        ping('media', this.mediaClient),
      ])

      const ok = [catalog, search, media].every((res) => res.ok);
      return {
        ok,
        gateway: {
          service: 'gateway',
          timestamp: new Date().toISOString(),
        },
        services:{catalog, search, media},
      }

    }
  }

