import { IsString } from "class-validator";


export class UploadProductImageDTO {

    @IsString()
    fileName : string;

    @IsString()
    mimeType : string;

    @IsString()
    base64 : string;

    @IsString()
    uploadByUserId : string;
}

export class AttachToProductDTO {
    @IsString()
    mediaId : string;
     
     @IsString()
    productId : string;

    @IsString()
    attachByUserId : string;

}