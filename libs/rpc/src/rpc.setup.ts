import { INestMicroservice, ValidationPipe } from '@nestjs/common';
import { RpcAllExceptionFilter } from './rpc-exception.filter.js';

export function applyToMicroserviceLayer(app : INestMicroservice) {  

    app.useGlobalPipes(
        new ValidationPipe({
            transform: true,
            whitelist: true,
            forbidNonWhitelisted: true,
        }),
    );

    app.useGlobalFilters(new RpcAllExceptionFilter());

}