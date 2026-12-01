import { exists, mapValues } from '../../runtime.ts';
export interface CreateVideoStudioFinalizeResponse {
  videoUrl: string;
  objectKey: string;
  bytes: number;
  contentType: string;
  width?: number | null;
  height?: number | null;
  listingId?: string | null;
}

export function CreateVideoStudioFinalizeResponseFromJSON(json: any): CreateVideoStudioFinalizeResponse {
  return CreateVideoStudioFinalizeResponseFromJSONTyped(json, false);
}

export function CreateVideoStudioFinalizeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoStudioFinalizeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'videoUrl': json['videoUrl'],
    'objectKey': json['objectKey'],
    'bytes': json['bytes'],
    'contentType': json['contentType'],
    'width': !exists(json, 'width') ? undefined : json['width'],
    'height': !exists(json, 'height') ? undefined : json['height'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
  };
}

export function CreateVideoStudioFinalizeResponseToJSON(value?: CreateVideoStudioFinalizeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'videoUrl': value.videoUrl,
    'objectKey': value.objectKey,
    'bytes': value.bytes,
    'contentType': value.contentType,
    'width': value.width,
    'height': value.height,
    'listingId': value.listingId,
  };
}

