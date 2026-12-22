

//creating a error payload save..this happens right after the setup of rpc and commenting out the module file fully..


export type RpcErrorCode = 'BAD_REQUEST' |
    'UNAUTHORIZED' |
    'VALIDATION_ERROR' |
    'FORBIDDEN' |
    'NOT_FOUND' |
    'CONFLICT' |
    'INTERNAL' ;


export type RpcErrorPayload = {

    code : RpcErrorCode;
    message : string;
    details? : any;
}
