import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldPropertyPlotPhotoUploadUrlRequest {
  contentType: CreateWorldPropertyPlotPhotoUploadUrlRequestContentTypeEnum;
  contentLength: number;
}

export enum CreateWorldPropertyPlotPhotoUploadUrlRequestContentTypeEnum {
  Jpeg = 'image/jpeg',
  Png = 'image/png',
  Webp = 'image/webp'
}

export function CreateWorldPropertyPlotPhotoUploadUrlRequestFromJSON(json: any): CreateWorldPropertyPlotPhotoUploadUrlRequest {
  return CreateWorldPropertyPlotPhotoUploadUrlRequestFromJSONTyped(json, false);
}

export function CreateWorldPropertyPlotPhotoUploadUrlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPropertyPlotPhotoUploadUrlRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'contentType': json['contentType'],
    'contentLength': json['contentLength'],
  };
}

export function CreateWorldPropertyPlotPhotoUploadUrlRequestToJSON(value?: CreateWorldPropertyPlotPhotoUploadUrlRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'contentType': value.contentType,
    'contentLength': value.contentLength,
  };
}

