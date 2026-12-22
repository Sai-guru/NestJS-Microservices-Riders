import { ForbiddenException, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";


export function mapRpcErrorToHttp(err :  any) : never {

    const payload = err?.error ?? err;
    const code = payload?.code as string | undefined;

    const message = payload?.message ?? "Req failed";

    if(code === "BAD_REQUEST" || code === "VALIDATION_ERROR") {
        throw new UnauthorizedException(message);
    }

    if(code === "FORBIDDEN") {
        throw new ForbiddenException(message);
    }

    if(code ==="UNAUTHORIZED") {
        throw new UnauthorizedException(message);
    }

    if(code === "NOT_FOUND") {
        throw new UnauthorizedException(message);
    }

    if(code === "CONFLICT") {
        throw new UnauthorizedException(message);
    }

    if(code === "INTERNAL") {
        throw new InternalServerErrorException(message);
    }

    throw new InternalServerErrorException(message);



}