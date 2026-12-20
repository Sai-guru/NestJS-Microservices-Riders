

//refer : https://docs.nestjs.com/microservices/exception-filters

//step 1 - first see this why then see below code

// import { Catch, RpcExceptionFilter, ArgumentsHost } from '@nestjs/common';
// import { Observable, throwError } from 'rxjs';
// import { RpcException } from '@nestjs/microservices';

// // Microservice exception filters behave like HTTP exception filters, with one difference: the catch() method must return an Observable.

// @Catch(RpcException)
// export class ExceptionFilter implements RpcExceptionFilter<RpcException> {
//   catch(exception: RpcException, host: ArgumentsHost): Observable<any> {
//     return throwError(() => exception.getError());
//   }
// }


// step 2
// Typically, you'll create fully customized exception filters tailored to your application's requirements. In some cases, however, you may want to extend the core exception filter and override its behavior based on certain factors.

// To delegate exception processing to the base filter, extend BaseRpcExceptionFilter and call the inherited catch() method.

import { Catch, ArgumentsHost } from '@nestjs/common';
import { BaseRpcExceptionFilter, RpcException } from '@nestjs/microservices';
import { RpcErrorPayload } from './rpc.types';


//this filter run -> inside the microservices process
// our payload struct should follow the way that we want..
@Catch()
export class RpcAllExceptionFilter extends BaseRpcExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {

    console.error(exception);
    if (exception instanceof RpcException) {
      return super.catch(exception, host);
    }

    //handling those exceptions here
    const status = exception.getStatus?.();
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if(status==400){
        const payload : RpcErrorPayload = {
            code : 'VALIDATION_ERROR',
            message :'validation error',
            details : response
        }
        return super.catch(new RpcException(payload), host);

    }
    const payload : RpcErrorPayload = {
        code : 'INTERNAL',
        message :'internal error',
        details : response
    }
    return super.catch(new RpcException(payload), host);
     
  }
}