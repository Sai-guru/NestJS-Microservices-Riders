import { ForbiddenException, InternalServerErrorException, UnauthorizedException } from "@nestjs/common";


export function mapRpcErrorToHttp(err :  any) : never {

    const payload = err?.error ?? err;
    const code = payload?.code as string | undefined;

    const message = payload?.message ?? "Req failed";

    if(code === "UNAUTHORIZED") {
        throw new UnauthorizedException(message);
    }

    if(code === "FORBIDDEN") {
        throw new ForbiddenException(message);
    }

    throw new InternalServerErrorException(message);



}