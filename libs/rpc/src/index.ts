export * from './rpc.module.js';


export * from './rpc.types.js';
export * from './rpc.helpers.js';
export * from './rpc-exception.filter.js'
export * from './rpc.setup.js'
export * from './http/rpc-error.mapper.js'

//actually why this file exist ?
// bcos , 

// This is called a barrel file.

// 3. How does this help?
// Without index.ts:
// import { rpcNotFound } from '../rpc/rpc.helpers';
// import { RpcErrorPayload } from '../rpc/rpc.types';
// import { RpcAllExceptionFilter } from '../rpc/rpc-exception.filter';
// import { applyToMicroserviceLayer } from '../rpc/rpc.setup';


// With index.ts:
// import {
//   rpcNotFound,
//   RpcErrorPayload,
//   RpcAllExceptionFilter,
//   applyToMicroserviceLayer
// } from '@app/rpc';


// Much cleaner!

// Note: @app/rpc works if your NestJS/TypeScript project has configured that package alias or library entry point.
// 4. What does the * actually mean?
// This:
// export * from './rpc.helpers.js';


// means:

// "Take all named exports from rpc.helpers.js and make them available through this file."

// It does not mean:
// - Copy the entire file.
// - Execute every function.
// - Create a new module instance.
// - Automatically import everything into every service.
// It simply re-exports the available exports.