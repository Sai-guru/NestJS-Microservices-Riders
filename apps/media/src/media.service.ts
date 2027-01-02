import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { initCloudinary } from './cloudinary/cloudinary.client.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Media, MediaDocument } from './mediaDBandDTO/media.schema.js';
import { rpcBadRequest, rpcInternal, rpcNotFound } from '@app/rpc';
import { UploadApiResponse } from 'cloudinary';

@Injectable()
export class MediaService {

  // getHello(): string {
  //   return 'Hello World!';
  // }

  //initiate the cloudinary service and return the cloudinary instance

  private readonly cloudinary = initCloudinary();
  constructor(
    @InjectModel(Media.name) private readonly mediaModel: Model<MediaDocument>,
  ) {}


  // ---------------------
  //helper funcs
    async typeFields(input :{
    file : string,mimeType : string,base64 : string, uploadByUserId : string
  }){

    if(!input.file) throw rpcBadRequest('file is required');
    if(!input.mimeType.startsWith('image/')) throw rpcBadRequest("only images are allowed to upload");
    if(!input.base64) throw rpcBadRequest('base64 is required');
    if(!input.uploadByUserId) throw rpcBadRequest('uploadByUserId is required');

    const buffer = Buffer.from(input.base64, 'base64');
    if(!buffer.length) throw rpcBadRequest('Invalid image data');
  }
  // --------------------------------------



  // upload product image
  async uploadProductImage( input :{
    file : string,mimeType : string,base64 : string, 
    uploadByUserId : string, productId : string}){

    await this.typeFields(input);

    const uploadResult = await new Promise<UploadApiResponse | undefined>((resolve,rej)=>{
      const stream = this.cloudinary.uploader.upload_stream(
        {folder :"nestjs-media-service/products",
        resource_type : "image",},

        (error, result) => {
          if (error) {
            rej(error)
            return
          } else resolve(result);
        });

      stream.end(Buffer.from(input.base64, 'base64')
      )
    })

    const url = uploadResult?.secure_url || uploadResult?.url;
    const publicId = uploadResult?.public_id;

    if(!url || !publicId) throw rpcInternal('Cloudinary Failed to upload image');

    const mediaDoc = await this.mediaModel.create({
      url, publicId,
      uploadByUserId : input.uploadByUserId,productId : undefined})

    return {mediaId : String(mediaDoc._id),url,publicId};

  }


  //attach media to product
  async attachToProduct(input : {mediaId : string, productId : string}){

    // const upload = await this.mediaModel.findByIdAndUpdate(input.mediaId,{ productId: input.productId },{new : true});
    // Recommended: Explicit and safe across all MongoDB contexts
    const updated = await this.mediaModel.findByIdAndUpdate(input.mediaId,
      { $set: { productId: input.productId } },
      { new: true })
      .exec();

    if(!updated) throw rpcNotFound('Media not found');

    return {mediaId:String(updated._id),
      productId:updated.productId,
      url:updated.url,
      publicId:updated.publicId};

  }











  ping(): any {

    return {
      ok: true,
      cool:'good',
      myWishField: 'I wanna become invulnerable',
      service: 'media',
      now : new Date().toISOString(),
    }
  }




}
