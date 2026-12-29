import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module.js';
import { Logger } from '@nestjs/common';



async function bootstrap() {
  process.title = 'gateway';

  const logger = new Logger('GatewayBootstrap');
  const app = await NestFactory.create(GatewayModule)

  const Port = Number(process.env.GATEWAY_PORT ?? 4000);
  app.enableShutdownHooks();

  // app.setGlobalPrefix('api');
  logger.log(`Gateway is listening on port ${Port}`);
  // Bind to 0.0.0.0 so both 127.0.0.1 and localhost (IPv4 & IPv6) work
  await app.listen(Port,'0.0.0.0');

}
await bootstrap();
