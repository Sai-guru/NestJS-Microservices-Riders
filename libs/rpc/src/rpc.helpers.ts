import type { RpcErrorPayload } from './rpc.types.js';


export function rpcBadRequest(message: string, details?: any): RpcErrorPayload {
    return {
        code: 'BAD_REQUEST',
        message,
        details,
    };
}

export function rpcUnauthorized(message: string, details?: any): RpcErrorPayload {
    return {
        code: 'UNAUTHORIZED',
        message,
        details,
    };
}

export function rpcForbidden(message: string, details?: any): RpcErrorPayload {
    return {
        code: 'FORBIDDEN',
        message,
        details,
    };
}

export function rpcNotFound(message: string, details?: any): RpcErrorPayload {
    return {
        code: 'NOT_FOUND',
        message,
        details,
    };
}

export function rpcConflict(message: string, details?: any): RpcErrorPayload {
    return {
        code: 'CONFLICT',
        message,
        details,
    };
}

export function rpcInternal(message: string, details?: any): RpcErrorPayload {
    return {
        code: 'INTERNAL',
        message,
        details,
    };
}

