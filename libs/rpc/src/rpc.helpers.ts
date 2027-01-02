// import type { RpcErrorPayload } from './rpc.types.js';


// export function rpcBadRequest(message: string, details?: any): RpcErrorPayload {
//     return {
//         code: 'BAD_REQUEST',
//         message,
//         details,
//     };
// }

// export function rpcUnauthorized(message: string, details?: any): RpcErrorPayload {
//     return {
//         code: 'UNAUTHORIZED',
//         message,
//         details,
//     };
// }

// export function rpcForbidden(message: string, details?: any): RpcErrorPayload {
//     return {
//         code: 'FORBIDDEN',
//         message,
//         details,
//     };
// }

// export function rpcNotFound(message: string, details?: any): RpcErrorPayload {
//     return {
//         code: 'NOT_FOUND',
//         message,
//         details,
//     };
// }

// export function rpcConflict(message: string, details?: any): RpcErrorPayload {
//     return {
//         code: 'CONFLICT',
//         message,
//         details,
//     };
// }

// export function rpcInternal(message: string, details?: any): RpcErrorPayload {
//     return {
//         code: 'INTERNAL',
//         message,
//         details,
//     };
// }

import { RpcException } from '@nestjs/microservices';
import type { RpcErrorCode, RpcErrorPayload } from './rpc.types.js';

function rpcError(code: RpcErrorCode, message: string, details?: any): RpcException {
    const payload: RpcErrorPayload = { code, message, details };
    return new RpcException(payload);
}

export const rpcBadRequest = (message: string, details?: any) => rpcError('BAD_REQUEST', message, details);
export const rpcUnauthorized = (message: string, details?: any) => rpcError('UNAUTHORIZED', message, details);
export const rpcForbidden = (message: string, details?: any) => rpcError('FORBIDDEN', message, details);
export const rpcNotFound = (message: string, details?: any) => rpcError('NOT_FOUND', message, details);
export const rpcConflict = (message: string, details?: any) => rpcError('CONFLICT', message, details);
export const rpcInternal = (message: string, details?: any) => rpcError('INTERNAL', message, details);